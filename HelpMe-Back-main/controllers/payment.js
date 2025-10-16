const { PrismaClient } = require("../generated/prisma/client");
const prisma = new PrismaClient();

module.exports = {
  get: async (req, res) => {
    try {
      const { limit = 10, page = 1 } = req.query;
      const offset = (Number(page) - 1) * Number(limit);
      const data = await prisma.payment.findMany({ take: Number(limit), skip: offset });
      const total_data = await prisma.payment.count();
      const total_page = Math.ceil(total_data / Number(limit));
      res.json({ status: true, message: "Data payment berhasil diambil", data, pagination: { total_data, total_page, page: Number(page), limit: Number(limit) } });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  post: async (req, res) => {
    try {
      const data = await prisma.payment.create({ data: req.body });
      res.json({ status: true, message: "Payment berhasil ditambahkan", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  put: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await prisma.payment.update({ where: { id: Number(id) }, data: req.body });
      res.json({ status: true, message: "Payment berhasil diubah", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  destroy: async (req, res) => {
    try {
      const { id } = req.params;
      await prisma.payment.delete({ where: { id: Number(id) } });
      res.json({ status: true, message: "Payment berhasil dihapus" });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
};
