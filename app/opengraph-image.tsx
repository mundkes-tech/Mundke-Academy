import { institute, locationLabel } from "@/lib/institute";
import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = `${institute.name}, ${institute.tagline}, ${locationLabel()}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard({ heading: "Coaching for classes 8 to 12, JEE, NEET and GUJCET.", detail: `GSEB and CBSE · ${locationLabel()}` });
}
