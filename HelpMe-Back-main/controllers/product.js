const { PrismaClient } = require("../generated/prisma/client");
const prisma = new PrismaClient();

module.exports = {
  get: async (req, res) => {
    try {
      const data = await prisma.product.findMany({ include: { category: true } });
      res.json({ status: true, message: "Data product berhasil diambil", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  post: async (req, res) => {
    try {
      const data = await prisma.product.create({ data: req.body });
      res.json({ status: true, message: "Product berhasil ditambahkan", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  put: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await prisma.product.update({ where: { id: Number(id) }, data: req.body });
      res.json({ status: true, message: "Product berhasil diubah", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  destroy: async (req, res) => {
    try {
      const { id } = req.params;
      await prisma.product.delete({ where: { id: Number(id) } });
      res.json({ status: true, message: "Product berhasil dihapus" });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
};
