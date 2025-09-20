import app from "./app";
import { connectMongo, closeMongo } from "./config/mongo";
import { redis } from "./config/redis";
import { env } from "./config/env";
import { logger } from "./utils/logger";

const server = app.listen(env.PORT, async () => {
  try {
    await connectMongo();
    logger.info(`Server listening on port ${env.PORT}`);
  } catch (err) {
    logger.error("Startup error", err as Error);
    process.exit(1);
  }
});

async function shutdown() {
  logger.info("Shutting down...");
  server.close(() => logger.info("HTTP server closed"));
  try {
    await closeMongo();
    await redis.quit();
  } catch (err) {
    logger.error("Error during shutdown", err as Error);
  }
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
