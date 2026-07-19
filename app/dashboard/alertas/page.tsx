"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Siren, AlertTriangle, CheckCircle2, Clock } from "lucide-react";

const alerts = [
  { id: "ALT-091", title: "Servidor App-02 com latência crítica", severity: "critical" as const, status: "active" as const, source: "Monitoramento", time: "há 8 min", ack: false },
  { id: "ALT-090", title: "Backup DB-01 falhou — tentativa 2/3", severity: "critical" as const, status: "active" as const, source: "Backup Service", time: "há 22 min", ack: false },
  { id: "ALT-089", title: "Certificado SSL expira em 7 dias", severity: "active" as const, status: "pending" as const, source: "Gestão de Certificados", time: "há 1h", ack: false },
  { id: "ALT-088", title: "Tentativas de login suspeitas (14)", severity: "active" as const, status: "active" as const, source: "Segurança", time: "há 2h", ack: true },
  { id: "ALT-087", title: "Licença Windows Server expira em 30 dias", severity: "muted" as const, status: "pending" as const, source: "Gestão de Licenças", time: "há 4h", ack: false },
  { id: "ALT-086", title: "SLA de fornecedor abaixo do contratado", severity: "active" as const, status: "active" as const, source: "Fornecedores", time: "há 6h", ack: true },
  { id: "ALT-085", title: "Mudança CHG-480 aguardando aprovação CAB", severity: "muted" as const, status: "pending" as const, source: "Gestão de Mudanças", time: "há 8h", ack: false },
];

const sevColor: Record<string, string> = { critical: "badge-critical", active: "badge-active", muted: "badge-muted" };

export default function AlertasPage() {
  return (
    <PageShell>
      <PageHeader title="Centro de Alertas" description="Alertas operacionais e de segurança em tempo real" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Alertas ativos" value="5" delta="2" deltaType="down" icon={Siren} />
        <KpiCard label="Críticos" value="2" deltaType="down" delta="1" icon={AlertTriangle} />
        <KpiCard label="Reconhecidos" value="18" delta="24%" icon={CheckCircle2} />
        <KpiCard label="Tempo médio de resposta" value="4.2 min" delta="18%" icon={Clock} />
      </div>

      <Card title="Alertas em acompanhamento">
        <div className="divide-y divide-white/5">
          {alerts.map((a) => (
            <div key={a.id} className="dash-table-row px-5 py-4 flex flex-col md:flex-row md:items-center gap-3">
              <div className="flex items-center gap-3 flex-1">
                <AlertTriangle size={16} className={a.severity === "critical" ? "text-red-400" : "text-[#FFC000]"} />
                <div>
                  <div className="text-sm text-white font-light">{a.title}</div>
                  <div className="text-[10px] text-[#555] mt-0.5">{a.id} · {a.source} · {a.time}{a.ack && " · reconhecido"}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-[9px] px-2 py-0.5 uppercase tracking-wider ${sevColor[a.severity]}`}>
                  {a.severity === "critical" ? "Crítico" : a.severity === "active" ? "Alto" : "Info"}
                </span>
                <Badge status={a.status} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
