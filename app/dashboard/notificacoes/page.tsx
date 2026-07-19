"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Bell, CheckCircle2, AlertTriangle, Info, Filter } from "lucide-react";

const notifications = [
  { id: 1, title: "Risco crítico identificado em Firewall edge-02", type: "risk", icon: AlertTriangle, time: "há 5 min", read: false },
  { id: 2, title: "Mudança CHG-481 aprovada pelo CAB", type: "change", icon: CheckCircle2, time: "há 22 min", read: false },
  { id: 3, title: "Auditoria ISO 27001 — Q3 iniciada", type: "audit", icon: Info, time: "há 1h", read: false },
  { id: 4, title: "Incidente INC-203 marcado como resolvido", type: "incident", icon: CheckCircle2, time: "há 2h", read: true },
  { id: 5, title: "Nova política POL-007 publicada", type: "policy", icon: Info, time: "há 4h", read: true },
  { id: 6, title: "Licença JetBrains expira em 30 dias", type: "license", icon: AlertTriangle, time: "há 6h", read: true },
  { id: 7, title: "Backup automático concluído (DB-01)", type: "backup", icon: CheckCircle2, time: "há 8h", read: true },
  { id: 8, title: "5 novos ativos descobertos na rede", type: "asset", icon: Info, time: "há 12h", read: true },
  { id: 9, title: "Compliance LGPD atingiu 96%", type: "compliance", icon: CheckCircle2, time: "há 1d", read: true },
  { id: 10, title: "Acesso privilegiado revisado (34 contas)", type: "access", icon: Info, time: "há 2d", read: true },
];

const typeColor: Record<string, string> = {
  risk: "text-red-400",
  change: "text-[#FFC000]",
  audit: "text-[#FFC000]",
  incident: "text-[#FFC000]",
  policy: "text-[#7D7D7D]",
  license: "text-red-400",
  backup: "text-[#FFC000]",
  asset: "text-[#7D7D7D]",
  compliance: "text-[#FFC000]",
  access: "text-[#7D7D7D]",
};

export default function NotificacoesPage() {
  return (
    <PageShell>
      <PageHeader
        title="Central de Notificações"
        description="Histórico de eventos e alertas do sistema"
        action={<button className="btn-ghost text-xs py-2.5 px-5"><Filter size={12} /> Marcar todas como lidas</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Não lidas" value="12" delta="3" icon={Bell} />
        <KpiCard label="Hoje" value="28" delta="4" icon={Info} />
        <KpiCard label="Esta semana" value="142" delta="12%" icon={AlertTriangle} />
        <KpiCard label="Reconhecidas" value="380" delta="8%" icon={CheckCircle2} />
      </div>

      <Card>
        <div className="divide-y divide-white/5">
          {notifications.map((n) => (
            <div key={n.id} className={`dash-table-row px-5 py-4 flex items-center gap-4 ${!n.read ? "bg-[#FFC000]/[0.02]" : ""}`}>
              <n.icon size={16} className={`flex-shrink-0 ${typeColor[n.type]}`} />
              <div className="flex-1 min-w-0">
                <div className={`text-sm ${n.read ? "text-[#7D7D7D]" : "text-white"} font-light`}>{n.title}</div>
                <div className="text-[10px] text-[#555] mt-0.5">{n.time}</div>
              </div>
              {!n.read && <span className="w-2 h-2 rounded-full bg-[#FFC000] flex-shrink-0" />}
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
