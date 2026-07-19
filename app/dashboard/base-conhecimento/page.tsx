"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Library, Search, BookOpen, FileText, Plus } from "lucide-react";

const articles = [
  { id: "KB-001", title: "Como configurar MFA para administradores", category: "Segurança", views: 1248, helpful: 96, status: "active" as const, updated: "há 2 dias" },
  { id: "KB-002", title: "Procedimento de restauração de backup (DB-01)", category: "Operações", views: 642, helpful: 92, status: "active" as const, updated: "há 5 dias" },
  { id: "KB-003", title: "Onboarding de novos fornecedores", category: "Compras", views: 318, helpful: 88, status: "active" as const, updated: "há 1 sem" },
  { id: "KB-004", title: "Como solicitar uma mudança via CAB", category: "Mudanças", views: 892, helpful: 94, status: "active" as const, updated: "há 2 sem" },
  { id: "KB-005", title: "Checklist de hardening para servidores Linux", category: "Segurança", views: 1106, helpful: 98, status: "active" as const, updated: "há 1 mês" },
  { id: "KB-006", title: "Interpretação da matriz de riscos", category: "Riscos", views: 484, helpful: 90, status: "active" as const, updated: "há 1 mês" },
  { id: "KB-007", title: "Coleta de evidências para auditorias ISO 27001", category: "Compliance", views: 372, helpful: 95, status: "pending" as const, updated: "há 2 meses" },
  { id: "KB-008", title: "Gestão de licenças e renovações", category: "Ativos", views: 558, helpful: 91, status: "active" as const, updated: "há 2 meses" },
];

const catColor: Record<string, string> = {
  Segurança: "border-red-500/30 text-red-400",
  Operações: "border-[#FFC000]/30 text-[#FFC000]",
  Compras: "border-white/10 text-[#7D7D7D]",
  Mudanças: "border-[#FFC000]/30 text-[#FFC000]",
  Riscos: "border-red-500/30 text-red-400",
  Compliance: "border-[#FFC000]/30 text-[#FFC000]",
  Ativos: "border-white/10 text-[#7D7D7D]",
};

export default function BaseConhecimentoPage() {
  return (
    <PageShell>
      <PageHeader
        title="Base de Conhecimento"
        description="Artigos, procedimentos e tutoriais internos"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Novo artigo</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Artigos publicados" value="142" delta="8" icon={Library} />
        <KpiCard label="Visualizações (mês)" value="8.240" delta="12%" icon={BookOpen} />
        <KpiCard label="Avaliação média" value="94%" delta="2%" icon={FileText} />
        <KpiCard label="Em revisão" value="6" icon={FileText} />
      </div>

      <Card>
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5">
          <div className="flex items-center gap-2 px-3 py-2 border border-white/10 flex-1 max-w-md">
            <Search size={14} className="text-[#555]" />
            <input placeholder="Buscar na base de conhecimento..." className="bg-transparent text-xs text-white placeholder:text-[#555] outline-none flex-1" />
          </div>
        </div>
        <div className="divide-y divide-white/5">
          {articles.map((a) => (
            <div key={a.id} className="dash-table-row px-5 py-4 flex flex-col md:flex-row md:items-center gap-3">
              <div className="flex items-start gap-3 flex-1">
                <FileText size={16} className="text-[#FFC000] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm text-white font-light">{a.title}</div>
                  <div className="text-[10px] text-[#555] mt-0.5">{a.id} · {a.views} views · {a.helpful}% útil · {a.updated}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-[9px] px-2 py-0.5 border uppercase tracking-wider ${catColor[a.category]}`}>{a.category}</span>
                <Badge status={a.status} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
