"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { UsersRound, UserCheck, Building2, Plus } from "lucide-react";

const teams = [
  { name: "Segurança da Informação", lead: "Mariana Silva", members: 8, dept: "CISO", status: "active" as const, focus: "Riscos, compliance, auditorias" },
  { name: "Operações de TI", lead: "Pedro Alves", members: 14, dept: "TI", status: "active" as const, focus: "Infraestrutura, monitoramento, incidentes" },
  { name: "Redes & Telecom", lead: "Tatiana Rocha", members: 6, dept: "TI", status: "active" as const, focus: "Rede, firewall, VPN" },
  { name: "Compliance & LGPD", lead: "Ana Souza", members: 5, dept: "Jurídico", status: "active" as const, focus: "LGPD, ISO, auditorias externas" },
  { name: "Engenharia de Software", lead: "João Costa", members: 22, dept: "TI", status: "active" as const, focus: "Aplicações, CI/CD, mudanças" },
  { name: "Service Desk", lead: "Carlos Dias", members: 18, dept: "TI", status: "pending" as const, focus: "Atendimento, incidentes L1/L2" },
];

export default function EquipesPage() {
  return (
    <PageShell>
      <PageHeader title="Gestão de Equipes" description="Equipes, líderes e áreas de responsabilidade" action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Nova equipe</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Equipes" value="6" delta="1" icon={UsersRound} />
        <KpiCard label="Membros totais" value="73" delta="3" icon={UserCheck} />
        <KpiCard label="Departamentos" value="4" icon={Building2} />
        <KpiCard label="Em formação" value="1" icon={UsersRound} />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {teams.map((t) => (
          <Card key={t.name} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-base font-light text-white mb-1">{t.name}</h3>
                <p className="text-[10px] text-[#555] uppercase tracking-wider">{t.dept}</p>
              </div>
              <Badge status={t.status} />
            </div>
            <p className="text-xs text-[#7D7D7D] font-light mb-4 leading-relaxed">{t.focus}</p>
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-[#FFC000]/10 border border-[#FFC000]/30 flex items-center justify-center text-[#FFC000] text-[10px] font-medium">
                  {t.lead.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <div className="text-[10px] text-[#555] uppercase tracking-wider">Líder</div>
                  <div className="text-xs text-white font-light">{t.lead}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-light text-[#FFC000]">{t.members}</div>
                <div className="text-[9px] text-[#555] uppercase tracking-wider">Membros</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
