import Image from "next/image";
import { blurDataURL, photos, photoSrc, type PhotoKey } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * A photo with the shared duotone treatment. Give the wrapper either a fixed
 * aspect ratio (aspect-*) or absolute positioning, so there is no layout shift.
 * Use `priority` only for the first image on a page: it loads eagerly with high
 * fetch priority (Next 16 replaces the old `priority` prop with this). Others lazy-load.
 */
export function Photo({
  photo,
  sizes,
  priority = false,
  className,
  imgClassName,
  decorative = false,
}: {
  photo: PhotoKey;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  decorative?: boolean;
}) {
  return (
    <div className={cn("duotone relative overflow-hidden", className)}>
      <Image
        src={photoSrc(photo)}
        alt={decorative ? "" : photos[photo].alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        placeholder="blur"
        blurDataURL={blurDataURL}
        className={cn("object-cover", imgClassName)}
      />
    </div>
  );
}
