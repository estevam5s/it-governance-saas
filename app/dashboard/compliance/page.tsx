"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { BadgeCheck, FileCheck, Scale, ShieldCheck, Download } from "lucide-react";

const frameworks = [
  { name: "LGPD (Lei 13.709/2018)", compliance: 96, controls: 142, passed: 136, status: "active" as const },
  { name: "ISO 27001:2022", compliance: 92, controls: 114, passed: 105, status: "active" as const },
  { name: "SOC 2 Type II", compliance: 88, controls: 64, passed: 56, status: "pending" as const },
  { name: "ITIL 4", compliance: 95, controls: 34, passed: 32, status: "active" as const },
  { name: "NIST CSF", compliance: 84, controls: 108, passed: 91, status: "pending" as const },
];

export default function CompliancePage() {
  useDashAnimate();

  return (
    <div>
      <PageHeader
        title="Compliance"
        description="Aderência a frameworks regulatórios e normativos"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Download size={14} /> Relatório de conformidade</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Compliance médio" value="94%" delta="1,8%" icon={BadgeCheck} />
        <KpiCard label="Frameworks ativos" value="5" icon={Scale} />
        <KpiCard label="Controles totais" value="462" delta="4,2%" icon={FileCheck} />
        <KpiCard label="Evidências coletadas" value="1.340" delta="12%" icon={ShieldCheck} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {frameworks.map((f) => (
          <Card key={f.name} className="p-6">
            <div className="flex items-start justify-between mb-5">
              <div>
                <h3 className="text-base font-light text-white mb-1">{f.name}</h3>
                <p className="text-[10px] text-[#555] uppercase tracking-wider">{f.controls} controles · {f.passed} conformes</p>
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
                <div className="text-lg font-light text-red-400">{f.controls - f.passed}</div>
                <div className="text-[9px] text-[#555] uppercase tracking-wider">Gaps</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
