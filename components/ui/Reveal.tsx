"use client";

import { useEffect, useRef } from "react";

/**
 * Gentle fade and rise when content scrolls into view (once).
 * Server HTML is fully visible. After hydration the observer's first report says
 * whether the block is already on screen: if it is, nothing changes; if it is
 * below the fold, it is hidden and revealed when scrolled to. No layout is
 * forced during hydration, there is no flash, and nothing is lost without JavaScript.
 * With prefers-reduced-motion the component does nothing (see also globals.css).
 */
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false;
          // Above the fold or already passed: leave it as rendered.
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            observer.disconnect();
            return;
          }
          el.dataset.reveal = "hidden";
          return;
        }
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "shown";
        observer.disconnect();
      },
      // No margin: a block hidden on the first report is entirely below the viewport, so nothing visible disappears.
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} style={delay ? ({ "--reveal-delay": `${delay}s` } as React.CSSProperties) : undefined}>
      {children}
    </div>
  );
}
