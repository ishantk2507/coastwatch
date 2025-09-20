import { Request, Response } from "express";
import * as reportService from "../services/report.service";
import * as mediaService from "../services/media.service";
import { v4 as uuidv4 } from "uuid";

export async function createReportHandler(req: Request, res: Response) {
  try {
    const { user_id, role, text, hazard_type, lang_code, lon, lat, want_presign, filename, content_type } = req.body;
    if (!user_id || lon === undefined || lat === undefined) {
      return res.status(400).json({ error: "user_id, lon, lat required" });
    }

    const doc = await reportService.createReport({ user_id, role, text, hazard_type, lang_code, lon: Number(lon), lat: Number(lat) });

    const out: any = { report_id: doc._id };

    if (want_presign && filename) {
      const key = `reports/${doc._id}/${uuidv4()}_${filename}`;
      out.presign = await mediaService.generateUploadPresign(doc._id.toString(), key, content_type);
    }

    return res.status(201).json(out);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "internal_error" });
  }
}
