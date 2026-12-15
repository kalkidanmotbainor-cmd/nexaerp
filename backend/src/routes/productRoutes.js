const express = require("express");
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

// Any logged-in user can view products
router.get("/", requireAuth, getProducts);
router.get("/:id", requireAuth, getProduct);

// Only ADMIN and MANAGER can change products
router.post("/", requireAuth, requireRole("ADMIN", "MANAGER"), createProduct);
router.put("/:id", requireAuth, requireRole("ADMIN", "MANAGER"), updateProduct);

// Only ADMIN can delete products
router.delete("/:id", requireAuth, requireRole("ADMIN"), deleteProduct);

module.exports = router;