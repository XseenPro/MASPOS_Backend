exports.seed = async function (knex) {
  await knex.raw('TRUNCATE TABLE categories, products RESTART IDENTITY CASCADE');
};
