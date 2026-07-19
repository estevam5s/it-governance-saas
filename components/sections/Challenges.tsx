"use client";

import { AlertTriangle, FileQuestion, ShieldOff, Eye } from "lucide-react";

const challenges = [
  {
    icon: AlertTriangle,
    title: "Riscos invisíveis",
    description:
      "Vulnerabilidades e riscos de TI não mapeados, expondo a empresa a falhas operacionais e não conformidades.",
  },
  {
    icon: FileQuestion,
    title: "Documentação fragmentada",
    description:
      "Políticas, processos e documentação técnica espalhados em planilhas, e-mails e pastas desorganizadas.",
  },
  {
    icon: ShieldOff,
    title: "Conformidade incerta",
    description:
      "Dificuldade em comprovar conformidade com LGPD, ISO 27001 e outras normas durante auditorias.",
  },
  {
    icon: Eye,
    title: "Falta de visibilidade",
    description:
      "Sem indicadores centralizados, gestores não enxergam o estado real dos ativos e processos de TI.",
  },
];

export function Challenges() {
  return (
    <section className="relative py-28 md:py-36 bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <p className="reveal section-label mb-5">
            01 — Os desafios
          </p>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.05] mb-6" data-reveal-delay="100">
            A governança de TI é<br />
            <span className="text-[#FFC000] italic font-extralight">
              complexa por natureza.
            </span>
          </h2>
          <p className="reveal text-lg text-[#7D7D7D] font-light leading-relaxed" data-reveal-delay="200">
            Equipes de tecnologia enfrentam desafios crescentes para manter
            controle, compliance e visibilidade sobre o ambiente corporativo.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {challenges.map((c, i) => (
            <div
              key={c.title}
              className="reveal-scale bg-black p-8 md:p-10 hover:bg-[#0a0a0a] transition-colors duration-300 group"
              data-reveal-delay={`${i * 100}`}
            >
              <div className="w-12 h-12 border border-white/10 flex items-center justify-center mb-6 group-hover:border-[#FFC000]/40 transition-colors">
                <c.icon
                  size={22}
                  className="text-[#7D7D7D] group-hover:text-[#FFC000] transition-colors"
                />
              </div>
              <h3 className="text-xl font-light text-white mb-3 tracking-tight">
                {c.title}
              </h3>
              <p className="text-sm text-[#7D7D7D] leading-relaxed font-light">
                {c.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
