import { type LucideIcon } from "lucide-react";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8" data-animate>
      <div>
        <h1 className="text-2xl md:text-3xl font-light text-white tracking-tight">{title}</h1>
        {description && <p className="text-sm text-[#7D7D7D] mt-1 font-light">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function KpiCard({
  label,
  value,
  delta,
  deltaType = "up",
  icon: Icon,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaType?: "up" | "down";
  icon: LucideIcon;
}) {
  return (
    <div className="dash-card border border-white/5 bg-[#0a0a0a] p-5" data-animate>
      <div className="flex items-center justify-between mb-4">
        <div className="w-9 h-9 border border-white/10 flex items-center justify-center">
          <Icon size={16} className="text-[#FFC000]" />
        </div>
        {delta && (
          <span
            className={`text-[10px] uppercase tracking-wider ${
              deltaType === "up" ? "text-[#FFC000]" : "text-red-400"
            }`}
          >
            {deltaType === "up" ? "▲" : "▼"} {delta}
          </span>
        )}
      </div>
      <div className="text-2xl font-light text-white mb-1">{value}</div>
      <div className="text-[10px] uppercase tracking-wider text-[#555]">{label}</div>
    </div>
  );
}

export function Badge({ status }: { status: "active" | "pending" | "critical" | "muted" }) {
  const map = {
    active: { cls: "badge-active", label: "Ativo" },
    pending: { cls: "badge-pending", label: "Pendente" },
    critical: { cls: "badge-critical", label: "Crítico" },
    muted: { cls: "badge-muted", label: "Inativo" },
  };
  const { cls, label } = map[status];
  return <span className={`text-[9px] px-2 py-0.5 uppercase tracking-wider ${cls}`}>{label}</span>;
}

export function Card({ title, action, children, className = "" }: { title?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={`border border-white/5 bg-[#0a0a0a] ${className}`} data-animate>
      {title && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <h3 className="text-sm font-light text-white tracking-wide">{title}</h3>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}
