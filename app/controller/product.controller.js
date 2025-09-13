const Product = require("../model/product.model");
const db = require("../../config/database");
const SaleItem = require("../model/sale_item.model");

const index = async (req, res) => {
  try {
    const { search, category, page = 1, limit = 20 } = req.query;
    const qb = db("products as p")
      .leftJoin("categories as c", "c.id", "p.category_id")
      .select("p.*", "c.name as category_name");

    if (search) qb.where((q) => q.whereILike("p.name", `%${search}%`));
    if (category) qb.andWhere("c.name", category);

    const rows = await qb
  .where("p.user_id", req.user.id)
  .whereNull("p.deleted_at")
  .limit(limit)
  .offset((page - 1) * limit)
  .orderBy("p.id", "desc");

const [{ count }] = await db("products")
  .where("user_id", req.user.id)
  .whereNull("deleted_at")
  .count("*");

    rows.forEach((r) => {
      if (r.image) {
        r.image = r.image.toString("base64");
      }
    });

    res
      .status(200)
      .json({
        data: rows,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total: Number(count),
        },
      });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal Server Error!" });
  }
};

const store = async (req, res) => {
  try {
    const data = await Product.query().insert({
      name: req.body.name,
      category_id: req.body.category_id,
      price: req.body.price,
      stock: req.body.stock ?? 0,
      user_id: req.user.id,
      image: req.file ? req.file.buffer : null,
    });
    res.status(201).json({ message: "Produk dibuat", data });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal Server Error!" });
  }
};

const update = async (req, res) => {
  try {
    const data = await Product.query()
      .findById(req.params.id)
      .patch({ ...req.body, updated_at: Product.knex().fn.now() });
    if (!data)
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    res.status(200).json({ message: "Produk diupdate" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal Server Error!" });
  }
};

const destroy = async (req, res) => {
  try {
    const upd = await Product.query()
      .findById(req.params.id)
      .patch({ deleted_at: Product.knex().fn.now() });

    if (!upd) return res.status(404).json({ message: "Produk tidak ditemukan" });

    res.status(200).json({ message: "Produk di-nonaktifkan" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal Server Error!" });
  }
};


const getImage = async (req, res) => {
  try {
    const product = await Product.query().findById(req.params.id);
    if (!product || !product.image) {
      return res.status(404).json({ message: "Image not found" });
    }

    res.set("Content-Type", "image/png");
    res.send(product.image);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal Server Error!" });
  }
};

module.exports = { index, store, update, destroy, getImage };
