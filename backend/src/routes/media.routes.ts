import express from "express";
import { presignUploadHandler, presignDownloadHandler } from "../controllers/media.controller";

const router = express.Router();

router.post("/presign", express.json(), presignUploadHandler);
router.post("/download", express.json(), presignDownloadHandler);

export default router;
