const db = require("../../config/database");
const { Model } = require("objection");
Model.knex(db);

class SaleItem extends Model {
  static get tableName() {
    return "sale_items";
  }
}
module.exports = SaleItem;
