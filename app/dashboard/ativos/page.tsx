"use client";

import { useState } from "react";
import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Boxes, HardDrive, Monitor, Server, Search, Filter, Download, Plus } from "lucide-react";

const assets = [
  { id: "AT-0148", name: "Servidor DB-01", type: "Hardware", category: "Servidor", status: "active" as const, owner: "M. Silva", location: "DC-SP", updated: "2h" },
  { id: "AT-0147", name: "Licença Adobe CC", type: "Software", category: "Licença", status: "active" as const, owner: "J. Costa", location: "—", updated: "5h" },
  { id: "AT-0146", name: "Notebook Dell XPS 15", type: "Hardware", category: "Notebook", status: "pending" as const, owner: "R. Lima", location: "SP-01", updated: "1d" },
  { id: "AT-0145", name: "Firewall Palo Alto PA-850", type: "Rede", category: "Firewall", status: "active" as const, owner: "T. Rocha", location: "DC-SP", updated: "2d" },
  { id: "AT-0144", name: "Microsoft 365 E5 (50 seats)", type: "Software", category: "SaaS", status: "active" as const, owner: "A. Souza", location: "—", updated: "3d" },
  { id: "AT-0143", name: "Switch Cisco Catalyst 9300", type: "Rede", category: "Switch", status: "active" as const, owner: "M. Silva", location: "DC-SP", updated: "4d" },
  { id: "AT-0142", name: "Servidor App-02", type: "Hardware", category: "Servidor", status: "critical" as const, owner: "P. Alves", location: "DC-RJ", updated: "5d" },
  { id: "AT-0141", name: "Notebook Lenovo ThinkPad", type: "Hardware", category: "Notebook", status: "active" as const, owner: "C. Dias", location: "RJ-03", updated: "6d" },
  { id: "AT-0140", name: "Licença JetBrains All Products", type: "Software", category: "Licença", status: "muted" as const, owner: "L. Martins", location: "—", updated: "8d" },
  { id: "AT-0139", name: "AP Cisco Catalyst 9105", type: "Rede", category: "Access Point", status: "active" as const, owner: "T. Rocha", location: "SP-02", updated: "10d" },
];

export default function AtivosPage() {
  useDashAnimate();
  const [q, setQ] = useState("");

  const filtered = assets.filter((a) =>
    [a.name, a.id, a.owner, a.category].some((f) => f.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div>
      <PageHeader
        title="Ativos de TI"
        description="Inventário completo de hardware, software e rede"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Novo ativo</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Total de ativos" value="1.248" delta="3,2%" icon={Boxes} />
        <KpiCard label="Hardware" value="624" delta="1,1%" icon={HardDrive} />
        <KpiCard label="Software" value="412" delta="5,4%" icon={Monitor} />
        <KpiCard label="Rede" value="212" delta="2,0%" icon={Server} />
      </div>

      <Card>
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 px-5 py-4 border-b border-white/5">
          <div className="flex items-center gap-2 px-3 py-2 border border-white/10 flex-1 max-w-md">
            <Search size={14} className="text-[#555]" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar ativo, ID, responsável..."
              className="bg-transparent text-xs text-white placeholder:text-[#555] outline-none flex-1"
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 border border-white/10 text-xs text-[#7D7D7D] hover:text-white transition-colors">
              <Filter size={12} /> Filtrar
            </button>
            <button className="flex items-center gap-2 px-3 py-2 border border-white/10 text-xs text-[#7D7D7D] hover:text-white transition-colors">
              <Download size={12} /> Exportar
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider border-b border-white/5">
              <div className="col-span-1">ID</div>
              <div className="col-span-3">Ativo</div>
              <div className="col-span-2">Categoria</div>
              <div className="col-span-1">Tipo</div>
              <div className="col-span-2">Responsável</div>
              <div className="col-span-1">Local</div>
              <div className="col-span-1">Status</div>
              <div className="col-span-1">Atualizado</div>
            </div>
            {filtered.map((row) => (
              <div key={row.id} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center border-b border-white/5">
                <div className="col-span-1 text-[#555] font-mono text-[10px]">{row.id}</div>
                <div className="col-span-3 text-white font-light">{row.name}</div>
                <div className="col-span-2 text-[#7D7D7D]">{row.category}</div>
                <div className="col-span-1 text-[#7D7D7D]">{row.type}</div>
                <div className="col-span-2 text-[#7D7D7D]">{row.owner}</div>
                <div className="col-span-1 text-[#7D7D7D]">{row.location}</div>
                <div className="col-span-1"><Badge status={row.status} /></div>
                <div className="col-span-1 text-[#555] text-[10px]">{row.updated}</div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="px-5 py-10 text-center text-sm text-[#555]">Nenhum ativo encontrado.</div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
