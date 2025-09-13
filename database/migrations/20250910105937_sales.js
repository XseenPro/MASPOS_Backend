/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('sales', (table) => {
    table.increments('id').primary().unsigned()
    table.string('invoice_no').notNullable().unique()
    table.integer('cashier_id').unsigned().references('id').inTable('users')
    table.decimal('total').notNullable().defaultTo(0)
    table.decimal('paid', 12, 2).notNullable().defaultTo(0)
    table.decimal('change', 12, 2).notNullable().defaultTo(0)
    table.timestamp('created_at').defaultTo(knex.fn.now())
  })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTableIfExists('sales')
};
