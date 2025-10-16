const { PrismaClient } = require("../generated/prisma/client");
const prisma = new PrismaClient();

module.exports = {
  get: async (req, res) => {
    try {
      const { limit = 10, page = 1 } = req.query;
      const offset = (Number(page) - 1) * Number(limit);
      const data = await prisma.attendance.findMany({ take: Number(limit), skip: offset });
      const total_data = await prisma.attendance.count();
      const total_page = Math.ceil(total_data / Number(limit));
      res.json({ status: true, message: "Data attendance berhasil diambil", data, pagination: { total_data, total_page, page: Number(page), limit: Number(limit) } });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  post: async (req, res) => {
    try {
      const data = await prisma.attendance.create({ data: req.body });
      res.json({ status: true, message: "Attendance berhasil ditambahkan", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  put: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await prisma.attendance.update({ where: { id: Number(id) }, data: req.body });
      res.json({ status: true, message: "Attendance berhasil diubah", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  destroy: async (req, res) => {
    try {
      const { id } = req.params;
      await prisma.attendance.delete({ where: { id: Number(id) } });
      res.json({ status: true, message: "Attendance berhasil dihapus" });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
};
