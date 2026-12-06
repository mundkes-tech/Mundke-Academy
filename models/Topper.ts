import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const topperSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    exam: { type: String, required: true },
    score: { type: String, required: true },
    year: { type: Number, required: true },
    course: { type: String, required: true },
    initials: { type: String, required: true, maxlength: 3 },
    quote: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

topperSchema.index({ name: 1, year: 1, exam: 1 }, { unique: true });
topperSchema.index({ year: -1, order: 1 });

export type TopperDoc = InferSchemaType<typeof topperSchema>;

export const TopperModel: Model<TopperDoc> =
  (models.Topper as Model<TopperDoc> | undefined) ?? model<TopperDoc>("Topper", topperSchema);
