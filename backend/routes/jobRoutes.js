const express = require("express");
const router = express.Router();

const {
    getAllJobs,
    getJobById,
    getMyJobs,
    createJob,
    updateJob,
    deleteJob
} = require("../controllers/jobController");

const { applyJob } = require("../controllers/applicationController");

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");


// ===================== PUBLIC ROUTES =====================

// Get all jobs (Student)
router.get("/", getAllJobs);

// Get only logged-in recruiter's jobs
router.get(
    "/my-jobs",
    protect,
    authorize("admin", "recruiter"),
    getMyJobs
);

// Get single job by ID
router.get("/:id", getJobById);


// ===================== STUDENT ROUTES =====================

// Apply for a job
router.post(
    "/:id/apply",
    protect,
    authorize("student"),
    applyJob
);


// ===================== RECRUITER / ADMIN ROUTES =====================

// Create job
router.post(
    "/",
    protect,
    authorize("admin", "recruiter"),
    createJob
);

// Update job
router.put(
    "/:id",
    protect,
    authorize("admin", "recruiter"),
    updateJob
);

// Delete job
router.delete(
    "/:id",
    protect,
    authorize("admin", "recruiter"),
    deleteJob
);

module.exports = router;