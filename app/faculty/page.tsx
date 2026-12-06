import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFaculty, settle } from "@/lib/data";
import { institute } from "@/lib/institute";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { DataUnavailable } from "@/components/ui/DataUnavailable";
import { RowsSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = pageMetadata({
  title: "Faculty",
  description: `Teachers at ${institute.name}, ${institute.location.city}, ${institute.location.region}, with the subjects and classes they teach for GSEB and CBSE classes 8 to 12, JEE, NEET and GUJCET.`,
  path: "/faculty",
});

/** Exists only when faculty records exist; proxy.ts returns a real 404 otherwise. */
async function FacultyList() {
  const faculty = await settle(getFaculty());
  if (!faculty) return <DataUnavailable what="the faculty list" />;
  if (!faculty.length) notFound();
  return (
    <ul className="border-t border-line">
      {faculty.map((f) => (
        <li key={f.id} className="grid gap-2 border-b border-line py-6 md:grid-cols-[16rem_1fr] md:gap-10">
          <div>
            <h2 className="text-xl">{f.name}</h2>
            <p className="mt-1 text-sm text-muted">{f.subject}</p>
          </div>
          <div>
            <p className="text-ink">{f.qualification}</p>
            {f.experienceYears > 0 && <p className="mt-1 text-sm text-muted tabular-nums">{f.experienceYears} years of teaching</p>}
            {f.bio && <p className="mt-3 max-w-2xl">{f.bio}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function FacultyPage() {
  return (
    <>
      <PageHero title="Faculty" description="The teachers who take classes at the institute." crumbs={[{ name: "Faculty", path: "/faculty" }]} />
      <Section>
        <Suspense fallback={<RowsSkeleton rows={4} />}>
          <FacultyList />
        </Suspense>
      </Section>
    </>
  );
}
