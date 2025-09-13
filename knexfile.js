require("dotenv").config();

module.exports = {
  development: {
    client: process.env.DB_CONNECTION,
    connection: process.env.DATABASE_URL,
    // {
    //   user: process.env.DB_USERNAME,
    //   host: process.env.DB_HOST,
    //   database: process.env.DB_DATABASE,
    //   password: process.env.DB_PASSWORD,
    //   port: process.env.DB_PORT,
    // },
    migrations: {
      directory: __dirname + "/database/migrations",
    },
    seeds: {
      directory: __dirname + "/database/seeds",
    },
  },
};
