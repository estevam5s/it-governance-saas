"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { CalendarClock, GitBranch, Clock, CheckCircle2 } from "lucide-react";

const upcoming = [
  { date: "25/07", time: "23:00", title: "Deploy patch CVE-2024-3812 (App-02)", type: "Emergency", risk: "Alto", owner: "P. Alves", status: "pending" as const },
  { date: "26/07", time: "02:00", title: "Atualização de firmware switches core", type: "Standard", risk: "Médio", owner: "T. Rocha", status: "active" as const },
  { date: "28/07", time: "14:00", title: "Deploy MFA para administradores", type: "Normal", risk: "Médio", owner: "M. Silva", status: "active" as const },
  { date: "02/08", time: "01:00", title: "Migração storage DB-01", type: "Normal", risk: "Médio", owner: "M. Silva", status: "active" as const },
  { date: "05/08", time: "22:00", title: "Upgrade vCenter 8.0 U3", type: "Normal", risk: "Alto", owner: "P. Alves", status: "pending" as const },
  { date: "10/08", time: "03:00", title: "Renovação certificados SSL (*.govti.com.br)", type: "Standard", risk: "Baixo", owner: "A. Souza", status: "pending" as const },
];

export default function CalendarioMudancasPage() {
  return (
    <PageShell>
      <PageHeader title="Calendário de Mudanças" description="Janelas agendadas e próximas implantações" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Mudanças agendadas (30d)" value="14" delta="4" icon={CalendarClock} />
        <KpiCard label="Emergency" value="2" deltaType="down" delta="1" icon={GitBranch} />
        <KpiCard label="Janela mais próxima" value="25/07" icon={Clock} />
        <KpiCard label="Concluídas (mês)" value="134" delta="12%" icon={CheckCircle2} />
      </div>

      <Card title="Próximas mudanças agendadas">
        <div className="divide-y divide-white/5">
          {upcoming.map((c, i) => (
            <div key={i} className="dash-table-row px-5 py-4 flex flex-col md:flex-row md:items-center gap-3">
              <div className="flex items-center gap-4 flex-shrink-0">
                <div className="text-center border border-white/10 px-3 py-2 w-20">
                  <div className="text-sm text-[#FFC000] font-light">{c.date}</div>
                  <div className="text-[10px] text-[#555]">{c.time}</div>
                </div>
              </div>
              <div className="flex-1">
                <div className="text-sm text-white font-light">{c.title}</div>
                <div className="text-[10px] text-[#555] mt-0.5">{c.type} · Risco {c.risk} · Resp. {c.owner}</div>
              </div>
              <Badge status={c.status} />
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
