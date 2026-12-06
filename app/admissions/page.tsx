import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { admissionDocuments } from "@/lib/content";
import { getFeeOverview, settle } from "@/lib/data";
import { institute } from "@/lib/institute";
import { pageMetadata } from "@/lib/seo";
import { formatFee } from "@/lib/utils";
import { EnquiryFormLoader } from "@/components/forms/EnquiryFormLoader";
import { AdmissionTimeline } from "@/components/home/AdmissionTimeline";
import { PageHero } from "@/components/layout/PageHero";
import { DataUnavailable } from "@/components/ui/DataUnavailable";
import { Section } from "@/components/ui/Section";
import { SectionHeading, SplitSection } from "@/components/ui/SectionHeading";
import { RowsSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = pageMetadata({
  title: "Admissions",
  description: `How admission works at ${institute.name}, ${institute.location.city}: enquiry, free demo class, counselling and joining. Documents needed and fees.`,
  path: "/admissions",
});

async function FeeTable() {
  const rows = await settle(getFeeOverview());
  if (!rows) return <DataUnavailable what="the fee table" />;
  return (
    <table className="w-full border-t border-ink/80 text-left">
      <thead>
        <tr className="border-b border-line-strong text-sm text-muted">
          <th scope="col" className="py-3 pr-4 font-normal">Course</th>
          <th scope="col" className="hidden py-3 pr-4 font-normal sm:table-cell">Duration</th>
          <th scope="col" className="py-3 text-right font-normal">Fee</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.slug} className="border-b border-line-strong">
            <th scope="row" className="py-4 pr-4 font-normal">
              <Link href={`/courses/${r.slug}`} className="link-quiet font-serif text-lg text-ink">
                {r.title}
              </Link>
            </th>
            <td className="hidden py-4 pr-4 text-sm sm:table-cell">{r.duration}</td>
            <td className="py-4 text-right text-sm whitespace-nowrap text-ink tabular-nums">{formatFee(r.fee)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        photo="notebookDesk"
        label="Admissions"
        title="Start with a free demo class"
        description="Admission starts with an enquiry and a demo class. You decide after the student has attended a class with a batch."
        crumbs={[{ name: "Admissions", path: "/admissions" }]}
      />

      <AdmissionTimeline tone="paper" showCta={false} />

      <Section tone="tint" labelledBy="documents-heading">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-4">
            <SectionHeading id="documents-heading" label="Documents" title="What to bring" intro="The final list is confirmed at admission." />
            <ul className="mt-8 border-t border-ink/80">
              {admissionDocuments.map((d) => (
                <li key={d} className="border-b border-line-strong py-4 text-lg">
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <SectionHeading
              label="Fees"
              title="Fees by course"
              intro="Fees depend on the course and batch. Details, including payment options, are shared at admission."
            />
            <div className="mt-8">
              <Suspense fallback={<RowsSkeleton rows={6} />}>
                <FeeTable />
              </Suspense>
            </div>
          </div>
        </div>
      </Section>

      <Section id="enquiry" labelledBy="enquiry-heading" className="scroll-mt-20">
        <SplitSection
          heading={
            <SectionHeading
              id="enquiry-heading"
              label="Enquire"
              title="Ask about admission"
              intro="Leave your details and we will call you to talk about the course, batch and fees."
            />
          }
        >
          <div className="on-light border border-line-strong bg-white p-6 sm:p-10">
            <EnquiryFormLoader variant="admission" sourcePage="/admissions" />
          </div>
        </SplitSection>
      </Section>
    </>
  );
}
