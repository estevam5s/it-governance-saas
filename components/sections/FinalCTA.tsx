"use client";

import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section
      id="cta"
      className="relative py-32 md:py-44 bg-[#050505] border-y border-white/5 overflow-hidden"
    >
      {/* Background grid */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="ctaGrid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="rgba(255,192,0,0.06)"
              strokeWidth="0.5"
            />
          </pattern>
          <radialGradient id="ctaMask" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="black" stopOpacity="1" />
            <stop offset="100%" stopColor="black" stopOpacity="0" />
          </radialGradient>
          <mask id="ctaFade">
            <rect width="100%" height="100%" fill="url(#ctaMask)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#ctaGrid)" mask="url(#ctaFade)" />
      </svg>

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,192,0,0.08) 0%, transparent 50%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto px-6 md:px-10 text-center">
        <p className="reveal section-label mb-6">10 — Comece agora</p>
        <h2 className="reveal text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-white leading-[1.05] mb-6" data-reveal-delay="100">
          Leve a governança de TI<br />
          <span className="text-[#FFC000] italic font-extralight">
            da sua empresa a outro nível.
          </span>
        </h2>
        <p className="reveal text-lg md:text-xl text-[#7D7D7D] font-light leading-relaxed max-w-2xl mx-auto mb-10" data-reveal-delay="200">
          Comece grátis hoje. Sem cartão de crédito. Implementação em poucas
          semanas e suporte em português.
        </p>

        <div
          className="reveal flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
          data-reveal-delay="300"
        >
          <a href="#" className="btn-gold w-full sm:w-auto justify-center">
            Começar grátis
            <ArrowRight size={16} />
          </a>
          <a
            href="#funcionalidades"
            className="btn-ghost w-full sm:w-auto justify-center"
          >
            Falar com vendas
          </a>
        </div>

        <div
          className="reveal flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[#555] text-xs"
          data-reveal-delay="400"
        >
          <span>14 dias grátis</span>
          <span className="w-1 h-1 bg-[#333] rounded-full" />
          <span>Sem cartão de crédito</span>
          <span className="w-1 h-1 bg-[#333] rounded-full" />
          <span>Suporte em português</span>
          <span className="w-1 h-1 bg-[#333] rounded-full" />
          <span>Cancele quando quiser</span>
        </div>
      </div>
    </section>
  );
}
