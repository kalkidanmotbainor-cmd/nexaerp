const express = require("express");
const {
  inventoryReport,
  lowStockReport,
  salesReport,
  topProductsReport,
} = require("../controllers/reportController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

// Management reports: ADMIN and MANAGER only
router.get("/inventory", requireAuth, requireRole("ADMIN", "MANAGER"), inventoryReport);
router.get("/low-stock", requireAuth, requireRole("ADMIN", "MANAGER"), lowStockReport);
router.get("/sales", requireAuth, requireRole("ADMIN", "MANAGER"), salesReport);
router.get("/top-products", requireAuth, requireRole("ADMIN", "MANAGER"), topProductsReport);

module.exports = router;