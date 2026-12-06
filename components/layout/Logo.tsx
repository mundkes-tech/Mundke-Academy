import Link from "next/link";
import { institute } from "@/lib/institute";
import { cn } from "@/lib/utils";

/** "M" monogram, shared with the favicon and Open Graph image. */
function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <rect width="32" height="32" rx="6" fill="#14213D" />
      <path d="M8.5 22.5V10h2.2l5.3 7.4 5.3-7.4h2.2v12.5h-2.6v-7.9L16 21.3l-4.9-6.7v7.9z" fill="#FBFAF7" />
      <rect x="8.5" y="24.5" width="15" height="1.6" fill="#C2542D" />
    </svg>
  );
}

export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex min-h-11 items-center gap-3", className)}>
      <LogoMark className="size-8 shrink-0" />
      <span className="leading-tight">
        {/* The visible name is the link's accessible name; the space keeps the two lines apart for screen readers. */}
        <span className={cn("block font-serif text-base font-medium sm:text-lg", dark ? "text-paper" : "text-ink")}>{institute.name}</span>{" "}
        <span className={cn("block text-xs", dark ? "text-paper/70" : "text-muted")}>{institute.tagline}</span>
      </span>
    </Link>
  );
}
