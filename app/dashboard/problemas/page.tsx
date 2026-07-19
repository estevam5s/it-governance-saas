"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Bug, AlertCircle, CheckCircle2, TrendingDown, Plus } from "lucide-react";

const problems = [
  { id: "PRB-018", title: "Latência recorrente em Servidor App-02", rootCause: "Sobrecarga de I/O no storage principal", severity: "critical" as const, status: "active" as const, owner: "P. Alves", linkedIncidents: 4, workaround: "Balanceamento para App-01" },
  { id: "PRB-017", title: "VPN com desconexões intermitentes", rootCause: "Bug em firmware do gateway VPN", severity: "active" as const, status: "pending" as const, owner: "T. Rocha", linkedIncidents: 8, workaround: "Reconexão manual" },
  { id: "PRB-016", title: "Backups esporadicamente falham (DB-01)", rootCause: "Janela de backup sobreposta com pico de uso", severity: "active" as const, status: "active" as const, owner: "P. Alves", linkedIncidents: 3, workaround: "Retry automático (3x)" },
  { id: "PRB-015", title: "E-mail institucional com atrasos", rootCause: "Limite de taxa no relay SMTP", severity: "muted" as const, status: "muted" as const, owner: "M. Silva", linkedIncidents: 2, workaround: "Aumento temporário de limite" },
  { id: "PRB-014", title: "Indisponibilidade periódica do portal", rootCause: "Memory leak em serviço de cache", severity: "active" as const, status: "active" as const, owner: "J. Costa", linkedIncidents: 5, workaround: "Reinício programado às 03:00" },
];

const sevColor: Record<string, string> = { critical: "badge-critical", active: "badge-active", muted: "badge-muted" };

export default function ProblemasPage() {
  return (
    <PageShell>
      <PageHeader
        title="Gestão de Problemas"
        description="Análise de causa raiz e prevenção de incidentes recorrentes"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Registrar problema</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Problemas em aberto" value="5" delta="2" deltaType="down" icon={Bug} />
        <KpiCard label="Críticos" value="1" deltaType="down" delta="1" icon={AlertCircle} />
        <KpiCard label="Resolvidos (mês)" value="14" delta="22%" icon={CheckCircle2} />
        <KpiCard label="Incidentes evitados" value="38" delta="18%" icon={TrendingDown} />
      </div>

      <div className="space-y-4">
        {problems.map((p) => (
          <Card key={p.id} className="p-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-base font-light text-white">{p.title}</h3>
                  <span className={`text-[9px] px-2 py-0.5 uppercase tracking-wider ${sevColor[p.severity]}`}>
                    {p.severity === "critical" ? "Crítico" : p.severity === "active" ? "Alto" : "Baixo"}
                  </span>
                </div>
                <p className="text-[10px] text-[#555] uppercase tracking-wider">{p.id} · {p.linkedIncidents} incidentes vinculados · Resp. {p.owner}</p>
              </div>
              <Badge status={p.status} />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border border-white/5 p-4">
                <div className="text-[9px] text-[#555] uppercase tracking-wider mb-2">Causa raiz</div>
                <p className="text-sm text-white font-light">{p.rootCause}</p>
              </div>
              <div className="border border-white/5 p-4">
                <div className="text-[9px] text-[#555] uppercase tracking-wider mb-2">Solução de contorno</div>
                <p className="text-sm text-[#7D7D7D] font-light">{p.workaround}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
