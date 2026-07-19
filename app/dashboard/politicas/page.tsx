"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { FileText, BookOpen, FileCheck, GitBranch, Plus } from "lucide-react";

const policies = [
  { id: "POL-001", title: "Política de Segurança da Informação", version: "v4.2", status: "active" as const, approved: "12/06/2026", owner: "CISO", acks: "98%" },
  { id: "POL-002", title: "Política de Gestão de Acessos", version: "v3.0", status: "active" as const, approved: "08/05/2026", owner: "Segurança", acks: "96%" },
  { id: "POL-003", title: "Política de Backup e Recuperação", version: "v2.1", status: "active" as const, approved: "22/04/2026", owner: "Operações", acks: "94%" },
  { id: "POL-004", title: "Política de Classificação da Informação", version: "v2.0", status: "pending" as const, approved: "—", owner: "DPO", acks: "0%" },
  { id: "POL-005", title: "Política de Uso Aceitável (AUP)", version: "v3.4", status: "active" as const, approved: "15/03/2026", owner: "RH/TI", acks: "99%" },
  { id: "POL-006", title: "Política de Gestão de Fornecedores", version: "v1.8", status: "pending" as const, approved: "—", owner: "Compras", acks: "0%" },
  { id: "POL-007", title: "Política de Resposta a Incidentes", version: "v2.5", status: "active" as const, approved: "30/06/2026", owner: "SOC", acks: "92%" },
];

export default function PoliticasPage() {
  useDashAnimate();

  return (
    <div>
      <PageHeader
        title="Políticas Internas"
        description="Versionamento, distribuição e aceite de políticas"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Nova política</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Políticas ativas" value="24" delta="3" icon={FileText} />
        <KpiCard label="Versões publicadas" value="68" delta="8%" icon={GitBranch} />
        <KpiCard label="Aceite médio" value="94%" delta="2%" icon={FileCheck} />
        <KpiCard label="Em revisão" value="4" icon={BookOpen} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {policies.map((p) => (
          <Card key={p.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-base font-light text-white mb-1">{p.title}</h3>
                <p className="text-[10px] text-[#555] uppercase tracking-wider">{p.id} · {p.version} · {p.owner}</p>
              </div>
              <Badge status={p.status} />
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="border border-white/5 p-3">
                <div className="text-xs text-[#555] mb-1 uppercase tracking-wider">Aprovada</div>
                <div className="text-sm text-white font-light">{p.approved}</div>
              </div>
              <div className="border border-white/5 p-3">
                <div className="text-xs text-[#555] mb-1 uppercase tracking-wider">Aceite</div>
                <div className="text-sm text-[#FFC000] font-light">{p.acks}</div>
              </div>
              <div className="border border-white/5 p-3">
                <div className="text-xs text-[#555] mb-1 uppercase tracking-wider">Versão</div>
                <div className="text-sm text-white font-light">{p.version}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
