const express = require("express");
const { transparency, track } = require("../controllers/publicController");

const router = express.Router();

router.get("/transparency", transparency);
router.get("/track/:complaintId", track);

module.exports = router;
