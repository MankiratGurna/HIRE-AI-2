const { GoogleGenAI } = require("@google/genai");
const Application = require("../models/Application");
const Interview = require("../models/Interview");
const Resume = require("../models/Resume");
const Job = require("../models/job");


const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});


// ================= GENERATE INTERVIEW =================

const generateInterview = async (req, res) => {

    try {

        // Get resumeId and jobId from request body

        const {
            resumeId,
            jobId
        } = req.body;


        // Check required data

        if (!resumeId || !jobId) {

            return res.status(400).json({

                success: false,

                message: "Resume ID and Job ID are required"

            });

        }


        // Find logged-in user's resume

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


        // Find selected job

        const job = await Job.findById(jobId);


        if (!job) {

            return res.status(404).json({

                success: false,

                message: "Job not found"

            });

        }


// ================= CHECK APPLICATION =================

// Find student's application for this job

const application = await Application.findOne({

    applicant: req.user.id,

    job: jobId

});


// Check student applied for this job

if (!application) {

    return res.status(404).json({

        success: false,

        message:
            "You have not applied for this job."

    });

}


// ================= CHECK APPLICATION STATUS =================

// Student can generate interview only when recruiter
// moves application to Interview status

if (application.status !== "Interview") {

    return res.status(403).json({

        success: false,

        message:
            "Interview is not available yet. Recruiter must move your application to Interview stage."

    });

}



// ================= CHECK EXISTING INTERVIEW =================

// Find existing interview for same user, resume and job

const existingInterview = await Interview.findOne({

    user: req.user.id,

    resume: resumeId,

    job: jobId

});


// If interview already exists

if (existingInterview) {

    return res.status(200).json({

        success: true,

        message: "Interview already exists.",

        interview: {

            id: existingInterview._id,

            resumeId: existingInterview.resume,

            jobId: existingInterview.job,

            status: existingInterview.status,

            createdAt: existingInterview.createdAt

        }

    });

}


        // ================= GEMINI PROMPT =================

        const prompt = `

You are an experienced technical interviewer.

Generate interview questions for a candidate.

Analyze the candidate resume and selected job.

The questions should test whether the candidate is suitable for the job.

IMPORTANT:

Return ONLY valid JSON.

Do NOT use markdown.

Do NOT use explanations outside JSON.

Return exactly in this format:

{
    "questions": [
        {
            "question": ""
        }
    ]
}

Rules:

- Generate exactly 10 interview questions.
- Questions must be suitable for the selected job.
- Use candidate resume skills.
- Include technical questions.
- Include project-based questions.
- Include problem-solving questions.
- Include one behavioral question.
- Questions should be suitable for candidate experience level.
- Do not provide answers.
- Return only JSON.


Candidate Resume:

${resume.extractedText}


Candidate Skills:

${JSON.stringify(resume.analysis?.skillsFound || [])}


Selected Job:

Title: ${job.title}

Company: ${job.company}

Location: ${job.location}

Job Type: ${job.jobType}

Experience: ${job.experience}

Description:

${job.description}

`;


        // ================= GEMINI API =================

        const result = await ai.models.generateContent({

            model: "gemini-2.5-flash",

            contents: prompt

        });


        let text = result.text;


        // Remove markdown if Gemini adds it

        text = text
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();


        // Convert JSON string into JavaScript object

        const interviewData = JSON.parse(text);


        // Check AI response

        if (
            !interviewData.questions ||
            !Array.isArray(interviewData.questions)
        ) {

            return res.status(500).json({

                success: false,

                message: "Invalid interview questions generated"

            });

        }


        // ================= FORMAT QUESTIONS =================

        const questions = interviewData.questions.map((item) => {

            return {

                question: item.question,

                answer: "",

                score: 0,

                feedback: ""

            };

        });


        // ================= SAVE INTERVIEW =================

        const interview = new Interview({

            user: req.user.id,

            resume: resume._id,

            job: job._id,

            questions: questions,

            status: "In Progress"

        });


        await interview.save();


        // ================= RESPONSE =================

        res.status(201).json({

            success: true,

            message: "AI interview generated successfully.",

            interview: {

                id: interview._id,

                resumeId: interview.resume,

                jobId: interview.job,

                status: interview.status,

                questions: interview.questions.map((item) => {

                    return {

                        id: item._id,

                        question: item.question

                    };

                }),

                createdAt: interview.createdAt

            }

        });


    } 
    catch (error) {
    console.error("===== INTERVIEW ERROR =====");
    console.error(error);

    res.status(500).json({
        success: false,
        message: error.message,
    });
}

};

// ================= SUBMIT INTERVIEW ANSWER =================

const submitAnswer = async (req, res) => {

    try {

        // Get interview ID and question ID from URL

        const {
            interviewId,
            questionId
        } = req.params;


        // Get student answer from body

        const {
            answer
        } = req.body;


        // Check answer

        if (!answer || !answer.trim()) {

            return res.status(400).json({

                success: false,

                message: "Answer is required"

            });

        }


        // Find logged-in student's interview

        const interview = await Interview.findOne({

            _id: interviewId,

            user: req.user.id

        }).populate("job");


        // Check interview

        if (!interview) {

            return res.status(404).json({

                success: false,

                message: "Interview not found"

            });

        }


        // Check interview status

        if (interview.status === "Completed") {

            return res.status(400).json({

                success: false,

                message: "Interview already completed"

            });

        }


        // Find selected question

        const question = interview.questions.id(questionId);


        if (!question) {

            return res.status(404).json({

                success: false,

                message: "Question not found"

            });

        }


        // Check if question already answered

        if (question.answer) {

            return res.status(400).json({

                success: false,

                message: "Question already answered"

            });

        }


        // ================= GEMINI PROMPT =================

        const prompt = `

You are an experienced technical interviewer.

Evaluate the candidate's interview answer.

Analyze whether the answer is technically correct,
clear and relevant to the interview question.

IMPORTANT:

Return ONLY valid JSON.

Do NOT use markdown.

Do NOT add explanations outside JSON.

Return exactly in this format:

{
    "score": 0,
    "feedback": ""
}

Rules:

- Score must be between 0 and 10.
- Evaluate technical correctness.
- Evaluate clarity.
- Evaluate relevance.
- Consider candidate experience level.
- Give short professional feedback.
- Mention what was good.
- Mention what should be improved.


Job Title:

${interview.job.title}


Job Description:

${interview.job.description}


Interview Question:

${question.question}


Candidate Answer:

${answer}

`;


        // ================= GEMINI API =================

        const result = await ai.models.generateContent({

            model: "gemini-2.5-flash",

            contents: prompt

        });


        let text = result.text;


        // Remove markdown

        text = text
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();


        // Convert AI response into JavaScript object

        const evaluation = JSON.parse(text);


        // ================= VALIDATE AI RESPONSE =================

        let score = Number(evaluation.score);


        if (isNaN(score)) {

            score = 0;

        }


        score = Math.max(
            0,
            Math.min(10, score)
        );


        const feedback = evaluation.feedback || "";


        // ================= SAVE ANSWER =================

        question.answer = answer.trim();

        question.score = score;

        question.feedback = feedback;


        await interview.save();


        // ================= RESPONSE =================

        res.status(200).json({

            success: true,

            message: "Answer evaluated successfully.",

            evaluation: {

                questionId: question._id,

                question: question.question,

                answer: question.answer,

                score: question.score,

                feedback: question.feedback

            }

        });


    } catch (error) {

        console.error(error);


        res.status(500).json({

            success: false,

            message: "Answer evaluation failed. Please try again."

        });

    }

};


// ================= COMPLETE INTERVIEW =================

const completeInterview = async (req, res) => {

    try {

        // Get interview ID from URL
        const interviewId = req.params.interviewId;


        // Find interview of logged-in user
        const interview = await Interview.findOne({

            _id: interviewId,

            user: req.user.id

        });


        // Check if interview exists
        if (!interview) {

            return res.status(404).json({

                success: false,

                message: "Interview not found"

            });

        }


        // Check if interview is already completed
        if (interview.status === "Completed") {

            return res.status(400).json({

                success: false,

                message: "Interview already completed"

            });

        }


        // Find unanswered questions
        const unansweredQuestions = interview.questions.filter(

            (question) => {

                return !question.answer ||
                    question.answer.trim() === "";

            }

        );


        // Check if all questions are answered
        if (unansweredQuestions.length > 0) {

            return res.status(400).json({

                success: false,

                message:
                    "Please answer all interview questions first.",

                unansweredQuestions:
                    unansweredQuestions.length

            });

        }


        // ================= CALCULATE SCORE =================


        // Add score of all questions
        const totalScore = interview.questions.reduce(

            (total, question) => {

                return total + question.score;

            },

            0

        );


        // Maximum possible score
        const maximumScore =
            interview.questions.length * 10;


        // Convert score into percentage
        const overallScore = Math.round(

            (totalScore / maximumScore) * 100

        );


        // ================= PREPARE INTERVIEW DATA =================


        const interviewData = interview.questions.map(

            (question) => {

                return {

                    question: question.question,

                    answer: question.answer,

                    score: question.score,

                    feedback: question.feedback

                };

            }

        );


        // ================= GEMINI PROMPT =================


        const prompt = `

You are an experienced technical interviewer.

Analyze the complete interview performance of the candidate.

Interview Data:

${JSON.stringify(interviewData)}

Overall Score:

${overallScore}/100


Give professional final interview feedback.


IMPORTANT:

Return ONLY valid JSON.

Do NOT use markdown.

Do NOT use **.

Do NOT add explanations outside JSON.


Return exactly in this format:

{
    "finalFeedback": ""
}


Rules:

- Analyze overall technical performance.
- Mention candidate strengths.
- Mention weak areas.
- Mention important skills to improve.
- Give practical improvement advice.
- Keep feedback professional.
- Write feedback in 5-8 sentences.

`;


        // ================= GEMINI API =================


        const result = await ai.models.generateContent({

            model: "gemini-2.5-flash",

            contents: prompt

        });


        // Get Gemini response
        let text = result.text;


        // Remove markdown if Gemini adds it
        text = text

            .replace(/```json/g, "")

            .replace(/```/g, "")

            .trim();


        // Convert JSON string into JavaScript object
        const finalResult = JSON.parse(text);


        // ================= UPDATE INTERVIEW =================


        // Save overall score
        interview.overallScore = overallScore;


        // Save overall feedback
        interview.overallFeedback =

            finalResult.finalFeedback || "";


        // Change status
        interview.status = "Completed";


        // Save updated interview
        await interview.save();


        // ================= RESPONSE =================


        res.status(200).json({

            success: true,

            message:
                "Interview completed successfully.",

            result: {

                interviewId: interview._id,

                overallScore:
                    interview.overallScore,

                overallFeedback:
                    interview.overallFeedback,

                status:
                    interview.status

            }

        });


    } catch (error) {

        console.error(error);


        res.status(500).json({

            success: false,

            message:
                "Interview completion failed. Please try again."

        });

    }

};


// ================= GET INTERVIEW HISTORY =================

const getInterviewHistory = async (req, res) => {

    try {

        // Find interviews of logged-in student

        const interviews = await Interview.find({

            user: req.user.id

        })

        .populate({

            path: "job",

            select:
                "title company location jobType experience"

        })

        .populate({

            path: "resume",

            select: "filename resumeScore"

        })

        .sort({

            createdAt: -1

        });


        // Convert data into frontend-friendly format

        const formattedInterviews = interviews.map(

            (interview) => {

                // Count answered questions

                const answeredQuestions =
                    interview.questions.filter(

                        (question) => {

                            return (
                                question.answer &&
                                question.answer.trim() !== ""
                            );

                        }

                    ).length;


                return {

                    id: interview._id,

                    status: interview.status,

                    overallScore:
                        interview.overallScore,

                    overallFeedback:
                        interview.overallFeedback,

                    totalQuestions:
                        interview.questions.length,

                    answeredQuestions:
                        answeredQuestions,

                    job: interview.job
                        ? {

                            id:
                                interview.job._id,

                            title:
                                interview.job.title,

                            company:
                                interview.job.company,

                            location:
                                interview.job.location,

                            jobType:
                                interview.job.jobType,

                            experience:
                                interview.job.experience

                        }
                        : null,

                    resume: interview.resume
                        ? {

                            id:
                                interview.resume._id,

                            filename:
                                interview.resume.filename,

                            resumeScore:
                                interview.resume.resumeScore

                        }
                        : null,

                    createdAt:
                        interview.createdAt,

                    updatedAt:
                        interview.updatedAt

                };

            }

        );


        // ================= RESPONSE =================

        res.status(200).json({

            success: true,

            count: formattedInterviews.length,

            interviews: formattedInterviews

        });


    } catch (error) {

        console.error(error);


        res.status(500).json({

            success: false,

            message:
                "Failed to fetch interview history."

        });

    }

};

// ================= GET SINGLE INTERVIEW =================

const getInterviewById = async (req, res) => {

    try {

        const interviewId = req.params.interviewId;


        // Find interview of logged-in user

        const interview = await Interview.findOne({

            _id: interviewId,

            user: req.user.id

        })

        .populate({

            path: "job",

            select:
                "title company location salary jobType experience description"

        })

        .populate({

            path: "resume",

            select:
                "filename resumeScore"

        });


        // Check interview exists

        if (!interview) {

            return res.status(404).json({

                success: false,

                message: "Interview not found"

            });

        }


        // Format questions for frontend

        const formattedQuestions = interview.questions.map(

            (question, index) => {

                return {

                    id: question._id,

                    questionNumber: index + 1,

                    question: question.question,

                    answer: question.answer,

                    score: question.score,

                    feedback: question.feedback

                };

            }

        );


        // Count answered questions

        const answeredQuestions = interview.questions.filter(

            (question) => {

                return (
                    question.answer &&
                    question.answer.trim() !== ""
                );

            }

        ).length;


        // ================= RESPONSE =================

        res.status(200).json({

            success: true,

            interview: {

                id: interview._id,

                status: interview.status,

                overallScore:
                    interview.overallScore,

                overallFeedback:
                    interview.overallFeedback,

                totalQuestions:
                    interview.questions.length,

                answeredQuestions:
                    answeredQuestions,

                job: interview.job
                    ? {

                        id: interview.job._id,

                        title: interview.job.title,

                        company: interview.job.company,

                        location: interview.job.location,

                        salary: interview.job.salary,

                        jobType: interview.job.jobType,

                        experience: interview.job.experience,

                        description: interview.job.description

                    }
                    : null,

                resume: interview.resume
                    ? {

                        id: interview.resume._id,

                        filename: interview.resume.filename,

                        resumeScore: interview.resume.resumeScore

                    }
                    : null,

                questions: formattedQuestions,

                createdAt: interview.createdAt,

                updatedAt: interview.updatedAt

            }

        });


    } catch (error) {

        console.error(error);


        res.status(500).json({

            success: false,

            message:
                "Failed to fetch interview details."

        });

    }

};


// ================= GET INTERVIEW QUESTIONS =================

const getInterviewQuestions = async (req, res) => {

    try {

        // Find interview

        const interview = await Interview.findById(
            req.params.id
        );


        // Check interview exists

        if (!interview) {

            return res.status(404).json({

                success: false,

                message: "Interview not found"

            });

        }


        // Check interview belongs to logged-in student

        if (
            interview.user.toString() !==
            req.user.id.toString()
        ) {

            return res.status(403).json({

                success: false,

                message:
                    "You are not allowed to view this interview"

            });

        }


        // Format questions

        const questions = interview.questions.map(
            (question) => {

                return {

                    questionId: question._id,

                    question: question.question,

                    answered:
                        question.answer !== ""

                };

            }
        );


        // Send response

        res.status(200).json({

            success: true,

            interviewId: interview._id,

            status: interview.status,

            totalQuestions:
                interview.questions.length,

            questions: questions

        });


    } catch (error) {

        console.error(error);


        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ================= EXPORT CONTROLLERS =================

module.exports = {

    generateInterview,
    submitAnswer,
    completeInterview,
    getInterviewHistory,
    getInterviewById,
    getInterviewQuestions

};