const express = require("express");
const { register, login, me, forgotPassword } = require("../controllers/authController");
const { authRequired } = require("../middleware/auth");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.get("/me", authRequired, me);

module.exports = router;
