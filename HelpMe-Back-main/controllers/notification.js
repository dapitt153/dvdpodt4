const { PrismaClient } = require("../generated/prisma/client");
const prisma = new PrismaClient();

module.exports = {
  get: async (req, res) => {
    try {
      const data = await prisma.notification.findMany();
      res.json({ status: true, message: "Data notification berhasil diambil", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  post: async (req, res) => {
    try {
      const data = await prisma.notification.create({ data: req.body });
      res.json({ status: true, message: "Notification berhasil ditambahkan", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  put: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await prisma.notification.update({ where: { id: Number(id) }, data: req.body });
      res.json({ status: true, message: "Notification berhasil diubah", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  destroy: async (req, res) => {
    try {
      const { id } = req.params;
      await prisma.notification.delete({ where: { id: Number(id) } });
      res.json({ status: true, message: "Notification berhasil dihapus" });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
};
