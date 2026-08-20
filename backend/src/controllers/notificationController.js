const store = require("../services/store");

function list(req, res) {
  return res.json({ notifications: store.listNotifications(req.user.id) });
}

function markRead(req, res) {
  const n = store.markNotificationRead(req.params.id, req.user.id);
  if (!n) return res.status(404).json({ message: "Notification not found." });
  return res.json({ notification: n });
}

module.exports = { list, markRead };
