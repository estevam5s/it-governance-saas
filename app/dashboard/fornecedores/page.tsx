"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Truck, FileCheck, Star, AlertCircle, Plus } from "lucide-react";

const vendors = [
  { id: "VND-01", name: "AWS Brasil", category: "Cloud", contract: "Enterprise", sla: "99.99%", score: 4.8, status: "active" as const, renewal: "15/12/2026" },
  { id: "VND-02", name: "Microsoft LATAM", category: "SaaS", contract: "E5 (500)", sla: "99.9%", score: 4.6, status: "active" as const, renewal: "30/09/2026" },
  { id: "VND-03", name: "Cisco Systems", category: "Rede", contract: "CC3", sla: "99.95%", score: 4.4, status: "active" as const, renewal: "22/03/2027" },
  { id: "VND-04", name: "Datadog", category: "Monitoramento", contract: "Pro", sla: "99.9%", score: 4.7, status: "active" as const, renewal: "08/11/2026" },
  { id: "VND-05", name: "CrowdStrike", category: "Segurança", contract: "Falcon", sla: "99.9%", score: 4.9, status: "active" as const, renewal: "01/02/2027" },
  { id: "VND-06", name: "Atlassian", category: "ITSM", contract: "Premium", sla: "99.9%", score: 4.2, status: "pending" as const, renewal: "19/08/2026" },
  { id: "VND-07", name: "Backup Local Co.", category: "Backup", contract: "Standard", sla: "99.5%", score: 3.6, status: "critical" as const, renewal: "30/07/2026" },
];

export default function FornecedoresPage() {
  useDashAnimate();

  return (
    <div>
      <PageHeader
        title="Gestão de Fornecedores"
        description="Contratos, SLAs e avaliação de desempenho"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Cadastrar fornecedor</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Fornecedores ativos" value="42" delta="3" icon={Truck} />
        <KpiCard label="Com SLA vigente" value="38" delta="90%" icon={FileCheck} />
        <KpiCard label="Avaliação média" value="4.4" delta="0,2" icon={Star} />
        <KpiCard label="Renovações próximas" value="4" deltaType="down" delta="2" icon={AlertCircle} />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider border-b border-white/5">
              <div className="col-span-1">ID</div>
              <div className="col-span-3">Fornecedor</div>
              <div className="col-span-2">Categoria</div>
              <div className="col-span-2">Contrato</div>
              <div className="col-span-1">SLA</div>
              <div className="col-span-1">Score</div>
              <div className="col-span-1">Renovação</div>
              <div className="col-span-1">Status</div>
            </div>
            {vendors.map((v) => (
              <div key={v.id} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center border-b border-white/5">
                <div className="col-span-1 text-[#555] font-mono text-[10px]">{v.id}</div>
                <div className="col-span-3 text-white font-light">{v.name}</div>
                <div className="col-span-2 text-[#7D7D7D]">{v.category}</div>
                <div className="col-span-2 text-[#7D7D7D]">{v.contract}</div>
                <div className="col-span-1 text-[#7D7D7D]">{v.sla}</div>
                <div className="col-span-1 text-[#FFC000] font-mono">{v.score.toFixed(1)}</div>
                <div className="col-span-1 text-[#7D7D7D] text-[10px]">{v.renewal}</div>
                <div className="col-span-1"><Badge status={v.status} /></div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
