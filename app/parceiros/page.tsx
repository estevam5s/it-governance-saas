"use client";

import { MarketingPage, PageHero } from "@/components/sections/MarketingPage";
import { Handshake, TrendingUp, Award, Users, ArrowRight, type LucideIcon } from "lucide-react";

const benefits: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: TrendingUp, title: "Comissão recorrente", desc: "Receba 20% da mensalidade enquanto o cliente permanecer ativo." },
  { icon: Award, title: "Co-marketing", desc: "Eventos conjuntos, materiais co-branded e geração de leads compartilhada." },
  { icon: Users, title: "Treinamento certificado", desc: "Acesso ao programa de certificação GovTI para sua equipe técnica." },
  { icon: Handshake, title: "Suporte dedicado", desc: "Canal direto com nosso time de parcerias e suporte a implementação." },
];

const tiers = [
  { name: "Registered", req: "Indicação pontual", comission: "10% por 12 meses", perks: ["Link de indicação", "Dashboard de comissões"] },
  { name: "Certified", req: "2 clientes ativos + certificação", comission: "20% recorrente", perks: ["Co-marketing", "Treinamento técnico", "Lead sharing"], featured: true },
  { name: "Strategic", req: "10+ clientes ativos", comission: "25% recorrente + bônus", perks: ["Gerente de conta", "Eventos exclusivos", "Roadmap council"] },
];

export default function ParceirosPage() {
  return (
    <MarketingPage>
      <PageHero
        label="Parceiros"
        title="Cresça com a"
        highlight="governança de TI."
        description="Indique, revenda ou integre o GovTI. Um programa de parcerias desenhado para consultorias, integradoras e ISVs."
      />

      {/* Benefits */}
      <section className="py-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16" data-stagger>
            {benefits.map((b) => (
              <div key={b.title} data-stagger-item className="border border-dotted border-white/15 bg-[#0a0a0a] p-6 hover:border-[#FFC000]/40 transition-all duration-300">
                <div className="footer-icon-btn mb-4 inline-flex">
                  <b.icon size={20} className="text-[#FFC000]" strokeWidth={1.5} />
                </div>
                <h3 className="text-base text-white font-light mb-2">{b.title}</h3>
                <p className="text-xs text-[#7D7D7D] font-light leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>

          {/* Tiers */}
          <div className="border-t border-dotted border-white/15 pt-10">
            <p className="section-label mb-8 text-center">Níveis de parceria</p>
            <div className="grid md:grid-cols-3 gap-5" data-stagger>
              {tiers.map((t) => (
                <div
                  key={t.name}
                  data-stagger-item
                  className={`border p-7 flex flex-col ${t.featured ? "border-[#FFC000]/40 bg-[#FFC000]/[0.03] relative" : "border-dotted border-white/15 bg-[#0a0a0a]"}`}
                >
                  {t.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FFC000] text-black text-[9px] uppercase tracking-[0.2em] px-3 py-1 font-medium">
                      Recomendado
                    </span>
                  )}
                  <h3 className="text-lg text-white font-light mb-1">{t.name}</h3>
                  <p className="text-[10px] uppercase tracking-wider text-[#555] mb-5">{t.req}</p>
                  <p className="text-2xl font-extralight text-[#FFC000] mb-6">{t.comission}</p>
                  <ul className="space-y-2.5 mb-6 flex-1">
                    {t.perks.map((p) => (
                      <li key={p} className="text-xs text-[#7D7D7D] font-light flex items-center gap-2">
                        <div className="w-1 h-1 bg-[#FFC000]" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <a href="/contato" className={`text-center text-xs uppercase tracking-wider py-3 transition-all flex items-center justify-center gap-2 ${t.featured ? "btn-gold" : "btn-ghost"}`}>
                    Quero ser parceiro
                    <ArrowRight size={13} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
