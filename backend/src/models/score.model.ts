import mongoose, { Document, Schema } from "mongoose";

export interface IScore extends Document {
  report_id: mongoose.Types.ObjectId;
  model_version: string;
  relevance?: number;
  informativeness?: number;
  category?: string;
  severity?: string;
  rumor_score?: number;
  image_informative?: number | null;
  scored_at: Date;
}

const ScoreSchema = new Schema<IScore>({
  report_id: { type: Schema.Types.ObjectId, ref: "Report", required: true },
  model_version: { type: String },
  relevance: { type: Number },
  informativeness: { type: Number },
  category: { type: String },
  severity: { type: String },
  rumor_score: { type: Number },
  image_informative: { type: Number },
  scored_at: { type: Date, default: () => new Date() },
});

export const Score = mongoose.models.Score || mongoose.model<IScore>("Score", ScoreSchema);
