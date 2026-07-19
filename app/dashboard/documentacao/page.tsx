"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { BookOpen, FileText, FolderOpen, Search, Upload, Plus } from "lucide-react";

const docs = [
  { id: "DOC-101", title: "Arquitetura de Referência — Cloud", type: "Arquitetura", version: "v2.3", status: "active" as const, author: "M. Silva", updated: "há 2d", tags: ["cloud", "aws"] },
  { id: "DOC-102", title: "Runbook — Restauração de Backup DB-01", type: "Runbook", version: "v1.4", status: "active" as const, author: "P. Alves", updated: "há 5d", tags: ["db", "backup"] },
  { id: "DOC-103", title: "Procedimento de Onboarding de Fornecedores", type: "Procedimento", version: "v2.0", status: "pending" as const, author: "Compras", updated: "há 1 sem", tags: ["compras", "vendor"] },
  { id: "DOC-104", title: "Plano de Continuidade de Negócio (BCP)", type: "BCP", version: "v3.1", status: "active" as const, author: "CISO", updated: "há 2 sem", tags: ["dr", "continuidade"] },
  { id: "DOC-105", title: "Matriz RACI — Operações de TI", type: "Governança", version: "v1.0", status: "active" as const, author: "M. Silva", updated: "há 3 sem", tags: ["raci", "ops"] },
  { id: "DOC-106", title: "Manual de Hardening Linux", type: "Manual", version: "v2.2", status: "active" as const, author: "Segurança", updated: "há 1 mês", tags: ["linux", "hardening"] },
];

export default function DocumentacaoPage() {
  useDashAnimate();

  return (
    <div>
      <PageHeader
        title="Documentação Técnica"
        description="Repositório centralizado, versionado e governado"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Upload size={14} /> Novo documento</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Documentos" value="1.420" delta="6,2%" icon={FileText} />
        <KpiCard label="Versionados" value="100%" icon={BookOpen} />
        <KpiCard label="Categorias" value="18" icon={FolderOpen} />
        <KpiCard label="Buscas (mês)" value="8.240" delta="12%" icon={Search} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {docs.map((d) => (
          <Card key={d.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <FileText size={16} className="text-[#FFC000]" />
                </div>
                <div>
                  <h3 className="text-base font-light text-white mb-1">{d.title}</h3>
                  <p className="text-[10px] text-[#555] uppercase tracking-wider">{d.id} · {d.type} · {d.version}</p>
                </div>
              </div>
              <Badge status={d.status} />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 flex-wrap">
                {d.tags.map((t) => (
                  <span key={t} className="text-[9px] px-2 py-0.5 border border-white/10 text-[#7D7D7D]">#{t}</span>
                ))}
              </div>
              <span className="text-[10px] text-[#555]">{d.author} · {d.updated}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
