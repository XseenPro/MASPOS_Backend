const db = require("../../config/database");

const index = async (req, res) => {
  try {
    const userName = req.user.name;

    const [{ count: productCount }] = await db("products")
      .where("user_id", req.user.id)
      .count("id");

    const [{ count: categoryCount }] = await db("categories")
      .where("user_id", req.user.id)
      .count("id");

    res.status(200).json({
      message: "OK",
      data: {
        user: userName,
        products: Number(productCount),
        categories: Number(categoryCount),
      },
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal Server Error!" });
  }
};

module.exports = { index };
