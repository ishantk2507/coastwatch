import mongoose, { Document, Schema } from "mongoose";

export interface IMedia extends Document {
  report_id: mongoose.Types.ObjectId;
  s3_key: string;
  mime?: string;
  size?: number;
  thumb_key?: string;
  created_at: Date;
}

const MediaSchema = new Schema<IMedia>({
  report_id: { type: Schema.Types.ObjectId, ref: "Report", required: true },
  s3_key: { type: String, required: true },
  mime: { type: String },
  size: { type: Number },
  thumb_key: { type: String },
  created_at: { type: Date, default: () => new Date() },
});

export const Media = mongoose.models.Media || mongoose.model<IMedia>("Media", MediaSchema);
