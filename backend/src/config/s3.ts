import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { env } from "./env";
import { logger } from "../utils/logger";

const s3 = new S3Client({
  endpoint: env.S3_ENDPOINT,
  region: env.S3_REGION,
  forcePathStyle: true,
  credentials: {
    accessKeyId: env.S3_ACCESS,
    secretAccessKey: env.S3_SECRET,
  },
});

export async function presignPut(key: string, contentType = "application/octet-stream", expiresSec = 3600) {
  const cmd = new PutObjectCommand({ Bucket: env.S3_BUCKET, Key: key, ContentType: contentType });
  const url = await getSignedUrl(s3, cmd, { expiresIn: expiresSec });
  logger.info("Generated presigned PUT", { key });
  return { key, url };
}

export async function presignGet(key: string, expiresSec = 3600) {
  const cmd = new GetObjectCommand({ Bucket: env.S3_BUCKET, Key: key });
  const url = await getSignedUrl(s3, cmd, { expiresIn: expiresSec });
  return { key, url };
}
