"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { ClipboardCheck, CheckCircle2, Clock, XCircle, Plus } from "lucide-react";

const audits = [
  { id: "AUD-I12", name: "Auditoria interna de acessos — TI", scope: "Equipe de TI (42 usuários)", start: "01/07/2026", end: "05/07/2026", status: "active" as const, progress: 100, findings: 3, lead: "Mariana Silva" },
  { id: "AUD-I11", name: "Revisão de fornecedores críticos", scope: "5 fornecedores tier-1", start: "20/06/2026", end: "25/06/2026", status: "active" as const, progress: 100, findings: 1, lead: "Compras" },
  { id: "AUD-I10", name: "Auditoria de configurações de firewall", scope: "8 firewalls (edge e core)", start: "15/07/2026", end: "22/07/2026", status: "pending" as const, progress: 45, findings: 0, lead: "Tatiana Rocha" },
  { id: "AUD-I09", name: "Revisão de políticas de backup", scope: "Todos os sistemas críticos", start: "01/08/2026", end: "05/08/2026", status: "pending" as const, progress: 0, findings: 0, lead: "Pedro Alves" },
  { id: "AUD-I08", name: "Auditoria de hardening de servidores", scope: "48 servidores (prod + hml)", start: "10/08/2026", end: "20/08/2026", status: "pending" as const, progress: 10, findings: 0, lead: "Segurança" },
];

export default function AuditoriasInternasPage() {
  return (
    <PageShell>
      <PageHeader title="Auditorias Internas" description="Auditorias conduzidas pela equipe interna" action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Nova auditoria</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Auditorias internas (2026)" value="18" delta="4" icon={ClipboardCheck} />
        <KpiCard label="Concluídas" value="12" delta="28%" icon={CheckCircle2} />
        <KpiCard label="Em andamento" value="3" icon={Clock} />
        <KpiCard label="Não conformidades" value="6" deltaType="down" delta="2" icon={XCircle} />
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
                <p className="text-[10px] text-[#555] uppercase tracking-wider">{a.id} · {a.scope} · {a.start}–{a.end} · Lead: {a.lead} · {a.findings} finding(s)</p>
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
