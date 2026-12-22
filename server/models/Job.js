
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true
    },

    position: {
      type: String,
      required: [true, "Job position is required"],
      trim: true
    },

    location: {
      type: String,
      trim: true,
      default: ""
    },

    status: {
      type: String,
      enum: ["Applied", "Interview", "Offered", "Rejected"],
      default: "Applied"
    },

    applicationDate: {
      type: Date,
      default: Date.now
    },

    jobLink: {
      type: String,
      trim: true,
      default: ""
    },

    notes: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Job", jobSchema);
