import { admissionSteps } from "@/lib/content";
import { BOOK_DEMO_HREF } from "@/lib/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, type SectionTone } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

/** Admission steps as a horizontal timeline (vertical on mobile). Ink band on the home page. */
export function AdmissionTimeline({ tone = "ink", showCta = true }: { tone?: SectionTone; showCta?: boolean }) {
  const dark = tone === "ink";
  return (
    <Section tone={tone} labelledBy="steps-heading">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          id="steps-heading"
          label="Admission"
          title="How admission works"
          intro="Four steps. The first two cost nothing, and you decide after the demo class."
        />
        {showCta && (
          <ButtonLink href={BOOK_DEMO_HREF} size="lg" className="self-start lg:self-auto">
            Book a free demo
          </ButtonLink>
        )}
      </div>

      <Reveal>
        <ol className="relative mt-14 grid gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden className={cn("absolute top-0 bottom-0 left-[11px] w-px lg:top-[11px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto", dark ? "bg-paper/25" : "bg-ink/25")} />
          {admissionSteps.map((step, i) => (
            <li key={step.title} className="relative pl-12 lg:pt-14 lg:pl-0">
              <span aria-hidden className={cn("absolute top-0 left-0 size-[23px] rounded-full border-2", dark ? "border-accent-light bg-ink" : "border-accent bg-paper")} />
              <p className={cn("font-serif text-[clamp(3rem,5vw,4.5rem)] leading-none tabular-nums", dark ? "text-accent-light" : "text-accent-ink")}>
                {i + 1}
              </p>
              <h3 className="mt-4 font-sans text-lg font-semibold">{step.title}</h3>
              <p className={cn("mt-2 max-w-xs", dark ? "text-paper/75" : "text-ink-soft")}>{step.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
