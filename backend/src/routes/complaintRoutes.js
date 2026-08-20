const express = require("express");
const {
  list,
  create,
  getById,
  update,
  escalate,
  feedback,
  aiClassify
} = require("../controllers/complaintController");
const { authRequired, allowRoles } = require("../middleware/auth");

const router = express.Router();

router.post("/classify", authRequired, aiClassify);
router.get("/", authRequired, list);
router.post("/", authRequired, allowRoles("citizen", "admin"), create);
router.get("/:id", authRequired, getById);
router.patch("/:id", authRequired, allowRoles("authority", "admin", "citizen"), update);
router.post("/:id/escalate", authRequired, allowRoles("citizen", "authority", "admin"), escalate);
router.post("/:id/feedback", authRequired, allowRoles("citizen"), feedback);

module.exports = router;
