import mongoose from "mongoose";
import { env } from "./env";
import { logger } from "../utils/logger";

export async function connectMongo() {
  const uri = env.MONGO_URI;
  const maxAttempts = 12;
  let attempt = 0;

  while (true) {
    try {
      await mongoose.connect(uri, {});
      logger.info("MongoDB connected");
      break;
    } catch (err) {
      attempt += 1;
      logger.error("MongoDB connection error", err as Error);
      if (attempt >= maxAttempts) {
        logger.error(`MongoDB unreachable after ${attempt} attempts`);
        throw err;
      }
      const delay = Math.min(30000, 1000 * Math.pow(2, attempt));
      logger.warn(`Waiting ${delay}ms before retrying MongoDB connection (attempt ${attempt}/${maxAttempts})`);
      // eslint-disable-next-line no-await-in-loop
      await new Promise((res) => setTimeout(res, delay));
    }
  }
}

export async function closeMongo() {
  try {
    await mongoose.disconnect();
    logger.info("MongoDB disconnected");
  } catch (err) {
    logger.error("Error during MongoDB disconnect", err as Error);
  }
}
