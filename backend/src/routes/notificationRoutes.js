const express = require("express");
const { list, markRead } = require("../controllers/notificationController");
const { authRequired } = require("../middleware/auth");

const router = express.Router();

router.get("/", authRequired, list);
router.patch("/:id/read", authRequired, markRead);

module.exports = router;
