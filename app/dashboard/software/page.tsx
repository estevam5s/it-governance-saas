"use client";

import { useState } from "react";
import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Monitor, KeySquare, Download, Search, Plus, AlertTriangle } from "lucide-react";

const software = [
  { id: "SW-001", name: "Microsoft 365 E5", publisher: "Microsoft", version: "2026", seats: 500, used: 482, status: "active" as const, renewal: "30/09/2026" },
  { id: "SW-002", name: "Adobe Creative Cloud", publisher: "Adobe", version: "2026", seats: 48, used: 45, status: "active" as const, renewal: "12/11/2026" },
  { id: "SW-003", name: "JetBrains All Products", publisher: "JetBrains", version: "2026.2", seats: 24, used: 22, status: "active" as const, renewal: "08/01/2027" },
  { id: "SW-004", name: "Windows Server 2022", publisher: "Microsoft", version: "2022", seats: 18, used: 18, status: "active" as const, renewal: "Perpétuo" },
  { id: "SW-005", name: "VMware vSphere", publisher: "Broadcom", version: "8.0 U2", seats: 12, used: 11, status: "active" as const, renewal: "20/03/2027" },
  { id: "SW-006", name: "Red Hat Enterprise Linux", publisher: "Red Hat", version: "9.3", seats: 32, used: 30, status: "active" as const, renewal: "15/06/2027" },
  { id: "SW-007", name: "CrowdStrike Falcon", publisher: "CrowdStrike", version: "2026", seats: 1138, used: 1138, status: "active" as const, renewal: "01/02/2027" },
  { id: "SW-008", name: "Atlassian Jira (Cloud)", publisher: "Atlassian", version: "Cloud", seats: 120, used: 98, status: "pending" as const, renewal: "19/08/2026" },
];

export default function SoftwarePage() {
  return (
    <PageShell>
      <PageHeader
        title="Inventário de Software"
        description="Aplicações, licenças e distribuição por endpoint"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Novo software</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Softwares catalogados" value="186" delta="4" icon={Monitor} />
        <KpiCard label="Licenças ativas" value="2.048" delta="2,1%" icon={KeySquare} />
        <KpiCard label="Em compliance" value="94%" delta="1,2%" icon={Download} />
        <KpiCard label="Renovações (90d)" value="8" deltaType="down" delta="3" icon={AlertTriangle} />
      </div>

      <Card>
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5">
          <div className="flex items-center gap-2 px-3 py-2 border border-white/10 flex-1 max-w-md">
            <Search size={14} className="text-[#555]" />
            <input placeholder="Buscar software, fornecedor..." className="bg-transparent text-xs text-white placeholder:text-[#555] outline-none flex-1" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider border-b border-white/5">
              <div className="col-span-1">ID</div>
              <div className="col-span-3">Software</div>
              <div className="col-span-2">Fornecedor</div>
              <div className="col-span-2">Versão</div>
              <div className="col-span-1">Seats</div>
              <div className="col-span-1">Uso</div>
              <div className="col-span-1">Renovação</div>
              <div className="col-span-1">Status</div>
            </div>
            {software.map((s) => {
              const usage = Math.round((s.used / s.seats) * 100);
              return (
                <div key={s.id} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center border-b border-white/5">
                  <div className="col-span-1 text-[#555] font-mono text-[10px]">{s.id}</div>
                  <div className="col-span-3 text-white font-light">{s.name}</div>
                  <div className="col-span-2 text-[#7D7D7D]">{s.publisher}</div>
                  <div className="col-span-2 text-[#7D7D7D]">{s.version}</div>
                  <div className="col-span-1 text-[#7D7D7D]">{s.seats}</div>
                  <div className={`col-span-1 ${usage > 95 ? "text-red-400" : "text-[#FFC000]"}`}>{usage}%</div>
                  <div className="col-span-1 text-[#7D7D7D] text-[10px]">{s.renewal}</div>
                  <div className="col-span-1"><Badge status={s.status} /></div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </PageShell>
  );
}
