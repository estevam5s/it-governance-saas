"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { BarChart } from "@/components/dashboard/BarChart";
import { BadgeCheck, FileCheck, Scale, ShieldCheck, AlertTriangle } from "lucide-react";

const frameworks = [
  { name: "LGPD (Lei 13.709/2018)", compliance: 96, controls: 142, passed: 136, status: "active" as const, gaps: 6, nextAudit: "12/10/2026" },
  { name: "ISO 27001:2022", compliance: 92, controls: 114, passed: 105, status: "active" as const, gaps: 9, nextAudit: "20/07/2026" },
  { name: "SOC 2 Type II", compliance: 88, controls: 64, passed: 56, status: "pending" as const, gaps: 8, nextAudit: "30/09/2026" },
  { name: "ITIL 4", compliance: 95, controls: 34, passed: 32, status: "active" as const, gaps: 2, nextAudit: "—" },
  { name: "NIST CSF", compliance: 84, controls: 108, passed: 91, status: "pending" as const, gaps: 17, nextAudit: "15/11/2026" },
];

const trend = [
  { label: "Jan", value: 88 }, { label: "Fev", value: 90 }, { label: "Mar", value: 89 },
  { label: "Abr", value: 91 }, { label: "Mai", value: 92 }, { label: "Jun", value: 93 },
  { label: "Jul", value: 94, highlight: true },
];

export default function ConformidadePage() {
  return (
    <PageShell>
      <PageHeader title="Dashboard de Conformidade" description="Aderência a frameworks regulatórios e normativos" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Compliance médio" value="94%" delta="1,8%" icon={BadgeCheck} />
        <KpiCard label="Frameworks ativos" value="5" icon={Scale} />
        <KpiCard label="Controles totais" value="462" delta="4,2%" icon={FileCheck} />
        <KpiCard label="Gaps em aberto" value="42" deltaType="down" delta="8" icon={AlertTriangle} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <Card title="Evolução de compliance (2026)" className="lg:col-span-2 p-5">
          <BarChart bars={trend} height={200} />
        </Card>
        <Card title="Resumo" className="p-5">
          <div className="space-y-4 mt-2">
            {[
              { label: "Controles conformes", value: 420, total: 462, cls: "bg-[#FFC000]" },
              { label: "Gaps críticos", value: 6, total: 462, cls: "bg-red-500" },
              { label: "Evidências coletadas", value: 1340, total: 1500, cls: "bg-[#FFC000]/60" },
            ].map((r) => (
              <div key={r.label}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[#7D7D7D]">{r.label}</span>
                  <span className="text-white font-light">{r.value} / {r.total}</span>
                </div>
                <div className="h-1.5 bg-white/5">
                  <div className={`h-full ${r.cls}`} style={{ width: `${(r.value / r.total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {frameworks.map((f) => (
          <Card key={f.name} className="p-6">
            <div className="flex items-start justify-between mb-5">
              <div>
                <h3 className="text-base font-light text-white mb-1">{f.name}</h3>
                <p className="text-[10px] text-[#555] uppercase tracking-wider">{f.controls} controles · {f.passed} conformes · Próx. auditoria {f.nextAudit}</p>
              </div>
              <Badge status={f.status} />
            </div>
            <div className="flex items-end gap-3 mb-4">
              <div className="text-4xl font-extralight text-[#FFC000]">{f.compliance}%</div>
              <div className="text-[10px] text-[#555] pb-1.5 uppercase tracking-wider">aderência</div>
            </div>
            <div className="h-2 bg-white/5 mb-4">
              <div className="h-full bg-[#FFC000]" style={{ width: `${f.compliance}%` }} />
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="border border-white/5 p-3">
                <div className="text-lg font-light text-white">{f.controls}</div>
                <div className="text-[9px] text-[#555] uppercase tracking-wider">Controles</div>
              </div>
              <div className="border border-white/5 p-3">
                <div className="text-lg font-light text-[#FFC000]">{f.passed}</div>
                <div className="text-[9px] text-[#555] uppercase tracking-wider">Conformes</div>
              </div>
              <div className="border border-white/5 p-3">
                <div className="text-lg font-light text-red-400">{f.gaps}</div>
                <div className="text-[9px] text-[#555] uppercase tracking-wider">Gaps</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
