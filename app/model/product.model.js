const db = require("../../config/database");
const { Model } = require("objection");
Model.knex(db);

class Product extends Model {
  static get tableName() {
    return "products";
  }
}
module.exports = Product;
