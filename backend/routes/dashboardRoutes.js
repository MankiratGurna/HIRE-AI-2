const express = require("express");
const router = express.Router();
const {
    studentDashboard,
    recruiterDashboard,
    adminDashboard
} = require("../controllers/dashboardController");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

// ================= STUDENT DASHBOARD =================
router.get(
    "/student",
    protect,
    authorize("student"),
    studentDashboard
);
// ================= RECRUITER DASHBOARD =================
router.get(
    "/recruiter",
    protect,
    authorize("recruiter"),
    recruiterDashboard
);
// ================= ADMIN DASHBOARD =================

router.get(
    "/admin",
    protect,
    authorize("admin"),
    adminDashboard
);

module.exports = router;