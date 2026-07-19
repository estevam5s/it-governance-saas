"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card } from "@/components/dashboard/ui";
import { ScrollText, Search, Filter, Download } from "lucide-react";
import { useState } from "react";

const logs = [
  { ts: "19/07 14:32:18", user: "mariana.silva", action: "CREATE", resource: "Política POL-008", ip: "10.0.1.32", detail: "Política de Gestão de Senhas v1.0" },
  { ts: "19/07 14:28:04", user: "pedro.alves", action: "UPDATE", resource: "Ativo AT-0148", ip: "10.0.1.45", detail: "Status alterado para manutenção" },
  { ts: "19/07 14:15:52", user: "sistema.cron", action: "EXECUTE", resource: "Backup DB-01", ip: "10.0.1.99", detail: "Snapshot completo (148 GB)" },
  { ts: "19/07 13:58:30", user: "ana.souza", action: "EXPORT", resource: "Relatório LGPD", ip: "10.0.2.18", detail: "Exportação PDF (42 págs)" },
  { ts: "19/07 13:42:11", user: "joao.costa", action: "UPDATE", resource: "Inventário", ip: "10.0.2.22", detail: "5 ativos reclassificados" },
  { ts: "19/07 13:18:47", user: "tatiana.rocha", action: "DELETE", resource: "Regra de firewall FW-22", ip: "10.0.1.50", detail: "Regra obsoleta removida" },
  { ts: "19/07 12:55:32", user: "mariana.silva", action: "LOGIN", resource: "Painel Admin", ip: "10.0.1.32", detail: "Login com MFA (TOTP)" },
  { ts: "19/07 12:41:09", user: "tentativa.negada", action: "LOGIN_FAILED", resource: "Painel Admin", ip: "189.45.x.x", detail: "Credenciais inválidas (3ª tentativa)" },
  { ts: "19/07 11:30:18", user: "carlos.dias", action: "APPROVE", resource: "Mudança CHG-481", ip: "10.0.2.40", detail: "Aprovação CAB concedida" },
  { ts: "19/07 10:15:42", user: "sistema.automation", action: "EXECUTE", resource: "Automação AUT-010", ip: "10.0.1.99", detail: "Coleta de evidências ISO 27001" },
];

const actionColor: Record<string, string> = {
  CREATE: "text-[#FFC000]",
  UPDATE: "text-[#FFC000]",
  DELETE: "text-red-400",
  EXECUTE: "text-[#7D7D7D]",
  EXPORT: "text-[#FFC000]",
  LOGIN: "text-[#FFC000]",
  LOGIN_FAILED: "text-red-400",
  APPROVE: "text-[#FFC000]",
};

export default function LogsPage() {
  return (
    <PageShell>
      <PageHeader title="Logs de Auditoria" description="Trilha imutável de todas as ações do sistema" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Eventos (24h)" value="4.812" delta="12%" icon={ScrollText} />
        <KpiCard label="Ações críticas" value="38" delta="4" icon={ScrollText} />
        <KpiCard label="Tentativas negadas" value="14" deltaType="down" delta="5" icon={ScrollText} />
        <KpiCard label="Retenção" value="365 dias" icon={ScrollText} />
      </div>

      <Card>
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5">
          <div className="flex items-center gap-2 px-3 py-2 border border-white/10 flex-1 max-w-md">
            <Search size={14} className="text-[#555]" />
            <input placeholder="Buscar por usuário, recurso, ação..." className="bg-transparent text-xs text-white placeholder:text-[#555] outline-none flex-1" />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 border border-white/10 text-xs text-[#7D7D7D] hover:text-white"><Filter size={12} /> Filtrar</button>
          <button className="flex items-center gap-2 px-3 py-2 border border-white/10 text-xs text-[#7D7D7D] hover:text-white"><Download size={12} /> Exportar</button>
        </div>
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider border-b border-white/5">
              <div className="col-span-2">Timestamp</div>
              <div className="col-span-2">Usuário</div>
              <div className="col-span-1">Ação</div>
              <div className="col-span-2">Recurso</div>
              <div className="col-span-1">IP</div>
              <div className="col-span-4">Detalhe</div>
            </div>
            {logs.map((l, i) => (
              <div key={i} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center border-b border-white/5 font-mono">
                <div className="col-span-2 text-[#555] text-[10px]">{l.ts}</div>
                <div className={`col-span-2 text-[10px] ${l.user.includes("negada") ? "text-red-400" : "text-white"}`}>{l.user}</div>
                <div className={`col-span-1 text-[9px] uppercase tracking-wider ${actionColor[l.action]}`}>{l.action}</div>
                <div className="col-span-2 text-[#7D7D7D] text-[10px]">{l.resource}</div>
                <div className="col-span-1 text-[#555] text-[10px]">{l.ip}</div>
                <div className="col-span-4 text-[#7D7D7D] text-[10px]">{l.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </PageShell>
  );
}
