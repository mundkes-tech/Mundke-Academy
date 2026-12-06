import type { MetadataRoute } from "next";
import { absoluteUrl, allowIndexing } from "@/lib/seo";

/**
 * Disallows everything unless ALLOW_INDEXING=true at build time (this is a demo site).
 * When indexing is on, crawlers skip the login placeholder and any API routes.
 */
export default function robots(): MetadataRoute.Robots {
  const sitemap = absoluteUrl("/sitemap.xml");
  if (!allowIndexing) return { rules: { userAgent: "*", disallow: "/" }, sitemap };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/login", "/api/"] }, sitemap };
}
