"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";

type Bar = { label: string; value: number; highlight?: boolean };

export function BarChart({ bars, height = 180 }: { bars: Bar[]; height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const max = Math.max(...bars.map((b) => b.value));

  useEffect(() => {
    if (!ref.current) return;
    const els = ref.current.querySelectorAll<HTMLElement>("[data-bar]");
    anime({
      targets: els,
      height: (el: HTMLElement) => {
        const v = parseFloat(el.dataset.value || "0");
        return `${(v / max) * 100}%`;
      },
      duration: 900,
      delay: anime.stagger(40),
      easing: "easeOutCubic",
    });
  }, [max]);

  return (
    <div ref={ref} className="flex items-end justify-between gap-1.5" style={{ height }}>
      {bars.map((b) => (
        <div key={b.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
          <div
            data-bar
            data-value={b.value}
            className={`w-full bar-chart-bar ${b.highlight ? "bg-[#FFC000]" : "bg-[#FFC000]/25"}`}
            style={{ height: 0 }}
          />
          <span className="text-[9px] text-[#555] uppercase tracking-wider">{b.label}</span>
        </div>
      ))}
    </div>
  );
}
