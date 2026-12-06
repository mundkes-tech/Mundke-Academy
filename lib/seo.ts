import type { Metadata } from "next";
import { institute } from "./institute";
import type { Course, Faq } from "./types";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** Indexing is off unless ALLOW_INDEXING=true (this is a demo site). Read at build time. */
export const allowIndexing = process.env.ALLOW_INDEXING === "true";

export function absoluteUrl(path = "/") {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

/** The site-wide share image (app/opengraph-image.tsx). Pages with their own image pass `image`. */
const defaultShareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${institute.name}, ${institute.tagline}, ${institute.location.city}, ${institute.location.region}`,
};

/**
 * Per-page metadata with a canonical URL and matching Open Graph / Twitter fields.
 * `title` is the short page title; the layout's template adds "| Institute".
 * Setting openGraph on a page replaces the inherited one (file-based images included),
 * so the share image is always set here.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
}): Metadata {
  const fullTitle = `${title} | ${institute.name}`;
  const shareImage = image ? { ...defaultShareImage, ...image } : defaultShareImage;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: institute.name,
      locale: "en_IN",
      type: "website",
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [shareImage.url] },
  };
}

export function organizationJsonLd() {
  const { location } = institute;
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${siteUrl}/#organization`,
    name: institute.name,
    description: institute.description,
    url: siteUrl,
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/opengraph-image"),
    address: {
      "@type": "PostalAddress",
      addressLocality: location.city,
      addressRegion: location.region,
      addressCountry: location.country,
    },
    areaServed: location.city,
    ...(institute.phone ? { telephone: institute.phone } : {}),
    ...(institute.email ? { email: institute.email } : {}),
    ...(institute.social.length ? { sameAs: institute.social.map((s) => s.href) } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: institute.name,
    url: siteUrl,
    inLanguage: "en-IN",
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function courseJsonLd(course: Course) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.shortDescription,
    url: absoluteUrl(`/courses/${course.slug}`),
    educationalLevel: course.grade,
    about: course.subjects,
    provider: { "@type": "EducationalOrganization", "@id": `${siteUrl}/#organization`, name: institute.name, url: siteUrl },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: course.mode === "Offline" ? "Onsite" : course.mode === "Online" ? "Online" : "Blended",
      location: `${institute.location.city}, ${institute.location.region}`,
    },
    ...(typeof course.fee === "number"
      ? { offers: { "@type": "Offer", price: course.fee, priceCurrency: "INR", category: "Paid" } }
      : {}),
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}
