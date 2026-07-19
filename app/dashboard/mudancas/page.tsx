"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { GitBranch, GitPullRequest, GitMerge, GitCommit, Plus } from "lucide-react";

const changes = [
  { id: "CHG-481", title: "Atualização de firmware em switches core", type: "Standard", risk: "Médio", status: "active" as const, requester: "T. Rocha", approver: "CAB", scheduled: "26/07 02:00", impact: "Rede" },
  { id: "CHG-480", title: "Deploy patch CVE-2024-3812 em App-02", type: "Emergency", risk: "Alto", status: "pending" as const, requester: "P. Alves", approver: "CAB", scheduled: "25/07 23:00", impact: "Aplicações" },
  { id: "CHG-479", title: "Migração de storage DB-01 para novo volume", type: "Normal", risk: "Médio", status: "active" as const, requester: "M. Silva", approver: "CAB", scheduled: "24/07 01:00", impact: "Banco de dados" },
  { id: "CHG-478", title: "Renovação de certificado SSL *.govti.com.br", type: "Standard", risk: "Baixo", status: "muted" as const, requester: "A. Souza", approver: "Auto", scheduled: "20/07 12:00", impact: "Web" },
  { id: "CHG-477", title: "Configuração de MFA para admins", type: "Normal", risk: "Médio", status: "active" as const, requester: "M. Silva", approver: "CAB", scheduled: "18/07 14:00", impact: "Segurança" },
  { id: "CHG-476", title: "Upgrade vCenter para 8.0 U2", type: "Normal", risk: "Alto", status: "muted" as const, requester: "P. Alves", approver: "CAB", scheduled: "15/07 22:00", impact: "Virtualização" },
];

export default function MudancasPage() {
  useDashAnimate();

  return (
    <div>
      <PageHeader
        title="Gestão de Mudanças"
        description="Fluxo de aprovação, CAB e janelas de mudança"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Solicitar mudança</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Mudanças (mês)" value="148" delta="12%" icon={GitBranch} />
        <KpiCard label="Aprovadas" value="134" delta="90%" icon={GitMerge} />
        <KpiCard label="Em análise (CAB)" value="9" icon={GitPullRequest} />
        <KpiCard label="Rejeitadas" value="5" deltaType="down" delta="3%" icon={GitCommit} />
      </div>

      <Card title="Mudanças recentes">
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider border-b border-white/5">
              <div className="col-span-1">ID</div>
              <div className="col-span-4">Mudança</div>
              <div className="col-span-2">Tipo</div>
              <div className="col-span-1">Risco</div>
              <div className="col-span-2">Janela</div>
              <div className="col-span-1">Status</div>
              <div className="col-span-1">Aprovador</div>
            </div>
            {changes.map((c) => (
              <div key={c.id} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center border-b border-white/5">
                <div className="col-span-1 text-[#555] font-mono text-[10px]">{c.id}</div>
                <div className="col-span-4 text-white font-light">{c.title}</div>
                <div className="col-span-2 text-[#7D7D7D]">{c.type}</div>
                <div className="col-span-1 text-[#7D7D7D]">{c.risk}</div>
                <div className="col-span-2 text-[#7D7D7D] text-[10px]">{c.scheduled}</div>
                <div className="col-span-1"><Badge status={c.status} /></div>
                <div className="col-span-1 text-[#7D7D7D] text-[10px]">{c.approver}</div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
