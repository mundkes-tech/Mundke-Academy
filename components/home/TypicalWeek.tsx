import { sampleWeek, type WeekBlock } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const styles: Record<WeekBlock["kind"], string> = {
  class: "border border-ink/70 bg-paper text-ink",
  doubt: "border border-dashed border-ink/40 bg-transparent text-ink-soft",
  test: "border border-accent bg-accent text-white",
};

const legend: { kind: WeekBlock["kind"]; label: string }[] = [
  { kind: "class", label: "Class" },
  { kind: "doubt", label: "Doubt session or review" },
  { kind: "test", label: "Weekly test" },
];

export function TypicalWeek() {
  return (
    <Section tone="tint" labelledBy="week-heading">
      <div className="grid-12 gap-y-10">
        <SectionHeading
          id="week-heading"
          label="A typical week"
          title="What a week looks like"
          intro="Classes on weekdays, doubt sessions in between and a short test at the end of the week."
          className="col-span-12 lg:col-span-4"
        />
        <div className="col-span-12 lg:col-span-8">
          <Reveal>
            <ol className="grid grid-cols-3 gap-px border border-line-strong bg-line-strong sm:grid-cols-6" aria-label="Sample week">
              {sampleWeek.map((d) => (
                <li key={d.day} className="flex min-h-56 flex-col bg-tint p-3 sm:min-h-72 sm:p-4">
                  <p className="eyebrow text-muted">
                    <abbr title={d.day} className="no-underline">
                      {d.short}
                    </abbr>
                  </p>
                  <ul className="mt-4 flex flex-1 flex-col gap-2">
                    {d.blocks.map((b, i) => (
                      <li key={i} className={cn("rounded-sm px-2.5 py-3 text-sm leading-tight", styles[b.kind], b.kind === "class" && "flex-1")}>
                        {b.label}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Reveal>
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
              {legend.map((l) => (
                <li key={l.kind} className="flex items-center gap-2">
                  <span aria-hidden className={cn("size-3.5 rounded-sm", styles[l.kind])} />
                  {l.label}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted">Sample timetable. Actual timings are confirmed at admission.</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
