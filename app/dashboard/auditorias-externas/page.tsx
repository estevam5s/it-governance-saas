"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { FileSignature, CheckCircle2, Clock, XCircle } from "lucide-react";

const audits = [
  { id: "AUD-E07", name: "ISO 27001:2022 — Certificação", auditor: "KPMG", scope: "Toda a operação", start: "12/07/2026", end: "20/07/2026", status: "active" as const, progress: 68, cost: "R$ 180k" },
  { id: "AUD-E06", name: "SOC 2 Type II — Período 2025", auditor: "Deloitte", scope: "Infraestrutura cloud", start: "15/06/2026", end: "30/06/2026", status: "active" as const, progress: 100, cost: "R$ 240k" },
  { id: "AUD-E05", name: "LGPD — Setor Financeiro", auditor: "PwC", scope: "Dept. Financeiro", start: "02/07/2026", end: "08/07/2026", status: "active" as const, progress: 100, cost: "R$ 95k" },
  { id: "AUD-E04", name: "Continuidade de TI — ISO 22301", auditor: "BSI", scope: "DR e backups", start: "10/05/2026", end: "15/05/2026", status: "pending" as const, progress: 15, cost: "R$ 120k" },
  { id: "AUD-E03", name: "Penetration Test — Aplicações web", auditor: "Rapid7", scope: "4 aplicações críticas", start: "01/10/2026", end: "10/10/2026", status: "pending" as const, progress: 0, cost: "R$ 85k" },
];

export default function AuditoriasExternasPage() {
  return (
    <PageShell>
      <PageHeader title="Auditorias Externas" description="Auditorias conduzidas por firmas independentes" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Auditorias externas (2026)" value="7" delta="2" icon={FileSignature} />
        <KpiCard label="Concluídas" value="3" delta="50%" icon={CheckCircle2} />
        <KpiCard label="Em andamento" value="2" icon={Clock} />
        <KpiCard label="Investimento (2026)" value="R$ 820k" delta="12%" icon={FileSignature} />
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
                  {a.id} · Auditor: {a.auditor} · {a.scope} · {a.start}–{a.end} · Investimento {a.cost}
                </p>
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
    </PageShell>
  );
}
