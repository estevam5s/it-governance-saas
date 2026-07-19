"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { GitBranch, FileText, CheckCircle2, Plus } from "lucide-react";

const versions = [
  { policy: "Política de Segurança da Informação", current: "v4.2", status: "active" as const, history: [
    { v: "v4.2", date: "12/06/2026", author: "Mariana Silva", change: "Atualização da seção de criptografia" },
    { v: "v4.1", date: "08/02/2026", author: "Mariana Silva", change: "Inclusão de MFA obrigatório" },
    { v: "v4.0", date: "15/01/2026", author: "CISO", change: "Revisão anual completa" },
    { v: "v3.4", date: "20/09/2025", author: "Segurança", change: "Ajuste de classificação de dados" },
  ]},
  { policy: "Política de Gestão de Acessos", current: "v3.0", status: "active" as const, history: [
    { v: "v3.0", date: "08/05/2026", author: "Mariana Silva", change: "RBAC granular implementado" },
    { v: "v2.5", date: "10/01/2026", author: "Segurança", change: "Revisão de privilégios" },
    { v: "v2.0", date: "22/07/2025", author: "CISO", change: "Adoção de least privilege" },
  ]},
  { policy: "Política de Backup e Recuperação", current: "v2.1", status: "active" as const, history: [
    { v: "v2.1", date: "22/04/2026", author: "Pedro Alves", change: "Janela de backup ajustada" },
    { v: "v2.0", date: "05/01/2026", author: "Operações", change: "Retenção estendida para 90 dias" },
    { v: "v1.5", date: "15/08/2025", author: "Operações", change: "Inclusão de teste de restore" },
  ]},
];

export default function VersoesPoliticasPage() {
  return (
    <PageShell>
      <PageHeader title="Versionamento de Políticas" description="Histórico de versões e trilha de alterações" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Políticas versionadas" value="24" delta="3" icon={FileText} />
        <KpiCard label="Versões publicadas" value="68" delta="8%" icon={GitBranch} />
        <KpiCard label="Versões ativas" value="24" icon={CheckCircle2} />
        <KpiCard label="Em revisão" value="4" icon={FileText} />
      </div>

      <div className="space-y-6">
        {versions.map((p) => (
          <Card key={p.policy} title={`${p.policy} — ${p.current}`} action={<Badge status={p.status} />}>
            <div className="divide-y divide-white/5">
              <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider border-b border-white/5">
                <div className="col-span-2">Versão</div>
                <div className="col-span-2">Data</div>
                <div className="col-span-3">Autor</div>
                <div className="col-span-5">Alteração</div>
              </div>
              {p.history.map((h) => (
                <div key={h.v} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center">
                  <div className={`col-span-2 font-mono ${h.v === p.current ? "text-[#FFC000]" : "text-[#555]"}`}>{h.v}{h.v === p.current && " ←"}</div>
                  <div className="col-span-2 text-[#7D7D7D]">{h.date}</div>
                  <div className="col-span-3 text-white font-light">{h.author}</div>
                  <div className="col-span-5 text-[#7D7D7D]">{h.change}</div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
