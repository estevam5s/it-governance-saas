"use client";

import { useState } from "react";
import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, Card } from "@/components/dashboard/ui";
import { Settings, Bell, Lock, Palette, Database, Globe } from "lucide-react";

const sections = [
  { id: "geral", label: "Geral", icon: Settings },
  { id: "notificacoes", label: "Notificações", icon: Bell },
  { id: "seguranca", label: "Segurança", icon: Lock },
  { id: "aparencia", label: "Aparência", icon: Palette },
  { id: "integracoes", label: "Integrações", icon: Globe },
  { id: "backup", label: "Backup & Export", icon: Database },
];

export default function ConfiguracoesPage() {
  useDashAnimate();
  const [active, setActive] = useState("geral");

  return (
    <div>
      <PageHeader title="Configurações" description="Preferências da conta e da organização" />

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar tabs */}
        <Card className="p-2 h-fit">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`dash-nav-item w-full flex items-center gap-3 px-3 py-2.5 text-sm text-left ${
                active === s.id ? "active" : "text-[#7D7D7D]"
              }`}
            >
              <s.icon size={16} />
              <span>{s.label}</span>
            </button>
          ))}
        </Card>

        {/* Content */}
        <Card className="lg:col-span-3 p-6">
          {active === "geral" && (
            <div className="space-y-6">
              <h3 className="text-base text-white font-light">Informações da organização</h3>
              {[
                { label: "Nome da organização", value: "GovTI Demo Ltda." },
                { label: "CNPJ", value: "12.345.678/0001-90" },
                { label: "Domínio", value: "govti.com.br" },
                { label: "Fuso horário", value: "America/Sao_Paulo (UTC-3)" },
                { label: "Idioma", value: "Português (Brasil)" },
              ].map((f) => (
                <div key={f.label} className="grid md:grid-cols-3 gap-4 items-center pb-4 border-b border-white/5">
                  <label className="text-xs text-[#7D7D7D] uppercase tracking-wider">{f.label}</label>
                  <input
                    defaultValue={f.value}
                    className="md:col-span-2 login-input"
                  />
                </div>
              ))}
              <div className="flex justify-end">
                <button className="btn-gold text-xs py-2.5 px-5">Salvar alterações</button>
              </div>
            </div>
          )}

          {active === "notificacoes" && (
            <div className="space-y-5">
              <h3 className="text-base text-white font-light">Preferências de notificação</h3>
              {[
                "Novos incidentes críticos",
                "Riscos elevados identificados",
                "Aprovações de mudança pendentes",
                "Conclusão de auditorias",
                "Resumo semanal de KPIs",
                "Alertas de compliance",
              ].map((n, i) => (
                <div key={n} className="flex items-center justify-between py-3 border-b border-white/5">
                  <span className="text-sm text-white font-light">{n}</span>
                  <button
                    className={`w-11 h-6 rounded-full transition-colors relative ${i < 4 ? "bg-[#FFC000]" : "bg-white/10"}`}
                    aria-label={n}
                  >
                    <span className={`absolute top-0.5 w-5 h-5 bg-black rounded-full transition-transform ${i < 4 ? "left-5" : "left-0.5"}`} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {active === "seguranca" && (
            <div className="space-y-5">
              <h3 className="text-base text-white font-light">Segurança da conta</h3>
              {[
                "Exigir MFA para todos os administradores",
                "Revisão periódica de acessos (90 dias)",
                "Bloqueio após 5 tentativas falhas",
                "Sessão expira em 30 minutos de inatividade",
                "Whitelist de IPs para acesso admin",
              ].map((n) => (
                <div key={n} className="flex items-center justify-between py-3 border-b border-white/5">
                  <span className="text-sm text-white font-light">{n}</span>
                  <button className="w-11 h-6 rounded-full bg-[#FFC000] transition-colors relative" aria-label={n}>
                    <span className="absolute top-0.5 left-5 w-5 h-5 bg-black rounded-full" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {active === "aparencia" && (
            <div className="space-y-5">
              <h3 className="text-base text-white font-light">Aparência</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border border-[#FFC000]/30 p-5 cursor-pointer">
                  <div className="h-20 bg-black mb-3" />
                  <span className="text-sm text-[#FFC000]">Dark (atual)</span>
                </div>
                <div className="border border-white/10 p-5 cursor-pointer hover:border-white/30 transition-colors">
                  <div className="h-20 bg-white mb-3" />
                  <span className="text-sm text-[#7D7D7D]">Light</span>
                </div>
              </div>
            </div>
          )}

          {active === "integracoes" && (
            <div className="space-y-5">
              <h3 className="text-base text-white font-light">Integrações</h3>
              {[
                { name: "Slack", status: "Conectado", connected: true },
                { name: "Jira Service Management", status: "Conectado", connected: true },
                { name: "Microsoft Teams", status: "Conectar", connected: false },
                { name: "PagerDuty", status: "Conectado", connected: true },
                { name: "ServiceNow", status: "Conectar", connected: false },
              ].map((int) => (
                <div key={int.name} className="flex items-center justify-between py-3 border-b border-white/5">
                  <span className="text-sm text-white font-light">{int.name}</span>
                  <button className={`text-xs px-3 py-1.5 border ${int.connected ? "border-[#FFC000]/30 text-[#FFC000]" : "border-white/10 text-[#7D7D7D] hover:text-white"}`}>
                    {int.status}
                  </button>
                </div>
              ))}
            </div>
          )}

          {active === "backup" && (
            <div className="space-y-5">
              <h3 className="text-base text-white font-light">Backup & Exportação</h3>
              <div className="border border-white/5 p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-white font-light">Último backup</span>
                  <span className="text-xs text-[#FFC000]">19/07/2026 03:00</span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-white font-light">Próximo backup</span>
                  <span className="text-xs text-[#7D7D7D]">20/07/2026 03:00</span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-white font-light">Frequência</span>
                  <span className="text-xs text-[#7D7D7D]">Diário · Retenção 90 dias</span>
                </div>
              </div>
              <button className="btn-gold text-xs py-2.5 px-5">Exportar todos os dados</button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
