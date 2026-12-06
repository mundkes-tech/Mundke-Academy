import { Photo } from "@/components/ui/Photo";

/** Full-bleed panoramic photo with a single line of text over a dark band. */
export function ImageBreak() {
  return (
    <section aria-label="Study at the institute" className="on-dark relative">
      <Photo photo="library" sizes="100vw" decorative className="aspect-[4/3] w-full sm:aspect-[21/9] lg:aspect-[3/1]" />
      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/85 via-ink/30 to-transparent">
        <div className="wrap pb-[clamp(28px,5vw,72px)]">
          <p className="max-w-4xl font-serif text-[clamp(1.75rem,4vw,3.75rem)] leading-[1.1] text-paper">
            Clear explanations, steady practice and time to ask questions.
          </p>
        </div>
      </div>
    </section>
  );
}
