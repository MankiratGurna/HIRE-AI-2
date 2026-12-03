const express = require("express");
const router = express.Router();

const {

    analyzeResume,

    matchJobs,

    getRecommendedJobs

} = require("../controllers/aiController");


const protect = require("../middleware/authMiddleware");

// ================= ANALYZE RESUME =================
router.post(
    "/analyze",
    protect,
    analyzeResume
);

// ================= AI JOB MATCHING =================
router.get(
    "/match-jobs/:resumeId",
    protect,
    matchJobs
);

// ================= RECOMMENDED JOBS =================
router.get(
    "/recommended-jobs/:resumeId",
    protect,
    getRecommendedJobs
);

module.exports = router;