require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

const PORT = process.env.PORT || 5000;


// ================= DATABASE CONNECTION =================

const connectDB = require("./config/db");

connectDB();


// ================= MIDDLEWARE =================

app.use(cors());

app.use(express.json());


// ================= ROUTES =================

const userRoutes = require("./routes/userRoutes");

const jobRoutes = require("./routes/jobRoutes");

const applicationRoutes = require("./routes/applicationRoutes");

const resumeRoutes = require("./routes/resumeRoutes");

const aiRoutes = require("./routes/aiRoutes");

const interviewRoutes = require("./routes/interviewRoutes");

// NEW
const dashboardRoutes = require("./routes/dashboardRoutes");


// ================= USE ROUTES =================

app.use("/api/users", userRoutes);

app.use("/api/jobs", jobRoutes);

app.use("/api/applications", applicationRoutes);

app.use("/api/resume", resumeRoutes);

app.use("/api/ai", aiRoutes);

app.use("/api/interviews", interviewRoutes);

// NEW
app.use("/api/dashboard", dashboardRoutes);


// ================= HOME ROUTE =================

app.get("/", (req, res) => {

    res.send("🚀 HireAI Backend is Running...");

});


// ================= START SERVER =================

app.listen(PORT, () => {

    console.log(`Server is running on port ${PORT}`);

});