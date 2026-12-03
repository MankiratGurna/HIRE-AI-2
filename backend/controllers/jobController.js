const Job = require("../models/job");

// ================= GET ALL JOBS =================
const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find();

        res.status(200).json(jobs);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// ================= GET JOB BY ID =================
const getJobById = async (req, res) => {
    try {

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.status(200).json(job);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ================= CREATE JOB =================
const createJob = async (req, res) => {
    try {

        const job = new Job({
            title: req.body.title,
            company: req.body.company,
            location: req.body.location,
            salary: req.body.salary,
            description: req.body.description,
            jobType: req.body.jobType,
            experience: req.body.experience,

            // Logged-in user ID
            createdBy: req.user.id
        });

        await job.save();

        res.status(201).json({
            message: "Job Created Successfully",
            job
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// ================= UPDATE JOB =================
const updateJob = async (req, res) => {
    try {

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        // Only creator or admin can update
        if (
            job.createdBy.toString() !== req.user.id &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                message: "Access Denied"
            });
        }

        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            message: "Job Updated Successfully",
            updatedJob
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// ================= DELETE JOB =================
const deleteJob = async (req, res) => {
    try {

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        // Only creator or admin can delete
        if (
            job.createdBy.toString() !== req.user.id &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                message: "Access Denied"
            });
        }

        await Job.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Job Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      createdBy: req.user.id,
    });

    res.status(200).json({
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



module.exports = {
    getAllJobs,
    getJobById,
    getMyJobs,
    createJob,
    updateJob,
    deleteJob
};