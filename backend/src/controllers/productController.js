const prisma = require("../lib/prisma");

// Get all products
exports.getProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({ orderBy: { id: "asc" } });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get one product by id
exports.getProduct = async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a product
exports.createProduct = async (req, res) => {
  try {
    const { sku, name, price, stock, lowStockLevel } = req.body;

    if (!sku || !name || price === undefined) {
      return res.status(400).json({ message: "sku, name and price are required" });
    }

    const product = await prisma.product.create({
      data: {
        sku,
        name,
        price,
        stock: stock ?? 0,
        lowStockLevel: lowStockLevel ?? 5,
      },
    });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a product
exports.updateProduct = async (req, res) => {
  try {
    const product = await prisma.product.update({
      where: { id: Number(req.params.id) },
      data: req.body,
    });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a product
exports.deleteProduct = async (req, res) => {
  try {
    await prisma.product.delete({
      where: { id: Number(req.params.id) },
    });
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};