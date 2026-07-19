"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { HardDrive, Cpu, MemoryStick, Network, Search } from "lucide-react";

const inventory = [
  { hostname: "srv-db-01", ip: "10.0.1.10", os: "Ubuntu 22.04", cpu: "32 vCPU", ram: "128 GB", storage: "4 TB SSD", status: "active" as const, env: "Produção" },
  { hostname: "srv-app-02", ip: "10.0.1.20", os: "RHEL 9", cpu: "16 vCPU", ram: "64 GB", storage: "1 TB SSD", status: "critical" as const, env: "Produção" },
  { hostname: "srv-web-03", ip: "10.0.2.30", os: "Debian 12", cpu: "8 vCPU", ram: "32 GB", storage: "500 GB SSD", status: "active" as const, env: "Produção" },
  { hostname: "srv-hml-01", ip: "10.1.1.10", os: "Ubuntu 22.04", cpu: "16 vCPU", ram: "64 GB", storage: "1 TB SSD", status: "active" as const, env: "Homologação" },
  { hostname: "fw-edge-01", ip: "10.0.0.1", os: "PAN-OS 10.2", cpu: "—", ram: "—", storage: "—", status: "active" as const, env: "Produção" },
  { hostname: "fw-edge-02", ip: "10.0.0.2", os: "PAN-OS 9.1", cpu: "—", ram: "—", storage: "—", status: "pending" as const, env: "Produção" },
  { hostname: "sw-core-01", ip: "10.0.0.10", os: "Cisco IOS-XE", cpu: "—", ram: "—", storage: "—", status: "active" as const, env: "Produção" },
  { hostname: "srv-db-02", ip: "10.0.1.11", os: "Ubuntu 22.04", cpu: "32 vCPU", ram: "128 GB", storage: "4 TB SSD", status: "active" as const, env: "Produção" },
];

export default function InventarioPage() {
  useDashAnimate();

  return (
    <div>
      <PageHeader
        title="Inventário de Hardware & Software"
        description="Descoberta automática e classificação de ativos"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Search size={14} /> Executar descoberta</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Servidores" value="48" delta="2" icon={Cpu} />
        <KpiCard label="Equipamentos de rede" value="62" delta="4" icon={Network} />
        <KpiCard label="Endpoints" value="1.138" delta="3,1%" icon={HardDrive} />
        <KpiCard label="Capacidade total" value="248 TB" delta="8%" icon={MemoryStick} />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider border-b border-white/5">
              <div className="col-span-2">Hostname</div>
              <div className="col-span-2">IP</div>
              <div className="col-span-2">SO</div>
              <div className="col-span-1">CPU</div>
              <div className="col-span-1">RAM</div>
              <div className="col-span-2">Storage</div>
              <div className="col-span-1">Ambiente</div>
              <div className="col-span-1">Status</div>
            </div>
            {inventory.map((r) => (
              <div key={r.hostname} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center border-b border-white/5">
                <div className="col-span-2 text-white font-light font-mono text-[11px]">{r.hostname}</div>
                <div className="col-span-2 text-[#7D7D7D] font-mono text-[11px]">{r.ip}</div>
                <div className="col-span-2 text-[#7D7D7D]">{r.os}</div>
                <div className="col-span-1 text-[#7D7D7D]">{r.cpu}</div>
                <div className="col-span-1 text-[#7D7D7D]">{r.ram}</div>
                <div className="col-span-2 text-[#7D7D7D]">{r.storage}</div>
                <div className="col-span-1 text-[#7D7D7D] text-[10px]">{r.env}</div>
                <div className="col-span-1"><Badge status={r.status} /></div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
