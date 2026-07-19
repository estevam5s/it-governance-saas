"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Download, FileText, FileSpreadsheet, FileJson, Clock } from "lucide-react";

const exports = [
  { id: "EXP-042", name: "Inventário completo — Julho 2026", format: "Excel", size: "4.2 MB", modules: "Ativos, Hardware, Software", requested: "há 5 min", status: "active" as const, user: "mariana.silva" },
  { id: "EXP-041", name: "Relatório de compliance LGPD", format: "PDF", size: "2.8 MB", modules: "Compliance, Evidências", requested: "há 1h", status: "active" as const, user: "ana.souza" },
  { id: "EXP-040", name: "Trilha de auditoria (acessos)", format: "CSV", size: "1.4 MB", modules: "Logs, Acessos", requested: "há 3h", status: "active" as const, user: "mariana.silva" },
  { id: "EXP-039", name: "Matriz de riscos completa", format: "PDF", size: "1.1 MB", modules: "Riscos, Mitigação", requested: "há 6h", status: "pending" as const, user: "tatiana.rocha" },
  { id: "EXP-038", name: "SLA de fornecedores — Semestral", format: "PDF", size: "980 KB", modules: "Fornecedores, SLAs", requested: "há 1 dia", status: "active" as const, user: "compras" },
  { id: "EXP-037", name: "Backup completo (JSON)", format: "JSON", size: "24.8 MB", modules: "Todos os módulos", requested: "há 2 dias", status: "active" as const, user: "sistema.cron" },
  { id: "EXP-036", name: "Lista de usuários e permissões", format: "Excel", size: "820 KB", modules: "Usuários, Permissões", requested: "há 3 dias", status: "muted" as const, user: "carlos.dias" },
];

const formatIcon: Record<string, typeof FileText> = {
  PDF: FileText,
  Excel: FileSpreadsheet,
  CSV: FileSpreadsheet,
  JSON: FileJson,
};

export default function ExportacaoPage() {
  return (
    <PageShell>
      <PageHeader title="Exportação de Relatórios" description="Histórico de exportações e downloads disponíveis" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Exportações (mês)" value="142" delta="18%" icon={Download} />
        <KpiCard label="Em processamento" value="1" icon={Clock} />
        <KpiCard label="Disponíveis para download" value="38" delta="4" icon={FileText} />
        <KpiCard label="Tamanho total" value="248 MB" delta="6%" icon={Download} />
      </div>

      <Card title="Exportações recentes">
        <div className="divide-y divide-white/5">
          {exports.map((e) => {
            const Icon = formatIcon[e.format] || FileText;
            return (
              <div key={e.id} className="dash-table-row px-5 py-4 flex flex-col md:flex-row md:items-center gap-3">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-9 h-9 border border-white/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-[#FFC000]" />
                  </div>
                  <div>
                    <div className="text-sm text-white font-light">{e.name}</div>
                    <div className="text-[10px] text-[#555] mt-0.5">{e.id} · {e.format} · {e.size} · {e.modules} · por {e.user} · {e.requested}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge status={e.status} />
                  {e.status === "active" && (
                    <button className="flex items-center gap-1.5 px-3 py-1.5 border border-[#FFC000]/30 text-[#FFC000] text-[10px] uppercase tracking-wider hover:bg-[#FFC000]/10 transition-colors">
                      <Download size={12} /> Baixar
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </PageShell>
  );
}
