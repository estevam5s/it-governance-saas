"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Bot, Zap, Workflow, CheckCircle2, Plus } from "lucide-react";

const automations = [
  { id: "AUT-012", name: "Descoberta automática de ativos", trigger: "Diário 02:00", action: "Scan de rede + cadastro de novos ativos", runs: 365, success: 99.7, status: "active" as const },
  { id: "AUT-011", name: "Backup automatizado (DB-01)", trigger: "Diário 03:00", action: "Snapshot + upload para storage remoto", runs: 180, success: 98.9, status: "active" as const },
  { id: "AUT-010", name: "Alerta de licenças expirando", trigger: "Semanal", action: "Notifica responsáveis 30/15/7 dias antes", runs: 26, success: 100, status: "active" as const },
  { id: "AUT-009", name: "Coleta de evidências de compliance", trigger: "Ao concluir auditoria", action: "Anexa evidências ao framework", runs: 142, success: 100, status: "active" as const },
  { id: "AUT-008", name: "Escalação de incidentes críticos", trigger: "Incidente severity=critical", action: "Notifica on-call + cria canal Slack", runs: 18, success: 100, status: "active" as const },
  { id: "AUT-007", name: "Revisão de acessos privilegiados", trigger: "A cada 90 dias", action: "Notifica gestores para revisão", runs: 4, success: 100, status: "active" as const },
  { id: "AUT-006", name: "Relatório executivo mensal", trigger: "1º de cada mês", action: "Gera PDF + envia por e-mail", runs: 7, success: 100, status: "active" as const },
  { id: "AUT-005", name: "Sincronização de usuários (SCIM)", trigger: "Tempo real", action: "Sincroniza com IdP corporativo", runs: 14820, success: 99.4, status: "pending" as const },
];

export default function AutomacoesPage() {
  return (
    <PageShell>
      <PageHeader title="Automações" description="Workflows automatizados e gatilhos do sistema" action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Nova automação</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Automações ativas" value="18" delta="2" icon={Bot} />
        <KpiCard label="Execuções (mês)" value="15.480" delta="8%" icon={Zap} />
        <KpiCard label="Taxa de sucesso" value="99,2%" delta="0,1%" icon={CheckCircle2} />
        <KpiCard label="Workflows" value="42" delta="4" icon={Workflow} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {automations.map((a) => (
          <Card key={a.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Bot size={16} className="text-[#FFC000]" />
                </div>
                <div>
                  <h3 className="text-base font-light text-white mb-1">{a.name}</h3>
                  <p className="text-[10px] text-[#555] uppercase tracking-wider">{a.id}</p>
                </div>
              </div>
              <Badge status={a.status} />
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-[#555] uppercase tracking-wider text-[10px]">Gatilho</span>
                <span className="text-white font-light">{a.trigger}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-[#555] uppercase tracking-wider text-[10px]">Ação</span>
                <span className="text-[#7D7D7D] text-right max-w-[60%]">{a.action}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-[#555] uppercase tracking-wider text-[10px]">Execuções</span>
                <span className="text-white font-light">{a.runs.toLocaleString("pt-BR")}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-[#555] uppercase tracking-wider text-[10px]">Sucesso</span>
                <span className={a.success >= 99 ? "text-[#FFC000]" : "text-[#FFC000]/60"}>{a.success}%</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
