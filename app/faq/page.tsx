import { Suspense } from "react";
import type { Metadata } from "next";
import { getFaqs, settle } from "@/lib/data";
import { institute } from "@/lib/institute";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { Section } from "@/components/ui/Section";
import { DataUnavailable } from "@/components/ui/DataUnavailable";
import { JsonLd } from "@/components/ui/JsonLd";
import { RowsSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = pageMetadata({
  title: "Questions",
  description: `Answers to common questions about courses, free demo classes, batch timings, fees and parent updates at ${institute.name}, a coaching institute in ${institute.location.city}, ${institute.location.region}.`,
  path: "/faq",
});

async function FaqGroups() {
  const faqs = await settle(getFaqs());
  if (!faqs) return <DataUnavailable what="the questions" />;
  const categories = [...new Set(faqs.map((f) => f.category))];
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="space-y-16 lg:space-y-24">
        {categories.map((cat) => (
          <section key={cat} aria-labelledby={`faq-${cat}`} className="grid-12 gap-y-6">
            <h2 id={`faq-${cat}`} className="col-span-12 text-[1.75rem] sm:text-[2.25rem] lg:col-span-5">
              {cat}
            </h2>
            <Accordion className="col-span-12 lg:col-span-7">
              {faqs
                .filter((f) => f.category === cat)
                .map((f) => (
                  <AccordionItem key={f.id} title={f.question}>
                    <p>{f.answer}</p>
                  </AccordionItem>
                ))}
            </Accordion>
          </section>
        ))}
      </div>
    </>
  );
}

export default function FaqPage() {
  return (
    <>
      <PageHero
        label="FAQ"
        title="Questions and answers"
        description="About enquiries, demo classes, batches, fees and how parents are kept informed."
        crumbs={[{ name: "FAQ", path: "/faq" }]}
      />
      <Section>
        <Suspense fallback={<RowsSkeleton rows={8} />}>
          <FaqGroups />
        </Suspense>
      </Section>
    </>
  );
}
