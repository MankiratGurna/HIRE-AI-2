const Resume = require("../models/Resume");
const Application = require("../models/Application");
const Interview = require("../models/Interview");
const JobMatch = require("../models/JobMatch");
const Job = require("../models/job");
const User = require("../models/User");
// ================= STUDENT DASHBOARD =================

const studentDashboard = async (req, res) => {

    try {

        // Latest Resume
        const resume = await Resume.findOne({

            user: req.user.id

        }).sort({

            createdAt: -1

        });


        // Applications
        const applications = await Application.find({

            applicant: req.user.id

        });


        // Interviews
        const interviews = await Interview.find({

            user: req.user.id

        });


        // Latest Job Match
        const jobMatch = await JobMatch.findOne({

            user: req.user.id

        }).sort({

            createdAt: -1

        });


        // Count applications by status
        const applied = applications.filter(app => app.status === "Applied").length;

        const reviewed = applications.filter(app => app.status === "Reviewed").length;

        const interview = applications.filter(app => app.status === "Interview").length;

        const selected = applications.filter(app => app.status === "Selected").length;

        const rejected = applications.filter(app => app.status === "Rejected").length;


        // Count completed interviews
        const completedInterviews = interviews.filter(

            interview => interview.status === "Completed"

        ).length;


        res.status(200).json({

            success: true,

            dashboard: {

                resume: resume ? {

                    filename: resume.filename,

                    resumeScore: resume.resumeScore,

                    skillsFound: resume.analysis?.skillsFound || [],

                    missingSkills: resume.analysis?.missingSkills || []

                } : null,

                recommendedJobs:

                    jobMatch?.matches || [],

                applications: {

                    total: applications.length,

                    applied,

                    reviewed,

                    interview,

                    selected,

                    rejected

                },

                interviews: {

                    total: interviews.length,

                    completed: completedInterviews

                }

            }

        });

    }

    catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ================= RECRUITER DASHBOARD =================

const recruiterDashboard = async (req, res) => {

    try {

        // Find recruiter's jobs

        const jobs = await Job.find({

            createdBy: req.user.id

        });

        const jobIds = jobs.map(job => job._id);


        // Find applications for recruiter's jobs

        const applications = await Application.find({

            job: {

                $in: jobIds

            }

        })

        .populate({

            path: "applicant",

            select: "fullname email"

        })

        .populate({

            path: "job",

            select: "title company"

        })

        .sort({

            createdAt: -1

        });


        // Count application status

        const applied = applications.filter(

            app => app.status === "Applied"

        ).length;

        const reviewed = applications.filter(

            app => app.status === "Reviewed"

        ).length;

        const interview = applications.filter(

            app => app.status === "Interview"

        ).length;

        const selected = applications.filter(

            app => app.status === "Selected"

        ).length;

        const rejected = applications.filter(

            app => app.status === "Rejected"

        ).length;


        // Recent Applications

        const recentApplications = applications

            .slice(0, 5)

            .map(app => {

                return {

                    id: app._id,

                    applicant: app.applicant,

                    job: app.job,

                    status: app.status,

                    appliedAt: app.createdAt

                };

            });


        res.status(200).json({

            success: true,

            dashboard: {

                totalJobs:

                    jobs.length,

                totalApplications:

                    applications.length,

                applicationStatus: {

                    applied,

                    reviewed,

                    interview,

                    selected,

                    rejected

                },

                recentApplications

            }

        });

    }

    catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ================= ADMIN DASHBOARD =================

const adminDashboard = async (req, res) => {

    try {

        // Count users by role

        const totalUsers = await User.countDocuments();

        const totalStudents = await User.countDocuments({
            role: "student"
        });

        const totalRecruiters = await User.countDocuments({
            role: "recruiter"
        });

        const totalAdmins = await User.countDocuments({
            role: "admin"
        });


        // Count other collections

        const totalJobs = await Job.countDocuments();

        const totalApplications = await Application.countDocuments();

        const totalResumes = await Resume.countDocuments();

        const totalInterviews = await Interview.countDocuments();


        // Recent users

        const recentUsers = await User.find()
            .select("fullname email role createdAt")
            .sort({ createdAt: -1 })
            .limit(5);


        // Recent jobs

        const recentJobs = await Job.find()
            .select("title company location createdAt")
            .sort({ createdAt: -1 })
            .limit(5);


        res.status(200).json({

            success: true,

            dashboard: {

                totalUsers,

                totalStudents,

                totalRecruiters,

                totalAdmins,

                totalJobs,

                totalApplications,

                totalResumes,

                totalInterviews,

                recentUsers,

                recentJobs

            }

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


module.exports = {

    studentDashboard,
     recruiterDashboard,
     adminDashboard

};