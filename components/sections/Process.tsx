"use client";

const steps = [
  {
    number: "01",
    title: "Diagnóstico",
    description:
      "Avaliamos o nível atual de maturidade da governança de TI da sua empresa e identificamos gaps.",
  },
  {
    number: "02",
    title: "Configuração",
    description:
      "Importamos ativos, políticas e documentos. Configuramos papéis, permissões e frameworks de compliance.",
  },
  {
    number: "03",
    title: "Operação",
    description:
      "Sua equipe passa a operar todos os módulos em um único ambiente, com dashboards e alertas em tempo real.",
  },
  {
    number: "04",
    title: "Evolução",
    description:
      "Indicadores e auditorias contínuas guiam melhorias. A governança evolui junto com a empresa.",
  },
];

export function Process() {
  return (
    <section className="relative py-28 md:py-36 bg-[#050505] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-16">
          <p className="reveal section-label mb-5">06 — Processo</p>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.05] mb-6" data-reveal-delay="100">
            Implementação em<br />
            <span className="text-[#FFC000] italic font-extralight">
              poucas semanas.
            </span>
          </h2>
          <p className="reveal text-lg text-[#7D7D7D] font-light leading-relaxed" data-reveal-delay="200">
            Um caminho claro do diagnóstico à operação, sem fricção e sem
            necessidade de equipe técnica dedicada.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-px bg-white/5 border border-white/5 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFC000]/20 to-transparent pointer-events-none" />

          {steps.map((step, i) => (
            <div
              key={step.number}
              className="reveal bg-black p-8 md:p-10 relative group"
              data-reveal-delay={`${i * 120}`}
            >
              <div className="text-5xl font-extralight text-[#FFC000]/30 group-hover:text-[#FFC000]/60 transition-colors mb-6">
                {step.number}
              </div>
              <h3 className="text-xl font-light text-white mb-3 tracking-tight">
                {step.title}
              </h3>
              <p className="text-sm text-[#7D7D7D] leading-relaxed font-light">
                {step.description}
              </p>
              {/* Dot */}
              <div className="absolute top-1/2 right-0 translate-x-1/2 w-2 h-2 bg-[#FFC000] rounded-full hidden md:block" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
