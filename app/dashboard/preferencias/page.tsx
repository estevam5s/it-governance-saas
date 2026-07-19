"use client";

import { useState } from "react";
import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, Card } from "@/components/dashboard/ui";
import { SlidersHorizontal, Globe, Bell, Lock, Palette, Clock } from "lucide-react";

export default function PreferenciasPage() {
  return (
    <PageShell>
      <PageHeader title="Preferências do Sistema" description="Preferências pessoais e da organização" />

      <div className="grid lg:grid-cols-2 gap-4">
        <Card title="Idioma e região" className="p-6">
          <div className="space-y-5">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#555] mb-2 flex items-center gap-2"><Globe size={12} /> Idioma</label>
              <select className="login-input"><option>Português (Brasil)</option><option>English (US)</option><option>Español</option></select>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#555] mb-2 flex items-center gap-2"><Clock size={12} /> Fuso horário</label>
              <select className="login-input"><option>America/Sao_Paulo (UTC-3)</option><option>America/New_York (UTC-5)</option><option>Europe/London (UTC+0)</option></select>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#555] mb-2">Formato de data</label>
              <select className="login-input"><option>DD/MM/AAAA</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option></select>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#555] mb-2">Moeda</label>
              <select className="login-input"><option>Real (BRL)</option><option>Dólar (USD)</option><option>Euro (EUR)</option></select>
            </div>
          </div>
        </Card>

        <Card title="Notificações pessoais" className="p-6">
          <div className="space-y-4">
            {[
              "Receber alertas críticos por e-mail",
              "Resumo diário de atividades",
              "Notificações no navegador (push)",
              "Avisar antes de renovações de licença",
              "Relatório semanal de KPIs",
              "Menções em comentários",
            ].map((n, i) => (
              <div key={n} className="flex items-center justify-between py-3 border-b border-white/5">
                <span className="text-sm text-white font-light flex items-center gap-2"><Bell size={13} className="text-[#FFC000]" /> {n}</span>
                <button className={`w-11 h-6 rounded-full transition-colors relative ${i < 4 ? "bg-[#FFC000]" : "bg-white/10"}`}>
                  <span className={`absolute top-0.5 w-5 h-5 bg-black rounded-full transition-transform ${i < 4 ? "left-5" : "left-0.5"}`} />
                </button>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Aparência" className="p-6">
          <div className="space-y-5">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#555] mb-3 flex items-center gap-2"><Palette size={12} /> Tema</label>
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-[#FFC000]/30 p-4 cursor-pointer">
                  <div className="h-16 bg-black mb-2" />
                  <span className="text-xs text-[#FFC000]">Dark (atual)</span>
                </div>
                <div className="border border-white/10 p-4 cursor-pointer hover:border-white/30 transition-colors">
                  <div className="h-16 bg-white mb-2" />
                  <span className="text-xs text-[#7D7D7D]">Light</span>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#555] mb-2">Densidade do layout</label>
              <select className="login-input"><option>Confortável</option><option>Compacto</option></select>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#555] mb-2">Cor de destaque</label>
              <div className="flex items-center gap-3">
                {["#FFC000", "#29ABE2", "#dc3545", "#28a745"].map((c, i) => (
                  <button key={c} className={`w-8 h-8 border-2 ${i === 0 ? "border-white" : "border-white/10"}`} style={{ background: c }} />
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Card title="Privacidade e segurança pessoal" className="p-6">
          <div className="space-y-4">
            {[
              "Manter conectado neste dispositivo",
              "Exigir MFA no login",
              "Notificar novos logins por e-mail",
              "Encerrar sessão ao fechar navegador",
              "Permitir rastreamento de atividades para melhorias",
            ].map((n, i) => (
              <div key={n} className="flex items-center justify-between py-3 border-b border-white/5">
                <span className="text-sm text-white font-light flex items-center gap-2"><Lock size={13} className="text-[#FFC000]" /> {n}</span>
                <button className={`w-11 h-6 rounded-full transition-colors relative ${i < 3 ? "bg-[#FFC000]" : "bg-white/10"}`}>
                  <span className={`absolute top-0.5 w-5 h-5 bg-black rounded-full transition-transform ${i < 3 ? "left-5" : "left-0.5"}`} />
                </button>
              </div>
            ))}
          </div>
          <button className="btn-gold text-xs py-2.5 px-5 mt-6 w-full justify-center">Salvar preferências</button>
        </Card>
      </div>
    </PageShell>
  );
}
