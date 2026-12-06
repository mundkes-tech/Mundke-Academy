import type { Metadata } from "next";
import { institute, locationLabel } from "@/lib/institute";
import { pageMetadata } from "@/lib/seo";
import { ContactLines } from "@/components/forms/ContactLines";
import { EnquiryFormLoader } from "@/components/forms/EnquiryFormLoader";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Contact ${institute.name} in ${institute.location.city}, ${institute.location.region} about courses for classes 8 to 12, JEE, NEET and GUJCET, or to book a free demo class. Visits are by appointment.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Talk to us about a course"
        description={`We are in ${locationLabel()}. Visits are by appointment, so please call or message us first and we will share directions.`}
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />
      <Section labelledBy="contact-heading">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <h2 id="contact-heading" className="text-[2rem] sm:text-[2.6rem]">
              Details
            </h2>
            <ContactLines className="mt-8 border-t border-ink/80" />
          </div>
          <div className="on-light col-span-12 lg:col-span-7">
            <div className="border border-line-strong bg-white p-6 sm:p-10">
              <h2 className="text-2xl">Send a message</h2>
              <p className="mt-2 mb-8 text-ink-soft">Questions about courses, batches or fees. We reply by phone or email.</p>
              <EnquiryFormLoader variant="contact" sourcePage="/contact" />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
