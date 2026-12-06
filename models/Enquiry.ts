import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

export const ENQUIRY_TYPES = ["demo", "admission", "contact"] as const;
/** Lead pipeline. This collection becomes the CRM leads list in the ERP. */
export const ENQUIRY_STATUSES = ["new", "contacted", "demo-scheduled", "admitted", "lost"] as const;

const enquirySchema = new Schema(
  {
    type: { type: String, required: true, enum: ENQUIRY_TYPES },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true },
    email: { type: String, trim: true, lowercase: true },
    studentName: { type: String, trim: true },
    studentClass: { type: String },
    courseInterest: { type: String },
    preferredTime: { type: String },
    message: { type: String },
    sourcePage: { type: String },
    status: { type: String, enum: ENQUIRY_STATUSES, default: "new", index: true },
    notes: { type: String, default: "" },
  },
  { timestamps: true },
);

enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ phone: 1 });

export type EnquiryDoc = InferSchemaType<typeof enquirySchema>;

export const EnquiryModel: Model<EnquiryDoc> =
  (models.Enquiry as Model<EnquiryDoc> | undefined) ?? model<EnquiryDoc>("Enquiry", enquirySchema);
