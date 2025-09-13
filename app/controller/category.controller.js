const Category = require("../model/category.model");

const index = async (req, res) => {
  try {
    const data = await Category.query()
      .where("user_id", req.user.id)
      .orderBy("name", "asc");
    res.status(200).json({ message: "OK", data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal Server Error!" });
  }
};

const store = async (req, res) => {
  try {
    const exists = await Category.query()
      .whereRaw("LOWER(name)=LOWER(?)", [req.body.name])
      .first();
    if (exists) return res.status(400).json({ message: "Kategori sudah ada" });
    const data = await Category.query().insert({ name: req.body.name, user_id: req.user.id, });
    res.status(201).json({ message: "Kategori dibuat", data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal Server Error!" });
  }
};

const update = async (req, res) => {
  try {
    const data = await Category.query()
      .findById(req.params.id)
      .where("user_id", req.user.id)
      .patch({ name: req.body.name, updated_at: Category.knex().fn.now() });
    if (!data)
      return res.status(404).json({ message: "Kategori tidak ditemukan" });
    res.status(200).json({ message: "Kategori diupdate" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal Server Error!" });
  }
};

const destroy = async (req, res) => {
  try {
    const del = await Category.query().deleteById(req.params.id);
    if (!del)
      return res.status(404).json({ message: "Kategori tidak ditemukan" });
    res.status(200).json({ message: "Kategori dihapus" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal Server Error!" });
  }
};

module.exports = { index, store, update, destroy };
