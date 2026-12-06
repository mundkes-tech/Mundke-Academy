import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { courseMark } from "@/lib/course-mark";
import { getCourses, settle } from "@/lib/data";
import type { CourseSummary } from "@/lib/types";
import { cn } from "@/lib/utils";
import { DataUnavailable } from "@/components/ui/DataUnavailable";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Skeleton } from "@/components/ui/Skeleton";

function Tile({ course, feature = false }: { course: CourseSummary; feature?: boolean }) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col justify-between overflow-hidden border border-line-strong/70 bg-paper p-6 transition-colors duration-300 hover:border-ink sm:p-8",
        feature ? "min-h-[24rem] lg:min-h-full" : "min-h-[17rem]",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "outline-type pointer-events-none absolute -top-3 right-4 font-serif leading-none tracking-[-0.04em] text-ink/45 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] group-hover:text-accent",
          feature ? "text-[clamp(7rem,14vw,13rem)]" : "text-[clamp(4.5rem,7vw,6.5rem)]",
        )}
      >
        {courseMark(course)}
      </span>
      <p className="eyebrow relative text-muted">{course.category === "Foundation" ? "Foundation" : course.category}</p>
      <div className="relative mt-auto pt-16">
        <h3 className={cn(feature ? "text-[2rem] sm:text-[2.6rem]" : "text-[1.6rem]")}>
          <Link href={`/courses/${course.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {course.title}
          </Link>
        </h3>
        {feature && <p className="mt-4 max-w-md text-ink-soft">{course.shortDescription}</p>}
        <p className="mt-3 text-sm text-muted">
          {course.grade} · {course.board} · {course.mode}
        </p>
        <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink">
          View details
          <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </p>
      </div>
    </article>
  );
}

async function Tiles() {
  const courses = await settle(getCourses());
  if (!courses) return <DataUnavailable what="the course list" />;
  if (!courses.length) return null;
  const [first, ...rest] = courses;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li className="sm:col-span-2 lg:row-span-2">
        <Reveal className="h-full">
          <Tile course={first} feature />
        </Reveal>
      </li>
      {rest.map((c, i) => (
        <li key={c.slug}>
          <Reveal className="h-full" delay={(i % 3) * 0.06}>
            <Tile course={c} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function CourseTiles() {
  return (
    <Section tone="tint" labelledBy="courses-heading">
      <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="courses-heading"
          label="Courses"
          title="School subjects and entrance exams"
          intro="Fees are shared on request and confirmed at admission."
        />
        <Link href="/courses" className="link inline-flex min-h-11 items-center text-sm">
          All courses, with filters
        </Link>
      </div>
      <Suspense
        fallback={
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-72" />
            ))}
          </div>
        }
      >
        <Tiles />
      </Suspense>
    </Section>
  );
}
