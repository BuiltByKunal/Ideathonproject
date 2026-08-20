const jwt = require("jsonwebtoken");
const env = require("../config/env");
const store = require("../services/store");

function authRequired(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authentication required." });
  }

  try {
    const token = auth.slice(7);
    const payload = jwt.verify(token, env.jwtSecret);
    const user = store.findUserById(payload.userId);
    if (!user) {
      return res.status(401).json({ message: "Invalid session." });
    }
    req.user = user;
    return next();
  } catch (_e) {
    return res.status(401).json({ message: "Session expired. Please log in again." });
  }
}

function allowRoles(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Insufficient permissions." });
    }
    return next();
  };
}

module.exports = {
  authRequired,
  allowRoles
};
