const fs = require("fs");
const pdf = require("pdf-parse");

const Resume = require("../models/Resume");

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});


// ================= UPLOAD RESUME =================

const uploadResume = async (req, res) => {

    try {

        // Check if file uploaded
        if (!req.file) {

            return res.status(400).json({
                message: "No file uploaded"
            });

        }


        // Read uploaded PDF
        const fileBuffer = fs.readFileSync(req.file.path);


        // Extract PDF text
        const data = await pdf(fileBuffer);


        // Print resume text in terminal
        console.log("========== RESUME TEXT ==========");

        console.log(data.text);

        console.log("=================================");



        // ================= GEMINI PROMPT =================

        const prompt = `

You are an expert HR recruiter.

Analyze the following resume.

Return ONLY valid JSON in this format.

{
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

- Resume score must be between 0 and 100.
- Analyze technical skills.
- Analyze resume quality.
- Find missing important skills.
- Give resume strengths.
- Give resume weaknesses.
- Give improvement suggestions.
- Recommend suitable job roles.
- Do not use markdown.
- Return only JSON.

Resume:

${data.text}

`;



        // ================= GEMINI API =================

        const result = await ai.models.generateContent({

            model: "gemini-2.5-flash",

            contents: prompt

        });


        let analysisText = result.text;


        // Remove markdown if Gemini returns it

        analysisText = analysisText
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();


        // Convert JSON string into JavaScript object

        const analysis = JSON.parse(analysisText);



        // ================= SAVE TO DATABASE =================

        const resume = new Resume({

            user: req.user.id,

            filename: req.file.filename,

            filepath: req.file.path,

            extractedText: data.text,

            analysis: analysis,

            resumeScore: analysis.resumeScore

        });


        await resume.save();



        // ================= FORMATTED RESPONSE =================

        res.status(201).json({

            success: true,

            message: "Resume uploaded, analyzed and saved successfully.",

            resume: {

                id: resume._id,

                filename: resume.filename,

                resumeScore: resume.resumeScore,

                summary: resume.analysis?.summary || "",

                skillsFound: resume.analysis?.skillsFound || [],

                missingSkills: resume.analysis?.missingSkills || [],

                strengths: resume.analysis?.strengths || [],

                weaknesses: resume.analysis?.weaknesses || [],

                suggestions: resume.analysis?.suggestions || [],

                recommendedRoles:
                    resume.analysis?.recommendedRoles || [],

                uploadedAt: resume.createdAt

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



// ================= GET RESUME HISTORY =================

const getResumeHistory = async (req, res) => {

    try {

        // Find only logged-in user's resumes

        const resumes = await Resume.find({

            user: req.user.id

        })
        .sort({ createdAt: -1 });



        // Convert MongoDB data into frontend-friendly format

        const formattedResumes = resumes.map((resume) => {

            return {

                id: resume._id,

                filename: resume.filename,

                resumeScore: resume.resumeScore,

                summary: resume.analysis?.summary || "",

                skillsFound:
                    resume.analysis?.skillsFound || [],

                missingSkills:
                    resume.analysis?.missingSkills || [],

                strengths:
                    resume.analysis?.strengths || [],

                weaknesses:
                    resume.analysis?.weaknesses || [],

                suggestions:
                    resume.analysis?.suggestions || [],

                recommendedRoles:
                    resume.analysis?.recommendedRoles || [],

                uploadedAt: resume.createdAt

            };

        });



        res.status(200).json({

            success: true,

            count: formattedResumes.length,

            resumes: formattedResumes

        });


    } catch (error) {

        console.error(error);


        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ================= GET SINGLE RESUME =================

const getResumeById = async (req, res) => {

    try {

        const resume = await Resume.findOne({

            _id: req.params.id,

            user: req.user.id

        });


        if (!resume) {

            return res.status(404).json({

                success: false,

                message: "Resume not found"

            });

        }


        res.status(200).json({

            success: true,

            resume: {

                id: resume._id,

                filename: resume.filename,

                resumeScore: resume.resumeScore,

                summary: resume.analysis?.summary || "",

                skillsFound:
                    resume.analysis?.skillsFound || [],

                missingSkills:
                    resume.analysis?.missingSkills || [],

                strengths:
                    resume.analysis?.strengths || [],

                weaknesses:
                    resume.analysis?.weaknesses || [],

                suggestions:
                    resume.analysis?.suggestions || [],

                recommendedRoles:
                    resume.analysis?.recommendedRoles || [],

                uploadedAt: resume.createdAt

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



// ================= EXPORT CONTROLLERS =================

module.exports = {

    uploadResume,

    getResumeHistory,

     getResumeById

};