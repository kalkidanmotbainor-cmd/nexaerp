const prisma = require("../lib/prisma");

// Inventory: every product with its stock value
exports.inventoryReport = async (req, res) => {
  try {
    const products = await prisma.product.findMany({ orderBy: { name: "asc" } });

    const rows = products.map((p) => ({
      id: p.id,
      sku: p.sku,
      name: p.name,
      stock: p.stock,
      price: Number(p.price),
      stockValue: Number(p.price) * p.stock,
    }));

    const totalValue = rows.reduce((sum, r) => sum + r.stockValue, 0);

    res.json({ totalProducts: rows.length, totalValue, rows });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Low stock: products at or below their threshold
exports.lowStockReport = async (req, res) => {
  try {
    const products = await prisma.product.findMany({ orderBy: { stock: "asc" } });
    const lowStock = products.filter((p) => p.stock <= p.lowStockLevel);

    res.json({
      count: lowStock.length,
      items: lowStock.map((p) => ({
        id: p.id,
        sku: p.sku,
        name: p.name,
        stock: p.stock,
        lowStockLevel: p.lowStockLevel,
      })),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};