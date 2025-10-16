const { PrismaClient } = require("../generated/prisma/client");
const prisma = new PrismaClient();

module.exports = {
  get: async (req, res) => {
    try {
      const data = await prisma.customer.findMany();
      res.json({ status: true, message: "Data customer berhasil diambil", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  post: async (req, res) => {
    try {
      const data = await prisma.customer.create({ data: req.body });
      res.json({ status: true, message: "Customer berhasil ditambahkan", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  put: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await prisma.customer.update({ where: { id: Number(id) }, data: req.body });
      res.json({ status: true, message: "Customer berhasil diubah", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  destroy: async (req, res) => {
    try {
      const { id } = req.params;
      await prisma.customer.delete({ where: { id: Number(id) } });
      res.json({ status: true, message: "Customer berhasil dihapus" });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
};
