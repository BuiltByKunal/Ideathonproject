const store = require("../services/store");
const { classifyComplaint } = require("../utils/classifier");
const { slaRemainingHours } = require("../utils/escalation");

function list(req, res) {
  const complaints = store.listComplaints(req.query, req.user).map((c) => ({
    ...c,
    slaRemainingHours: slaRemainingHours(c.createdAt, store.getSettings().sla.firstEscalationHours)
  }));
  return res.json({ complaints });
}

function create(req, res) {
  const { description, location } = req.body;
  if (!description) return res.status(400).json({ message: "Please describe your problem." });
  if (!location || !location.state || !location.district) {
    return res.status(400).json({ message: "Unable to determine location. You can select it manually." });
  }

  const complaint = store.createComplaint(req.body, req.user);
  return res.status(201).json({
    message: "Your complaint has been successfully registered.",
    complaint,
    acknowledgement: {
      complaintId: complaint.complaintId,
      department: complaint.department,
      priority: complaint.priority,
      submissionDate: complaint.createdAt,
      expectedFirstResponse: complaint.slaDeadline,
      currentStatus: complaint.status
    }
  });
}

function getById(req, res) {
  const complaint = store.getComplaint(req.params.id, req.user);
  if (!complaint) return res.status(404).json({ message: "Complaint not found." });

  const settings = store.getSettings();
  const remaining = slaRemainingHours(complaint.createdAt, settings.sla.firstEscalationHours);

  return res.json({
    complaint,
    sla: {
      label: "JanSetu Prototype SLA",
      initialResponseTargetHours: settings.sla.firstEscalationHours,
      remainingHours: remaining,
      breached: remaining === 0 && complaint.status !== "resolved"
    }
  });
}

function update(req, res) {
  const updated = store.updateComplaint(req.params.id, req.body, req.user);
  if (!updated) return res.status(404).json({ message: "Complaint not found or access denied." });
  return res.json({ message: "Complaint updated.", complaint: updated });
}

function escalate(req, res) {
  const complaint = store.escalateComplaint(req.params.id, req.user.id);
  if (!complaint) return res.status(404).json({ message: "Complaint not found." });
  return res.json({ message: "Complaint escalated.", complaint });
}

function feedback(req, res) {
  const { rating, resolutionStatus } = req.body;
  if (!rating || !resolutionStatus) return res.status(400).json({ message: "Please provide rating and resolution feedback." });

  const result = store.addFeedback({ ...req.body, complaintId: req.params.id }, req.user);
  if (!result) return res.status(404).json({ message: "Feedback could not be recorded." });
  return res.status(201).json({ message: "Feedback submitted.", feedback: result });
}

function aiClassify(req, res) {
  const { text } = req.body;
  if (!text) return res.status(400).json({ message: "Complaint text is required." });
  const output = classifyComplaint(text);
  return res.json(output);
}

module.exports = { list, create, getById, update, escalate, feedback, aiClassify };
