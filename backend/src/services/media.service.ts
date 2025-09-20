import { presignPut, presignGet } from "../config/s3";
import { Media } from "../models/media.model";

export async function generateUploadPresign(reportId: string, key: string, contentType?: string) {
  const res = await presignPut(key, contentType || "application/octet-stream", 3600);
  // Optionally, create a Media doc pointing to key (deferred until upload confirmation)
  // await Media.create({ report_id: reportId, s3_key: key, mime: contentType });
  return res;
}

export async function generateDownloadPresign(key: string) {
  return presignGet(key, 3600);
}
