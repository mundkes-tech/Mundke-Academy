import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { CLASS_LEVELS, COURSE_CATEGORIES, COURSE_MODES } from "@/lib/types";

const courseSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, enum: COURSE_CATEGORIES },
    grade: { type: String, required: true },
    classLevels: { type: [{ type: String, enum: CLASS_LEVELS }], default: [] },
    board: { type: String, required: true },
    subjects: { type: [String], default: [] },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    syllabus: {
      type: [{ _id: false, title: { type: String, required: true }, topics: { type: [String], default: [] } }],
      default: [],
    },
    duration: { type: String, required: true },
    batchTimings: {
      type: [
        {
          _id: false,
          label: { type: String, required: true },
          days: { type: String, required: true },
          time: { type: String, required: true },
        },
      ],
      default: [],
    },
    mode: { type: String, required: true, enum: COURSE_MODES },
    // Whole rupees. Optional: the UI shows "Fee on request" when it is not set.
    fee: { type: Number, min: 0, validate: Number.isInteger, default: null },
    features: { type: [String], default: [] },
    isFeatured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

courseSchema.index({ category: 1, order: 1 });

export type CourseDoc = InferSchemaType<typeof courseSchema>;

// Reuse the compiled model on hot reload instead of compiling it twice.
export const CourseModel: Model<CourseDoc> =
  (models.Course as Model<CourseDoc> | undefined) ?? model<CourseDoc>("Course", courseSchema);
