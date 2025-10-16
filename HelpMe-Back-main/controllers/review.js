const { PrismaClient } = require("../generated/prisma/client");
const prisma = new PrismaClient();

module.exports = {
  get: async (req, res) => {
    try {
      const data = await prisma.review.findMany({ include: { product: true, user: true } });
      res.json({ status: true, message: "Data review berhasil diambil", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  post: async (req, res) => {
    try {
      const data = await prisma.review.create({ data: req.body });
      res.json({ status: true, message: "Review berhasil ditambahkan", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  put: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await prisma.review.update({ where: { id: Number(id) }, data: req.body });
      res.json({ status: true, message: "Review berhasil diubah", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  destroy: async (req, res) => {
    try {
      const { id } = req.params;
      await prisma.review.delete({ where: { id: Number(id) } });
      res.json({ status: true, message: "Review berhasil dihapus" });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
};
