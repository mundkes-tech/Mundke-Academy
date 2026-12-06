import { heroFacts } from "@/lib/content";
import { institute, locationLabel } from "@/lib/institute";
import { BOOK_DEMO_HREF } from "@/lib/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";

/** Full-bleed hero: text on the left, the photo fills the right 55% to the screen edge. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative lg:min-h-[calc(90svh-4.5rem)]">
      <Photo
        photo="lectureRoom"
        priority
        sizes="(min-width: 1024px) 55vw, 100vw"
        className="aspect-[16/10] w-full sm:aspect-[2/1] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[55%]"
      />
      <div className="wrap relative flex lg:min-h-[calc(90svh-4.5rem)] lg:items-center">
        <div className="py-12 sm:py-16 lg:w-[45%] lg:py-24 lg:pr-[clamp(24px,4vw,72px)]">
          <p className="eyebrow text-accent-ink">{locationLabel()}</p>
          <h1
            id="hero-heading"
            className="mt-6 text-[clamp(2.6rem,6.2vw,5.5rem)] leading-[1.02] tracking-[-0.03em]"
          >
            Coaching for classes 8 to 12, <span className="mark-underline">JEE, NEET and GUJCET</span> in{" "}
            {institute.location.city}.
          </h1>
          <p className="mt-7 max-w-lg text-lg text-ink-soft sm:text-xl">
            GSEB and CBSE students learn in small groups, with regular classes, a short test every week and time set aside for
            doubts. Start with a free demo class.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={BOOK_DEMO_HREF} size="lg">
              Book a free demo
            </ButtonLink>
            <ButtonLink href="/courses" variant="secondary" size="lg">
              View courses
            </ButtonLink>
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-sm text-muted" aria-label="What we cover">
            {heroFacts.map((f, i) => (
              <li key={f} className="flex items-center gap-5">
                {i > 0 && <span aria-hidden className="size-1 rotate-45 bg-accent" />}
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
