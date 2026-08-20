const store = require("../services/store");
const { slaRemainingHours } = require("../utils/escalation");

function transparency(_req, res) {
  return res.json(store.getPublicTransparency());
}

function track(req, res) {
  const complaint = store.getComplaintPublicByComplaintId(req.params.complaintId);
  if (!complaint) return res.status(404).json({ message: "Complaint not found." });

  const sla = store.getSettings().sla;
  const remaining = slaRemainingHours(complaint.createdAt, sla.firstEscalationHours);

  return res.json({
    complaint,
    sla: {
      label: "JanSetu Prototype SLA",
      initialResponseTargetHours: sla.firstEscalationHours,
      remainingHours: remaining,
      breached: remaining === 0 && complaint.status !== "resolved"
    }
  });
}

module.exports = { transparency, track };
