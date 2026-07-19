"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { ShieldAlert, AlertTriangle, ShieldCheck, TrendingDown, Plus } from "lucide-react";

const risks = [
  { id: "RS-001", title: "Firewall edge-02 desatualizado", severity: "critical" as const, impact: "Alto", probability: "Média", owner: "T. Rocha", status: "active" as const, mitigation: "Atualização agendada para 25/07" },
  { id: "RS-002", title: "Acesso privilegiado sem revisão", severity: "critical" as const, impact: "Crítico", probability: "Alta", owner: "M. Silva", status: "active" as const, mitigation: "Revisão de RBAC em andamento" },
  { id: "RS-003", title: "Backup sem teste de restore há 90 dias", severity: "critical" as const, impact: "Alto", probability: "Baixa", owner: "P. Alves", status: "pending" as const, mitigation: "Teste agendado para 30/07" },
  { id: "RS-004", title: "Licença Windows Server expirando", severity: "active" as const, impact: "Médio", probability: "Alta", owner: "A. Souza", status: "pending" as const, mitigation: "Renovação em processo" },
  { id: "RS-005", title: "Sem MFA em contas administrativas", severity: "active" as const, impact: "Crítico", probability: "Média", owner: "M. Silva", status: "active" as const, mitigation: "Deploy de MFA em fase final" },
  { id: "RS-006", title: "Documentação de DR desatualizada", severity: "muted" as const, impact: "Médio", probability: "Baixa", owner: "J. Costa", status: "pending" as const, mitigation: "Revisão prevista para Q3" },
  { id: "RS-007", title: "Vulnerabilidade CVE-2024-3812 em servidor App-02", severity: "critical" as const, impact: "Alto", probability: "Alta", owner: "P. Alves", status: "active" as const, mitigation: "Patch em homologação" },
];

const severityColor: Record<string, string> = {
  critical: "badge-critical",
  active: "badge-active",
  muted: "badge-muted",
};

export default function RiscosPage() {
  useDashAnimate();

  return (
    <div>
      <PageHeader
        title="Gestão de Riscos"
        description="Matriz de riscos com monitoramento contínuo"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Registrar risco</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Riscos totais" value="12" delta="2" deltaType="down" icon={ShieldAlert} />
        <KpiCard label="Críticos" value="3" delta="1" deltaType="down" icon={AlertTriangle} />
        <KpiCard label="Mitigados" value="8" delta="25%" icon={ShieldCheck} />
        <KpiCard label="Em análise" value="1" icon={TrendingDown} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <Card title="Matriz de impacto x probabilidade" className="lg:col-span-2 p-6">
          <div className="grid grid-cols-4 gap-1 text-center text-[10px]">
            <div />
            <div className="text-[#555] py-2">Baixa</div>
            <div className="text-[#555] py-2">Média</div>
            <div className="text-[#555] py-2">Alta</div>

            <div className="text-[#555] pr-2 py-6 text-right">Crítico</div>
            <div className="bg-[#FFC000]/20 border border-[#FFC000]/20 py-6">1</div>
            <div className="bg-[#FFC000]/40 border border-[#FFC000]/30 py-6">2</div>
            <div className="bg-red-500/30 border border-red-500/30 py-6 text-white">3</div>

            <div className="text-[#555] pr-2 py-6 text-right">Alto</div>
            <div className="bg-[#FFC000]/10 border border-[#FFC000]/10 py-6">1</div>
            <div className="bg-[#FFC000]/25 border border-[#FFC000]/20 py-6">1</div>
            <div className="bg-[#FFC000]/40 border border-[#FFC000]/30 py-6">2</div>

            <div className="text-[#555] pr-2 py-6 text-right">Médio</div>
            <div className="bg-white/5 border border-white/5 py-6">1</div>
            <div className="bg-[#FFC000]/10 border border-[#FFC000]/10 py-6">2</div>
            <div className="bg-[#FFC000]/20 border border-[#FFC000]/20 py-6">1</div>
          </div>
        </Card>

        <Card title="Por severidade" className="p-5">
          <div className="space-y-4 mt-2">
            {[
              { label: "Crítico", value: 3, cls: "bg-red-500" },
              { label: "Alto", value: 5, cls: "bg-[#FFC000]" },
              { label: "Médio", value: 3, cls: "bg-[#FFC000]/50" },
              { label: "Baixo", value: 1, cls: "bg-[#FFC000]/25" },
            ].map((r) => (
              <div key={r.label}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[#7D7D7D]">{r.label}</span>
                  <span className="text-white font-light">{r.value}</span>
                </div>
                <div className="h-1.5 bg-white/5">
                  <div className={`h-full ${r.cls}`} style={{ width: `${(r.value / 12) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Riscos em acompanhamento">
        <div className="divide-y divide-white/5">
          {risks.map((r) => (
            <div key={r.id} className="dash-table-row px-5 py-4 flex flex-col md:flex-row md:items-center gap-3">
              <div className="flex items-center gap-3 flex-1">
                <span className={`text-[9px] px-2 py-0.5 uppercase tracking-wider ${severityColor[r.severity]}`}>
                  {r.severity === "critical" ? "Crítico" : r.severity === "active" ? "Alto" : "Baixo"}
                </span>                <div>
                  <div className="text-sm text-white font-light">{r.title}</div>
                  <div className="text-[10px] text-[#555] mt-0.5">{r.id} · {r.mitigation}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[10px] text-[#7D7D7D]">
                <div><span className="text-[#555]">Impacto:</span> {r.impact}</div>
                <div><span className="text-[#555]">Prob.:</span> {r.probability}</div>
                <div><span className="text-[#555]">Resp.:</span> {r.owner}</div>
                <Badge status={r.status} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
