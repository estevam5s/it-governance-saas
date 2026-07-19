"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { UserCog, Users, ShieldCheck, Plus } from "lucide-react";

const roles = [
  { name: "CISO / Administrador", users: 2, permissions: 142, scope: "Global", status: "active" as const, desc: "Acesso total a todos os módulos, configurações e segurança" },
  { name: "Gerente de TI", users: 4, permissions: 98, scope: "Departamento TI", status: "active" as const, desc: "Gestão de ativos, mudanças, incidentes e relatórios" },
  { name: "Analista de Compliance", users: 6, permissions: 76, scope: "Compliance", status: "active" as const, desc: "Compliance, auditorias, políticas e relatórios de conformidade" },
  { name: "Eng. de Operações", users: 12, permissions: 64, scope: "Operações", status: "active" as const, desc: "Monitoramento, incidentes, mudanças e inventário" },
  { name: "Analista de TI", users: 28, permissions: 42, scope: "Operações", status: "active" as const, desc: "Ativos, inventário e documentação (leitura/escrita)" },
  { name: "Auditor Externo", users: 3, permissions: 24, scope: "Somente leitura", status: "pending" as const, desc: "Acesso somente leitura a auditorias e evidências" },
  { name: "Visualizador", users: 373, permissions: 12, scope: "Dashboards", status: "active" as const, desc: "Acesso somente leitura aos dashboards executivos" },
];

export default function PermissoesPage() {
  return (
    <PageShell>
      <PageHeader
        title="Perfis e Permissões"
        description="Controle granular de acesso baseado em papéis (RBAC)"
        action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Novo perfil</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Perfis ativos" value="7" delta="1" icon={UserCog} />
        <KpiCard label="Usuários atribuídos" value="428" delta="2,4%" icon={Users} />
        <KpiCard label="Permissões totais" value="458" icon={ShieldCheck} />
        <KpiCard label="Revisões pendentes" value="2" icon={UserCog} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {roles.map((r) => (
          <Card key={r.name} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-base font-light text-white mb-1">{r.name}</h3>
                <p className="text-xs text-[#7D7D7D] font-light leading-relaxed">{r.desc}</p>
              </div>
              <Badge status={r.status} />
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="border border-white/5 p-3">
                <div className="text-lg font-light text-white">{r.users}</div>
                <div className="text-[9px] text-[#555] uppercase tracking-wider">Usuários</div>
              </div>
              <div className="border border-white/5 p-3">
                <div className="text-lg font-light text-[#FFC000]">{r.permissions}</div>
                <div className="text-[9px] text-[#555] uppercase tracking-wider">Permissões</div>
              </div>
              <div className="border border-white/5 p-3">
                <div className="text-xs text-white font-light pt-1.5">{r.scope}</div>
                <div className="text-[9px] text-[#555] uppercase tracking-wider mt-1">Escopo</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
