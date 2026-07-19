"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { ShieldCheck, CheckCircle2, Clock, TrendingDown, Plus } from "lucide-react";

const mitigations = [
  { id: "MIT-001", risk: "Firewall edge-02 desatualizado", action: "Atualização de firmware para PAN-OS 10.2", owner: "T. Rocha", due: "25/07/2026", progress: 40, status: "pending" as const },
  { id: "MIT-002", risk: "Acesso privilegiado sem revisão", action: "Revisão de RBAC + deploy de MFA", owner: "M. Silva", due: "28/07/2026", progress: 85, status: "active" as const },
  { id: "MIT-003", risk: "Backup sem teste de restore há 90 dias", action: "Teste de restore agendado e documentado", owner: "P. Alves", due: "30/07/2026", progress: 20, status: "pending" as const },
  { id: "MIT-004", risk: "Sem MFA em contas administrativas", action: "Deploy de MFA (TOTP) para 34 contas", owner: "M. Silva", due: "28/07/2026", progress: 92, status: "active" as const },
  { id: "MIT-005", risk: "Vulnerabilidade CVE-2024-3812 em App-02", action: "Aplicação de patch via mudança CHG-480", owner: "P. Alves", due: "25/07/2026", progress: 60, status: "active" as const },
  { id: "MIT-006", risk: "Documentação de DR desatualizada", action: "Revisão completa do plano de DR", owner: "J. Costa", due: "15/09/2026", progress: 10, status: "pending" as const },
  { id: "MIT-007", risk: "Licença Windows Server expirando", action: "Renovação via contrato CTR-008", owner: "A. Souza", due: "01/08/2026", progress: 75, status: "active" as const },
  { id: "MIT-008", risk: "SLA de fornecedor abaixo do contratado", action: "Renegociação ou troca de fornecedor", owner: "Compras", due: "15/08/2026", progress: 30, status: "pending" as const },
];

export default function MitigacaoPage() {
  return (
    <PageShell>
      <PageHeader title="Planos de Mitigação" description="Ações corretivas e preventivas para riscos identificados" action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Nova mitigação</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Planos ativos" value="8" delta="2" icon={ShieldCheck} />
        <KpiCard label="Concluídos (mês)" value="6" delta="25%" icon={CheckCircle2} />
        <KpiCard label="Em andamento" value="5" icon={Clock} />
        <KpiCard label="Atrasados" value="1" deltaType="down" delta="1" icon={TrendingDown} />
      </div>

      <div className="space-y-4">
        {mitigations.map((m) => (
          <Card key={m.id} className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div className="flex-1">
                <h3 className="text-base font-light text-white mb-1">{m.action}</h3>
                <p className="text-[10px] text-[#555] uppercase tracking-wider">
                  {m.id} · Risco: {m.risk} · Resp. {m.owner} · Prazo {m.due}
                </p>
              </div>
              <Badge status={m.status} />
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[#555] mb-1.5">
                  <span>Progresso</span>
                  <span className={m.progress >= 80 ? "text-[#FFC000]" : "text-[#7D7D7D]"}>{m.progress}%</span>
                </div>
                <div className="h-1.5 bg-white/5">
                  <div className="h-full bg-[#FFC000]" style={{ width: `${m.progress}%` }} />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
