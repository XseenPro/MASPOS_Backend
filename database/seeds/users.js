const bcrypt = require("bcryptjs/dist/bcrypt");

exports.seed = async function (knex) {
  await knex.raw(`
    TRUNCATE TABLE sale_items, sales, products, categories, users
    RESTART IDENTITY CASCADE
  `);

  return await knex("users").insert([
    {
      id: 1,
      name: "Azkal Azkiya",
      email: "test@example.com",
      password: await bcrypt.hash("test123", 10),
    },
  ]);
};
