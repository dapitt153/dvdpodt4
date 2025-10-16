const { PrismaClient } = require("../generated/prisma/client");
const prisma = new PrismaClient();

module.exports = {
  get: async (req, res) => {
    try {
      const { search, limit = 10, page = 1 } = req.query;
      const where = {};
      if (search) where.OR = [{ name: { contains: search } }];
      const offset = (Number(page) - 1) * Number(limit);
      const data = await prisma.subject.findMany({ where, take: Number(limit), skip: offset });
      const total_data = await prisma.subject.count({ where });
      const total_page = Math.ceil(total_data / Number(limit));
      res.json({ status: true, message: "Data subject berhasil diambil", data, pagination: { total_data, total_page, page: Number(page), limit: Number(limit) } });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  post: async (req, res) => {
    try {
      const data = await prisma.subject.create({ data: req.body });
      res.json({ status: true, message: "Subject berhasil ditambahkan", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  put: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await prisma.subject.update({ where: { id: Number(id) }, data: req.body });
      res.json({ status: true, message: "Subject berhasil diubah", data });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
  destroy: async (req, res) => {
    try {
      const { id } = req.params;
      await prisma.subject.delete({ where: { id: Number(id) } });
      res.json({ status: true, message: "Subject berhasil dihapus" });
    } catch (error) {
      res.json({ status: false, message: error.message });
    }
  },
};
