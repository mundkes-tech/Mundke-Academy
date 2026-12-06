import { getTestimonials, settle } from "@/lib/data";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Words from parents and students. Renders nothing until real testimonials
 * exist in the database (none are seeded).
 */
export async function Testimonials() {
  const items = await settle(getTestimonials());
  if (!items?.length) return null;
  return (
    <Section labelledBy="testimonials-heading">
      <SectionHeading id="testimonials-heading" title="From parents and students" />
      <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
        {items.slice(0, 4).map((t) => (
          <li key={t.id}>
            <figure className="border-l-2 border-accent pl-5">
              <blockquote className="font-serif text-lg text-ink">{t.text}</blockquote>
              <figcaption className="mt-3 text-sm text-muted">
                {t.name}, {t.role.toLowerCase()}, {t.course}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
