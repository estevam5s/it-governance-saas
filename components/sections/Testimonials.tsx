"use client";

import { Quote, Star, ArrowUpRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "Reduzimos em 87% o tempo de preparação para auditorias. O GovTI centralizou o que antes vivia em dezenas de planilhas.",
    author: "Mariana Costa",
    role: "CISO · Banco Meridian",
    company: "MERIDIAN",
    metric: "−87% tempo de auditoria",
    avatar: "MC",
  },
  {
    quote:
      "Pela primeira vez temos visibilidade completa dos ativos de TI e dos riscos associados. Mudou a forma de gerir a operação.",
    author: "Rafael Andrade",
    role: "Diretor de TI · Nordtech",
    company: "NORDTECH",
    metric: "1.248 ativos mapeados",
    avatar: "RA",
  },
  {
    quote:
      "Implementamos em três semanas. A equipe aderiu sem resistência porque a interface é limpa e os processos fazem sentido.",
    author: "Juliana Reis",
    role: "Gerente de Compliance · Axioma",
    company: "AXIOMA",
    metric: "3 semanas para live",
    avatar: "JR",
  },
];

const stats = [
  { value: "500+", label: "empresas" },
  { value: "1.2M+", label: "ativos gerenciados" },
  { value: "98%", label: "satisfação (NPS)" },
  { value: "−80%", label: "tempo em auditorias" },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="relative py-28 md:py-36 bg-black overflow-hidden">
      {/* Dotted grid backdrop */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255,192,0,0.5) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 70% 50%, rgba(255,192,0,0.05) 0%, transparent 60%)" }} aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
        <div className="max-w-3xl mb-14">
          <p className="reveal section-label mb-5">08 — Depoimentos</p>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.05] mb-6" data-reveal-delay="100">
            Quem usa,<br />
            <span className="text-[#FFC000] italic font-extralight">recomenda.</span>
          </h2>
          <p className="reveal text-base text-[#7D7D7D] font-light max-w-xl" data-reveal-delay="200">
            Mais de 500 equipes de TI governam sua operação com o GovTI. Estes são alguns dos resultados.
          </p>
        </div>

        {/* Testimonial cards — premium dotted-border cards with avatar + metric */}
        <div className="grid md:grid-cols-3 gap-6 mb-16" data-stagger>
          {testimonials.map((t, i) => (
            <article
              key={t.author}
              data-stagger-item
              className="group relative border border-dotted border-white/15 bg-[#0a0a0a] p-8 flex flex-col transition-all duration-300 hover:border-[#FFC000]/40 hover:-translate-y-1.5"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {/* Quote icon */}
              <div className="footer-icon-btn mb-6 inline-flex">
                <Quote size={20} className="text-[#FFC000]" strokeWidth={1.5} />
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={12} className="text-[#FFC000] fill-[#FFC000]" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-base md:text-lg text-white font-light leading-relaxed flex-1 mb-8">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Metric badge */}
              <div className="mb-6 inline-flex items-center gap-2 self-start border border-[#FFC000]/20 bg-[#FFC000]/5 px-3 py-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FFC000]" />
                <span className="text-[10px] uppercase tracking-[0.15em] text-[#FFC000] font-medium">{t.metric}</span>
              </div>

              {/* Author */}
              <div className="border-t border-dotted border-white/15 pt-5 flex items-center gap-3">
                <div className="w-11 h-11 border border-[#FFC000]/30 bg-[#FFC000]/10 flex items-center justify-center text-[#FFC000] text-xs font-medium">
                  {t.avatar}
                </div>
                <div className="flex-1">
                  <div className="text-sm text-white font-light">{t.author}</div>
                  <div className="text-[11px] text-[#7D7D7D]">{t.role}</div>
                </div>
                <div className="text-[10px] tracking-[0.18em] text-[#555] font-medium">{t.company}</div>
              </div>

              {/* Hover arrow */}
              <ArrowUpRight size={16} className="absolute top-7 right-7 text-[#FFC000] opacity-0 group-hover:opacity-100 transition-opacity" />
            </article>
          ))}
        </div>

        {/* Stats strip — dotted top/bottom borders (footer.md) */}
        <div className="border-t border-b border-dotted border-white/15 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center" data-stagger>
            {stats.map((s) => (
              <div key={s.label} data-stagger-item>
                <div className="text-3xl md:text-5xl font-extralight text-white mb-2">{s.value}</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#7D7D7D]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
