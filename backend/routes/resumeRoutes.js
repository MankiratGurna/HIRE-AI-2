const express = require("express");
const router = express.Router();
const {
    uploadResume,
    getResumeHistory,
    getResumeById
} = require("../controllers/resumeController");
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// ================= UPLOAD RESUME =================
router.post(
    "/upload",
    protect,
    upload.single("resume"),
    uploadResume
);

// ================= RESUME HISTORY =================
router.get(
    "/history",
    protect,
    getResumeHistory
);

// ================= GET SINGLE RESUME =================
router.get(
    "/:id",
    protect,
    getResumeById
);

module.exports = router;