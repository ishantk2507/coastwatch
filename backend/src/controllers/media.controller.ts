import { Request, Response } from "express";
import * as mediaService from "../services/media.service";

export async function presignUploadHandler(req: Request, res: Response) {
  try {
    const { report_id, filename, content_type } = req.body;
    if (!report_id || !filename) return res.status(400).json({ error: "report_id and filename required" });
    const key = `reports/${report_id}/${Date.now()}_${filename}`;
    const presign = await mediaService.generateUploadPresign(report_id, key, content_type);
    return res.json(presign);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "internal_error" });
  }
}

export async function presignDownloadHandler(req: Request, res: Response) {
  try {
    const { key } = req.body;
    if (!key) return res.status(400).json({ error: "key required" });
    const presign = await mediaService.generateDownloadPresign(key);
    return res.json(presign);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "internal_error" });
  }
}
