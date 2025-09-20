import express from "express";
import reportsRouter from "./routes/reports.routes";
import mediaRouter from "./routes/media.routes";
import { logger } from "./utils/logger";

const app = express();

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/reports", reportsRouter);
app.use("/media", mediaRouter);

// basic error handler
app.use((err: any, req: any, res: any, next: any) => {
  logger.error("Unhandled error", err);
  res.status(500).json({ error: "internal_error" });
});

export default app;
