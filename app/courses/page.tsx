import { Suspense } from "react";
import type { Metadata } from "next";
import { getCourses, settle } from "@/lib/data";
import { institute } from "@/lib/institute";
import { pageMetadata } from "@/lib/seo";
import { classLevelLabel, CLASS_LEVELS, COURSE_CATEGORIES, COURSE_MODES, type CourseFilters as Filters } from "@/lib/types";
import { CourseFilters } from "@/components/courses/CourseFilters";
import { CourseList } from "@/components/courses/CourseList";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { DataUnavailable } from "@/components/ui/DataUnavailable";
import { RowsSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = pageMetadata({
  title: "Courses",
  description: `Courses at ${institute.name}, ${institute.location.city}, ${institute.location.region}: classes 8 to 12 for GSEB and CBSE, JEE Main, NEET, GUJCET and Olympiad foundation. Compare classes and batches.`,
  path: "/courses",
});

const categoryLabel: Record<string, string> = { School: "School (GSEB and CBSE)", Foundation: "Foundation and Olympiad" };

function pick(value: string | string[] | undefined, allowed: readonly string[]) {
  const v = Array.isArray(value) ? value[0] : value;
  return v && allowed.includes(v) ? v : undefined;
}

async function Listing({ searchParams }: { searchParams: PageProps<"/courses">["searchParams"] }) {
  const sp = await searchParams;
  const q = (Array.isArray(sp.q) ? sp.q[0] : sp.q)?.trim().slice(0, 80) || undefined;
  const filters: Filters = {
    category: pick(sp.category, COURSE_CATEGORIES),
    classLevel: pick(sp.class, CLASS_LEVELS),
    mode: pick(sp.mode, COURSE_MODES),
    q,
  };

  const [all, courses] = await Promise.all([settle(getCourses()), settle(getCourses(filters))]);
  if (!all || !courses) return <DataUnavailable what="the course list" />;

  // Only offer filter values that at least one course has.
  const categories = COURSE_CATEGORIES.filter((c) => all.some((x) => x.category === c)).map((c) => ({ value: c, label: categoryLabel[c] ?? c }));
  const classes = CLASS_LEVELS.filter((l) => all.some((x) => x.classLevels.includes(l))).map((l) => ({ value: l, label: classLevelLabel(l) }));
  const modes = COURSE_MODES.filter((m) => all.some((x) => x.mode === m)).map((m) => ({ value: m, label: m }));

  return (
    <>
      <CourseFilters categories={categories} classes={classes} modes={modes} current={filters} />
      <p className="mt-8 mb-4 text-sm text-muted" aria-live="polite">
        {courses.length === all.length ? `${all.length} courses` : `${courses.length} of ${all.length} courses`}
      </p>
      {courses.length ? (
        <CourseList courses={courses} headingLevel="h2" />
      ) : (
        <p className="border-t border-line py-8 text-ink-soft">No course matches these filters. Try clearing one of them.</p>
      )}
    </>
  );
}

export default function CoursesPage(props: PageProps<"/courses">) {
  return (
    <>
      <PageHero
        label="Courses"
        title="Courses for classes 8 to 12 and entrance exams"
        description="Classes 8 to 12 for GSEB and CBSE, and preparation for JEE, NEET and GUJCET. Fees are shared on request."
        photo="openBooks"
        crumbs={[{ name: "Courses", path: "/courses" }]}
      />
      <Section className="pt-12 sm:pt-16">
        <Suspense fallback={<RowsSkeleton rows={7} />}>
          <Listing searchParams={props.searchParams} />
        </Suspense>
      </Section>
    </>
  );
}
