import type { PhotoKey } from "@/lib/images";
import type { Crumb } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Photo } from "@/components/ui/Photo";
import { Breadcrumbs } from "./Breadcrumbs";

/**
 * Full-bleed header for inner pages on the tint background: breadcrumbs, the
 * page's single h1 and an intro. With `photo`, the image fills the right 40% to
 * the screen edge (stacked above the text on mobile).
 */
export function PageHero({
  title,
  description,
  crumbs,
  photo,
  label,
  children,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  crumbs: Crumb[];
  photo?: PhotoKey;
  label?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative bg-tint">
      {photo && (
        <Photo
          photo={photo}
          priority
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="aspect-[21/9] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[40%]"
        />
      )}
      <div className="wrap relative">
        <div className={cn("py-12 sm:py-16 lg:py-24", photo ? "lg:w-[56%] lg:pr-12" : "lg:w-[72%]")}>
          <Breadcrumbs items={crumbs} />
          {label && <p className="eyebrow mt-10 text-accent-ink">{label}</p>}
          <h1 className={cn("text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.03] tracking-[-0.03em]", label ? "mt-4" : "mt-10")}>{title}</h1>
          {description && <p className="mt-6 max-w-2xl text-lg text-ink-soft sm:text-xl">{description}</p>}
          {children}
        </div>
      </div>
    </header>
  );
}
