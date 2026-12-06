"use client";

import Form from "next/form";
import Link from "next/link";
import { Search } from "lucide-react";
import { inputClasses } from "@/components/forms/Field";
import { buttonClasses } from "@/components/ui/Button";

type Option = { value: string; label: string };

/**
 * GET form, so filters live in the URL (?category=&class=&mode=&q=) and work
 * without JavaScript. With JavaScript, changing a select applies it straight away.
 */
export function CourseFilters({
  categories,
  classes,
  modes,
  current,
}: {
  categories: Option[];
  classes: Option[];
  modes: Option[];
  current: { category?: string; classLevel?: string; mode?: string; q?: string };
}) {
  const active = Boolean(current.category || current.classLevel || current.mode || current.q);
  const submit = (e: React.ChangeEvent<HTMLSelectElement>) => e.currentTarget.form?.requestSubmit();

  const select = (name: string, label: string, options: Option[], value?: string) => (
    <div>
      <label htmlFor={`filter-${name}`} className="mb-1.5 block text-sm text-muted">
        {label}
      </label>
      <select id={`filter-${name}`} name={name} defaultValue={value ?? ""} onChange={submit} className={inputClasses(false, "appearance-auto")}>
        <option value="">Any</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <Form action="/courses" scroll={false} className="grid gap-4 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto] lg:items-end">
      <div className="sm:col-span-2 lg:col-span-1">
        <label htmlFor="filter-q" className="mb-1.5 block text-sm text-muted">
          Search
        </label>
        <div className="relative">
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
          <input
            id="filter-q"
            name="q"
            type="search"
            defaultValue={current.q ?? ""}
            placeholder="Subject, class or exam"
            autoComplete="off"
            enterKeyHint="search"
            className={inputClasses(false, "pl-10")}
          />
        </div>
      </div>
      {select("category", "Course type", categories, current.category)}
      {select("class", "Class", classes, current.classLevel)}
      {select("mode", "Mode", modes, current.mode)}
      <div className="flex items-center gap-4 sm:col-span-2 lg:col-span-1">
        <button type="submit" className={buttonClasses({ variant: "secondary" })}>
          Apply
        </button>
        {active && (
          <Link href="/courses" scroll={false} className="link text-sm">
            Clear
          </Link>
        )}
      </div>
    </Form>
  );
}
