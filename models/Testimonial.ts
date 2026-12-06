import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { TESTIMONIAL_ROLES } from "@/lib/types";

const testimonialSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, enum: TESTIMONIAL_ROLES },
    course: { type: String, required: true },
    text: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
  },
  { timestamps: true },
);

testimonialSchema.index({ name: 1, course: 1 }, { unique: true });

export type TestimonialDoc = InferSchemaType<typeof testimonialSchema>;

export const TestimonialModel: Model<TestimonialDoc> =
  (models.Testimonial as Model<TestimonialDoc> | undefined) ??
  model<TestimonialDoc>("Testimonial", testimonialSchema);
