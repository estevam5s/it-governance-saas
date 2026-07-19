"use client";

import { useEffect } from "react";
import anime from "animejs";

/**
 * Animates elements inside a dashboard page on mount.
 * Targets: [data-animate] with stagger.
 */
export function useDashAnimate() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-animate]");
    if (targets.length === 0) return;

    anime({
      targets: targets,
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 600,
      delay: anime.stagger(60),
      easing: "easeOutCubic",
    });
  }, []);
}
