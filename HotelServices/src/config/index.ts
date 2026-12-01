import dotenv from "dotenv";

type ServerConfig = {
  PORT: number;
};

type db_Config = {
  username: string;
  password: string;
  database: string;
  host: string;
};

function loadEnv() {
  dotenv.config();
  console.log("Environment variables loaded");
}

loadEnv();

export const serverConfig: ServerConfig = {
  PORT: Number(process.env.PORT) || 3000,
};

export const dbConfig: db_Config = {
  username: process.env.DB_USERNAME || "root",
  password: process.env.DB_PASSWORD || "root",
  database: process.env.DB_DATABASE || "hotel_services",
  host: process.env.DB_HOST || "localhost",
};
