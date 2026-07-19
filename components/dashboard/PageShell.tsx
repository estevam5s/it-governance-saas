"use client";

import { useEffect, useRef, type ReactNode } from "react";
import anime from "animejs";

/**
 * Wraps a dashboard page and animates [data-animate] children on mount
 * with a staggered fade+translate. Re-runs when the pathname-based key changes.
 */
export function PageShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const targets = ref.current?.querySelectorAll<HTMLElement>("[data-animate]");
    if (!targets || targets.length === 0) return;

    anime({
      targets: targets,
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 600,
      delay: anime.stagger(50),
      easing: "easeOutCubic",
    });
  }, []);

  return <div ref={ref}>{children}</div>;
}
