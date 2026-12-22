
const Job = require("../models/Job");

// @desc    Get all job applications
// @route   GET /api/jobs
const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch job applications",
      error: error.message
    });
  }
};

// @desc    Create a job application
// @route   POST /api/jobs
const createJob = async (req, res) => {
  try {
    const { company, position, location, status, applicationDate, jobLink, notes } = req.body;

    if (!company || !position) {
      return res.status(400).json({
        success: false,
        message: "Company name and position are required"
      });
    }

    const job = await Job.create({
      company,
      position,
      location,
      status,
      applicationDate,
      jobLink,
      notes
    });

    res.status(201).json({
      success: true,
      message: "Job application created successfully",
      data: job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create job application",
      error: error.message
    });
  }
};

// @desc    Update a job application
// @route   PUT /api/jobs/:id
const updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job application not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Job application updated successfully",
      data: job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update job application",
      error: error.message
    });
  }
};

// @desc    Delete a job application
// @route   DELETE /api/jobs/:id
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job application not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Job application deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete job application",
      error: error.message
    });
  }
};

module.exports = {
  getJobs,
  createJob,
  updateJob,
  deleteJob
};
