"use server";

import { headers } from "next/headers";
import { createEnquiry, type EnquiryState } from "@/lib/enquiries";

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  return createEnquiry(formData, ip);
}
