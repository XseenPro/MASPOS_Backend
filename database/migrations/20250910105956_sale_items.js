/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('sale_items', (table) => {
    table.increments('id').primary().unsigned()
    table.integer('sale_id').unsigned().references('id').inTable('sales').onDelete('CASCADE')
    table.integer('product_id').unsigned().references('id').inTable('products')
    table.integer('qty').notNullable()
    table.decimal('price', 12, 2).notNullable()
    table.decimal('line_total', 12, 2).notNullable()
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('sale_items')
};
