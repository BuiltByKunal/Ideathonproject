const express = require("express");
const store = require("../services/store");

const router = express.Router();

router.get("/", (_req, res) => {
  res.json({ departments: store.getDepartments() });
});

module.exports = router;
