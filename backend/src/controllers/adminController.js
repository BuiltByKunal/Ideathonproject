const store = require("../services/store");

function analytics(_req, res) {
  return res.json(store.getAdminAnalytics());
}

function allComplaints(req, res) {
  return res.json({ complaints: store.listComplaints(req.query, req.user) });
}

function departments(_req, res) {
  return res.json({ departments: store.getDepartments() });
}

function upsertDepartment(req, res) {
  const dep = store.upsertDepartment(req.body);
  return res.json({ department: dep });
}

function users(_req, res) {
  return res.json({ users: store.listUsers() });
}

function updateSla(req, res) {
  const required = ["firstEscalationHours", "higherAuthorityHours", "departmentEscalationHours"];
  for (const key of required) {
    if (!req.body[key]) return res.status(400).json({ message: `Missing ${key}` });
  }
  const sla = store.updateSlaSettings(req.body);
  return res.json({ message: "Prototype SLA updated.", sla });
}

function settings(_req, res) {
  return res.json(store.getSettings());
}

module.exports = {
  analytics,
  allComplaints,
  departments,
  upsertDepartment,
  users,
  updateSla,
  settings
};
