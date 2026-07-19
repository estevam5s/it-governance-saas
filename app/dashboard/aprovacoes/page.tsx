"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Workflow, CheckCircle2, Clock, XCircle, Plus } from "lucide-react";

const approvals = [
  { id: "APR-042", title: "Mudança CHG-480 — Patch CVE-2024-3812", type: "Mudança", requester: "P. Alves", approvers: 3, approved: 2, status: "pending" as const, deadline: "25/07 18:00" },
  { id: "APR-041", title: "Acesso privilegiado — Carlos Dias", type: "Acesso", requester: "Mariana Silva", approvers: 2, approved: 2, status: "active" as const, deadline: "Aprovado" },
  { id: "APR-040", title: "Política POL-004 — Classificação da Informação", type: "Política", requester: "DPO", approvers: 4, approved: 3, status: "pending" as const, deadline: "28/07 12:00" },
  { id: "APR-039", title: "Renovação de contrato — CrowdStrike", type: "Contrato", requester: "Compras", approvers: 3, approved: 3, status: "active" as const, deadline: "Aprovado" },
  { id: "APR-038", title: "Dispensa de licitação — Backup Local", type: "Compras", requester: "Compras", approvers: 5, approved: 2, status: "pending" as const, deadline: "30/07 17:00" },
  { id: "APR-037", title: "Exceção de firewall — Fornecedor XYZ", type: "Segurança", requester: "T. Rocha", approvers: 3, approved: 1, status: "muted" as const, deadline: "Rejeitado" },
];

export default function AprovacoesPage() {
  return (
    <PageShell>
      <PageHeader title="Fluxos de Aprovação" description="Aprovações pendentes e histórico de decisões" action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Novo fluxo</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Pendentes" value="6" delta="2" icon={Clock} />
        <KpiCard label="Aprovadas (mês)" value="42" delta="18%" icon={CheckCircle2} />
        <KpiCard label="Rejeitadas" value="3" deltaType="down" delta="1" icon={XCircle} />
        <KpiCard label="Fluxos ativos" value="18" delta="2" icon={Workflow} />
      </div>

      <div className="space-y-4">
        {approvals.map((a) => (
          <Card key={a.id} className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-base font-light text-white">{a.title}</h3>
                  <span className="text-[9px] px-2 py-0.5 border border-white/10 text-[#7D7D7D] uppercase tracking-wider">{a.type}</span>
                </div>
                <p className="text-[10px] text-[#555] uppercase tracking-wider">{a.id} · Solicitante {a.requester} · Prazo {a.deadline}</p>
              </div>
              <Badge status={a.status} />
            </div>
            <div className="flex items-center gap-2">
              {Array.from({ length: a.approvers }).map((_, i) => (
                <div key={i} className="flex-1 flex items-center gap-2">
                  <div className={`w-8 h-8 border flex items-center justify-center text-[10px] ${i < a.approved ? "border-[#FFC000]/40 bg-[#FFC000]/10 text-[#FFC000]" : "border-white/10 text-[#555]"}`}>
                    {i < a.approved ? "✓" : i + 1}
                  </div>
                  {i < a.approvers - 1 && <div className={`flex-1 h-px ${i < a.approved ? "bg-[#FFC000]/40" : "bg-white/10"}`} />}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
