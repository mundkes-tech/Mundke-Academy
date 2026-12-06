import { Suspense } from "react";
import type { Metadata } from "next";
import { institute } from "@/lib/institute";
import { organizationJsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { Hero } from "@/components/home/Hero";
import { TeachStrip } from "@/components/home/TeachStrip";
import { CourseFinderSection } from "@/components/home/CourseFinderSection";
import { CourseTiles } from "@/components/home/CourseTiles";
import { HowClassesRun } from "@/components/home/HowClassesRun";
import { ImageBreak } from "@/components/home/ImageBreak";
import { TypicalWeek } from "@/components/home/TypicalWeek";
import { AdmissionTimeline } from "@/components/home/AdmissionTimeline";
import { Testimonials } from "@/components/home/Testimonials";
import { FaqPreview } from "@/components/home/FaqPreview";
import { DemoCta } from "@/components/home/DemoCta";

const homeTitle = `${institute.tagline} in ${institute.location.city}, ${institute.location.region}`;

// The layout's title template does not apply to the page in its own segment, so the home title is absolute.
export const metadata: Metadata = {
  ...pageMetadata({
    title: homeTitle,
    description: `${institute.name} in ${institute.location.city}, ${institute.location.region} teaches classes 8 to 12 (GSEB and CBSE) and prepares students for JEE, NEET and GUJCET. Book a free demo class.`,
    path: "/",
  }),
  title: { absolute: `${homeTitle} | ${institute.name}` },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <Hero />
      <TeachStrip />
      <CourseFinderSection />
      <CourseTiles />
      <HowClassesRun />
      <ImageBreak />
      <TypicalWeek />
      <AdmissionTimeline />
      {/* Hidden until real testimonials exist. */}
      <Suspense fallback={null}>
        <Testimonials />
      </Suspense>
      <FaqPreview />
      <DemoCta />
    </>
  );
}
