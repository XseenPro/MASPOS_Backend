const db = require("../../config/database");
const { Model } = require("objection");
Model.knex(db);

class Sale extends Model {
  static get tableName() {
    return "sales";
  }
}
module.exports = Sale;
