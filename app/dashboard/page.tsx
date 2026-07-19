"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { BarChart } from "@/components/dashboard/BarChart";
import {
  Boxes,
  BadgeCheck,
  ShieldAlert,
  ClipboardCheck,
  Activity,
  TrendingUp,
  AlertCircle,
  GitBranch,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const monthlyBars = [
  { label: "Jan", value: 62 },
  { label: "Fev", value: 71 },
  { label: "Mar", value: 58 },
  { label: "Abr", value: 80 },
  { label: "Mai", value: 67 },
  { label: "Jun", value: 88 },
  { label: "Jul", value: 75 },
  { label: "Ago", value: 92 },
  { label: "Set", value: 70 },
  { label: "Out", value: 85 },
  { label: "Nov", value: 78 },
  { label: "Dez", value: 96, highlight: true },
];

const recentActivity = [
  { type: "asset", text: "Novo ativo adicionado: Servidor DB-03", time: "há 5 min", icon: Boxes },
  { type: "risk", text: "Risco crítico identificado em Firewall edge-02", time: "há 22 min", icon: ShieldAlert },
  { type: "audit", text: "Auditoria trimestral concluída (ISO 27001)", time: "há 1h", icon: ClipboardCheck },
  { type: "change", text: "Mudança #CHG-481 aprovada pelo CAB", time: "há 2h", icon: GitBranch },
  { type: "incident", text: "Incidente INC-203 resolvido", time: "há 4h", icon: AlertCircle },
];

const topAssets = [
  { id: "AT-0148", name: "Servidor DB-01", type: "Hardware", status: "active" as const, owner: "M. Silva" },
  { id: "AT-0147", name: "Licença Adobe CC", type: "Software", status: "active" as const, owner: "J. Costa" },
  { id: "AT-0146", name: "Notebook Dell XPS", type: "Hardware", status: "pending" as const, owner: "R. Lima" },
  { id: "AT-0145", name: "Firewall Palo Alto", type: "Rede", status: "active" as const, owner: "T. Rocha" },
  { id: "AT-0144", name: "Microsoft 365 E5", type: "Software", status: "active" as const, owner: "A. Souza" },
];

export default function DashboardHome() {
  useDashAnimate();

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Visão geral da governança de TI da organização"
        action={
          <button className="btn-gold text-xs py-2.5 px-5">
            Exportar relatório
          </button>
        }
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Ativos governados" value="1.248" delta="3,2%" icon={Boxes} />
        <KpiCard label="Compliance médio" value="94%" delta="1,8%" icon={BadgeCheck} />
        <KpiCard label="Riscos em aberto" value="12" delta="2" deltaType="down" icon={ShieldAlert} />
        <KpiCard label="Auditorias ativas" value="7" delta="4" icon={ClipboardCheck} />
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <Card title="Indicadores mensais" className="lg:col-span-2 p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-4 text-[10px] uppercase tracking-wider text-[#555]">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#FFC000]" /> Compliance
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-[#FFC000]/25" /> Histórico
              </span>
            </div>
            <span className="text-[10px] text-[#FFC000]">▲ 12% vs ano anterior</span>
          </div>
          <BarChart bars={monthlyBars} height={200} />
        </Card>

        <Card title="Distribuição de riscos" className="p-5">
          <div className="space-y-4 mt-2">
            {[
              { label: "Crítico", value: 3, pct: 25, cls: "bg-red-500" },
              { label: "Alto", value: 5, pct: 42, cls: "bg-[#FFC000]" },
              { label: "Médio", value: 3, pct: 25, cls: "bg-[#FFC000]/50" },
              { label: "Baixo", value: 1, pct: 8, cls: "bg-[#FFC000]/25" },
            ].map((r) => (
              <div key={r.label}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[#7D7D7D]">{r.label}</span>
                  <span className="text-white font-light">{r.value}</span>
                </div>
                <div className="h-1.5 bg-white/5">
                  <div className={`h-full ${r.cls}`} style={{ width: `${r.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-white/5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider text-[#555]">Total</span>
              <span className="text-xl font-light text-white">12</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Top assets */}
        <Card title="Ativos recentes" className="lg:col-span-2" action={<Link href="/dashboard/ativos" className="text-[10px] text-[#FFC000] hover:underline flex items-center gap-1">Ver todos <ArrowRight size={10} /></Link>}>
          <div className="divide-y divide-white/5">
            <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider">
              <div className="col-span-1">ID</div>
              <div className="col-span-4">Ativo</div>
              <div className="col-span-2">Tipo</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-3">Responsável</div>
            </div>
            {topAssets.map((row) => (
              <div key={row.id} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center">
                <div className="col-span-1 text-[#555] font-mono text-[10px]">{row.id}</div>
                <div className="col-span-4 text-white font-light">{row.name}</div>
                <div className="col-span-2 text-[#7D7D7D]">{row.type}</div>
                <div className="col-span-2"><Badge status={row.status} /></div>
                <div className="col-span-3 text-[#7D7D7D]">{row.owner}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Activity feed */}
        <Card title="Atividade recente" className="p-5">
          <div className="space-y-4">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-7 h-7 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <a.icon size={13} className="text-[#FFC000]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-white font-light leading-relaxed">{a.text}</p>
                  <p className="text-[10px] text-[#555] mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick stats footer */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {[
          { label: "Uptime", value: "99.9%", icon: Activity },
          { label: "MTTR", value: "1.2h", icon: TrendingUp },
          { label: "Mudanças aprovadas", value: "148", icon: GitBranch },
          { label: "Incidentes resolvidos", value: "92%", icon: AlertCircle },
        ].map((s) => (
          <div key={s.label} className="dash-card border border-white/5 bg-[#0a0a0a] p-4 flex items-center gap-3" data-animate>
            <s.icon size={18} className="text-[#FFC000]" />
            <div>
              <div className="text-lg font-light text-white">{s.value}</div>
              <div className="text-[10px] uppercase tracking-wider text-[#555]">{s.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
