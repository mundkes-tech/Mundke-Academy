import { connectToDatabase } from "./db";
import { sendOwnerNotification } from "./notify";
import { institute } from "./institute";
import { rateLimit } from "./rate-limit";
import { enquirySchema, firstErrors, HONEYPOT_FIELD, type FieldErrors } from "./validation";
import { EnquiryModel } from "@/models/Enquiry";

export type EnquiryState =
  | { status: "idle" }
  | { status: "success"; name: string; course?: string }
  | { status: "error"; message: string; fieldErrors: FieldErrors };

const RATE_LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 };

/** "call or WhatsApp us" only names the channels that are actually set in lib/institute.ts. */
function otherWays() {
  const ways = [institute.phone && "call", institute.whatsapp && "WhatsApp"].filter(Boolean);
  return ways.length ? `, or ${ways.join(" or ")} us` : "";
}

/**
 * Validates and stores an enquiry. Framework-free so it can be tested on its own;
 * the server action in app/actions/enquiry.ts only adds the request's IP.
 */
export async function createEnquiry(formData: FormData, ip: string): Promise<EnquiryState> {
  // Honeypot: bots fill every field. Pretend it worked and store nothing.
  const trap = formData.get(HONEYPOT_FIELD);
  if (typeof trap === "string" && trap.trim() !== "") {
    return { status: "success", name: "" };
  }

  const limited = rateLimit(`enquiry:${ip}`, RATE_LIMIT);
  if (!limited.allowed) {
    const minutes = Math.max(1, Math.ceil(limited.retryAfterMs / 60000));
    return {
      status: "error",
      message: `You have sent several enquiries in a short time. Please try again in ${minutes} minute${minutes > 1 ? "s" : ""}${otherWays()}.`,
      fieldErrors: {},
    };
  }

  const raw = Object.fromEntries(
    [...formData.entries()].filter(([key, value]) => typeof value === "string" && key !== HONEYPOT_FIELD && !key.startsWith("$")),
  );
  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: firstErrors(parsed.error) };
  }

  try {
    await connectToDatabase();
    const doc = await EnquiryModel.create({ ...parsed.data, status: "new" });
    await sendOwnerNotification({
      id: doc._id.toString(),
      type: parsed.data.type,
      courseInterest: parsed.data.courseInterest,
      sourcePage: parsed.data.sourcePage,
    });
  } catch (error) {
    console.error("[enquiry] could not save:", error instanceof Error ? error.message : "unknown error");
    return {
      status: "error",
      message: `Sorry, we could not send your enquiry just now. Please try again in a moment${otherWays()}.`,
      fieldErrors: {},
    };
  }

  return { status: "success", name: parsed.data.name.split(" ")[0], course: parsed.data.courseInterest };
}
