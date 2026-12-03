const express = require("express");
const router = express.Router();

const {

    applyJob,

    getApplications,

    getMyApplications,

    updateApplicationStatus,

    getApplicantDetails

} = require("../controllers/applicationController");

const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");

// ================= STUDENT ROUTES =================

// Student can apply for a job

router.post(

    "/:id/apply",

    protect,

    authorize("student"),

    applyJob

);


// Student can view own applications

router.get(

    "/my-applications",

    protect,

    authorize("student"),

    getMyApplications

);



// ================= RECRUITER / ADMIN ROUTES =================

// Recruiter or Admin can view applications
router.get(

    "/",

    protect,

    authorize("recruiter", "admin"),

    getApplications

);

// Recruiter or Admin can view complete applicant details

router.get(

    "/:id/details",

    protect,

    authorize("recruiter", "admin"),

    getApplicantDetails

);

// Recruiter or Admin can update application status

router.put(

    "/:id/status",

    protect,

    authorize("recruiter", "admin"),

    updateApplicationStatus

);



module.exports = router;