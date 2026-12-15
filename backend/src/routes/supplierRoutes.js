const express = require("express");
const {
  getSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier,
} = require("../controllers/supplierController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

router.get("/", requireAuth, getSuppliers);
router.post("/", requireAuth, requireRole("ADMIN", "MANAGER"), createSupplier);
router.put("/:id", requireAuth, requireRole("ADMIN", "MANAGER"), updateSupplier);
router.delete("/:id", requireAuth, requireRole("ADMIN"), deleteSupplier);

module.exports = router;