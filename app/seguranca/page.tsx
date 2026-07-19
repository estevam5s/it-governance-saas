"use client";

import { MarketingPage, PageHero } from "@/components/sections/MarketingPage";
import { Shield, Lock, Eye, KeyRound, Server, FileCheck, type LucideIcon } from "lucide-react";

const pillars: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Lock, title: "Criptografia AES-256", desc: "Dados em trânsito e em repouso sempre criptografados com chaves rotacionadas." },
  { icon: Shield, title: "LGPD & ISO 27001", desc: "Plataforma em conformidade com LGPD, ISO 27001 e SOC 2 Type II." },
  { icon: KeyRound, title: "SSO / SAML / SCIM", desc: "Integração com provedores de identidade corporativos e provisionamento automatizado." },
  { icon: Eye, title: "Auditoria contínua", desc: "Logs imutáveis de todas as ações, com retenção configurável e exportação." },
  { icon: Server, title: "Infraestrutura isolada", desc: "Ambientes dedicados para Enterprise, com segregação por tenant." },
  { icon: FileCheck, title: "Backups & DR", desc: "Backups diários criptografados e recuperação em janela de 4 horas (RPO)." },
];

const certs = ["LGPD", "ISO 27001", "SOC 2 Type II", "PCI DSS", "NIST CSF", "ITIL 4"];

export default function SegurancaPage() {
  return (
    <MarketingPage>
      <PageHero
        label="Segurança"
        title="Segurança em"
        highlight="profundidade."
        description="Da criptografia à auditoria contínua, cada camada da plataforma foi projetada para proteger dados sensíveis e sustentar conformidade regulatória."
      />

      <section className="py-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" data-stagger>
            {pillars.map((p) => (
              <div key={p.title} data-stagger-item className="border border-dotted border-white/15 bg-[#0a0a0a] p-7 hover:border-[#FFC000]/40 transition-all duration-300 hover:-translate-y-1">
                <div className="footer-icon-btn mb-5 inline-flex">
                  <p.icon size={22} className="text-[#FFC000]" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg text-white font-light mb-3">{p.title}</h3>
                <p className="text-sm text-[#7D7D7D] font-light leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="mt-16 border-t border-b border-dotted border-white/15 py-10">
            <p className="text-center text-xs uppercase tracking-[0.2em] text-[#7D7D7D] mb-6">Certificações e frameworks</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {certs.map((c) => (
                <span key={c} className="footer-icon-btn text-xs text-[#7D7D7D] font-medium tracking-wider px-5 py-3">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
