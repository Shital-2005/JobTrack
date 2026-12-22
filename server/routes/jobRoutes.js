
const express = require("express");
const router = express.Router();

const {
  getJobs,
  createJob,
  updateJob,
  deleteJob
} = require("../controllers/jobController");

// GET all jobs and POST a new job
router.route("/")
  .get(getJobs)
  .post(createJob);

// UPDATE and DELETE a job using its ID
router.route("/:id")
  .put(updateJob)
  .delete(deleteJob);

module.exports = router;
