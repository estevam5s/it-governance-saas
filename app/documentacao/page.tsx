"use client";

import { MarketingPage, PageHero } from "@/components/sections/MarketingPage";
import { BookOpen, Code2, Workflow, Shield, ArrowRight, type LucideIcon } from "lucide-react";

const sections: { icon: LucideIcon; title: string; desc: string; items: string[] }[] = [
  { icon: BookOpen, title: "Primeiros passos", desc: "Configuração inicial e onboarding.", items: ["Criação de conta", "Convite de usuários", "Importação de ativos", "Configuração de unidades"] },
  { icon: Shield, title: "Governança & Compliance", desc: "Modelagem de políticas e conformidade.", items: ["Criação de políticas", "Mapeamento LGPD", "Controles ISO 27001", "Auditorias contínuas"] },
  { icon: Workflow, title: "Automação", desc: "Fluxos, aprovações e integrações.", items: ["Fluxos de aprovação", "Notificações automáticas", "Webhooks", "Integrações nativas"] },
  { icon: Code2, title: "API & Desenvolvedores", desc: "Referência técnica da API REST.", items: ["Autenticação", "Endpoints", "Webhooks", "Rate limits"] },
];

export default function DocumentacaoPage() {
  return (
    <MarketingPage>
      <PageHero
        label="Documentação"
        title="Tudo o que você precisa para"
        highlight="começar e escalar."
        description="Guias práticos, referência de API e tutoriais para extrair o máximo do GovTI — da configuração inicial às automações avançadas."
      />

      <section className="py-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-5" data-stagger>
            {sections.map((s) => (
              <a
                key={s.title}
                href="#"
                data-stagger-item
                className="group border border-dotted border-white/15 bg-[#0a0a0a] p-7 hover:border-[#FFC000]/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="footer-icon-btn inline-flex">
                    <s.icon size={22} className="text-[#FFC000]" strokeWidth={1.5} />
                  </div>
                  <ArrowRight size={18} className="text-[#FFC000] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="text-lg text-white font-light mb-2 group-hover:text-[#FFC000] transition-colors">{s.title}</h3>
                <p className="text-xs text-[#7D7D7D] font-light mb-4 leading-relaxed">{s.desc}</p>
                <ul className="space-y-2">
                  {s.items.map((it) => (
                    <li key={it} className="text-xs text-[#7D7D7D] font-light flex items-center gap-2">
                      <div className="w-1 h-1 bg-[#FFC000]/60" />
                      {it}
                    </li>
                  ))}
                </ul>
              </a>
            ))}
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
