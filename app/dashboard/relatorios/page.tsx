"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, Card } from "@/components/dashboard/ui";
import { FileBarChart, Download, FileText, Calendar } from "lucide-react";

const reports = [
  { id: "REL-024", title: "Relatório Executivo de TI — Julho 2026", type: "Executivo", date: "19/07/2026", size: "2.4 MB", pages: 18 },
  { id: "REL-023", title: "Relatório de Compliance — Q2 2026", type: "Compliance", date: "30/06/2026", size: "5.1 MB", pages: 42 },
  { id: "REL-022", title: "Auditoria ISO 27001 — Resultado Final", type: "Auditoria", date: "28/06/2026", size: "3.8 MB", pages: 27 },
  { id: "REL-021", title: "Inventário de Ativos — Junho 2026", type: "Inventário", date: "30/06/2026", size: "1.2 MB", pages: 15 },
  { id: "REL-020", title: "Análise de Riscos — Matriz Q3", type: "Riscos", date: "15/07/2026", size: "1.8 MB", pages: 22 },
  { id: "REL-019", title: "SLA de Fornecedores — Semestral", type: "Fornecedores", date: "01/07/2026", size: "980 KB", pages: 12 },
  { id: "REL-018", title: "Relatório de Incidentes — Junho", type: "Incidentes", date: "01/07/2026", size: "1.5 MB", pages: 19 },
  { id: "REL-017", title: "Gestão de Mudanças — Histórico 2026", type: "Mudanças", date: "10/07/2026", size: "2.1 MB", pages: 24 },
];

export default function RelatoriosPage() {
  useDashAnimate();

  return (
    <div>
      <PageHeader
        title="Relatórios"
        description="Relatórios gerados e exportação automatizada"
        action={<button className="btn-gold text-xs py-2.5 px-5">Gerar relatório</button>}
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((r) => (
          <Card key={r.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 border border-white/10 flex items-center justify-center">
                <FileText size={16} className="text-[#FFC000]" />
              </div>
              <span className="text-[9px] px-2 py-0.5 border border-white/10 text-[#7D7D7D] uppercase tracking-wider">{r.type}</span>
            </div>
            <h3 className="text-sm text-white font-light mb-3 leading-relaxed">{r.title}</h3>
            <div className="flex items-center gap-3 text-[10px] text-[#555] mb-4">
              <span className="flex items-center gap-1"><Calendar size={10} /> {r.date}</span>
              <span>·</span>
              <span>{r.pages} págs</span>
              <span>·</span>
              <span>{r.size}</span>
            </div>
            <button className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-white/10 text-xs text-[#7D7D7D] hover:text-[#FFC000] hover:border-[#FFC000]/40 transition-colors">
              <Download size={12} /> Baixar PDF
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
