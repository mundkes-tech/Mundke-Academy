import type { MetadataRoute } from "next";
import { gallery } from "@/lib/content";
import { getContentAvailability, getCourseSlugs, settle } from "@/lib/data";
import { staticRoutes } from "@/lib/navigation";
import { absoluteUrl } from "@/lib/seo";

/** Only pages that exist and have content: optional sections are listed once they have records. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [slugs, available] = await Promise.all([settle(getCourseSlugs()), settle(getContentAvailability())]);
  const routes: string[] = [
    ...staticRoutes,
    ...(available?.faculty ? ["/faculty"] : []),
    ...(available?.results ? ["/results"] : []),
    ...(gallery.length ? ["/gallery"] : []),
    ...(slugs ?? []).map((s) => `/courses/${s}`),
  ];
  return routes.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.startsWith("/courses") ? 0.8 : 0.6,
  }));
}
