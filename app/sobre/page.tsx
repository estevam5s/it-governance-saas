"use client";

import { MarketingPage, PageHero } from "@/components/sections/MarketingPage";
import { Target, Eye, Heart, Users, TrendingUp, Shield } from "lucide-react";

const values = [
  { icon: Shield, title: "Governança primeiro", desc: "Toda decisão começa pela rastreabilidade e pelo controle." },
  { icon: Eye, title: "Transparência radical", desc: "Dados abertos dentro da organização. Nada escondido, nada opaco." },
  { icon: Heart, title: "Simplicidade sem ruído", desc: "Software poderoso não precisa ser complexo. Menos é mais." },
  { icon: Users, title: "Equipes, não heróis", desc: "Ferramentas que elevam toda a equipe, não dependem de indivíduos." },
];

const milestones = [
  { year: "2021", text: "Nascimento do GovTI a partir da dor real de uma equipe de TI corporativa." },
  { year: "2022", text: "Primeiros 50 clientes e lançamento dos módulos de ativos e riscos." },
  { year: "2023", text: "Certificação ISO 27001 e expansão para compliance LGPD." },
  { year: "2024", text: "500+ empresas, 1.2M ativos gerenciados, financiamento Série A." },
  { year: "2025", text: "Liderança em governança de TI no Brasil e expansão LATAM." },
];

export default function SobrePage() {
  return (
    <MarketingPage>
      <PageHero
        label="Sobre"
        title="Governar TI é"
        highlight="um ato de cuidado."
        description="Nascemos da frustração de equipes que viviam a governança em planilhas. Construímos a plataforma que queríamos ter usado."
      />

      {/* Mission */}
      <section className="py-16 px-6 md:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="footer-icon-btn inline-flex mb-6" data-page-anim>
            <Target size={22} className="text-[#FFC000]" strokeWidth={1.5} />
          </div>
          <h2 className="text-2xl md:text-3xl font-light text-white leading-relaxed mb-6" data-page-anim>
            &ldquo;Nossa missão é dar às equipes de TI as ferramentas para governar com
            <span className="text-[#FFC000]"> confiança, rastreabilidade e excelência</span> — sem o peso de processos inventados para outra era.&rdquo;
          </h2>
          <p className="text-sm text-[#7D7D7D]" data-page-anim>— Equipe fundadora do GovTI</p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-6 md:px-10 border-t border-dotted border-white/15">
        <div className="max-w-7xl mx-auto">
          <p className="section-label mb-8 text-center">Nossos valores</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5" data-stagger>
            {values.map((v) => (
              <div key={v.title} data-stagger-item className="border border-dotted border-white/15 bg-[#0a0a0a] p-6 hover:border-[#FFC000]/40 transition-all duration-300">
                <div className="footer-icon-btn mb-4 inline-flex">
                  <v.icon size={20} className="text-[#FFC000]" strokeWidth={1.5} />
                </div>
                <h3 className="text-base text-white font-light mb-2">{v.title}</h3>
                <p className="text-xs text-[#7D7D7D] font-light leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-6 md:px-10 border-t border-dotted border-white/15">
        <div className="max-w-4xl mx-auto">
          <p className="section-label mb-10 text-center">Trajetória</p>
          <div className="space-y-0">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex gap-6 pb-8 last:pb-0" data-page-anim>
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-[#FFC000] flex-shrink-0" />
                  {i < milestones.length - 1 && <div className="w-px flex-1 bg-white/10 mt-1" />}
                </div>
                <div className="pt-0.5 -mt-1">
                  <div className="text-xs uppercase tracking-[0.2em] text-[#FFC000] mb-1.5">{m.year}</div>
                  <p className="text-sm text-[#7D7D7D] font-light leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 md:px-10 border-t border-dotted border-white/15">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { v: "500+", l: "empresas" },
            { v: "1.2M+", l: "ativos gerenciados" },
            { v: "98%", l: "NPS" },
            { v: "120+", l: "pessoas no time" },
          ].map((s) => (
            <div key={s.l} data-page-anim>
              <div className="text-3xl md:text-5xl font-extralight text-white mb-2">{s.v}</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-[#7D7D7D]">{s.l}</div>
            </div>
          ))}
        </div>
      </section>
    </MarketingPage>
  );
}
