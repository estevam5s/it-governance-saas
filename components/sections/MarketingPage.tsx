"use client";

import { useEffect, useRef, type ReactNode } from "react";
import anime from "animejs";
import { NavBar } from "@/components/sections/NavBar";
import { Footer } from "@/components/sections/Footer";
import { useAnimeScroll } from "@/hooks/use-anime-scroll";

interface MarketingPageProps {
  children: ReactNode;
  title?: string;
}

export function MarketingPage({ children }: MarketingPageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  useAnimeScroll();

  useEffect(() => {
    // Staggered entrance for [data-page-anim] elements on mount
    const targets = heroRef.current?.querySelectorAll<HTMLElement>("[data-page-anim]");
    if (targets && targets.length > 0) {
      anime({
        targets: Array.from(targets),
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        delay: anime.stagger(80),
        easing: "easeOutCubic",
      });
    }
  }, []);

  return (
    <main className="bg-black min-h-screen">
      <NavBar />
      <div ref={heroRef}>{children}</div>
      <Footer />
    </main>
  );
}

export function PageHero({
  label,
  title,
  highlight,
  description,
}: {
  label: string;
  title: string;
  highlight?: string;
  description?: string;
}) {
  return (
    <section className="pt-36 pb-16 px-6 md:px-10 relative overflow-hidden">
      {/* Grid backdrop */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,192,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,192,0,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 0%, rgba(255,192,0,0.06) 0%, transparent 55%)" }} />
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <p className="section-label mb-5" data-page-anim>{label}</p>
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-tight text-white leading-[1.05] mb-6"
          data-page-anim
        >
          {title}{" "}
          {highlight && <span className="text-[#FFC000] italic font-thin">{highlight}</span>}
        </h1>
        {description && (
          <p
            className="text-base md:text-lg text-[#7D7D7D] font-light leading-relaxed max-w-2xl mx-auto"
            data-page-anim
          >
            {description}
          </p>
        )}
        <div
          className="mt-8 w-16 h-px mx-auto opacity-40"
          style={{ background: "linear-gradient(to right, transparent, #FFC000, transparent)" }}
          data-page-anim
        />
      </div>
    </section>
  );
}
