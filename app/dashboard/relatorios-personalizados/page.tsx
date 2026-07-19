"use client";

import { useState } from "react";
import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, Card } from "@/components/dashboard/ui";
import { FileSpreadsheet, Plus, Download, Eye, Trash2 } from "lucide-react";

const templates = [
  { id: "TPL-001", name: "Relatório executivo mensal", modules: ["KPIs", "Compliance", "Incidentes"], format: "PDF", created: "01/01/2026", runs: 7, schedule: "Mensal" },
  { id: "TPL-002", name: "Inventário completo de ativos", modules: ["Ativos", "Hardware", "Software"], format: "Excel", created: "15/02/2026", runs: 24, schedule: "Sob demanda" },
  { id: "TPL-003", name: "Relatório de conformidade LGPD", modules: ["Compliance", "Evidências"], format: "PDF", created: "08/03/2026", runs: 4, schedule: "Trimestral" },
  { id: "TPL-004", name: "Análise de riscos — Matriz completa", modules: ["Riscos", "Mitigação"], format: "PDF", created: "22/04/2026", runs: 3, schedule: "Sob demanda" },
  { id: "TPL-005", name: "Auditoria de acessos (trilha)", modules: ["Logs", "Acessos"], format: "CSV", created: "10/05/2026", runs: 12, schedule: "Semanal" },
  { id: "TPL-006", name: "SLA de fornecedores — Semestral", modules: ["Fornecedores", "SLAs"], format: "PDF", created: "01/06/2026", runs: 1, schedule: "Semestral" },
];

const availableModules = [
  "Ativos", "Hardware", "Software", "Licenças", "Políticas", "Documentação",
  "Riscos", "Mitigação", "Auditorias", "Compliance", "Evidências",
  "KPIs", "Incidentes", "Problemas", "Mudanças", "Acessos", "Permissões",
  "Usuários", "Fornecedores", "Contratos", "SLAs", "Logs", "Notificações",
];

export default function RelatoriosPersonalizadosPage() {
  return (
    <PageShell>
      <PageHeader title="Relatórios Personalizados" description="Templates customizados e construtor de relatórios" action={<button className="btn-gold text-xs py-2.5 px-5"><Plus size={14} /> Novo template</button>} />

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <Card title="Construtor de relatório" className="lg:col-span-2 p-6">
          <p className="text-xs text-[#7D7D7D] mb-4 font-light">Selecione os módulos para incluir no relatório:</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {availableModules.map((m, i) => (
              <button key={m} className={`text-[10px] px-3 py-1.5 border uppercase tracking-wider transition-colors ${i < 5 ? "border-[#FFC000]/40 bg-[#FFC000]/10 text-[#FFC000]" : "border-white/10 text-[#7D7D7D] hover:border-white/30 hover:text-white"}`}>
                {m}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div>
              <label className="block text-[9px] uppercase tracking-wider text-[#555] mb-2">Formato</label>
              <select className="login-input">
                <option>PDF</option>
                <option>Excel (.xlsx)</option>
                <option>CSV</option>
              </select>
            </div>
            <div>
              <label className="block text-[9px] uppercase tracking-wider text-[#555] mb-2">Período</label>
              <select className="login-input">
                <option>Últimos 30 dias</option>
                <option>Últimos 90 dias</option>
                <option>Este ano</option>
                <option>Personalizado</option>
              </select>
            </div>
            <div>
              <label className="block text-[9px] uppercase tracking-wider text-[#555] mb-2">Agendar</label>
              <select className="login-input">
                <option>Sob demanda</option>
                <option>Semanal</option>
                <option>Mensal</option>
                <option>Trimestral</option>
              </select>
            </div>
          </div>
          <button className="btn-gold text-xs py-2.5 px-5">Gerar relatório</button>
        </Card>

        <Card title="Estatísticas" className="p-6">
          <div className="space-y-5 mt-2">
            {[
              { label: "Templates ativos", value: "18", cls: "text-white" },
              { label: "Relatórios gerados (mês)", value: "142", cls: "text-[#FFC000]" },
              { label: "Agendados", value: "24", cls: "text-white" },
              { label: "Formato mais usado", value: "PDF (68%)", cls: "text-[#7D7D7D]" },
            ].map((s) => (
              <div key={s.label} className="border-b border-white/5 pb-4">
                <div className="text-[9px] text-[#555] uppercase tracking-wider mb-1">{s.label}</div>
                <div className={`text-xl font-light ${s.cls}`}>{s.value}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Templates salvos">
        <div className="overflow-x-auto">
          <div className="min-w-[700px]">
            <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider border-b border-white/5">
              <div className="col-span-1">ID</div>
              <div className="col-span-4">Template</div>
              <div className="col-span-3">Módulos</div>
              <div className="col-span-1">Formato</div>
              <div className="col-span-1">Execuções</div>
              <div className="col-span-1">Agenda</div>
              <div className="col-span-1">Ações</div>
            </div>
            {templates.map((t) => (
              <div key={t.id} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center border-b border-white/5">
                <div className="col-span-1 text-[#555] font-mono text-[10px]">{t.id}</div>
                <div className="col-span-4 text-white font-light">{t.name}</div>
                <div className="col-span-3 text-[#7D7D7D] text-[10px]">{t.modules.join(", ")}</div>
                <div className="col-span-1 text-[#FFC000]">{t.format}</div>
                <div className="col-span-1 text-[#7D7D7D]">{t.runs}</div>
                <div className="col-span-1 text-[#7D7D7D] text-[10px]">{t.schedule}</div>
                <div className="col-span-1 flex items-center gap-2">
                  <button className="text-[#555] hover:text-[#FFC000]"><Eye size={13} /></button>
                  <button className="text-[#555] hover:text-[#FFC000]"><Download size={13} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </PageShell>
  );
}
