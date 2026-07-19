"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Plug, CheckCircle2, Activity, Plus, Settings } from "lucide-react";

const integrations = [
  { name: "Slack", category: "Comunicação", status: "active" as const, events: "8,4k/mês", desc: "Notificações e alertas em canais", lastSync: "agora" },
  { name: "Jira Service Management", category: "ITSM", status: "active" as const, events: "2,1k/mês", desc: "Sincronização de incidentes e mudanças", lastSync: "há 2 min" },
  { name: "Microsoft Teams", category: "Comunicação", status: "pending" as const, events: "—", desc: "Notificações e aprovações via Teams", lastSync: "—" },
  { name: "PagerDuty", category: "Alertas", status: "active" as const, events: "148/mês", desc: "Escalação de incidentes críticos", lastSync: "há 5 min" },
  { name: "Datadog", category: "Monitoramento", status: "active" as const, events: "42k/mês", desc: "Métricas de infraestrutura e aplicações", lastSync: "agora" },
  { name: "Okta (SSO/SAML)", category: "Identidade", status: "active" as const, events: "12k/mês", desc: "Single sign-on e provisionamento SCIM", lastSync: "agora" },
  { name: "GitHub", category: "DevOps", status: "active" as const, events: "6,8k/mês", desc: "Sincronização de mudanças e deploys", lastSync: "há 1 min" },
  { name: "ServiceNow", category: "ITSM", status: "pending" as const, events: "—", desc: "Sincronização de CMDB e tickets", lastSync: "—" },
  { name: "Zapier", category: "Automação", status: "muted" as const, events: "420/mês", desc: "Workflows com 5000+ apps", lastSync: "há 3 dias" },
  { name: "Splunk", category: "SIEM", status: "active" as const, events: "88k/mês", desc: "Forward de logs para análise de segurança", lastSync: "agora" },
];

export default function IntegracoesPage() {
  return (
    <PageShell>
      <PageHeader title="Integrações" description="Conexões com serviços externos" action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Nova integração</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Integrações ativas" value="8" delta="1" icon={Plug} />
        <KpiCard label="Eventos processados (mês)" value="160k" delta="14%" icon={Activity} />
        <KpiCard label="Disponíveis" value="42" icon={Plug} />
        <KpiCard label="Com falha" value="0" icon={CheckCircle2} />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {integrations.map((int) => (
          <Card key={int.name} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-11 h-11 border border-white/10 flex items-center justify-center">
                <Plug size={18} className="text-[#FFC000]" />
              </div>
              <Badge status={int.status} />
            </div>
            <h3 className="text-base font-light text-white mb-1">{int.name}</h3>
            <p className="text-[10px] text-[#555] uppercase tracking-wider mb-3">{int.category}</p>
            <p className="text-xs text-[#7D7D7D] font-light leading-relaxed mb-4">{int.desc}</p>
            <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[10px] text-[#555]">
              <span>{int.events}</span>
              <span>Sync: {int.lastSync}</span>
            </div>
            <button className={`w-full mt-4 text-xs uppercase tracking-wider py-2.5 border transition-colors ${int.status === "active" ? "border-white/10 text-[#7D7D7D] hover:text-white" : "border-[#FFC000]/30 text-[#FFC000] hover:bg-[#FFC000]/10"}`}>
              {int.status === "active" ? <span className="flex items-center justify-center gap-2"><Settings size={12} /> Configurar</span> : "Conectar"}
            </button>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
