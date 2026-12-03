const mongoose = require("mongoose");


const jobMatchSchema = new mongoose.Schema(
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


        jobsSignature: {

            type: String,

            required: true

        },


        matches: [

            {

                job: {

                    type: mongoose.Schema.Types.ObjectId,

                    ref: "Job",

                    required: true

                },


                matchScore: {

                    type: Number,

                    required: true

                },


                matchedSkills: {

                    type: [String],

                    default: []

                },


                missingSkills: {

                    type: [String],

                    default: []

                },


                reason: {

                    type: String,

                    default: ""

                }

            }

        ]

    },

    {

        timestamps: true

    }

);


module.exports = mongoose.model(
    "JobMatch",
    jobMatchSchema
);