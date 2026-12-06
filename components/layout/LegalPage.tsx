import { PageHero } from "./PageHero";
import { Section } from "@/components/ui/Section";

/** Simple text page for privacy and terms. */
export function LegalPage({ title, path, sections }: { title: string; path: string; sections: { heading: string; body: string }[] }) {
  return (
    <>
      <PageHero title={title} description="Sample content for a demo website." crumbs={[{ name: title, path }]} />
      <Section>
        <div className="max-w-3xl space-y-10">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-2xl sm:text-3xl">{s.heading}</h2>
              <p className="mt-3 text-lg">{s.body}</p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
