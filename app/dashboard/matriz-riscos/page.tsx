"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card } from "@/components/dashboard/ui";
import { Grid3x3, AlertTriangle, ShieldCheck } from "lucide-react";

type Cell = { count: number; cls: string };

const matrix: { impact: string; cells: Cell[] }[] = [
  { impact: "Crítico", cells: [
    { count: 0, cls: "bg-white/5" }, { count: 1, cls: "bg-[#FFC000]/20" }, { count: 3, cls: "bg-red-500/40" }
  ]},
  { impact: "Alto", cells: [
    { count: 1, cls: "bg-[#FFC000]/10" }, { count: 2, cls: "bg-[#FFC000]/30" }, { count: 2, cls: "bg-[#FFC000]/50" }
  ]},
  { impact: "Médio", cells: [
    { count: 1, cls: "bg-white/5" }, { count: 2, cls: "bg-[#FFC000]/15" }, { count: 1, cls: "bg-[#FFC000]/25" }
  ]},
  { impact: "Baixo", cells: [
    { count: 0, cls: "bg-white/5" }, { count: 0, cls: "bg-white/5" }, { count: 1, cls: "bg-[#FFC000]/10" }
  ]},
];

export default function MatrizRiscosPage() {
  return (
    <PageShell>
      <PageHeader title="Matriz de Riscos" description="Visualização de impacto x probabilidade" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Riscos mapeados" value="12" delta="2" deltaType="down" icon={Grid3x3} />
        <KpiCard label="Zona crítica" value="3" deltaType="down" delta="1" icon={AlertTriangle} />
        <KpiCard label="Zona média" value="5" icon={Grid3x3} />
        <KpiCard label="Mitigados" value="8" delta="25%" icon={ShieldCheck} />
      </div>

      <Card title="Matriz Impacto × Probabilidade" className="p-8">
        <div className="grid grid-cols-[120px_1fr_1fr_1fr] gap-2">
          <div />
          <div className="text-center text-[10px] text-[#555] uppercase tracking-wider py-3">Baixa prob.</div>
          <div className="text-center text-[10px] text-[#555] uppercase tracking-wider py-3">Média prob.</div>
          <div className="text-center text-[10px] text-[#555] uppercase tracking-wider py-3">Alta prob.</div>

          {matrix.map((row) => (
            <Row key={row.impact} impact={row.impact} cells={row.cells} />
          ))}
        </div>

        <div className="flex items-center justify-center gap-6 mt-8 text-[10px] uppercase tracking-wider">
          <span className="flex items-center gap-2"><span className="w-3 h-3 bg-white/5" /> Aceitável</span>
          <span className="flex items-center gap-2"><span className="w-3 h-3 bg-[#FFC000]/20" /> Moderado</span>
          <span className="flex items-center gap-2"><span className="w-3 h-3 bg-[#FFC000]/50" /> Alto</span>
          <span className="flex items-center gap-2"><span className="w-3 h-3 bg-red-500/40" /> Crítico</span>
        </div>
      </Card>
    </PageShell>
  );
}

function Row({ impact, cells }: { impact: string; cells: Cell[] }) {
  return (
    <>
      <div className="flex items-center justify-end pr-3 text-xs text-[#555] uppercase tracking-wider">{impact}</div>
      {cells.map((c, i) => (
        <div key={i} className={`${c.cls} border border-white/5 h-32 flex items-center justify-center`}>
          <span className={`text-2xl font-extralight ${c.count > 0 ? "text-white" : "text-[#333]"}`}>{c.count}</span>
        </div>
      ))}
    </>
  );
}
