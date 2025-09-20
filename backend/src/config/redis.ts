import IORedis from "ioredis";
import { env } from "./env";
import { logger } from "../utils/logger";

export const redis = new IORedis({
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  lazyConnect: false,
  // let ioredis handle reconnection; tune if needed
});

redis.on("connect", () => logger.info("Redis connected"));
redis.on("ready", () => {
  logger.info("Redis ready");
});
redis.on("error", (err) => logger.error("Redis error", err as Error));
redis.on("close", () => logger.warn("Redis connection closed"));

// Small in-memory buffer for events produced while Redis is unavailable.
const EVENT_BUFFER: Array<Record<string, string | number>> = [];
const MAX_BUFFER = 1000;

async function flushBuffer() {
  if (redis.status !== "ready") return;
  while (EVENT_BUFFER.length > 0) {
    const payload = EVENT_BUFFER.shift();
    if (!payload) break;
    try {
      await publishReportEvent(payload);
    } catch (err) {
      logger.error("Failed to flush buffered event, pushing back", err as Error);
      EVENT_BUFFER.unshift(payload);
      break; // stop trying for now
    }
  }
}

export async function publishReportEvent(payload: Record<string, string | number>) {
  // If redis isn't ready, buffer the event (capped) and return
  if (redis.status !== "ready") {
    if (EVENT_BUFFER.length >= MAX_BUFFER) {
      // drop oldest
      EVENT_BUFFER.shift();
    }
    EVENT_BUFFER.push(payload);
    logger.warn("Redis not ready — buffered report event", { bufferSize: EVENT_BUFFER.length });
    return;
  }

  // Flatten payload into field/value sequence expected by XADD
  const entries: Array<string | number> = [];
  for (const [k, v] of Object.entries(payload)) {
    entries.push(k, String(v));
  }
  try {
    await redis.xadd("reports-stream", "*", ...entries);
    // try to flush any buffered events
    if (EVENT_BUFFER.length > 0) {
      setImmediate(() => void flushBuffer());
    }
  } catch (err) {
    logger.error("Error publishing to Redis — buffering event", err as Error);
    if (EVENT_BUFFER.length >= MAX_BUFFER) EVENT_BUFFER.shift();
    EVENT_BUFFER.push(payload);
  }
}
