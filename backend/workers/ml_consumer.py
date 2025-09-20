"""Simple ML consumer: reads Redis Streams and writes model_scores to MongoDB (stub scoring)."""
import os
import time
import redis
from pymongo import MongoClient
from datetime import datetime

REDIS_HOST = os.getenv("REDIS_HOST", "redis")
MONGO_URI = os.getenv("MONGO_URI", "mongodb://mongo:27017/coastwatch")

r = redis.Redis(host=REDIS_HOST, port=6379, decode_responses=True)
mc = MongoClient(MONGO_URI)
db = mc.get_default_database()

STREAM = "reports-stream"
GROUP = "triage-group"
CONSUMER = f"worker-{os.getpid()}"

try:
    r.xgroup_create(STREAM, GROUP, id="$", mkstream=True)
except Exception:
    pass

print("ML consumer started")

while True:
    entries = r.xreadgroup(GROUP, CONSUMER, {STREAM: ">"}, count=1, block=5000)
    if not entries:
        continue
    for stream_name, messages in entries:
        for msg_id, fields in messages:
            payload = fields
            score = {
                "report_id": payload.get("report_id"),
                "model_version": "v0.1",
                "relevance": 0.9,
                "informativeness": 0.7,
                "category": "unknown",
                "rumor_score": 0.1,
                "image_informative": None,
                "scored_at": datetime.utcnow(),
                "raw_payload": payload,
            }
            db.model_scores.insert_one(score)
            r.xack(STREAM, GROUP, msg_id)
            print("Scored", payload.get("report_id"))
