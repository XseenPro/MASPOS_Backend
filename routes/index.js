const AuthRouter = require("./auth");
const UserRouter = require("./user");
const CategoryRouter = require("./category");
const ProductRouter = require("./product");
const TransactionRouter = require("./transaction");
const DashboardRouter = require("./dashboard");

const routes = (app, prefix = "/api") => {
  app.use(prefix, AuthRouter);
  app.use(prefix, UserRouter);
  app.use(prefix, CategoryRouter);
  app.use(prefix, ProductRouter);
  app.use(prefix, TransactionRouter);
  app.use(prefix, DashboardRouter)
};

module.exports = routes;
