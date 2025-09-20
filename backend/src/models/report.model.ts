import mongoose, { Document, Schema } from "mongoose";

export interface IReport extends Document {
  user_id: string;
  role?: string;
  text?: string;
  hazard_type?: string;
  status?: string;
  lang_code?: string;
  loc: { type: "Point"; coordinates: [number, number] };
  created_at: Date;
}

const ReportSchema = new Schema<IReport>({
  user_id: { type: String, required: true },
  role: { type: String, default: "citizen" },
  text: { type: String },
  hazard_type: { type: String },
  status: { type: String, default: "new" },
  lang_code: { type: String, default: "en" },
  loc: {
    type: { type: String, enum: ["Point"], required: true },
    coordinates: { type: [Number], required: true }, // [lon, lat]
  },
  created_at: { type: Date, default: () => new Date() },
});

ReportSchema.index({ loc: "2dsphere" });
ReportSchema.index({ created_at: -1 });

export const Report = mongoose.models.Report || mongoose.model<IReport>("Report", ReportSchema);
