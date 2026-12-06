import { z } from "zod";

const ENQUIRY_VARIANTS = ["demo", "admission", "contact"] as const;
export type EnquiryVariant = (typeof ENQUIRY_VARIANTS)[number];

/** Accepts a 10-digit mobile number with optional spaces, dashes, "+91" or a leading "0"; returns the 10 digits. */
function normalisePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, { error: `Please keep this under ${max} characters.` })
    .optional()
    .transform((v) => (v ? v : undefined));

/** Shared by the client (instant feedback) and the server action (the real check). */
export const enquirySchema = z
  .object({
    type: z.enum(ENQUIRY_VARIANTS),
    name: z
      .string({ error: "Please enter your name." })
      .trim()
      .min(2, { error: "Please enter your name." })
      .max(80, { error: "Please keep the name under 80 characters." }),
    phone: z
      .string({ error: "Please enter a mobile number." })
      .transform(normalisePhone)
      .pipe(z.string().regex(/^[6-9]\d{9}$/, { error: "Enter a valid 10-digit Indian mobile number." })),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .optional()
      .transform((v) => (v ? v : undefined))
      .pipe(z.email({ error: "Enter a valid email address, or leave it blank." }).optional()),
    studentName: optionalText(80),
    studentClass: optionalText(40),
    courseInterest: optionalText(120),
    preferredTime: optionalText(60),
    message: optionalText(1000),
    sourcePage: optionalText(200),
  })
  .superRefine((data, ctx) => {
    if (data.type !== "contact" && !data.studentClass) {
      ctx.addIssue({ code: "custom", path: ["studentClass"], message: "Please choose the student's class." });
    }
    if (data.type === "demo" && !data.preferredTime) {
      ctx.addIssue({ code: "custom", path: ["preferredTime"], message: "Please choose a preferred time." });
    }
    if (data.type === "contact" && (!data.message || data.message.length < 10)) {
      ctx.addIssue({ code: "custom", path: ["message"], message: "Please write a short message (at least 10 characters)." });
    }
  });

export type EnquiryField = keyof z.input<typeof enquirySchema>;
export type FieldErrors = Partial<Record<EnquiryField, string>>;

/** Name of the hidden honeypot input. Humans never see or fill it. */
export const HONEYPOT_FIELD = "website";

export function firstErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as EnquiryField | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
