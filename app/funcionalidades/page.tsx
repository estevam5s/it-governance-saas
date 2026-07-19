"use client";

import { MarketingPage, PageHero } from "@/components/sections/MarketingPage";
import {
  Boxes, ShieldAlert, ClipboardCheck, GitBranch, FileText, KeyRound,
  BarChart3, Bot, Lock, Truck, AlertCircle, FileBarChart, BookOpen, Library,
  type LucideIcon,
} from "lucide-react";

const categories: { title: string; items: { name: string; desc: string; icon: LucideIcon; href: string }[] }[] = [
  {
    title: "Ativos & Inventário",
    items: [
      { name: "Gestão de Ativos", desc: "Ciclo de vida completo de ativos de TI.", icon: Boxes, href: "/dashboard/ativos" },
      { name: "Inventário de Hardware", desc: "Mapeamento de servidores, endpoints e rede.", icon: Boxes, href: "/dashboard/inventario" },
      { name: "Inventário de Software", desc: "Descoberta e gestão de instalações.", icon: Boxes, href: "/dashboard/software" },
      { name: "Licenciamento", desc: "Controle de licenças e renovações.", icon: KeyRound, href: "/dashboard/licencas" },
    ],
  },
  {
    title: "Governança & Riscos",
    items: [
      { name: "Gestão de Riscos", desc: "Identificação, análise e tratamento.", icon: ShieldAlert, href: "/dashboard/riscos" },
      { name: "Matriz de Riscos", desc: "Visualização de probabilidade x impacto.", icon: ShieldAlert, href: "/dashboard/matriz-riscos" },
      { name: "Mitigação", desc: "Planos de ação e acompanhamento.", icon: ShieldAlert, href: "/dashboard/mitigacao" },
      { name: "Auditorias Internas", desc: "Agendamento e execução de auditorias.", icon: ClipboardCheck, href: "/dashboard/auditorias-internas" },
    ],
  },
  {
    title: "Operação & Compliance",
    items: [
      { name: "Conformidade", desc: "LGPD, ISO 27001 e frameworks.", icon: ClipboardCheck, href: "/dashboard/conformidade" },
      { name: "Gestão de Mudanças", desc: "CAB, aprovações e rollback.", icon: GitBranch, href: "/dashboard/mudancas" },
      { name: "Gestão de Incidentes", desc: "Triagem, priorização e resolução.", icon: AlertCircle, href: "/dashboard/incidentes" },
      { name: "Políticas", desc: "Criação, versionamento e distribuição.", icon: FileText, href: "/dashboard/politicas" },
    ],
  },
  {
    title: "Inteligência & Automação",
    items: [
      { name: "Relatórios", desc: "Gerenciais, regulatórios e personalizados.", icon: FileBarChart, href: "/dashboard/relatorios" },
      { name: "Indicadores (KPIs)", desc: "Métricas em tempo real e metas.", icon: BarChart3, href: "/dashboard/indicadores" },
      { name: "Automações", desc: "Fluxos automatizados e notificações.", icon: Bot, href: "/dashboard/automacoes" },
      { name: "Segurança", desc: "Controles de acesso e auditoria.", icon: Lock, href: "/dashboard/seguranca" },
    ],
  },
];

export default function FuncionalidadesPage() {
  return (
    <MarketingPage>
      <PageHero
        label="Funcionalidades"
        title="Tudo o que sua TI precisa,"
        highlight="em um só lugar."
        description="40+ módulos integrados cobrindo ativos, riscos, compliance, auditorias, mudanças, incidentes e automação — projetados para equipes que levam governança a sério."
      />

      <section className="py-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          {categories.map((cat, ci) => (
            <div key={cat.title} className="mb-14" data-stagger>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-px bg-[#FFC000]" />
                <h2 className="text-xs uppercase tracking-[0.2em] text-[#FFC000] font-medium">{cat.title}</h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {cat.items.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    data-stagger-item
                    className="group border border-dotted border-white/15 bg-[#0a0a0a] p-6 hover:border-[#FFC000]/40 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="footer-icon-btn mb-4 inline-flex">
                      <item.icon size={20} className="text-[#FFC000]" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-base text-white font-light mb-2 group-hover:text-[#FFC000] transition-colors">{item.name}</h3>
                    <p className="text-xs text-[#7D7D7D] font-light leading-relaxed">{item.desc}</p>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center border-t border-dotted border-white/15">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-4" data-page-anim>
            Pronto para governar com confiança?
          </h2>
          <p className="text-[#7D7D7D] font-light mb-8" data-page-anim>
            Teste todos os módulos gratuitamente por 14 dias.
          </p>
          <a href="/cadastro" className="btn-gold" data-page-anim>Começar grátis</a>
        </div>
      </section>
    </MarketingPage>
  );
}
