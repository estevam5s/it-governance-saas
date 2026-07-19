"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 1248, suffix: "+", label: "Ativos governados" },
  { value: 94, suffix: "%", label: "Compliance médio" },
  { value: 99.9, suffix: "%", label: "Uptime garantido", decimals: 1 },
  { value: 500, suffix: "+", label: "Empresas ativas" },
];

function StatItem({
  value,
  suffix,
  label,
  decimals,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
  delay: number;
}) {
  const [start, setStart] = useState(false);
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setStart(true), delay);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [delay]);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const duration = 2000;
    const step = (ts: number) => {
      if (startTime === null) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(value * eased);
      if (progress < 1) requestAnimationFrame(step);
      else setCount(value);
    };
    requestAnimationFrame(step);
  }, [start, value]);

  const display =
    decimals && decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toString();

  return (
    <div ref={ref} className="text-center px-4 py-8">
      <div className="stat-number text-[#FFC000] mb-3">
        {display}
        <span className="text-white">{suffix}</span>
      </div>
      <div className="text-xs text-[#7D7D7D] uppercase tracking-wider font-light">
        {label}
      </div>
    </div>
  );
}

export function Stats() {
  return (
    <section className="relative py-24 md:py-32 bg-black overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,192,0,0.04) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {stats.map((s, i) => (
            <StatItem key={s.label} {...s} delay={i * 200} />
          ))}
        </div>
      </div>
    </section>
  );
}
