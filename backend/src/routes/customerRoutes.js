const express = require("express");
const {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} = require("../controllers/customerController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

router.get("/", requireAuth, getCustomers);
router.post("/", requireAuth, requireRole("ADMIN", "MANAGER"), createCustomer);
router.put("/:id", requireAuth, requireRole("ADMIN", "MANAGER"), updateCustomer);
router.delete("/:id", requireAuth, requireRole("ADMIN"), deleteCustomer);

module.exports = router;