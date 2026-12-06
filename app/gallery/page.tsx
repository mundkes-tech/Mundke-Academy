import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { gallery } from "@/lib/content";
import { institute } from "@/lib/institute";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";

export const metadata: Metadata = pageMetadata({
  title: "Gallery",
  description: `Photos from classes and tests at ${institute.name}, a coaching institute in ${institute.location.city}, ${institute.location.region} for classes 8 to 12 (GSEB and CBSE), JEE, NEET and GUJCET.`,
  path: "/gallery",
});

/** Built from lib/content.ts. While the gallery is empty this route is a 404 at build time. */
export default function GalleryPage() {
  if (!gallery.length) notFound();
  return (
    <>
      <PageHero title="Gallery" description="Photos from classes and events." crumbs={[{ name: "Gallery", path: "/gallery" }]} />
      <Section>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <li key={item.photo}>
              <figure>
                <Photo photo={item.photo} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3]" />
                <figcaption className="mt-2 text-sm text-muted">{item.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
