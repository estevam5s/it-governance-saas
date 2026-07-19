"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { KeySquare, AlertTriangle, CheckCircle2, DollarSign, Plus } from "lucide-react";

const licenses = [
  { id: "LIC-001", software: "Microsoft 365 E5", type: "Assinatura", seats: 500, cost: "R$ 142.500/ano", vendor: "Microsoft", renewal: "30/09/2026", status: "active" as const },
  { id: "LIC-002", software: "Adobe Creative Cloud", type: "Assinatura", seats: 48, cost: "R$ 38.400/ano", vendor: "Adobe", renewal: "12/11/2026", status: "active" as const },
  { id: "LIC-003", software: "JetBrains All Products", type: "Assinatura", seats: 24, cost: "R$ 21.600/ano", vendor: "JetBrains", renewal: "08/01/2027", status: "active" as const },
  { id: "LIC-004", software: "Windows Server 2022", type: "Perpétua", seats: 18, cost: "R$ 89.700", vendor: "Microsoft", renewal: "Perpétuo", status: "active" as const },
  { id: "LIC-005", software: "VMware vSphere 8", type: "Assinatura", seats: 12, cost: "R$ 156.000/ano", vendor: "Broadcom", renewal: "20/03/2027", status: "active" as const },
  { id: "LIC-006", software: "Red Hat Enterprise Linux", type: "Assinatura", seats: 32, cost: "R$ 48.000/ano", vendor: "Red Hat", renewal: "15/06/2027", status: "active" as const },
  { id: "LIC-007", software: "CrowdStrike Falcon", type: "Assinatura", seats: 1138, cost: "R$ 284.500/ano", vendor: "CrowdStrike", renewal: "01/02/2027", status: "active" as const },
  { id: "LIC-008", software: "Atlassian Jira Cloud", type: "Assinatura", seats: 120, cost: "R$ 43.200/ano", vendor: "Atlassian", renewal: "19/08/2026", status: "pending" as const },
  { id: "LIC-009", software: "Datadog Pro", type: "Assinatura", seats: 50, cost: "R$ 36.000/ano", vendor: "Datadog", renewal: "08/11/2026", status: "active" as const },
];

export default function LicencasPage() {
  return (
    <PageShell>
      <PageHeader
        title="Gestão de Licenças"
        description="Assinaturas, custos e renovações de software"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Nova licença</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Licenças ativas" value="2.048" delta="2,1%" icon={KeySquare} />
        <KpiCard label="Custo anual" value="R$ 860k" delta="5%" icon={DollarSign} />
        <KpiCard label="Renovações (90d)" value="8" deltaType="down" delta="3" icon={AlertTriangle} />
        <KpiCard label="Compliance" value="94%" delta="1,2%" icon={CheckCircle2} />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider border-b border-white/5">
              <div className="col-span-1">ID</div>
              <div className="col-span-3">Software</div>
              <div className="col-span-2">Tipo</div>
              <div className="col-span-1">Seats</div>
              <div className="col-span-2">Custo</div>
              <div className="col-span-1">Fornecedor</div>
              <div className="col-span-1">Renovação</div>
              <div className="col-span-1">Status</div>
            </div>
            {licenses.map((l) => (
              <div key={l.id} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center border-b border-white/5">
                <div className="col-span-1 text-[#555] font-mono text-[10px]">{l.id}</div>
                <div className="col-span-3 text-white font-light">{l.software}</div>
                <div className="col-span-2 text-[#7D7D7D]">{l.type}</div>
                <div className="col-span-1 text-[#7D7D7D]">{l.seats}</div>
                <div className="col-span-2 text-[#FFC000] font-light">{l.cost}</div>
                <div className="col-span-1 text-[#7D7D7D]">{l.vendor}</div>
                <div className="col-span-1 text-[#7D7D7D] text-[10px]">{l.renewal}</div>
                <div className="col-span-1"><Badge status={l.status} /></div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </PageShell>
  );
}
