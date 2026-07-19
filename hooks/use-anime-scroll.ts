"use client";

import { useEffect } from "react";
import anime from "animejs";

/**
 * Scroll-driven animations using anime.js.
 * - Parallax on elements with [data-parallax]
 * - Reveal on scroll for .reveal / .reveal-left / .reveal-right / .reveal-scale
 * - Staggered card entrance for [data-stagger] groups
 */
export function useAnimeScroll() {
  useEffect(() => {
    // Reveal observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            const delay = (entry.target as HTMLElement).dataset.revealDelay;
            if (delay) {
              (entry.target as HTMLElement).style.transitionDelay = `${delay}ms`;
            }
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    const revealEls = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale"
    );
    revealEls.forEach((el) => observer.observe(el));

    // Staggered entrance for groups
    const staggerGroups = document.querySelectorAll<HTMLElement>("[data-stagger]");
    const staggerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll<HTMLElement>("[data-stagger-item]");
            anime({
              targets: items,
              opacity: [0, 1],
              translateY: [30, 0],
              scale: [0.95, 1],
              duration: 700,
              delay: anime.stagger(90),
              easing: "easeOutCubic",
            });
            staggerObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    staggerGroups.forEach((g) => staggerObserver.observe(g));

    // Parallax
    const parallaxEls = document.querySelectorAll<HTMLElement>("[data-parallax]");
    const onScroll = () => {
      const scrollY = window.scrollY;
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0.2");
        el.style.transform = `translateY(${scrollY * speed}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      staggerObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
}
