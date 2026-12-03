const Application = require("../models/Application");
const Resume = require("../models/Resume");
const JobMatch = require("../models/JobMatch");
const Interview = require("../models/Interview");
const Job = require("../models/job");


// ================= APPLY FOR A JOB =================

const applyJob = async (req, res) => {

    try {

        // Find selected job

        const job = await Job.findById(req.params.id);


        if (!job) {

            return res.status(404).json({

                success: false,

                message: "Job not found"

            });

        }


        // Check if student already applied

        const existingApplication = await Application.findOne({

            job: req.params.id,

            applicant: req.user.id

        });


        if (existingApplication) {

            return res.status(400).json({

                success: false,

                message: "You have already applied for this job."

            });

        }


        // Create new application

        const application = new Application({

            job: req.params.id,

            applicant: req.user.id

        });


        // Save application

        await application.save();


        // Send response

        res.status(201).json({

            success: true,

            message: "Application submitted successfully.",

            application: {

                id: application._id,

                jobId: application.job,

                applicantId: application.applicant,

                status: application.status,

                appliedAt: application.createdAt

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



// ================= GET MY APPLICATIONS =================

const getMyApplications = async (req, res) => {

    try {

        // Find only logged-in student's applications

        const applications = await Application.find({

            applicant: req.user.id

        })

        .populate({

            path: "job",

            select:
                "title company location salary description jobType experience"

        })

        .sort({

            createdAt: -1

        });


        // Frontend friendly format

        const formattedApplications = applications.map((application) => {

            return {

                id: application._id,

                status: application.status,

                appliedAt: application.createdAt,

                job: application.job
                    ? {

                        id: application.job._id,

                        title: application.job.title,

                        company: application.job.company,

                        location: application.job.location,

                        salary: application.job.salary,

                        description: application.job.description,

                        jobType: application.job.jobType,

                        experience: application.job.experience

                    }
                    : null

            };

        });


        res.status(200).json({

            success: true,

            count: formattedApplications.length,

            applications: formattedApplications

        });


    } catch (error) {

        console.error(error);


        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};



// ================= GET ALL APPLICATIONS =================

// ================= GET ALL APPLICATIONS =================

const getApplications = async (req, res) => {

    try {

        let applications;


        // ================= RECRUITER =================

        if (req.user.role === "recruiter") {

            // Find jobs created by logged-in recruiter

            const recruiterJobs = await Job.find({

                createdBy: req.user.id

            }).select("_id");


            // Get only job IDs

            const jobIds = recruiterJobs.map((job) => {

                return job._id;

            });


            // Find applications for recruiter's jobs

            applications = await Application.find({

                job: {

                    $in: jobIds

                }

            })

            .populate({

                path: "job",

                select:
                    "title company location salary jobType experience"

            })

            .populate({

                path: "applicant",

                select: "fullname email role"

            })

            .sort({

                createdAt: -1

            });

        }


        // ================= ADMIN =================

        else if (req.user.role === "admin") {

            // Admin can see all applications

            applications = await Application.find()

            .populate({

                path: "job",

                select:
                    "title company location salary jobType experience"

            })

            .populate({

                path: "applicant",

                select: "fullname email role"

            })

            .sort({

                createdAt: -1

            });

        }


        // ================= FORMAT APPLICATIONS =================

        const formattedApplications = applications.map(

            (application) => {

                return {

                    id: application._id,

                    status: application.status,

                    appliedAt: application.createdAt,

                    updatedAt: application.updatedAt,


                    applicant: application.applicant
                        ? {

                            id:
                                application.applicant._id,

                            fullname:
                                application.applicant.fullname,

                            email:
                                application.applicant.email

                        }
                        : null,


                    job: application.job
                        ? {

                            id:
                                application.job._id,

                            title:
                                application.job.title,

                            company:
                                application.job.company,

                            location:
                                application.job.location,

                            salary:
                                application.job.salary,

                            jobType:
                                application.job.jobType,

                            experience:
                                application.job.experience

                        }
                        : null

                };

            }

        );


        // ================= RESPONSE =================

        res.status(200).json({

            success: true,

            count: formattedApplications.length,

            applications: formattedApplications

        });


    } catch (error) {

        console.error(error);


        res.status(500).json({

            success: false,

            message:
                "Failed to fetch applications."

        });

    }

};



// ================= UPDATE APPLICATION STATUS =================

// ================= UPDATE APPLICATION STATUS =================

const updateApplicationStatus = async (req, res) => {

    try {

        // Get new status from request body

        const { status } = req.body;


        // ================= ALLOWED STATUSES =================

        const allowedStatuses = [

            "Applied",

            "Reviewed",

            "Interview",

            "Rejected",

            "Selected"

        ];


        // Check valid status

        if (!allowedStatuses.includes(status)) {

            return res.status(400).json({

                success: false,

                message: "Invalid application status"

            });

        }


        // ================= FIND APPLICATION =================

        const application = await Application.findById(

            req.params.id

        );


        // Check application exists

        if (!application) {

            return res.status(404).json({

                success: false,

                message: "Application not found"

            });

        }


        // ================= FIND JOB =================

        const job = await Job.findById(

            application.job

        );


        // Check job exists

        if (!job) {

            return res.status(404).json({

                success: false,

                message: "Job not found"

            });

        }


        // ================= OWNERSHIP SECURITY CHECK =================

        if (

    req.user.role === "recruiter" &&

    job.createdBy.toString() !==
    req.user.id.toString()

) {

    return res.status(403).json({

        success: false,

        message:
            "You are not allowed to update this application"

    });

}


        // ================= STATUS TRANSITION RULES =================

        const statusTransitions = {

            Applied: [

                "Reviewed",

                "Rejected"

            ],


            Reviewed: [

                "Interview",

                "Rejected"

            ],


            Interview: [

                "Selected",

                "Rejected"

            ],


            Selected: [],


            Rejected: []

        };


        // Get current status

        const currentStatus = application.status;


        // Check valid status transition

        if (

            !statusTransitions[currentStatus].includes(status)

        ) {

            return res.status(400).json({

                success: false,

                message:
                    `Cannot change application status from ${currentStatus} to ${status}`

            });

        }


        // ================= INTERVIEW COMPLETION CHECK =================

        if (status === "Selected") {

            // Find completed interview

            const interview = await Interview.findOne({

                user: application.applicant,

                job: application.job,

                status: "Completed"

            });


            // Check candidate completed interview

            if (!interview) {

                return res.status(400).json({

                    success: false,

                    message:
                        "Candidate must complete the interview before selection."

                });

            }

        }


        // ================= UPDATE APPLICATION =================

        application.status = status;


        // Save updated application

        await application.save();


        // ================= RESPONSE =================

        res.status(200).json({

            success: true,

            message:
                "Application status updated successfully.",

            application: {

                id: application._id,

                jobId: application.job,

                applicantId: application.applicant,

                status: application.status,

                updatedAt: application.updatedAt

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

// ================= GET APPLICANT DETAILS =================

const getApplicantDetails = async (req, res) => {

    try {

        // Get application ID from URL

        const applicationId = req.params.id;


        // Find application

        const application = await Application.findById(

            applicationId

        )

        .populate(

            "applicant",

            "fullname email"

        )

        .populate(

            "job"

        );


        // Check application exists

        if (!application) {

            return res.status(404).json({

                success: false,

                message: "Application not found"

            });

        }

        // ================= RECRUITER OWNERSHIP CHECK =================

if (

    req.user.role === "recruiter" &&

    application.job.createdBy.toString() !==
    req.user.id.toString()

) {

    return res.status(403).json({

        success: false,

        message:
            "You are not allowed to view this applicant."

    });

}

        // ================= FIND RESUME =================


        // Find latest resume of applicant

        const resume = await Resume.findOne({

            user: application.applicant._id

        })

        .sort({

            createdAt: -1

        });


        // ================= FIND JOB MATCH =================


        let jobMatchData = null;


        if (resume) {

            // Find job matching result

            const jobMatch = await JobMatch.findOne({

                user: application.applicant._id,

                resume: resume._id

            });


            if (jobMatch) {

                // Find applied job inside matches array

                const match = jobMatch.matches.find(

                    (match) => {

                        return (

                            match.job.toString() ===

                            application.job._id.toString()

                        );

                    }

                );


                if (match) {

                    jobMatchData = {

                        matchScore:
                            match.matchScore,

                        matchedSkills:
                            match.matchedSkills || [],

                        missingSkills:
                            match.missingSkills || [],

                        reason:
                            match.reason || ""

                    };

                }

            }

        }


        // ================= FIND INTERVIEW =================


        const interview = await Interview.findOne({

            user: application.applicant._id,

            job: application.job._id

        })

        .sort({

            createdAt: -1

        });


        // ================= RESPONSE =================


        res.status(200).json({

            success: true,


            candidate: {

                id:
                    application.applicant._id,

                fullname:
                    application.applicant.fullname,

                email:
                    application.applicant.email

            },


            job: {

                id:
                    application.job._id,

                title:
                    application.job.title,

                company:
                    application.job.company,

                location:
                    application.job.location,

                salary:
                    application.job.salary,

                jobType:
                    application.job.jobType,

                experience:
                    application.job.experience

            },


            resume: resume
                ? {

                    id:
                        resume._id,

                    filename:
                        resume.filename,

                    resumeScore:
                        resume.resumeScore,

                    summary:
                        resume.analysis?.summary || "",

                    skillsFound:
                        resume.analysis?.skillsFound || [],

                    missingSkills:
                        resume.analysis?.missingSkills || [],

                    strengths:
                        resume.analysis?.strengths || [],

                    weaknesses:
                        resume.analysis?.weaknesses || []

                }
                : null,


            jobMatch: jobMatchData,


            interview: interview
                ? {

                    id:
                        interview._id,

                    status:
                        interview.status,

                    overallScore:
                        interview.overallScore,

                    overallFeedback:
                        interview.overallFeedback

                }
                : null,


            application: {

                id:
                    application._id,

                status:
                    application.status,

                appliedAt:
                    application.createdAt

            }

        });


    } catch (error) {

        console.error(error);


        res.status(500).json({

            success: false,

            message:
                "Failed to fetch applicant details."

        });

    }

};


// ================= EXPORT CONTROLLERS =================

module.exports = {

    applyJob,

    getApplications,

    getMyApplications,

    updateApplicationStatus,
    getApplicantDetails

};