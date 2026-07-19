"use client";

import { Check, Search, Filter, Download, Bell } from "lucide-react";

export function Demo() {
  return (
    <section className="relative py-28 md:py-36 bg-[#050505] border-y border-white/5 overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,192,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,192,0,0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="reveal section-label mb-5">04 — Demonstração</p>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.05] mb-6" data-reveal-delay="100">
            Veja o GovTI<br />
            <span className="text-[#FFC000] italic font-extralight">
              em ação.
            </span>
          </h2>
          <p className="reveal text-lg text-[#7D7D7D] font-light leading-relaxed" data-reveal-delay="200">
            Uma interface limpa, organizada e poderosa. Tudo a um clique de
            distância.
          </p>
        </div>

        {/* Mockup */}
        <div className="reveal-scale relative max-w-6xl mx-auto">
          <div className="relative rounded-lg border border-white/10 bg-[#0a0a0a] shadow-[0_40px_120px_rgba(0,0,0,0.8)] overflow-hidden">
            {/* Window bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#111]">
              <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
              <div className="ml-3 text-[10px] text-[#555]">
                govti.com.br/ativos
              </div>
              <div className="ml-auto flex items-center gap-3">
                <Search size={12} className="text-[#444]" />
                <Bell size={12} className="text-[#444]" />
              </div>
            </div>

            <div className="grid grid-cols-12 min-h-[460px]">
              {/* Sidebar */}
              <div className="col-span-2 border-r border-white/5 p-4 hidden md:block bg-[#080808]">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-5 h-5 bg-[#FFC000]" />
                  <div className="h-2 w-10 bg-white/15" />
                </div>
                <div className="space-y-3">
                  {[
                    "Dashboard",
                    "Ativos",
                    "Políticas",
                    "Riscos",
                    "Auditorias",
                    "Compliance",
                    "Fornecedores",
                    "Relatórios",
                  ].map((item, i) => (
                    <div
                      key={item}
                      className={`flex items-center gap-2 text-[10px] ${
                        i === 1 ? "text-[#FFC000]" : "text-[#555]"
                      }`}
                    >
                      <div
                        className={`w-1 h-1 rounded-full ${
                          i === 1 ? "bg-[#FFC000]" : "bg-[#333]"
                        }`}
                      />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Main */}
              <div className="col-span-12 md:col-span-10 p-5">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <div className="h-3.5 w-40 bg-white/15 mb-2" />
                    <div className="h-2 w-28 bg-white/5" />
                  </div>
                  <div className="flex gap-2">
                    <div className="h-7 w-20 border border-white/10 flex items-center justify-center gap-1">
                      <Filter size={10} className="text-[#555]" />
                      <span className="text-[9px] text-[#555]">Filtrar</span>
                    </div>
                    <div className="h-7 w-20 bg-[#FFC000]/20 border border-[#FFC000]/30 flex items-center justify-center gap-1">
                      <Download size={10} className="text-[#FFC000]" />
                      <span className="text-[9px] text-[#FFC000]">Exportar</span>
                    </div>
                  </div>
                </div>

                {/* Table */}
                <div className="border border-white/5">
                  {/* Table header */}
                  <div className="grid grid-cols-12 gap-2 px-4 py-2.5 bg-[#0f0f0f] border-b border-white/5 text-[9px] text-[#555] uppercase tracking-wider">
                    <div className="col-span-1">ID</div>
                    <div className="col-span-3">Ativo</div>
                    <div className="col-span-2">Tipo</div>
                    <div className="col-span-2">Status</div>
                    <div className="col-span-2">Responsável</div>
                    <div className="col-span-2">Atualizado</div>
                  </div>
                  {/* Rows */}
                  {[
                    { id: "AT-0148", name: "Servidor DB-01", type: "Hardware", status: "Ativo", resp: "M. Silva", date: "2h" },
                    { id: "AT-0147", name: "Licença Adobe", type: "Software", status: "Ativo", resp: "J. Costa", date: "5h" },
                    { id: "AT-0146", name: "Notebook Dell", type: "Hardware", status: "Manutenção", resp: "R. Lima", date: "1d" },
                    { id: "AT-0145", name: "Firewall Palo", type: "Rede", status: "Ativo", resp: "T. Rocha", date: "2d" },
                    { id: "AT-0144", name: "Office 365", type: "Software", status: "Ativo", resp: "A. Souza", date: "3d" },
                    { id: "AT-0143", name: "Switch Core", type: "Rede", status: "Ativo", resp: "M. Silva", date: "4d" },
                  ].map((row) => (
                    <div
                      key={row.id}
                      className="grid grid-cols-12 gap-2 px-4 py-3 border-b border-white/5 text-[10px] items-center hover:bg-white/[0.02] transition-colors"
                    >
                      <div className="col-span-1 text-[#555] font-mono">{row.id}</div>
                      <div className="col-span-3 text-white">{row.name}</div>
                      <div className="col-span-2 text-[#7D7D7D]">{row.type}</div>
                      <div className="col-span-2">
                        <span
                          className={`px-2 py-0.5 text-[8px] uppercase tracking-wider ${
                            row.status === "Ativo"
                              ? "bg-[#FFC000]/10 text-[#FFC000] border border-[#FFC000]/20"
                              : "bg-white/5 text-[#7D7D7D] border border-white/10"
                          }`}
                        >
                          {row.status}
                        </span>
                      </div>
                      <div className="col-span-2 text-[#7D7D7D]">{row.resp}</div>
                      <div className="col-span-2 text-[#555]">{row.date} atrás</div>
                    </div>
                  ))}
                </div>

                {/* Bottom stats */}
                <div className="grid grid-cols-3 gap-3 mt-5">
                  {[
                    { label: "Total ativos", value: "1.248" },
                    { label: "Em manutenção", value: "34" },
                    { label: "A vencer (30d)", value: "12" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="border border-white/5 p-3 bg-[#0f0f0f]"
                    >
                      <div className="text-[8px] text-[#555] uppercase tracking-wider mb-1">
                        {s.label}
                      </div>
                      <div className="text-base font-light text-white">{s.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating accent */}
          <div className="absolute -top-6 -right-6 w-24 h-24 border border-[#FFC000]/20 hidden lg:block" />
          <div className="absolute -bottom-6 -left-6 w-16 h-16 border border-[#FFC000]/20 hidden lg:block" />
        </div>

        {/* Feature highlights */}
        <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">
          {[
            "Interface limpa e intuitiva, sem curva de aprendizado íngreme.",
            "Busca global em segundos: ativos, documentos, políticas, riscos.",
            "Relatórios exportáveis em PDF, Excel e CSV com um clique.",
          ].map((item, i) => (
            <div
              key={i}
              className="reveal flex items-start gap-3"
              data-reveal-delay={`${i * 100}`}
            >
              <Check size={18} className="text-[#FFC000] flex-shrink-0 mt-0.5" />
              <p className="text-sm text-[#7D7D7D] font-light leading-relaxed">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
