const express = require("express");
const {
  createOrder,
  getOrders,
  createInvoice,
} = require("../controllers/orderController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

router.get("/", requireAuth, getOrders);
router.post("/", requireAuth, createOrder);
router.post("/:id/invoice", requireAuth, requireRole("ADMIN", "MANAGER"), createInvoice);

module.exports = router;