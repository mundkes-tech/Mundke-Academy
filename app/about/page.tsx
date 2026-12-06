import type { Metadata } from "next";
import Link from "next/link";
import { institute, locationLabel } from "@/lib/institute";
import { BOOK_DEMO_HREF } from "@/lib/navigation";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { SectionHeading, SplitSection } from "@/components/ui/SectionHeading";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: `${institute.name} is a coaching institute in ${institute.location.city}, ${institute.location.region} for classes 8 to 12 (GSEB and CBSE), JEE, NEET and GUJCET. How classes, tests and parent updates work.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        photo="handWriting"
        label="About"
        title={`${institute.name}, ${institute.location.city}`}
        description={`A coaching institute in ${locationLabel()} for school students in classes 8 to 12 and for students preparing for JEE, NEET and GUJCET.`}
        crumbs={[{ name: "About", path: "/about" }]}
      />

      <Section labelledBy="who-heading">
        <SplitSection heading={<SectionHeading id="who-heading" label="Who it is for" title="Students who want steady, structured help" />}>
          <div className="max-w-2xl space-y-5 text-lg">
            <p>
              Students in classes 8 to 12 who study under GSEB (Gujarat Board) or CBSE and want regular help with their school
              subjects.
            </p>
            <p>
              Students in classes 11 and 12 Science who are preparing for JEE Main, NEET-UG or GUJCET alongside their board
              exams, and younger students who want an early start through a foundation course.
            </p>
          </div>
        </SplitSection>
      </Section>

      <Section tone="tint" labelledBy="teach-heading">
        <SplitSection heading={<SectionHeading id="teach-heading" label="What we teach" title="School subjects and entrance exams" />}>
          <dl className="border-t border-ink/80">
            {institute.programmes.map((p) => (
              <div key={p.name} className="grid gap-1 border-b border-line-strong py-5 sm:grid-cols-[16rem_1fr] sm:gap-8">
                <dt className="font-serif text-xl text-ink">{p.name}</dt>
                <dd className="text-lg">{p.detail}</dd>
              </div>
            ))}
          </dl>
          <Link href="/courses" className="link mt-4 inline-flex min-h-11 items-center">
            See all courses
          </Link>
        </SplitSection>
      </Section>

      <Section labelledBy="run-heading">
        <SplitSection sticky heading={<SectionHeading id="run-heading" label="How classes run" title="The same structure for every course" />}>
          <ol>
            {institute.howClassesRun.map((item, i) => (
              <li key={item.title} className="grid grid-cols-[auto_1fr] items-baseline gap-x-8 border-t border-line py-7 first:border-t-ink/80">
                <span aria-hidden className="outline-type font-serif text-[clamp(3rem,6vw,5rem)] leading-[0.8] text-accent tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-2xl">{item.title}</h3>
                  <p className="mt-2 text-lg">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </SplitSection>
      </Section>

      <Photo photo="lectureRoom" sizes="100vw" decorative className="aspect-[2/1] w-full sm:aspect-[3/1]" />

      {institute.stats.length > 0 && (
        <Section tone="tint" labelledBy="numbers-heading">
          <SplitSection heading={<SectionHeading id="numbers-heading" title="In numbers" />}>
            <dl className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {institute.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse border-t border-ink/80 pt-3">
                  <dt className="text-sm text-muted">{s.label}</dt>
                  <dd className="font-serif text-5xl text-ink tabular-nums">{s.value}</dd>
                </div>
              ))}
            </dl>
          </SplitSection>
        </Section>
      )}

      <Section tone="ink" labelledBy="where-heading">
        <SplitSection heading={<SectionHeading id="where-heading" label="Where we are" title={locationLabel()} />}>
          <p className="max-w-xl text-xl text-paper/80">{institute.visitNote}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={BOOK_DEMO_HREF} size="lg">
              Book a free demo
            </ButtonLink>
            <ButtonLink href="/contact" variant="outlineLight" size="lg">
              Contact
            </ButtonLink>
          </div>
        </SplitSection>
      </Section>
    </>
  );
}
