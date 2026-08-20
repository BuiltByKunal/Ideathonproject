const express = require("express");
const {
  analytics,
  allComplaints,
  departments,
  upsertDepartment,
  users,
  updateSla,
  settings
} = require("../controllers/adminController");
const { authRequired, allowRoles } = require("../middleware/auth");

const router = express.Router();

router.use(authRequired, allowRoles("admin"));
router.get("/analytics", analytics);
router.get("/complaints", allComplaints);
router.get("/departments", departments);
router.post("/departments", upsertDepartment);
router.get("/users", users);
router.get("/settings", settings);
router.patch("/settings/sla", updateSla);

module.exports = router;
