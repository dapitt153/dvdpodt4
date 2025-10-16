const { PrismaClient } = require("../generated/prisma/client");
const prisma = new PrismaClient();

module.exports = {
  get: async (req, res) => {
    try {
      const data = await prisma.comment.findMany({ include: { user: true, product: true } });
      res.json({ status: true, message: "Data comment berhasil diambil", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  post: async (req, res) => {
    try {
      const data = await prisma.comment.create({ data: req.body });
      res.json({ status: true, message: "Comment berhasil ditambahkan", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  put: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await prisma.comment.update({ where: { id: Number(id) }, data: req.body });
      res.json({ status: true, message: "Comment berhasil diubah", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  destroy: async (req, res) => {
    try {
      const { id } = req.params;
      await prisma.comment.delete({ where: { id: Number(id) } });
      res.json({ status: true, message: "Comment berhasil dihapus" });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
};
