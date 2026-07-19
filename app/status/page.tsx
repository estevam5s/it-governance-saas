"use client";

import { MarketingPage, PageHero } from "@/components/sections/MarketingPage";
import { CheckCircle2, AlertTriangle, Clock, Wrench } from "lucide-react";

const services = [
  { name: "API REST", status: "operacional", uptime: "99.98%" },
  { name: "Dashboard web", status: "operacional", uptime: "99.99%" },
  { name: "Automações & webhooks", status: "operacional", uptime: "99.97%" },
  { name: "Relatórios & exportação", status: "degradado", uptime: "99.82%" },
  { name: "Integrações nativas", status: "operacional", uptime: "99.95%" },
  { name: "Notificações por e-mail", status: "operacional", uptime: "99.99%" },
];

const incidents = [
  { date: "18 Jul 2025", title: "Degradação em exportação de relatórios", status: "monitorando", desc: "Equipe investigando lentidão intermitente em exports grandes." },
  { date: "10 Jul 2025", title: "Manutenção programada — janela 02h–04h BRT", status: "resolvido", desc: "Atualização de infraestrutura concluída sem impacto." },
  { date: "28 Jun 2025", title: "Indisponibilidade breve em notificações", status: "resolvido", desc: "Resolvido em 14 minutos. Causa: runaway job na fila." },
];

const statusMap: Record<string, { label: string; icon: typeof CheckCircle2; cls: string }> = {
  operacional: { label: "Operacional", icon: CheckCircle2, cls: "text-[#FFC000] border-[#FFC000]/30 bg-[#FFC000]/5" },
  degradado: { label: "Degradado", icon: AlertTriangle, cls: "text-yellow-400 border-yellow-400/30 bg-yellow-400/5" },
  monitorando: { label: "Monitorando", icon: Clock, cls: "text-yellow-400 border-yellow-400/30 bg-yellow-400/5" },
  resolvido: { label: "Resolvido", icon: CheckCircle2, cls: "text-[#FFC000] border-[#FFC000]/30 bg-[#FFC000]/5" },
};

export default function StatusPage() {
  const allOk = services.every((s) => s.status === "operacional");

  return (
    <MarketingPage>
      <PageHero
        label="Status"
        title="Saúde da plataforma"
        highlight="em tempo real."
        description="Monitoramos todos os componentes do GovTI 24/7. Esta página é atualizada automaticamente."
      />

      {/* Global banner */}
      <section className="py-8 px-6 md:px-10">
        <div className="max-w-4xl mx-auto" data-page-anim>
          <div className={`border p-6 flex items-center gap-4 ${allOk ? "border-[#FFC000]/30 bg-[#FFC000]/5" : "border-yellow-400/30 bg-yellow-400/5"}`}>
            <CheckCircle2 size={28} className="text-[#FFC000]" />
            <div>
              <div className="text-base text-white font-light">Todos os sistemas operacionais</div>
              <div className="text-xs text-[#7D7D7D] mt-1">Última verificação: há menos de 1 minuto</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-8 px-6 md:px-10">
        <div className="max-w-4xl mx-auto">
          <p className="section-label mb-6">Componentes</p>
          <div className="space-y-2" data-stagger>
            {services.map((s) => {
              const st = statusMap[s.status];
              return (
                <div key={s.name} data-stagger-item className="border border-dotted border-white/15 bg-[#0a0a0a] p-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <st.icon size={16} className={st.cls.split(" ")[0]} />
                    <span className="text-sm text-white font-light">{s.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] text-[#555]">{s.uptime}</span>
                    <span className={`text-[9px] uppercase tracking-wider px-2.5 py-1 border ${st.cls}`}>{st.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Incidents */}
      <section className="py-12 px-6 md:px-10 border-t border-dotted border-white/15 mt-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Wrench size={16} className="text-[#FFC000]" />
            <p className="section-label">Histórico de incidentes</p>
          </div>
          <div className="space-y-4">
            {incidents.map((inc, i) => {
              const st = statusMap[inc.status];
              return (
                <div key={i} data-page-anim className="border border-dotted border-white/15 bg-[#0a0a0a] p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-white font-light">{inc.title}</span>
                    <span className={`text-[9px] uppercase tracking-wider px-2.5 py-1 border ${st.cls}`}>{st.label}</span>
                  </div>
                  <p className="text-xs text-[#7D7D7D] font-light leading-relaxed mb-2">{inc.desc}</p>
                  <span className="text-[10px] text-[#555]">{inc.date}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
