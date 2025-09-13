const db = require("../../config/database");
const { Model } = require("objection");
Model.knex(db);

class Category extends Model {
  static get tableName() {
    return "categories";
  }
}

module.exports = Category;
