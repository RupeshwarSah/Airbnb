import express from "express";
import type { Express } from "express";
import { serverConfig } from "./config/index.js";
import v1Router from "./routes/v1/index.routes.js";
import { genericErrorHandler } from "./middlewares/error.middleware.js";
import { logger } from "./config/logger.config.js";
import { attachCorrelationMiddleware } from "./middlewares/correlation.middleware.js";
import { sequelize } from "./db/models/sequelize.js";

const app: Express = express();

app.use(express.json());

app.use(attachCorrelationMiddleware);

const PORT = serverConfig.PORT;
app.use("/api/v1", v1Router);

app.use(genericErrorHandler);

app.listen(PORT, async () => {
  try {
    await sequelize.authenticate();
    logger.info("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
  logger.info(`Server listening on port ${PORT}`);
});
