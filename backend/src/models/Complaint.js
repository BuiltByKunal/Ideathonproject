const mongoose = require("mongoose");

const timelineSchema = new mongoose.Schema(
  {
    status: String,
    at: Date,
    note: String
  },
  { _id: false }
);

const complaintSchema = new mongoose.Schema(
  {
    complaintId: { type: String, required: true, unique: true },
    citizenId: { type: String, required: true },
    title: String,
    description: String,
    category: String,
    department: String,
    location: {
      state: String,
      district: String,
      cityVillage: String,
      latitude: Number,
      longitude: Number
    },
    priority: String,
    status: String,
    evidence: [String],
    assignedAuthority: String,
    slaDeadline: Date,
    escalationLevel: Number,
    timeline: [timelineSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Complaint", complaintSchema);
