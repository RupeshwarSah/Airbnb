const { dbConfig } = require("./index.ts");
const config = {
  development: {
    username: dbConfig.username,
    password: dbConfig.password,
    database: dbConfig.database,
    host: dbConfig.host,
    dialect: "mysql",
  },
};

module.exports = config;
