"use client";

import { Check, ArrowRight } from "lucide-react";

const solutions = [
  {
    problem: "Riscos não mapeados",
    solution:
      "Matriz de riscos automatizada com monitoramento contínuo e alertas proativos em tempo real.",
  },
  {
    problem: "Documentação espalhada",
    solution:
      "Centralização de toda documentação técnica, políticas e processos em um repositório único e versionado.",
  },
  {
    problem: "Conformidade incerta",
    solution:
      "Painéis de compliance com LGPD, ISO 27001 e frameworks prontos para auditoria a qualquer momento.",
  },
  {
    problem: "Falta de visibilidade",
    solution:
      "Dashboards executivos com KPIs em tempo real, indicadores operacionais e relatórios automatizados.",
  },
];

export function Solution() {
  return (
    <section className="relative py-28 md:py-36 bg-[#050505] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <p className="reveal section-label mb-5">02 — A solução</p>
            <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.05] mb-6" data-reveal-delay="100">
              Uma plataforma.<br />
              <span className="text-[#FFC000] italic font-extralight">
                Toda a governança.
              </span>
            </h2>
            <p className="reveal text-lg text-[#7D7D7D] font-light leading-relaxed mb-8" data-reveal-delay="200">
              O GovTI consolida em um único ambiente os pilares fundamentais
              da governança corporativa de TI — da gestão de ativos à
              auditoria, do compliance à documentação.
            </p>
            <a
              href="#funcionalidades"
              className="reveal inline-flex items-center gap-2 text-sm text-[#FFC000] hover:gap-3 transition-all duration-200 tracking-wide"
              data-reveal-delay="300"
            >
              Ver funcionalidades
              <ArrowRight size={14} />
            </a>
          </div>

          {/* Right - problem → solution pairs */}
          <div className="lg:col-span-7 space-y-px">
            {solutions.map((item, i) => (
              <div
                key={item.problem}
                className="reveal-right bg-black border border-white/5 p-8 hover:border-[#FFC000]/20 transition-colors duration-300 group"
                data-reveal-delay={`${i * 100}`}
              >
                <div className="flex items-start gap-5">
                  <div className="flex flex-col items-center pt-1">
                    <span className="text-[10px] text-[#333] font-mono">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-sm text-[#555] line-through">
                        {item.problem}
                      </span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check
                        size={18}
                        className="text-[#FFC000] flex-shrink-0 mt-0.5"
                      />
                      <p className="text-base md:text-lg text-white font-light leading-relaxed">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
