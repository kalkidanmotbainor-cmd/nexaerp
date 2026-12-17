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
// Sales and revenue: totals per month, plus overall totals
exports.salesReport = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: { items: true },
      orderBy: { createdAt: "asc" },
    });

    const byMonth = {};
    let totalRevenue = 0;

    for (const order of orders) {
      const month = order.createdAt.toISOString().slice(0, 7); // e.g. "2026-12"
      const total = Number(order.total);
      totalRevenue += total;
      if (!byMonth[month]) byMonth[month] = { month, orders: 0, revenue: 0 };
      byMonth[month].orders += 1;
      byMonth[month].revenue += total;
    }

    res.json({
      totalOrders: orders.length,
      totalRevenue,
      byMonth: Object.values(byMonth),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Top-selling products by quantity sold
exports.topProductsReport = async (req, res) => {
  try {
    const items = await prisma.orderItem.findMany({
      include: { product: true },
    });

    const totals = {};
    for (const item of items) {
      const key = item.productId;
      if (!totals[key]) {
        totals[key] = { id: key, name: item.product.name, quantitySold: 0, revenue: 0 };
      }
      totals[key].quantitySold += item.quantity;
      totals[key].revenue += Number(item.price) * item.quantity;
    }

    const ranked = Object.values(totals).sort((a, b) => b.quantitySold - a.quantitySold);
    res.json(ranked);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};