import mongoose, { Document, Schema } from "mongoose";

export interface ICluster extends Document {
  window_start: Date;
  window_end: Date;
  cluster_id: string | number;
  centroid: { type: "Point"; coordinates: [number, number] };
  count: number;
  params_json?: Record<string, unknown>;
}

const ClusterSchema = new Schema<ICluster>({
  window_start: { type: Date, required: true },
  window_end: { type: Date, required: true },
  cluster_id: { type: Schema.Types.Mixed, required: true },
  centroid: {
    type: { type: String, enum: ["Point"], required: true },
    coordinates: { type: [Number], required: true },
  },
  count: { type: Number, required: true },
  params_json: { type: Schema.Types.Mixed },
});

ClusterSchema.index({ centroid: "2dsphere" });

export const Cluster = mongoose.models.Cluster || mongoose.model<ICluster>("Cluster", ClusterSchema);
