const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    complaintId: { type: String, required: true },
    citizenId: { type: String, required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    resolutionStatus: { type: String, enum: ["Yes", "Partially", "No"], required: true },
    comment: String
  },
  { timestamps: { createdAt: "createdAt", updatedAt: false } }
);

module.exports = mongoose.model("Feedback", feedbackSchema);
