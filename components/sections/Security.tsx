"use client";

import { Lock, Database, KeyRound, FileClock, ShieldCheck, Server } from "lucide-react";

const securityItems = [
  {
    icon: Lock,
    title: "Criptografia AES-256",
    description:
      "Todos os dados em trânsito e em repouso são criptografados com padrão bancário AES-256.",
  },
  {
    icon: Database,
    title: "Backup contínuo",
    description:
      "Backups automáticos com retenção configurável e recuperação point-in-time garantida.",
  },
  {
    icon: KeyRound,
    title: "Controle de acesso",
    description:
      "RBAC granular com revisões periódicas de permissões e trilhas completas de auditoria.",
  },
  {
    icon: FileClock,
    title: "Logs imutáveis",
    description:
      "Trilha de auditoria append-only com timestamp e hash para evidências invioláveis.",
  },
  {
    icon: ShieldCheck,
    title: "Conformidade",
    description:
      "Aderência a LGPD, ISO 27001, SOC 2 e frameworks de compliance corporativo.",
  },
  {
    icon: Server,
    title: "Alta disponibilidade",
    description:
      "Infraestrutura redundante multi-região com SLA de 99,9% e failover automático.",
  },
];

export function Security() {
  return (
    <section
      id="seguranca"
      className="relative py-28 md:py-36 bg-[#050505] border-y border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <p className="reveal section-label mb-5">07 — Segurança</p>
            <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.05] mb-6" data-reveal-delay="100">
              Segurança como<br />
              <span className="text-[#FFC000] italic font-extralight">
                fundação.
              </span>
            </h2>
            <p className="reveal text-lg text-[#7D7D7D] font-light leading-relaxed mb-8" data-reveal-delay="200">
              Protegemos os dados mais sensíveis da sua operação com camadas
              de segurança em profundidade e práticas de mercado.
            </p>

            {/* Certification badges */}
            <div className="reveal flex flex-wrap gap-3" data-reveal-delay="300">
              {["LGPD", "ISO 27001", "SOC 2", "ITIL"].map((cert) => (
                <div
                  key={cert}
                  className="px-4 py-2 border border-white/10 text-xs text-[#7D7D7D] tracking-wider"
                >
                  {cert}
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5 border border-white/5">
            {securityItems.map((item, i) => (
              <div
                key={item.title}
                className="reveal-right bg-black p-7 group hover:bg-[#0a0a0a] transition-colors duration-300"
                data-reveal-delay={`${(i % 2) * 100}`}
              >
                <div className="w-10 h-10 border border-white/10 flex items-center justify-center mb-5 group-hover:border-[#FFC000]/40 transition-colors">
                  <item.icon
                    size={18}
                    className="text-[#7D7D7D] group-hover:text-[#FFC000] transition-colors"
                  />
                </div>
                <h3 className="text-base font-light text-white mb-2 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-[#7D7D7D] leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
