"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Gauge, CheckCircle2, AlertTriangle, TrendingUp } from "lucide-react";

const slas = [
  { vendor: "AWS Brasil", service: "Compute (EC2)", target: "99.99%", actual: "99.992%", compliance: 100, status: "active" as const },
  { vendor: "AWS Brasil", service: "Database (RDS)", target: "99.95%", actual: "99.981%", compliance: 100, status: "active" as const },
  { vendor: "Microsoft LATAM", service: "Microsoft 365", target: "99.9%", actual: "99.94%", compliance: 100, status: "active" as const },
  { vendor: "CrowdStrike", service: "Falcon Cloud", target: "99.9%", actual: "99.96%", compliance: 100, status: "active" as const },
  { vendor: "Atlassian", service: "Jira Cloud", target: "99.9%", actual: "99.82%", compliance: 92, status: "pending" as const },
  { vendor: "Datadog", service: "Monitoring API", target: "99.9%", actual: "99.95%", compliance: 100, status: "active" as const },
  { vendor: "Backup Local Co.", service: "Appliance Backup", target: "99.5%", actual: "98.74%", compliance: 62, status: "critical" as const },
  { vendor: "Red Hat", service: "RHEL Subscription", target: "99.9%", actual: "99.97%", compliance: 100, status: "active" as const },
];

export default function SlasPage() {
  return (
    <PageShell>
      <PageHeader title="Gestão de SLAs" description="Acordos de nível de serviço e aderência" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="SLAs monitorados" value="42" delta="3" icon={Gauge} />
        <KpiCard label="Em conformidade" value="38" delta="90%" icon={CheckCircle2} />
        <KpiCard label="Críticos" value="1" deltaType="down" delta="1" icon={AlertTriangle} />
        <KpiCard label="Aderência média" value="98,4%" delta="0,3%" icon={TrendingUp} />
      </div>

      <Card title="Aderência de SLAs por serviço">
        <div className="divide-y divide-white/5">
          {slas.map((s, i) => (
            <div key={i} className="dash-table-row px-5 py-4 flex flex-col md:flex-row md:items-center gap-3">
              <div className="flex-1">
                <div className="text-sm text-white font-light">{s.service}</div>
                <div className="text-[10px] text-[#555] mt-0.5">{s.vendor} · Meta {s.target} · Atual {s.actual}</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-32">
                  <div className="h-1.5 bg-white/5">
                    <div className={`h-full ${s.compliance >= 100 ? "bg-[#FFC000]" : s.compliance >= 80 ? "bg-[#FFC000]/60" : "bg-red-500"}`} style={{ width: `${s.compliance}%` }} />
                  </div>
                </div>
                <span className={`text-xs font-light w-12 text-right ${s.compliance >= 100 ? "text-[#FFC000]" : s.compliance >= 80 ? "text-[#FFC000]/70" : "text-red-400"}`}>
                  {s.compliance}%
                </span>
                <Badge status={s.status} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
