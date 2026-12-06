import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const faqSchema = new Schema(
  {
    question: { type: String, required: true, unique: true, trim: true },
    answer: { type: String, required: true },
    category: { type: String, required: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export type FaqDoc = InferSchemaType<typeof faqSchema>;

export const FaqModel: Model<FaqDoc> = (models.Faq as Model<FaqDoc> | undefined) ?? model<FaqDoc>("Faq", faqSchema);
