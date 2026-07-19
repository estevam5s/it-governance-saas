"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Shield, Users, Building2, HardDrive, Activity, Database } from "lucide-react";

export default function AdminPage() {
  return (
    <PageShell>
      <PageHeader title="Painel Administrativo" description="Visão administrativa da instância GovTI" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Usuários totais" value="428" delta="2,4%" icon={Users} />
        <KpiCard label="Unidades" value="6" icon={Building2} />
        <KpiCard label="Ativos" value="1.248" delta="3,2%" icon={HardDrive} />
        <KpiCard label="Armazenamento usado" value="248 GB" delta="6%" icon={Database} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <Card title="Saúde do sistema" className="p-6">
          <div className="space-y-4 mt-2">
            {[
              { label: "API Gateway", status: "active" as const, value: "Operacional" },
              { label: "Banco de dados", status: "active" as const, value: "Operacional" },
              { label: "Armazenamento", status: "active" as const, value: "62% usado" },
              { label: "Serviço de notificações", status: "active" as const, value: "Operacional" },
              { label: "Automações", status: "active" as const, value: "18 ativas" },
              { label: "Backups", status: "active" as const, value: "Último: 03:00" },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-sm text-white font-light">{s.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-[#7D7D7D]">{s.value}</span>
                  <span className="w-2 h-2 rounded-full bg-[#FFC000]" />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Uso por módulo" className="p-6">
          <div className="space-y-4 mt-2">
            {[
              { label: "Ativos", pct: 82 },
              { label: "Compliance", pct: 74 },
              { label: "Riscos", pct: 58 },
              { label: "Auditorias", pct: 62 },
              { label: "Documentação", pct: 88 },
              { label: "Mudanças", pct: 45 },
            ].map((m) => (
              <div key={m.label}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[#7D7D7D]">{m.label}</span>
                  <span className="text-white font-light">{m.pct}%</span>
                </div>
                <div className="h-1.5 bg-white/5">
                  <div className="h-full bg-[#FFC000]" style={{ width: `${m.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Licença da instância" className="p-6">
          <div className="text-center py-4">
            <Shield size={32} className="text-[#FFC000] mx-auto mb-4" />
            <div className="text-2xl font-extralight text-white mb-1">Professional</div>
            <p className="text-xs text-[#7D7D7D] mb-6">2.500 ativos · 25 usuários</p>
            <div className="border-t border-white/5 pt-4 space-y-2 text-left">
              <div className="flex justify-between text-xs"><span className="text-[#555]">Renovação</span><span className="text-white">30/09/2026</span></div>
              <div className="flex justify-between text-xs"><span className="text-[#555]">Ativos usados</span><span className="text-[#FFC000]">1.248 / 2.500</span></div>
              <div className="flex justify-between text-xs"><span className="text-[#555]">Usuários</span><span className="text-[#FFC000]">428 / ilimitado</span></div>
            </div>
            <button className="btn-gold text-xs py-2.5 px-5 mt-6 w-full justify-center">Gerenciar licença</button>
          </div>
        </Card>
      </div>

      <Card title="Atividade administrativa" className="p-6">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { label: "Logins (24h)", value: "312", icon: Users },
            { label: "Ações administrativas", value: "48", icon: Shield },
            { label: "Requisições à API", value: "1,2M", icon: Activity },
          ].map((s) => (
            <div key={s.label} className="border border-white/5 p-5 flex items-center gap-4">
              <s.icon size={20} className="text-[#FFC000]" />
              <div>
                <div className="text-2xl font-light text-white">{s.value}</div>
                <div className="text-[10px] text-[#555] uppercase tracking-wider">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
