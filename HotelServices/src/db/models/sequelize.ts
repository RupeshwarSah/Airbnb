import { Sequelize } from "sequelize";
import { dbConfig } from "../../config/index.js";

export const sequelize = new Sequelize({
  database: dbConfig.database,
  username: dbConfig.username,
  password: dbConfig.password,
  host: dbConfig.host,
  dialect: "mysql",
});
