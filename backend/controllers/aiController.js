const { GoogleGenAI } = require("@google/genai");

const JobMatch = require("../models/JobMatch");
const Resume = require("../models/Resume");
const Job = require("../models/job");


const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});


// ================= ANALYZE RESUME =================

const analyzeResume = async (req, res) => {

    try {

        const { resumeText } = req.body;

        if (!resumeText) {

            return res.status(400).json({
                success: false,
                message: "Resume text is required"
            });

        }


        const prompt = `

You are an experienced HR Recruiter with 15+ years of experience.

Analyze the following resume carefully.

Give a professional ATS (Applicant Tracking System) analysis.

IMPORTANT:

Return ONLY valid JSON.

Do NOT use markdown.

Do NOT use **.

Do NOT add explanations outside JSON.

Return exactly in this format:

{
  "candidateName": "",
  "resumeScore": 0,
  "summary": "",
  "skillsFound": [],
  "missingSkills": [],
  "strengths": [],
  "weaknesses": [],
  "suggestions": [],
  "recommendedRoles": []
}

Rules:

- Resume score should be between 0 and 100.
- Summary should be 3-5 lines.
- List at least 8 skills found if available.
- List important missing skills.
- Give at least 5 strengths.
- Give at least 5 weaknesses.
- Give at least 7 suggestions.
- Recommend 5 suitable job roles.

Resume:

${resumeText}

`;


        const result = await ai.models.generateContent({

            model: "gemini-2.5-flash",

            contents: prompt

        });


        let text = result.text;


        text = text
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();


        const analysis = JSON.parse(text);


        res.status(200).json({

            success: true,

            analysis

        });


    } catch (error) {

        console.log(error);


        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ================= AI JOB MATCHING =================

const matchJobs = async (req, res) => {

    try {

        const resumeId = req.params.resumeId;


        // ================= FIND RESUME =================

        const resume = await Resume.findOne({

            _id: resumeId,

            user: req.user.id

        });


        if (!resume) {

            return res.status(404).json({

                success: false,

                message: "Resume not found"

            });

        }


        // ================= GET CURRENT JOBS =================

        const jobs = await Job.find()
            .sort({ updatedAt: -1 });


        if (jobs.length === 0) {

            return res.status(404).json({

                success: false,

                message: "No jobs available"

            });

        }


        // ================= CREATE JOBS SIGNATURE =================

        const latestJobUpdate = jobs[0].updatedAt
            ? jobs[0].updatedAt.getTime()
            : 0;


        const jobsSignature =
            `${jobs.length}-${latestJobUpdate}`;


        // ================= FIND SAVED JOB MATCH =================

        const savedJobMatch = await JobMatch.findOne({

            user: req.user.id,

            resume: resumeId

        })
        .populate("matches.job");


        // ================= RETURN VALID SAVED MATCH =================

        if (
            savedJobMatch &&
            savedJobMatch.jobsSignature === jobsSignature
        ) {

            const matchedJobs = savedJobMatch.matches

                .filter((match) => match.job)

                .map((match) => {

                    return {

                        jobId: match.job._id,

                        title: match.job.title,

                        company: match.job.company,

                        location: match.job.location,

                        salary: match.job.salary,

                        jobType: match.job.jobType,

                        experience: match.job.experience,

                        matchScore: match.matchScore,

                        matchedSkills:
                            match.matchedSkills || [],

                        missingSkills:
                            match.missingSkills || [],

                        reason:
                            match.reason || ""

                    };

                })

                .sort(
                    (a, b) =>
                        b.matchScore - a.matchScore
                );


            return res.status(200).json({

                success: true,

                source: "saved",

                resumeId: resume._id,

                totalJobs: matchedJobs.length,

                matchedJobs

            });

        }


        // ================= PREPARE JOB DATA =================

        const jobData = jobs.map((job) => {

            return {

                jobId: job._id.toString(),

                title: job.title,

                company: job.company,

                location: job.location,

                description: job.description,

                jobType: job.jobType,

                experience: job.experience

            };

        });


        // ================= GEMINI PROMPT =================

        const prompt = `

You are an expert AI job matching system.

Compare the candidate resume with the available jobs.

Calculate how suitable the candidate is for every job.

IMPORTANT:

Return ONLY valid JSON.

Do NOT use markdown.

Do NOT add explanations outside JSON.

Return exactly in this format:

{
    "matches": [
        {
            "jobId": "",
            "matchScore": 0,
            "matchedSkills": [],
            "missingSkills": [],
            "reason": ""
        }
    ]
}

Rules:

- Match score must be between 0 and 100.
- Analyze technical skills.
- Analyze candidate experience.
- Analyze job requirements.
- Find matched skills.
- Find missing skills.
- Give a short matching reason.
- Return every provided job.
- Keep the exact jobId provided.
- Sort jobs from highest matchScore to lowest matchScore.

Candidate Resume:

${resume.extractedText}


Candidate Skills:

${JSON.stringify(
    resume.analysis?.skillsFound || []
)}


Available Jobs:

${JSON.stringify(jobData)}

`;


        // ================= GEMINI API =================

        const result = await ai.models.generateContent({

            model: "gemini-2.5-flash",

            contents: prompt

        });


        let text = result.text;


        text = text
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();


        const matchingResult = JSON.parse(text);


        // ================= PREPARE DATABASE MATCHES =================

        const matchesForDatabase =
            matchingResult.matches.map((match) => {

                    const job = jobs.find(

                        (job) =>
                            job._id.toString() ===
                            match.jobId

                    );


                    if (!job) {

                        return null;

                    }


                    return {

                        job: job._id,

                        matchScore:
                            match.matchScore,

                        matchedSkills:
                            match.matchedSkills || [],

                        missingSkills:
                            match.missingSkills || [],

                        reason:
                            match.reason || ""

                    };

                })

                .filter(
                    (match) =>
                        match !== null
                );


        // ================= SAVE OR UPDATE JOB MATCH =================

        const jobMatch = await JobMatch.findOneAndUpdate(

            {

                user: req.user.id,

                resume: resume._id

            },

            {

                user: req.user.id,

                resume: resume._id,

                jobsSignature,

                matches: matchesForDatabase

            },

            {

                new: true,

                upsert: true

            }

        );


        // ================= FORMAT RESPONSE =================

        const matchedJobs = matchesForDatabase

            .map((match) => {

                const job = jobs.find(

                    (job) =>
                        job._id.toString() ===
                        match.job.toString()

                );


                return {

                    jobId: job._id,

                    title: job.title,

                    company: job.company,

                    location: job.location,

                    salary: job.salary,

                    jobType: job.jobType,

                    experience: job.experience,

                    matchScore:
                        match.matchScore,

                    matchedSkills:
                        match.matchedSkills,

                    missingSkills:
                        match.missingSkills,

                    reason:
                        match.reason

                };

            })

            .sort(
                (a, b) =>
                    b.matchScore - a.matchScore
            );


        // ================= RESPONSE =================

        res.status(200).json({

            success: true,

            source: savedJobMatch
                ? "refreshed"
                : "ai",

            resumeId: resume._id,

            totalJobs: matchedJobs.length,

            matchedJobs

        });


    } catch (error) {

        console.log(error);


        if (
            error.message?.includes("503") ||
            error.message?.includes("UNAVAILABLE")
        ) {

            return res.status(503).json({

                success: false,

                message:
                    "AI service is temporarily busy. Please try again later."

            });

        }


        res.status(500).json({

            success: false,

            message:
                "Job matching failed. Please try again."

        });

    }

};

// ================= GET RECOMMENDED JOBS =================

const getRecommendedJobs = async (req, res) => {

    try {

        const resumeId = req.params.resumeId;


        // Find resume of logged-in user

        const resume = await Resume.findOne({

            _id: resumeId,

            user: req.user.id

        });


        if (!resume) {

            return res.status(404).json({

                success: false,

                message: "Resume not found"

            });

        }


        // Find saved AI job matches

        const jobMatch = await JobMatch.findOne({

            user: req.user.id,

            resume: resumeId

        })
        .populate("matches.job");


        if (!jobMatch) {

            return res.status(404).json({

                success: false,

                message:
                    "Job matching not found. Run AI job matching first."

            });

        }


        // Get only strong job matches

        const recommendedJobs = jobMatch.matches

            .filter((match) => {

                return (
                    match.job &&
                    match.matchScore >= 70
                );

            })

            .map((match) => {

                return {

                    jobId: match.job._id,

                    title: match.job.title,

                    company: match.job.company,

                    location: match.job.location,

                    salary: match.job.salary,

                    jobType: match.job.jobType,

                    experience: match.job.experience,

                    matchScore: match.matchScore,

                    matchedSkills:
                        match.matchedSkills || [],

                    missingSkills:
                        match.missingSkills || [],

                    reason:
                        match.reason || ""

                };

            })

            .sort(
                (a, b) =>
                    b.matchScore - a.matchScore
            );


        res.status(200).json({

            success: true,

            resumeId: resume._id,

            minimumMatchScore: 70,

            totalRecommendedJobs:
                recommendedJobs.length,

            recommendedJobs

        });


    } catch (error) {

        console.log(error);


        res.status(500).json({

            success: false,

            message:
                "Failed to get recommended jobs."

        });

    }

};
       


// ================= EXPORT CONTROLLERS =================

module.exports = {

    analyzeResume,

    matchJobs,

    getRecommendedJobs

};