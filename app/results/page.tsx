import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getToppers, settle } from "@/lib/data";
import { institute } from "@/lib/institute";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { DataUnavailable } from "@/components/ui/DataUnavailable";
import { RowsSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = pageMetadata({
  title: "Results",
  description: `Board and entrance exam results of ${institute.name} students in ${institute.location.city}, ${institute.location.region}, by year: GSEB and CBSE classes 10 and 12, JEE, NEET and GUJCET.`,
  path: "/results",
});

/** Exists only when result records exist; proxy.ts returns a real 404 otherwise. */
async function ResultsByYear() {
  const toppers = await settle(getToppers());
  if (!toppers) return <DataUnavailable what="results" />;
  if (!toppers.length) notFound();
  const years = [...new Set(toppers.map((t) => t.year))].sort((a, b) => b - a);
  return (
    <>
      <nav aria-label="Years" className="mb-10 flex flex-wrap gap-x-6 text-sm">
        {years.map((y) => (
          <a key={y} href={`#year-${y}`} className="link inline-flex min-h-11 items-center tabular-nums">
            {y}
          </a>
        ))}
      </nav>
      {years.map((year) => (
        <section key={year} id={`year-${year}`} aria-labelledby={`year-${year}-heading`} className="mb-14 scroll-mt-24">
          <h2 id={`year-${year}-heading`} className="text-2xl tabular-nums">
            {year}
          </h2>
          <table className="mt-5 w-full border-t border-line text-left">
            <thead>
              <tr className="border-b border-line text-sm text-muted">
                <th scope="col" className="py-3 pr-4 font-normal">Student</th>
                <th scope="col" className="py-3 pr-4 font-normal">Exam</th>
                <th scope="col" className="py-3 font-normal">Result</th>
              </tr>
            </thead>
            <tbody>
              {toppers
                .filter((t) => t.year === year)
                .map((t) => (
                  <tr key={t.id} className="border-b border-line">
                    <th scope="row" className="py-3 pr-4 font-medium text-ink">{t.name}</th>
                    <td className="py-3 pr-4">{t.exam}</td>
                    <td className="py-3 text-ink tabular-nums">{t.score}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </section>
      ))}
    </>
  );
}

export default function ResultsPage() {
  return (
    <>
      <PageHero title="Results" description="Board and entrance exam results, by year." crumbs={[{ name: "Results", path: "/results" }]} />
      <Section>
        <Suspense fallback={<RowsSkeleton rows={6} />}>
          <ResultsByYear />
        </Suspense>
      </Section>
    </>
  );
}
