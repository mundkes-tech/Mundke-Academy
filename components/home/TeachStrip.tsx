import { teachStrip } from "@/lib/content";

function Words({ clone = false }: { clone?: boolean }) {
  return (
    <ul
      aria-hidden={clone || undefined}
      data-drift-clone={clone || undefined}
      className="flex shrink-0 items-center"
      aria-label={clone ? undefined : "Classes and exams we teach"}
    >
      {teachStrip.map((w) => (
        <li key={w} className="flex items-center">
          <span className="px-[clamp(20px,3vw,48px)] font-serif text-[clamp(2.25rem,5vw,4.75rem)] leading-none whitespace-nowrap text-paper">
            {w}
          </span>
          <span aria-hidden className="size-2.5 rotate-45 bg-accent" />
        </li>
      ))}
    </ul>
  );
}

/** Full-bleed ink band listing what is taught. Drifts very slowly; static and wrapped with reduced motion. */
export function TeachStrip() {
  return (
    <section aria-label="What we teach" className="on-dark overflow-hidden border-y border-paper/10 bg-ink py-10 sm:py-14">
      <div data-drift-track className="flex w-max animate-drift hover:[animation-play-state:paused]">
        <Words />
        <Words clone />
      </div>
    </section>
  );
}
