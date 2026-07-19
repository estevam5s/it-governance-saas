"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { KeyRound, UserCheck, ShieldCheck, AlertTriangle, Plus } from "lucide-react";

const accessLogs = [
  { user: "mariana.silva", role: "CISO · Admin", resource: "Painel de Riscos", action: "Visualização", time: "há 3 min", ip: "10.0.1.32", status: "active" as const },
  { user: "pedro.alves", role: "Eng. Operações", resource: "Servidor DB-01", action: "SSH", time: "há 18 min", ip: "10.0.1.45", status: "active" as const },
  { user: "ana.souza", role: "Compliance", resource: "Relatório LGPD", action: "Exportação", time: "há 42 min", ip: "10.0.2.18", status: "active" as const },
  { user: "sistema.cron", role: "Service Account", resource: "Backup automatizado", action: "Execução", time: "há 1h", ip: "10.0.1.99", status: "active" as const },
  { user: "tentativa.negada", role: "—", resource: "Painel Admin", action: "Login falho", time: "há 2h", ip: "189.45.x.x", status: "critical" as const },
  { user: "joao.costa", role: "Analista de TI", resource: "Inventário", action: "Edição", time: "há 3h", ip: "10.0.2.22", status: "active" as const },
];

export default function AcessosPage() {
  useDashAnimate();

  return (
    <div>
      <PageHeader
        title="Gestão de Acessos"
        description="Permissões, revisões periódicas e trilha de auditoria"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Nova política de acesso</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Usuários ativos" value="428" delta="2,4%" icon={KeyRound} />
        <KpiCard label="Acessos privilegiados" value="34" deltaType="down" delta="2" icon={ShieldCheck} />
        <KpiCard label="Revisões pendentes" value="6" icon={UserCheck} />
        <KpiCard label="Tentativas negadas (24h)" value="14" deltaType="down" delta="5" icon={AlertTriangle} />
      </div>

      <Card title="Trilha de auditoria — acessos recentes">
        <div className="divide-y divide-white/5">
          <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider">
            <div className="col-span-2">Usuário</div>
            <div className="col-span-2">Perfil</div>
            <div className="col-span-3">Recurso</div>
            <div className="col-span-2">Ação</div>
            <div className="col-span-1">IP</div>
            <div className="col-span-1">Quando</div>
            <div className="col-span-1">Status</div>
          </div>
          {accessLogs.map((l, i) => (
            <div key={i} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center">
              <div className={`col-span-2 font-mono text-[11px] ${l.status === "critical" ? "text-red-400" : "text-white"}`}>{l.user}</div>
              <div className="col-span-2 text-[#7D7D7D]">{l.role}</div>
              <div className="col-span-3 text-white font-light">{l.resource}</div>
              <div className="col-span-2 text-[#7D7D7D]">{l.action}</div>
              <div className="col-span-1 text-[#555] font-mono text-[10px]">{l.ip}</div>
              <div className="col-span-1 text-[#555] text-[10px]">{l.time}</div>
              <div className="col-span-1"><Badge status={l.status} /></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
