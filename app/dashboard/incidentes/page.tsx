"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { AlertCircle, Clock, CheckCircle2, AlertTriangle, Plus } from "lucide-react";

const incidents = [
  { id: "INC-204", title: "Latência alta em Servidor App-02", severity: "critical" as const, status: "pending" as const, assignee: "P. Alves", opened: "há 12 min", sla: "1h", impact: "Alto" },
  { id: "INC-203", title: "Indisponibilidade do portal corporativo", severity: "critical" as const, status: "active" as const, assignee: "T. Rocha", opened: "há 2h", sla: "4h", impact: "Crítico" },
  { id: "INC-202", title: "E-mail institucional sem envio", severity: "active" as const, status: "active" as const, assignee: "M. Silva", opened: "há 6h", sla: "8h", impact: "Médio" },
  { id: "INC-201", title: "VPN com desconexões intermitentes", severity: "active" as const, status: "active" as const, assignee: "T. Rocha", opened: "há 1d", sla: "24h", impact: "Médio" },
  { id: "INC-200", title: "Backup automático falhou (DB-01)", severity: "muted" as const, status: "active" as const, assignee: "P. Alves", opened: "há 2d", sla: "48h", impact: "Baixo" },
  { id: "INC-199", title: "Certificado SSL expirando em App-01", severity: "active" as const, status: "muted" as const, assignee: "A. Souza", opened: "há 3d", sla: "72h", impact: "Baixo" },
];

export default function IncidentesPage() {
  useDashAnimate();

  return (
    <div>
      <PageHeader
        title="Gestão de Incidentes"
        description="Monitoramento, triagem e resolução de incidentes"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Registrar incidente</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Incidentes abertos" value="3" delta="1" deltaType="down" icon={AlertCircle} />
        <KpiCard label="Críticos" value="2" deltaType="down" delta="1" icon={AlertTriangle} />
        <KpiCard label="MTTR médio" value="1.2h" delta="15%" icon={Clock} />
        <KpiCard label="Resolvidos (mês)" value="92%" delta="4%" icon={CheckCircle2} />
      </div>

      <Card title="Incidentes em acompanhamento">
        <div className="divide-y divide-white/5">
          {incidents.map((inc) => (
            <div key={inc.id} className="dash-table-row px-5 py-4 flex flex-col md:flex-row md:items-center gap-3">
              <div className="flex items-center gap-3 flex-1">
                <AlertCircle size={16} className={inc.severity === "critical" ? "text-red-400" : "text-[#FFC000]"} />
                <div>
                  <div className="text-sm text-white font-light">{inc.title}</div>
                  <div className="text-[10px] text-[#555] mt-0.5">{inc.id} · aberto {inc.opened}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[10px] text-[#7D7D7D]">
                <div><span className="text-[#555]">Impacto:</span> {inc.impact}</div>
                <div><span className="text-[#555]">SLA:</span> {inc.sla}</div>
                <div><span className="text-[#555]">Resp.:</span> {inc.assignee}</div>
                <Badge status={inc.status} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
