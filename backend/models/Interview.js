const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        resume: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Resume",
            required: true
        },

        job: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Job",
            required: true
        },

        questions: [
            {
                question: {
                    type: String,
                    required: true
                },

                answer: {
                    type: String,
                    default: ""
                },

                score: {
                    type: Number,
                    default: 0
                },

                feedback: {
                    type: String,
                    default: ""
                }
            }
        ],

        overallScore: {
            type: Number,
            default: 0
        },

        overallFeedback: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            enum: [
                "In Progress",
                "Completed"
            ],
            default: "In Progress"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Interview",
    interviewSchema
);