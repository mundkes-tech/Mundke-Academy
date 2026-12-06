"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ClassLevel, CourseSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

type Goal = { key: string; label: string; matches: (c: CourseSummary) => boolean };

const isSchoolStage = (c: CourseSummary, levels: ClassLevel[]) => c.classLevels.some((l) => levels.includes(l));
const isEarly = (c: CourseSummary) => c.classLevels.every((l) => Number(l) <= 10);

/** One question: the class or the goal. Every school course covers both GSEB and CBSE, so the board is not asked. */
const GOALS: Goal[] = [
  { key: "8-10", label: "Class 8 to 10", matches: (c) => c.category === "School" && isSchoolStage(c, ["8", "9", "10"]) },
  { key: "11-12", label: "Class 11 and 12 Science", matches: (c) => c.category === "School" && isSchoolStage(c, ["11", "12"]) },
  { key: "JEE", label: "JEE", matches: (c) => c.category === "JEE" },
  { key: "NEET", label: "NEET", matches: (c) => c.category === "NEET" },
  { key: "GUJCET", label: "GUJCET", matches: (c) => c.category === "GUJCET" },
  {
    key: "Foundation",
    label: "Foundation",
    matches: (c) => c.category === "Foundation" || ((c.category === "JEE" || c.category === "NEET") && isEarly(c)),
  },
];

function Choice({
  name,
  value,
  checked,
  onChange,
  children,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  children: React.ReactNode;
}) {
  return (
    <label
      className={cn(
        "relative inline-flex min-h-12 cursor-pointer items-center rounded-md border px-5 text-[0.95rem] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-ink",
        checked ? "border-ink bg-ink text-paper" : "border-line-strong bg-paper text-ink hover:border-ink",
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      {children}
    </label>
  );
}

/** Pick the class or goal; matching courses update instantly (client-side filtering). */
export function CourseFinder({ courses }: { courses: CourseSummary[] }) {
  const id = useId();
  const goals = GOALS.filter((g) => courses.some(g.matches));
  const [goalKey, setGoalKey] = useState<string>(goals[0]?.key ?? "");
  const goal = goals.find((g) => g.key === goalKey) ?? goals[0];
  const results = goal ? courses.filter(goal.matches) : courses;

  return (
    <div className="grid-12 gap-y-10">
      <div className="col-span-12 lg:col-span-5">
        <fieldset>
          <legend className="eyebrow mb-4 text-muted">Class or goal</legend>
          <div className="flex flex-wrap gap-2">
            {goals.map((g) => (
              <Choice key={g.key} name={`${id}-goal`} value={g.key} checked={goal?.key === g.key} onChange={() => setGoalKey(g.key)}>
                {g.label}
              </Choice>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="col-span-12 lg:col-span-7">
        <p className="eyebrow mb-4 text-muted" aria-live="polite">
          {results.length} {results.length === 1 ? "course" : "courses"}
          {goal ? `: ${goal.label}` : ""}
        </p>
        <ul className="border-t border-ink/80">
          {results.map((c) => (
            <li key={c.slug} className="grid gap-4 border-b border-line py-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <h3 className="text-2xl sm:text-[1.75rem]">{c.title}</h3>
                <p className="mt-1.5 text-sm text-muted">
                  {c.grade} · {c.board} · {c.mode}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link href={`/courses/${c.slug}`} className="link-quiet inline-flex min-h-11 items-center text-sm text-ink">
                  View details
                </Link>
                <Link href={`/courses/${c.slug}#book-demo`} className="link inline-flex min-h-11 items-center gap-1.5 text-sm">
                  Book a free demo for this course
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
