"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { BarChart } from "@/components/dashboard/BarChart";
import { Activity, Cpu, HardDrive, Network, AlertTriangle, TrendingUp } from "lucide-react";

const services = [
  { name: "API Gateway", status: "active" as const, uptime: "99.99%", latency: "42ms", rps: "1.248", error: "0.02%" },
  { name: "Banco de Dados (Primary)", status: "active" as const, uptime: "99.98%", latency: "8ms", rps: "3.420", error: "0.01%" },
  { name: "Servidor App-02", status: "critical" as const, uptime: "98.12%", latency: "182ms", rps: "640", error: "2.40%" },
  { name: "VPN Corporativa", status: "active" as const, uptime: "99.95%", latency: "24ms", rps: "212", error: "0.05%" },
  { name: "Web Portal", status: "active" as const, uptime: "99.97%", latency: "56ms", rps: "890", error: "0.08%" },
  { name: "Backup Service", status: "pending" as const, uptime: "99.50%", latency: "—", rps: "—", error: "—" },
];

export default function MonitoramentoPage() {
  return (
    <PageShell>
      <PageHeader title="Monitoramento Operacional" description="Saúde de serviços, infraestrutura e aplicações em tempo real" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Uptime médio" value="99.92%" delta="0,03%" icon={Activity} />
        <KpiCard label="Latência média" value="52ms" delta="8%" icon={TrendingUp} />
        <KpiCard label="Serviços críticos" value="6" deltaType="down" delta="1" icon={AlertTriangle} />
        <KpiCard label="Throughput" value="6,4k rps" delta="12%" icon={Network} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <Card title="Latência (24h)" className="lg:col-span-2 p-5">
          <BarChart bars={[
            { label: "00h", value: 35 }, { label: "04h", value: 28 }, { label: "08h", value: 52 },
            { label: "12h", value: 68 }, { label: "16h", value: 92, highlight: true }, { label: "20h", value: 58 },
          ]} height={200} />
        </Card>
        <Card title="Uso de recursos" className="p-5">
          <div className="space-y-5 mt-2">
            {[
              { label: "CPU", value: 68, icon: Cpu },
              { label: "Memória", value: 74, icon: HardDrive },
              { label: "Rede", value: 42, icon: Network },
              { label: "Storage", value: 81, icon: HardDrive },
            ].map((r) => (
              <div key={r.label}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="flex items-center gap-2 text-[#7D7D7D]"><r.icon size={12} /> {r.label}</span>
                  <span className="text-white font-light">{r.value}%</span>
                </div>
                <div className="h-1.5 bg-white/5">
                  <div className={`h-full ${r.value > 80 ? "bg-red-500" : "bg-[#FFC000]"}`} style={{ width: `${r.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Serviços monitorados">
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider border-b border-white/5">
              <div className="col-span-4">Serviço</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-2">Uptime</div>
              <div className="col-span-2">Latência</div>
              <div className="col-span-1">RPS</div>
              <div className="col-span-1">Erro</div>
            </div>
            {services.map((s) => (
              <div key={s.name} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center border-b border-white/5">
                <div className="col-span-4 text-white font-light">{s.name}</div>
                <div className="col-span-2"><Badge status={s.status} /></div>
                <div className="col-span-2 text-[#7D7D7D]">{s.uptime}</div>
                <div className="col-span-2 text-[#7D7D7D]">{s.latency}</div>
                <div className="col-span-1 text-[#7D7D7D]">{s.rps}</div>
                <div className={`col-span-1 ${s.error.includes("2") ? "text-red-400" : "text-[#7D7D7D]"}`}>{s.error}</div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </PageShell>
  );
}
