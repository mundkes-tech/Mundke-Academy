import { cn } from "@/lib/utils";
import { Container } from "./Container";

const tones = {
  paper: "bg-transparent",
  tint: "bg-tint",
  ink: "on-dark bg-ink text-paper/80",
} as const;

export type SectionTone = keyof typeof tones;

/**
 * Full-bleed section: the background runs edge to edge, the content sits in the
 * shared wide container. Alternate tones down a page (paper, tint, ink).
 */
export function Section({
  id,
  tone = "paper",
  labelledBy,
  className,
  containerClassName,
  children,
}: {
  id?: string;
  tone?: SectionTone;
  labelledBy?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("section-y", tones[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
