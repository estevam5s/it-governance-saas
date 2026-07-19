"use client";

import { PageShell } from "@/components/dashboard/PageShell";
import { PageHeader, KpiCard, Card, Badge } from "@/components/dashboard/ui";
import { Lock, KeyRound, ShieldCheck, Eye, AlertTriangle, FileClock } from "lucide-react";

const policies = [
  { name: "Criptografia AES-256 em trânsito", status: "active" as const, detail: "TLS 1.3 obrigatório em todas as conexões" },
  { name: "Criptografia AES-256 em repouso", status: "active" as const, detail: "Bancos de dados, storage e backups" },
  { name: "MFA obrigatório para administradores", status: "active" as const, detail: "TOTP aplicado a 34 contas" },
  { name: "Revisão de acessos a cada 90 dias", status: "active" as const, detail: "Próxima revisão: 28/09/2026" },
  { name: "Trilha de auditoria imutável (append-only)", status: "active" as const, detail: "Retenção 365 dias com hash SHA-256" },
  { name: "Backups com retenção 90 dias", status: "active" as const, detail: "Recuperação point-in-time garantida" },
  { name: "Whitelist de IPs para acesso admin", status: "pending" as const, detail: "Em implementação — 60% concluído" },
  { name: "Penetration test anual", status: "active" as const, detail: "Próximo: 01/10/2026 (Rapid7)" },
];

const events = [
  { time: "há 2h", event: "Tentativa de login suspeita bloqueada", ip: "189.45.x.x", severity: "critical" as const },
  { time: "há 5h", event: "Certificado SSL renovado (*.govti.com.br)", ip: "interno", severity: "active" as const },
  { time: "há 1 dia", event: "MFA habilitado para 4 contas adicionais", ip: "interno", severity: "active" as const },
  { time: "há 2 dias", event: "Varredura de vulnerabilidades concluída (0 críticos)", ip: "interno", severity: "active" as const },
  { time: "há 3 dias", event: "Patch CVE-2024-3812 aplicado em homologação", ip: "interno", severity: "active" as const },
];

export default function SegurancaPage() {
  return (
    <PageShell>
      <PageHeader title="Segurança da Informação" description="Políticas, controles e eventos de segurança" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Controles ativos" value="24" delta="2" icon={ShieldCheck} />
        <KpiCard label="MFA habilitado" value="94%" delta="4%" icon={KeyRound} />
        <KpiCard label="Eventos (24h)" value="14" deltaType="down" delta="5" icon={AlertTriangle} />
        <KpiCard label="Vulnerabilidades" value="0" icon={Lock} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <Card title="Controles de segurança" className="p-6">
          <div className="space-y-3">
            {policies.map((p) => (
              <div key={p.name} className="dash-table-row flex items-center justify-between py-3 border-b border-white/5">
                <div className="flex items-start gap-3">
                  <Lock size={15} className="text-[#FFC000] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm text-white font-light">{p.name}</div>
                    <div className="text-[10px] text-[#555] mt-0.5">{p.detail}</div>
                  </div>
                </div>
                <Badge status={p.status} />
              </div>
            ))}
          </div>
        </Card>

        <Card title="Eventos de segurança recentes" className="p-6">
          <div className="space-y-4">
            {events.map((e, i) => (
              <div key={i} className="flex items-start gap-3 pb-4 border-b border-white/5">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${e.severity === "critical" ? "bg-red-400" : "bg-[#FFC000]"}`} />
                <div className="flex-1">
                  <p className="text-sm text-white font-light">{e.event}</p>
                  <p className="text-[10px] text-[#555] mt-0.5">{e.time} · IP {e.ip}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-[#7D7D7D]">
            <FileClock size={14} className="text-[#FFC000]" />
            <span>Todos os eventos são registrados na trilha de auditoria imutável</span>
          </div>
        </Card>
      </div>

      <Card title="Certificações e frameworks" className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {["LGPD", "ISO 27001", "SOC 2", "ITIL 4", "NIST CSF", "ISO 22301", "CIS Controls", "MITRE ATT&CK"].map((c) => (
            <div key={c} className="border border-white/10 p-4 text-center hover:border-[#FFC000]/30 transition-colors">
              <ShieldCheck size={20} className="text-[#FFC000] mx-auto mb-2" />
              <div className="text-xs text-white font-light">{c}</div>
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
