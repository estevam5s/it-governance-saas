"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Building2, Users, MapPin, Plus } from "lucide-react";

const units = [
  { name: "Matriz São Paulo", code: "SP-01", city: "São Paulo", country: "Brasil", employees: 184, assets: 624, status: "active" as const, lead: "Mariana Silva" },
  { name: "Filial Rio de Janeiro", code: "RJ-01", city: "Rio de Janeiro", country: "Brasil", employees: 96, assets: 312, status: "active" as const, lead: "Pedro Alves" },
  { name: "Filial Belo Horizonte", code: "MG-01", city: "Belo Horizonte", country: "Brasil", employees: 48, assets: 148, status: "active" as const, lead: "Ana Souza" },
  { name: "Datacenter SP (Primary)", code: "DC-SP", city: "São Paulo", country: "Brasil", employees: 8, assets: 86, status: "active" as const, lead: "Tatiana Rocha" },
  { name: "Datacenter RJ (DR)", code: "DC-RJ", city: "Rio de Janeiro", country: "Brasil", employees: 4, assets: 78, status: "active" as const, lead: "Pedro Alves" },
  { name: "Escritório Buenos Aires", code: "AR-01", city: "Buenos Aires", country: "Argentina", employees: 88, assets: 0, status: "pending" as const, lead: "—" },
];

export default function UnidadesPage() {
  return (
    <PageShell>
      <PageHeader title="Gestão de Unidades" description="Filiais, datacenters e escritórios da organização" action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Nova unidade</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Unidades" value="6" delta="1" icon={Building2} />
        <KpiCard label="Colaboradores" value="428" delta="2,4%" icon={Users} />
        <KpiCard label="Países" value="2" icon={MapPin} />
        <KpiCard label="Datacenters" value="2" icon={Building2} />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider border-b border-white/5">
              <div className="col-span-3">Unidade</div>
              <div className="col-span-1">Código</div>
              <div className="col-span-2">Cidade</div>
              <div className="col-span-1">País</div>
              <div className="col-span-1">Colab.</div>
              <div className="col-span-1">Ativos</div>
              <div className="col-span-2">Responsável</div>
              <div className="col-span-1">Status</div>
            </div>
            {units.map((u) => (
              <div key={u.code} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center border-b border-white/5">
                <div className="col-span-3 text-white font-light">{u.name}</div>
                <div className="col-span-1 text-[#555] font-mono text-[10px]">{u.code}</div>
                <div className="col-span-2 text-[#7D7D7D]">{u.city}</div>
                <div className="col-span-1 text-[#7D7D7D]">{u.country}</div>
                <div className="col-span-1 text-[#7D7D7D]">{u.employees}</div>
                <div className="col-span-1 text-[#FFC000]">{u.assets}</div>
                <div className="col-span-2 text-[#7D7D7D]">{u.lead}</div>
                <div className="col-span-1"><Badge status={u.status} /></div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </PageShell>
  );
}
