const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(process.cwd(), "../.env") });

module.exports = {
  port: Number(process.env.BACKEND_PORT || 4000),
  jwtSecret: process.env.JWT_SECRET || "prototype-only-change-me",
  jwtExpiry: process.env.JWT_EXPIRY || "7d",
  mongoUri: process.env.MONGO_URI || "",
  uploadDir: path.resolve(process.cwd(), "uploads")
};
