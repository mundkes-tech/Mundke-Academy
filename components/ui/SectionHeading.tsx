import { cn } from "@/lib/utils";

/** Left-aligned heading block: a small-caps label, a large serif title and an optional intro. */
export function SectionHeading({
  id,
  label,
  title,
  intro,
  className,
}: {
  id?: string;
  label?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {label && <p className="eyebrow mb-4 text-accent-ink [.on-dark_&]:text-accent-light">{label}</p>}
      <h2 id={id} className="text-[2rem] sm:text-[2.6rem] lg:text-[3.25rem]">
        {title}
      </h2>
      {intro && <p className="mt-5 text-lg text-ink-soft [.on-dark_&]:text-paper/75">{intro}</p>}
    </div>
  );
}

/** Heading on the left (optionally sticky), content on the right, on the 12-column grid. */
export function SplitSection({
  heading,
  sticky = false,
  children,
}: {
  heading: React.ReactNode;
  sticky?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid-12 gap-y-10">
      <div className="col-span-12 lg:col-span-5">
        <div className={cn(sticky && "lg:sticky lg:top-28")}>{heading}</div>
      </div>
      <div className="col-span-12 min-w-0 lg:col-span-7">{children}</div>
    </div>
  );
}
