import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Accordion built on <details>/<summary>: keyboard support and no-JS behaviour
 * come from the browser. Items are separated by thin rules, not boxes.
 */
export function Accordion({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("border-t border-line", className)}>{children}</div>;
}

export function AccordionItem({
  title,
  children,
  defaultOpen = false,
  meta,
}: {
  title: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  meta?: React.ReactNode;
}) {
  return (
    <details className="group border-b border-line" open={defaultOpen}>
      <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-4 text-left font-medium text-ink">
        <span className="flex-1">{title}</span>
        {meta && <span className="hidden text-sm text-muted tabular-nums sm:inline">{meta}</span>}
        <Plus aria-hidden className="size-4 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45" />
      </summary>
      <div className="pb-5 text-ink-soft">{children}</div>
    </details>
  );
}
