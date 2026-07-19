"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { ClipboardCheck, CheckCircle2, Clock, XCircle, Plus } from "lucide-react";

const audits = [
  { id: "AUD-024", name: "Auditoria ISO 27001 — Q3 2026", framework: "ISO 27001", scope: "Toda a operação", start: "12/07/2026", end: "20/07/2026", status: "active" as const, progress: 68, auditor: "KPMG" },
  { id: "AUD-023", name: "Auditoria LGPD — Setor Financeiro", framework: "LGPD", scope: "Dept. Financeiro", start: "02/07/2026", end: "08/07/2026", status: "active" as const, progress: 100, auditor: "Interno" },
  { id: "AUD-022", name: "SOC 2 Type II — Período 2025", framework: "SOC 2", scope: "Infraestrutura cloud", start: "15/06/2026", end: "30/06/2026", status: "active" as const, progress: 100, auditor: "Deloitte" },
  { id: "AUD-021", name: "Auditoria de Acessos — TI", framework: "Interno", scope: "Equipe de TI", start: "01/06/2026", end: "05/06/2026", status: "pending" as const, progress: 40, auditor: "Interno" },
  { id: "AUD-020", name: "Revisão de Fornecedores Críticos", framework: "Interno", scope: "5 fornecedores", start: "20/05/2026", end: "25/05/2026", status: "active" as const, progress: 100, auditor: "Interno" },
  { id: "AUD-019", name: "Auditoria de Continuidade de TI", framework: "ISO 22301", scope: "DR e backups", start: "10/05/2026", end: "15/05/2026", status: "pending" as const, progress: 15, auditor: "BSI" },
];

export default function AuditoriasPage() {
  useDashAnimate();

  return (
    <div>
      <PageHeader
        title="Auditorias"
        description="Planejamento, execução e resultados de auditorias"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Nova auditoria</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Auditorias ativas" value="7" delta="2" icon={ClipboardCheck} />
        <KpiCard label="Concluídas (2026)" value="18" delta="28%" icon={CheckCircle2} />
        <KpiCard label="Em andamento" value="3" icon={Clock} />
        <KpiCard label="Não conformidades" value="9" deltaType="down" delta="3" icon={XCircle} />
      </div>

      <div className="space-y-4">
        {audits.map((a) => (
          <Card key={a.id} className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-base font-light text-white">{a.name}</h3>
                  <Badge status={a.status} />
                </div>
                <p className="text-[10px] text-[#555] uppercase tracking-wider">
                  {a.id} · {a.framework} · {a.scope} · Auditor: {a.auditor}
                </p>
              </div>
              <div className="text-right">
                <div className="text-xs text-[#7D7D7D]">{a.start} — {a.end}</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[#555] mb-1.5">
                  <span>Progresso</span>
                  <span className="text-[#FFC000]">{a.progress}%</span>
                </div>
                <div className="h-1.5 bg-white/5">
                  <div className="h-full bg-[#FFC000]" style={{ width: `${a.progress}%` }} />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
