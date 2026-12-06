import { cn } from "@/lib/utils";

/** The wide content column: 1480px max with fluid side padding (see `wrap` in globals.css). */
export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("wrap", className)}>{children}</div>;
}
