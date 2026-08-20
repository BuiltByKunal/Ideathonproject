const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const env = require("../config/env");
const store = require("../services/store");

function issueToken(user) {
  return jwt.sign({ userId: user.id, role: user.role }, env.jwtSecret, { expiresIn: env.jwtExpiry });
}

async function register(req, res) {
  const { name, email, phone, password, state, district, language } = req.body;
  if (!name || !email || !phone || !password || !state || !district) {
    return res.status(400).json({ message: "Please complete all required registration fields." });
  }

  try {
    const user = await store.createUser({
      name,
      email,
      phone,
      password,
      state,
      district,
      language,
      role: "citizen"
    });

    return res.status(201).json({
      message: "Registration successful. OTP verification is simulated in prototype mode.",
      user,
      token: issueToken(user),
      otpSimulated: true,
      otpHint: "Use 123456 in prototype mode."
    });
  } catch (e) {
    if (e.message === "USER_EXISTS") {
      return res.status(409).json({ message: "A user with this email or mobile already exists." });
    }
    return res.status(500).json({ message: "Unable to register user." });
  }
}

async function login(req, res) {
  const { identity, password } = req.body;
  if (!identity || !password) {
    return res.status(400).json({ message: "Please provide mobile/email and password." });
  }

  const user = store.findUserByIdentity(identity);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  return res.json({
    message: "Login successful.",
    user: store.sanitizeUser(user),
    token: issueToken(user)
  });
}

function me(req, res) {
  return res.json({ user: store.sanitizeUser(req.user) });
}

function forgotPassword(_req, res) {
  return res.json({
    message: "Password reset OTP simulated. In production, this needs secure SMS/email infrastructure.",
    otpSimulated: true,
    otpHint: "Use 123456"
  });
}

module.exports = { register, login, me, forgotPassword };
