import dotenv from "dotenv";

dotenv.config();

export const env = {
  MONGO_URI: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/coastwatch",
  REDIS_HOST: process.env.REDIS_HOST || "127.0.0.1",
  REDIS_PORT: process.env.REDIS_PORT ? Number(process.env.REDIS_PORT) : 6379,
  S3_ENDPOINT: process.env.S3_ENDPOINT || "http://minio:9000",
  S3_REGION: process.env.S3_REGION || "us-east-1",
  S3_BUCKET: process.env.S3_BUCKET || "media",
  S3_ACCESS: process.env.S3_ACCESS || "minioadmin",
  S3_SECRET: process.env.S3_SECRET || "minioadmin",
  PORT: process.env.PORT ? Number(process.env.PORT) : 8000,
  NODE_ENV: process.env.NODE_ENV || "development",
};
