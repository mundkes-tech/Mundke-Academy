import { Suspense } from "react";
import Link from "next/link";
import { getFaqs, settle } from "@/lib/data";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { DataUnavailable } from "@/components/ui/DataUnavailable";
import { Section } from "@/components/ui/Section";
import { SectionHeading, SplitSection } from "@/components/ui/SectionHeading";
import { RowsSkeleton } from "@/components/ui/Skeleton";

async function FaqList() {
  const faqs = await settle(getFaqs());
  if (!faqs) return <DataUnavailable what="the questions" />;
  return (
    <Accordion>
      {faqs.slice(0, 5).map((f) => (
        <AccordionItem key={f.id} title={f.question}>
          <p>{f.answer}</p>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function FaqPreview() {
  return (
    <Section labelledBy="faq-heading">
      <SplitSection
        heading={
          <>
            <SectionHeading id="faq-heading" label="Questions" title="What parents usually ask" />
            <Link href="/faq" className="link mt-4 inline-flex min-h-11 items-center">
              All questions
            </Link>
          </>
        }
      >
        <Suspense fallback={<RowsSkeleton rows={5} />}>
          <FaqList />
        </Suspense>
      </SplitSection>
    </Section>
  );
}
