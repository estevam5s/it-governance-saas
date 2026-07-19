"use client";

import { Clock, Eye, Layers, GitMerge } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "90% menos tempo",
    description:
      "Redução drástica no tempo de preparação para auditorias e geração de relatórios de compliance.",
    metric: "−90%",
    label: "tempo operacional",
  },
  {
    icon: Eye,
    title: "Visibilidade total",
    description:
      "Cada ativo, risco e processo de TI visível em tempo real para gestores e auditores.",
    metric: "100%",
    label: "rastreabilidade",
  },
  {
    icon: Layers,
    title: "Centralização",
    description:
      "Documentação, políticas, contratos e evidências em um único repositório governado.",
    metric: "1",
    label: "fonte da verdade",
  },
  {
    icon: GitMerge,
    title: "Processos integrados",
    description:
      "Mudanças, incidentes e riscos conectados automaticamente aos ativos impactados.",
    metric: "24/7",
    label: "monitoramento",
  },
];

export function Benefits() {
  return (
    <section className="relative py-28 md:py-36 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-16">
          <p className="reveal section-label mb-5">05 — Benefícios</p>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.05] mb-6" data-reveal-delay="100">
            Resultados que<br />
            <span className="text-[#FFC000] italic font-extralight">
              sua equipe sente.
            </span>
          </h2>
          <p className="reveal text-lg text-[#7D7D7D] font-light leading-relaxed" data-reveal-delay="200">
            Mais do que software, o GovTI entrega governança real com impacto
            mensurável.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/5">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              className="reveal-scale bg-black p-8 md:p-12 group hover:bg-[#0a0a0a] transition-colors duration-300"
              data-reveal-delay={`${(i % 2) * 100}`}
            >
              <div className="flex items-start gap-8">
                <div className="flex-1">
                  <div className="w-12 h-12 border border-white/10 flex items-center justify-center mb-6 group-hover:border-[#FFC000]/40 transition-colors">
                    <b.icon
                      size={22}
                      className="text-[#7D7D7D] group-hover:text-[#FFC000] transition-colors"
                    />
                  </div>
                  <h3 className="text-2xl font-light text-white mb-3 tracking-tight">
                    {b.title}
                  </h3>
                  <p className="text-sm text-[#7D7D7D] leading-relaxed font-light">
                    {b.description}
                  </p>
                </div>
                <div className="text-right hidden sm:block">
                  <div className="text-4xl font-extralight text-[#FFC000] mb-1">
                    {b.metric}
                  </div>
                  <div className="text-[10px] text-[#555] uppercase tracking-wider">
                    {b.label}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
