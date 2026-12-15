const prisma = require("../lib/prisma");

// Get all suppliers
exports.getSuppliers = async (req, res) => {
  try {
    const suppliers = await prisma.supplier.findMany({ orderBy: { id: "asc" } });
    res.json(suppliers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a supplier
exports.createSupplier = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (!name) {
      return res.status(400).json({ message: "name is required" });
    }

    const supplier = await prisma.supplier.create({
      data: { name, email, phone },
    });
    res.status(201).json(supplier);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a supplier
exports.updateSupplier = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    const supplier = await prisma.supplier.update({
      where: { id: Number(req.params.id) },
      data: { name, email, phone },
    });
    res.json(supplier);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a supplier
exports.deleteSupplier = async (req, res) => {
  try {
    await prisma.supplier.delete({
      where: { id: Number(req.params.id) },
    });
    res.json({ message: "Supplier deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};