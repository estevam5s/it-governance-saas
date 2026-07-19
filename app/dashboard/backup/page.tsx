"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { DatabaseBackup, HardDrive, Clock, CheckCircle2, Download, RotateCcw } from "lucide-react";

const backups = [
  { id: "BKP-148", target: "Banco de dados (Primary)", type: "Completo", size: "148 GB", started: "19/07 03:00", duration: "42 min", status: "active" as const },
  { id: "BKP-147", target: "Documentação técnica", type: "Incremental", size: "2.4 GB", started: "19/07 03:00", duration: "8 min", status: "active" as const },
  { id: "BKP-146", target: "Configurações do sistema", type: "Completo", size: "120 MB", started: "19/07 03:00", duration: "2 min", status: "active" as const },
  { id: "BKP-145", target: "Logs de auditoria", type: "Incremental", size: "8.2 GB", started: "19/07 03:00", duration: "12 min", status: "active" as const },
  { id: "BKP-144", target: "Banco de dados (Primary)", type: "Completo", size: "147 GB", started: "18/07 03:00", duration: "40 min", status: "active" as const },
  { id: "BKP-143", target: "Documentação técnica", type: "Incremental", size: "2.1 GB", started: "18/07 03:00", duration: "7 min", status: "active" as const },
  { id: "BKP-142", target: "Storage de anexos", type: "Incremental", size: "18 GB", started: "18/07 03:00", duration: "22 min", status: "muted" as const },
];

export default function BackupPage() {
  return (
    <PageShell>
      <PageHeader title="Backup e Recuperação" description="Backups automáticos, retenção e restauração" action={<button className="btn-gold text-xs py-2.5 px-5"><Download size={14} /> Backup agora</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Backups (mês)" value="210" delta="100%" icon={DatabaseBackup} />
        <KpiCard label="Taxa de sucesso" value="99,5%" delta="0,2%" icon={CheckCircle2} />
        <KpiCard label="Armazenamento" value="2,4 TB" delta="8%" icon={HardDrive} />
        <KpiCard label="Retenção" value="90 dias" icon={Clock} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <Card title="Status do backup" className="p-6">
          <div className="space-y-4 mt-2">
            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-xs text-[#7D7D7D]">Último backup</span>
              <span className="text-xs text-[#FFC000]">19/07/2026 03:00</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-xs text-[#7D7D7D]">Próximo backup</span>
              <span className="text-xs text-white">20/07/2026 03:00</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-xs text-[#7D7D7D]">Frequência</span>
              <span className="text-xs text-white">Diário</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <span className="text-xs text-[#7D7D7D]">Retenção</span>
              <span className="text-xs text-white">90 dias</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-xs text-[#7D7D7D]">Destino</span>
              <span className="text-xs text-white">S3 + On-prem</span>
            </div>
          </div>
        </Card>

        <Card title="Teste de restore" className="p-6">
          <div className="text-center py-4">
            <CheckCircle2 size={32} className="text-[#FFC000] mx-auto mb-4" />
            <div className="text-2xl font-extralight text-white mb-2">Válido</div>
            <p className="text-xs text-[#7D7D7D] mb-6">Último teste: 01/07/2026<br />Restore de 148 GB em 38 min</p>
            <button className="btn-ghost text-xs py-2.5 px-5 w-full justify-center"><RotateCcw size={12} /> Executar teste de restore</button>
          </div>
        </Card>

        <Card title="Armazenamento por destino" className="p-6">
          <div className="space-y-4 mt-2">
            {[
              { label: "AWS S3 (primary)", value: 1.8, pct: 75, cls: "bg-[#FFC000]" },
              { label: "On-prem (DR)", value: 0.6, pct: 25, cls: "bg-[#FFC000]/50" },
            ].map((d) => (
              <div key={d.label}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[#7D7D7D]">{d.label}</span>
                  <span className="text-white font-light">{d.value} TB</span>
                </div>
                <div className="h-1.5 bg-white/5">
                  <div className={`h-full ${d.cls}`} style={{ width: `${d.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-white/5 flex justify-between">
            <span className="text-[10px] text-[#555] uppercase tracking-wider">Total</span>
            <span className="text-lg font-light text-[#FFC000]">2,4 TB</span>
          </div>
        </Card>
      </div>

      <Card title="Histórico de backups">
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-12 gap-2 px-5 py-2.5 text-[9px] text-[#555] uppercase tracking-wider border-b border-white/5">
              <div className="col-span-1">ID</div>
              <div className="col-span-3">Destino</div>
              <div className="col-span-2">Tipo</div>
              <div className="col-span-2">Tamanho</div>
              <div className="col-span-2">Início</div>
              <div className="col-span-1">Duração</div>
              <div className="col-span-1">Status</div>
            </div>
            {backups.map((b) => (
              <div key={b.id} className="dash-table-row grid grid-cols-12 gap-2 px-5 py-3 text-xs items-center border-b border-white/5">
                <div className="col-span-1 text-[#555] font-mono text-[10px]">{b.id}</div>
                <div className="col-span-3 text-white font-light">{b.target}</div>
                <div className="col-span-2 text-[#7D7D7D]">{b.type}</div>
                <div className="col-span-2 text-[#FFC000]">{b.size}</div>
                <div className="col-span-2 text-[#7D7D7D] text-[10px]">{b.started}</div>
                <div className="col-span-1 text-[#7D7D7D]">{b.duration}</div>
                <div className="col-span-1"><Badge status={b.status} /></div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </PageShell>
  );
}
