const express = require("express");

const router = express.Router();


const {

    generateInterview,

    submitAnswer,

    completeInterview,

    getInterviewHistory,

    getInterviewById,
    getInterviewQuestions

} = require("../controllers/interviewController");


const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");


// ================= STUDENT ROUTES =================


// Generate AI interview

router.post(

    "/generate",

    protect,

    authorize("student"),

    generateInterview

);


// Get interview history

router.get(

    "/history",

    protect,

    authorize("student"),

    getInterviewHistory

);


// Get single interview

router.get(

    "/:interviewId",

    protect,

    authorize("student"),

    getInterviewById

);


// Submit interview answer

router.post(

    "/:interviewId/questions/:questionId/answer",

    protect,

    authorize("student"),

    submitAnswer

);


// Complete interview

router.post(

    "/:interviewId/complete",

    protect,

    authorize("student"),

    completeInterview

);

// ================= GET INTERVIEW QUESTIONS =================

// Student can view interview questions

router.get(
    "/:id/questions",
    protect,
    authorize("student"),
    getInterviewQuestions
);
// ================= EXPORT ROUTER =================

module.exports = router;