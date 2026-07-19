"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Users, UserCheck, ShieldCheck, UserPlus, MoreHorizontal } from "lucide-react";

const users = [
  { name: "Mariana Silva", email: "mariana.silva@govti.com.br", role: "CISO", department: "Segurança", status: "active" as const, lastAccess: "agora", mfa: true },
  { name: "Pedro Alves", email: "pedro.alves@govti.com.br", role: "Eng. Operações", department: "TI", status: "active" as const, lastAccess: "há 18 min", mfa: true },
  { name: "Ana Souza", email: "ana.souza@govti.com.br", role: "Analista Compliance", department: "Compliance", status: "active" as const, lastAccess: "há 42 min", mfa: true },
  { name: "João Costa", email: "joao.costa@govti.com.br", role: "Analista de TI", department: "TI", status: "active" as const, lastAccess: "há 3h", mfa: false },
  { name: "Tatiana Rocha", email: "tatiana.rocha@govti.com.br", role: "Eng. de Rede", department: "TI", status: "active" as const, lastAccess: "há 2h", mfa: true },
  { name: "Carlos Dias", email: "carlos.dias@govti.com.br", role: "Gerente de TI", department: "TI", status: "pending" as const, lastAccess: "há 5d", mfa: false },
  { name: "Lucas Martins", email: "lucas.martins@govti.com.br", role: "Desenvolvedor", department: "Engenharia", status: "muted" as const, lastAccess: "há 30d", mfa: false },
];

export default function UsuariosPage() {
  useDashAnimate();

  return (
    <div>
      <PageHeader
        title="Usuários"
        description="Equipe, papéis e permissões"
        action={<button className="btn-gold text-xs py-2.5 px-5"><UserPlus size={14} /> Convidar usuário</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Usuários totais" value="428" delta="2,4%" icon={Users} />
        <KpiCard label="Ativos (24h)" value="312" delta="73%" icon={UserCheck} />
        <KpiCard label="Com MFA" value="402" delta="94%" icon={ShieldCheck} />
        <KpiCard label="Pendentes" value="12" icon={UserPlus} />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider border-b border-white/5">
              <div className="col-span-3">Nome</div>
              <div className="col-span-3">E-mail</div>
              <div className="col-span-2">Papel</div>
              <div className="col-span-1">Depto</div>
              <div className="col-span-1">MFA</div>
              <div className="col-span-1">Acesso</div>
              <div className="col-span-1">Status</div>
            </div>
            {users.map((u) => (
              <div key={u.email} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center border-b border-white/5">
                <div className="col-span-3 flex items-center gap-2">
                  <div className="w-7 h-7 bg-[#FFC000]/10 border border-[#FFC000]/30 flex items-center justify-center text-[#FFC000] text-[10px] font-medium flex-shrink-0">
                    {u.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <span className="text-white font-light">{u.name}</span>
                </div>
                <div className="col-span-3 text-[#7D7D7D] text-[10px]">{u.email}</div>
                <div className="col-span-2 text-[#7D7D7D]">{u.role}</div>
                <div className="col-span-1 text-[#7D7D7D] text-[10px]">{u.department}</div>
                <div className="col-span-1">
                  <span className={`text-[10px] ${u.mfa ? "text-[#FFC000]" : "text-[#555]"}`}>{u.mfa ? "Sim" : "Não"}</span>
                </div>
                <div className="col-span-1 text-[#555] text-[10px]">{u.lastAccess}</div>
                <div className="col-span-1"><Badge status={u.status} /></div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
