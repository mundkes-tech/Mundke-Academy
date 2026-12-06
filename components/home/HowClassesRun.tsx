import { institute } from "@/lib/institute";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading, SplitSection } from "@/components/ui/SectionHeading";

export function HowClassesRun() {
  return (
    <Section labelledBy="run-heading">
      <SplitSection
        sticky
        heading={
          <SectionHeading
            id="run-heading"
            label="How classes run"
            title={
              <>
                The same <span className="mark-underline">structure</span> for every course
              </>
            }
            intro="Four parts, every week of the year."
          />
        }
      >
        <ol>
          {institute.howClassesRun.map((item, i) => (
            <li key={item.title} className="border-t border-line first:border-t-ink/80">
              <Reveal className="grid grid-cols-[auto_1fr] items-baseline gap-x-[clamp(20px,3vw,48px)] py-8 sm:py-10">
                <span aria-hidden className="outline-type font-serif text-[clamp(4rem,8vw,7.5rem)] leading-[0.8] text-accent tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[1.6rem] sm:text-[2rem]">{item.title}</h3>
                  <p className="mt-2 max-w-md text-lg text-ink-soft">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </SplitSection>
    </Section>
  );
}
