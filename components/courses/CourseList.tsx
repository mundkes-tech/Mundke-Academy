import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CourseSummary } from "@/lib/types";
import { formatFee } from "@/lib/utils";

/** Courses as a ruled list: title, class and board, duration and fee. */
export function CourseList({ courses, headingLevel = "h3" }: { courses: CourseSummary[]; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="border-t border-line">
      {courses.map((c) => (
        <li key={c.slug} className="group relative border-b border-line">
          <div className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
            <div>
              <Heading className="text-xl sm:text-[1.375rem]">
                <Link href={`/courses/${c.slug}`} className="link-quiet after:absolute after:inset-0 after:content-['']">
                  {c.title}
                </Link>
              </Heading>
              <p className="mt-1 text-sm text-muted">
                {c.grade} · {c.board} · {c.duration} · {c.mode}
              </p>
              <p className="mt-2 max-w-2xl text-ink-soft">{c.shortDescription}</p>
            </div>
            <p className="flex items-center gap-3 text-sm text-ink tabular-nums sm:justify-end">
              {formatFee(c.fee)}
              <ArrowRight aria-hidden className="size-4 text-accent transition-transform duration-200 group-hover:translate-x-1" />
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
