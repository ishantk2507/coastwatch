import express from "express";
import { createReportHandler } from "../controllers/reports.controller";

const router = express.Router();

router.post("/", express.json(), createReportHandler);

export default router;
