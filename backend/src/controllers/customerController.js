const prisma = require("../lib/prisma");

// Get all customers
exports.getCustomers = async (req, res) => {
  try {
    const customers = await prisma.customer.findMany({ orderBy: { id: "asc" } });
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a customer
exports.createCustomer = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    if (!name) {
      return res.status(400).json({ message: "name is required" });
    }

    const customer = await prisma.customer.create({
      data: { name, email, phone },
    });
    res.status(201).json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a customer
exports.updateCustomer = async (req, res) => {
  try {
    const { name, email, phone } = req.body;

    const customer = await prisma.customer.update({
      where: { id: Number(req.params.id) },
      data: { name, email, phone },
    });
    res.json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a customer
exports.deleteCustomer = async (req, res) => {
  try {
    await prisma.customer.delete({
      where: { id: Number(req.params.id) },
    });
    res.json({ message: "Customer deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};