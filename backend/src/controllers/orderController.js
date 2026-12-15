const prisma = require("../lib/prisma");

// Create an order: checks stock, reduces it, and saves the order in one transaction
exports.createOrder = async (req, res) => {
  try {
    const { customerId, items } = req.body; // items: [{ productId, quantity }]

    if (!customerId || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "customerId and items are required" });
    }

    const order = await prisma.$transaction(async (tx) => {
      let total = 0;
      const orderItems = [];

      for (const item of items) {
        const product = await tx.product.findUnique({
          where: { id: Number(item.productId) },
        });
        if (!product) throw new Error(`Product ${item.productId} not found`);
        if (product.stock < item.quantity) {
          throw new Error(`Not enough stock for ${product.name}`);
        }

        await tx.product.update({
          where: { id: product.id },
          data: { stock: { decrement: item.quantity } },
        });

        total += Number(product.price) * item.quantity;
        orderItems.push({
          productId: product.id,
          quantity: item.quantity,
          price: product.price,
        });
      }

      return tx.order.create({
        data: {
          customerId: Number(customerId),
          total,
          items: { create: orderItems },
        },
        include: { items: true },
      });
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all orders with customer and items
exports.getOrders = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: { customer: true, items: true },
      orderBy: { id: "asc" },
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create an invoice for one order
exports.createInvoice = async (req, res) => {
  try {
    const orderId = Number(req.params.id);
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { invoice: true },
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    if (order.invoice) {
      return res.status(409).json({ message: "Invoice already exists for this order" });
    }

    const invoice = await prisma.invoice.create({
      data: {
        orderId,
        number: `INV-${String(orderId).padStart(5, "0")}`,
      },
    });
    res.status(201).json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};