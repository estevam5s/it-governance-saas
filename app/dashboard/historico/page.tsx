"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card } from "@/components/dashboard/ui";
import { History, Activity, Eye, FileEdit } from "lucide-react";

const timeline = [
  { time: "há 5 min", user: "Mariana Silva", action: "visualizou", target: "Dashboard de Riscos", icon: Eye },
  { time: "há 18 min", user: "Pedro Alves", action: "editou", target: "Ativo AT-0148 (Servidor DB-01)", icon: FileEdit },
  { time: "há 42 min", user: "Ana Souza", action: "exportou", target: "Relatório de Compliance LGPD", icon: FileEdit },
  { time: "há 1h", user: "Tatiana Rocha", action: "criou", target: "Mudança CHG-482 (atualização switch)", icon: FileEdit },
  { time: "há 2h", user: "João Costa", action: "resolveu", target: "Incidente INC-203", icon: Activity },
  { time: "há 3h", user: "Mariana Silva", action: "aprovou", target: "Política POL-007 v2.5", icon: FileEdit },
  { time: "há 5h", user: "Sistema (automação)", action: "executou", target: "Backup diário DB-01", icon: Activity },
  { time: "há 6h", user: "Carlos Dias", action: "comentou", target: "Problema PRB-014", icon: FileEdit },
  { time: "há 8h", user: "Ana Souza", action: "iniciou", target: "Auditoria AUD-024 (ISO 27001)", icon: Activity },
  { time: "há 12h", user: "Pedro Alves", action: "fechou", target: "Incidente INC-201", icon: Activity },
  { time: "há 1 dia", user: "Mariana Silva", action: "convidou", target: "Lucas Martins (Desenvolvedor)", icon: FileEdit },
  { time: "há 2 dias", user: "Sistema (automação)", action: "detectou", target: "5 novos ativos na rede", icon: Activity },
];

export default function HistoricoPage() {
  return (
    <PageShell>
      <PageHeader title="Histórico de Atividades" description="Linha do tempo de ações dos usuários e do sistema" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Atividades (24h)" value="848" delta="12%" icon={History} />
        <KpiCard label="Ações de usuários" value="612" delta="8%" icon={FileEdit} />
        <KpiCard label="Automatizadas" value="236" delta="22%" icon={Activity} />
        <KpiCard label="Visualizações" value="1.420" delta="15%" icon={Eye} />
      </div>

      <Card title="Linha do tempo" className="p-6">
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-white/5" />
          <div className="space-y-6">
            {timeline.map((t, i) => (
              <div key={i} className="flex items-start gap-4 relative">
                <div className="w-8 h-8 border border-white/10 bg-black flex items-center justify-center flex-shrink-0 relative z-10">
                  <t.icon size={14} className="text-[#FFC000]" />
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-sm text-white font-light">
                    <span className="text-[#FFC000]">{t.user}</span> {t.action} <span className="text-white">{t.target}</span>
                  </p>
                  <p className="text-[10px] text-[#555] uppercase tracking-wider mt-0.5">{t.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </PageShell>
  );
}
