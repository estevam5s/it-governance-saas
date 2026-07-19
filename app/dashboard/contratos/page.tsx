"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { FileSignature, DollarSign, AlertTriangle, CheckCircle2, Plus } from "lucide-react";

const contracts = [
  { id: "CTR-001", vendor: "AWS Brasil", name: "Enterprise Cloud Agreement", value: "R$ 1.2M/ano", start: "01/01/2026", end: "31/12/2026", status: "active" as const, type: "Cloud" },
  { id: "CTR-002", vendor: "Microsoft LATAM", name: "Microsoft 365 E5 (500 seats)", value: "R$ 142.5k/ano", start: "01/10/2025", end: "30/09/2026", status: "active" as const, type: "SaaS" },
  { id: "CTR-003", vendor: "CrowdStrike", name: "Falcon Endpoint Protection", value: "R$ 284.5k/ano", start: "01/02/2026", end: "01/02/2027", status: "active" as const, type: "Segurança" },
  { id: "CTR-004", vendor: "Atlassian", name: "Jira Cloud Premium (120)", value: "R$ 43.2k/ano", start: "19/08/2025", end: "19/08/2026", status: "pending" as const, type: "ITSM" },
  { id: "CTR-005", vendor: "Datadog", name: "Pro Monitoring (50 hosts)", value: "R$ 36k/ano", start: "08/11/2025", end: "08/11/2026", status: "active" as const, type: "Monitoramento" },
  { id: "CTR-006", vendor: "Red Hat", name: "RHEL Subscription (32)", value: "R$ 48k/ano", start: "15/06/2026", end: "15/06/2027", status: "active" as const, type: "Sistema" },
  { id: "CTR-007", vendor: "Backup Local Co.", name: "Appliance Backup On-prem", value: "R$ 24k/ano", start: "30/07/2025", end: "30/07/2026", status: "critical" as const, type: "Backup" },
];

export default function ContratosPage() {
  return (
    <PageShell>
      <PageHeader title="Gestão de Contratos" description="Contratos de fornecedores, vigências e valores" action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Novo contrato</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Contratos ativos" value="42" delta="3" icon={FileSignature} />
        <KpiCard label="Valor total/ano" value="R$ 2,4M" delta="5%" icon={DollarSign} />
        <KpiCard label="Renovações (90d)" value="4" deltaType="down" delta="2" icon={AlertTriangle} />
        <KpiCard label="Em conformidade" value="95%" delta="1%" icon={CheckCircle2} />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider border-b border-white/5">
              <div className="col-span-1">ID</div>
              <div className="col-span-2">Fornecedor</div>
              <div className="col-span-3">Contrato</div>
              <div className="col-span-2">Valor</div>
              <div className="col-span-1">Tipo</div>
              <div className="col-span-1">Início</div>
              <div className="col-span-1">Fim</div>
              <div className="col-span-1">Status</div>
            </div>
            {contracts.map((c) => (
              <div key={c.id} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center border-b border-white/5">
                <div className="col-span-1 text-[#555] font-mono text-[10px]">{c.id}</div>
                <div className="col-span-2 text-white font-light">{c.vendor}</div>
                <div className="col-span-3 text-[#7D7D7D]">{c.name}</div>
                <div className="col-span-2 text-[#FFC000]">{c.value}</div>
                <div className="col-span-1 text-[#7D7D7D]">{c.type}</div>
                <div className="col-span-1 text-[#7D7D7D] text-[10px]">{c.start}</div>
                <div className="col-span-1 text-[#7D7D7D] text-[10px]">{c.end}</div>
                <div className="col-span-1"><Badge status={c.status} /></div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </PageShell>
  );
}
