"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, KpiCard, Card } from "@/components/dashboard/ui";
import { BarChart } from "@/components/dashboard/BarChart";
import { BarChart3, TrendingUp, Activity, Gauge, Target } from "lucide-react";

export default function IndicadoresPage() {
  useDashAnimate();

  const kpiBars = [
    { label: "Jan", value: 78 },
    { label: "Fev", value: 84 },
    { label: "Mar", value: 72 },
    { label: "Abr", value: 88 },
    { label: "Mai", value: 81 },
    { label: "Jun", value: 92 },
    { label: "Jul", value: 87 },
    { label: "Ago", value: 94 },
    { label: "Set", value: 90 },
    { label: "Out", value: 96 },
    { label: "Nov", value: 93 },
    { label: "Dez", value: 98, highlight: true },
  ];

  const incidentBars = [
    { label: "S1", value: 12 },
    { label: "S2", value: 8 },
    { label: "S3", value: 15 },
    { label: "S4", value: 6 },
    { label: "S5", value: 9 },
    { label: "S6", value: 4 },
    { label: "S7", value: 7 },
    { label: "S8", value: 3 },
  ];

  return (
    <div>
      <PageHeader
        title="Indicadores (KPIs)"
        description="Métricas operacionais e estratégicas em tempo real"
        action={<button className="btn-gold text-xs py-2.5 px-5">Exportar KPIs</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Uptime" value="99.95%" delta="0,05%" icon={Activity} />
        <KpiCard label="MTTR" value="1.2h" delta="15%" icon={TrendingUp} />
        <KpiCard label="Compliance" value="94%" delta="1,8%" icon={Target} />
        <KpiCard label="Satisfação" value="4.6/5" delta="0,2" icon={Gauge} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <Card title="Evolução de compliance (2026)" className="p-5">
          <BarChart bars={kpiBars} height={220} />
        </Card>
        <Card title="Incidentes por semana" className="p-5">
          <BarChart bars={incidentBars} height={220} />
        </Card>
      </div>

      <Card title="Metas e realização" className="p-6">
        <div className="space-y-5">
          {[
            { label: "Uptime ≥ 99,9%", target: 99.9, current: 99.95, pct: 100 },
            { label: "MTTR < 2h", target: 2, current: 1.2, pct: 100 },
            { label: "Compliance ≥ 90%", target: 90, current: 94, pct: 100 },
            { label: "Auditorias no prazo", target: 100, current: 88, pct: 88 },
            { label: "Riscos críticos < 5", target: 5, current: 3, pct: 100 },
            { label: "Mudanças com rollback testado", target: 95, current: 82, pct: 86 },
          ].map((m) => (
            <div key={m.label}>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-white font-light">{m.label}</span>
                <span className={m.pct >= 100 ? "text-[#FFC000]" : "text-[#7D7D7D]"}>
                  {m.pct >= 100 ? "✓ " : ""}{m.current} / meta {m.target}
                </span>
              </div>
              <div className="h-1.5 bg-white/5">
                <div className={`h-full ${m.pct >= 100 ? "bg-[#FFC000]" : "bg-[#FFC000]/50"}`} style={{ width: `${Math.min(m.pct, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
