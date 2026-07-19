"use client";

import {
  Boxes,
  FileText,
  ShieldAlert,
  ClipboardCheck,
  BookOpen,
  BarChart3,
  BadgeCheck,
  HardDrive,
  GitBranch,
  KeyRound,
  Truck,
  LayoutDashboard,
} from "lucide-react";

const features = [
  {
    icon: Boxes,
    title: "Gestão de Ativos",
    description:
      "Inventário completo de hardware e software com ciclo de vida, atribuições e histórico de manutenções.",
  },
  {
    icon: FileText,
    title: "Políticas Internas",
    description:
      "Criação, versionamento e distribuição de políticas corporativas com aceite e rastreabilidade.",
  },
  {
    icon: ShieldAlert,
    title: "Gestão de Riscos",
    description:
      "Matriz de riscos com avaliação de impacto, probabilidade, mitigação e monitoramento contínuo.",
  },
  {
    icon: ClipboardCheck,
    title: "Auditorias",
    description:
      "Planejamento, execução e relatórios de auditoria interna e externa com evidências centralizadas.",
  },
  {
    icon: BookOpen,
    title: "Documentação Técnica",
    description:
      "Repositório centralizado de documentação técnica com busca, versionamento e controle de acesso.",
  },
  {
    icon: BarChart3,
    title: "Indicadores (KPIs)",
    description:
      "KPIs operacionais e estratégicos em tempo real com metas, tendências e alertas inteligentes.",
  },
  {
    icon: BadgeCheck,
    title: "Compliance",
    description:
      "Frameworks de compliance (LGPD, ISO 27001, ITIL) com checklists e trilhas de evidências.",
  },
  {
    icon: HardDrive,
    title: "Inventário",
    description:
      "Inventário automático de hardware e software com descoberta, classificações e auditoria.",
  },
  {
    icon: GitBranch,
    title: "Gestão de Mudanças",
    description:
      "Fluxo de aprovação de mudanças com CAB, janelas, rollback e impacto em ativos relacionados.",
  },
  {
    icon: KeyRound,
    title: "Gestão de Acessos",
    description:
      "Controle granular de permissões, revisões periódicas e trilhas de auditoria de acesso.",
  },
  {
    icon: Truck,
    title: "Gestão de Fornecedores",
    description:
      "Cadastro de fornecedores, contratos, SLAs e avaliações de desempenho em um único lugar.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboards",
    description:
      "Dashboards executivos personalizáveis com widgets, drill-down e exportação de relatórios.",
  },
];

export function Features() {
  return (
    <section
      id="funcionalidades"
      className="relative py-28 md:py-36 bg-black"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <p className="reveal section-label mb-5">03 — Funcionalidades</p>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.05] mb-6" data-reveal-delay="100">
            Tudo o que sua equipe<br />
            <span className="text-[#FFC000] italic font-extralight">
              precisa em um lugar.
            </span>
          </h2>
          <p className="reveal text-lg text-[#7D7D7D] font-light leading-relaxed" data-reveal-delay="200">
            Doze módulos integrados cobrindo todo o espectro da governança de
            TI corporativa.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="reveal feature-card bg-black p-8 group"
              data-reveal-delay={`${(i % 3) * 100}`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center group-hover:border-[#FFC000]/40 group-hover:bg-[#FFC000]/5 transition-all duration-300">
                  <f.icon
                    size={22}
                    className="text-[#7D7D7D] group-hover:text-[#FFC000] transition-colors"
                  />
                </div>
                <span className="text-[10px] text-[#333] font-mono mt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="text-xl font-light text-white mb-3 tracking-tight">
                {f.title}
              </h3>
              <p className="text-sm text-[#7D7D7D] leading-relaxed font-light">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
