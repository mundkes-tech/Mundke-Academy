import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const facultySchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    subject: { type: String, required: true },
    qualification: { type: String, required: true },
    experienceYears: { type: Number, required: true, min: 0 },
    bio: { type: String, required: true },
    initials: { type: String, required: true, maxlength: 3 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export type FacultyDoc = InferSchemaType<typeof facultySchema>;

export const FacultyModel: Model<FacultyDoc> =
  (models.Faculty as Model<FacultyDoc> | undefined) ?? model<FacultyDoc>("Faculty", facultySchema);
