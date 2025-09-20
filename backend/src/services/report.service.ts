import { Report } from "../models/report.model";
import { publishReportEvent } from "../config/redis";
import { logger } from "../utils/logger";

export async function createReport(payload: {
  user_id: string;
  role?: string;
  text?: string;
  hazard_type?: string;
  lang_code?: string;
  lon: number;
  lat: number;
}) {
  const doc = await Report.create({
    user_id: payload.user_id,
    role: payload.role,
    text: payload.text,
    hazard_type: payload.hazard_type,
    lang_code: payload.lang_code,
    loc: { type: "Point", coordinates: [payload.lon, payload.lat] },
  });

  try {
    await publishReportEvent({
      report_id: doc._id.toString(),
      text: doc.text || "",
      lang: doc.lang_code || "en",
      lon: doc.loc.coordinates[0].toString(),
      lat: doc.loc.coordinates[1].toString(),
    });
  } catch (err) {
    logger.error("Failed to publish report event", err as Error);
  }

  return doc;
}
