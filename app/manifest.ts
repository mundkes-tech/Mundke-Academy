import type { MetadataRoute } from "next";
import { institute, locationLabel } from "@/lib/institute";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${institute.name}, ${institute.tagline}`,
    short_name: institute.name,
    description: `${institute.tagline} in ${locationLabel()} for classes 8 to 12, JEE, NEET and GUJCET.`,
    start_url: "/",
    display: "browser",
    background_color: "#FBFAF7",
    theme_color: "#FBFAF7",
    lang: "en-IN",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
