"use client";

import { MarketingPage, PageHero } from "@/components/sections/MarketingPage";
import { Briefcase, MapPin, ArrowUpRight, type LucideIcon } from "lucide-react";

const openings = [
  { role: "Engenheiro(a) de Produto Sênior", team: "Produto", location: "Remoto · Brasil", type: "CLT" },
  { role: "Engenheiro(a) de Software — Backend", team: "Engenharia", location: "Remoto · Brasil", type: "CLT" },
  { role: "Engenheiro(a) de Software — Frontend", team: "Engenharia", location: "Remoto · Brasil", type: "CLT" },
  { role: "Analista de Segurança (AppSec)", team: "Segurança", location: "São Paulo · Híbrido", type: "CLT" },
  { role: "Customer Success Manager", team: "CS", location: "Remoto · Brasil", type: "CLT" },
  { role: "Designer de Produto", team: "Design", location: "São Paulo · Híbrido", type: "CLT" },
];

const perks = [
  { icon: Briefcase, title: "Equipe enxuta, impacto direto", desc: "Sem burocracia, você vê o resultado do seu trabalho chegar ao cliente." },
  { icon: MapPin, title: "Remoto-first", desc: "Trabalhe de onde quiser, com encontros presenciais trimestrais." },
  { icon: Briefcase, title: "Plano de saúde e odontológico", desc: "Cobertura completa para você e seus dependentes." },
  { icon: MapPin, title: "Equipamento de primeira", desc: "Notebook top e setup completo para sua estação de trabalho." },
];

export default function CarreirasPage() {
  return (
    <MarketingPage>
      <PageHero
        label="Carreiras"
        title="Construa o futuro da"
        highlight="governança de TI."
        description="Procuramos pessoas obcecadas por detalhe e simplicidade. Se você quer construir software que eleva equipes inteiras, este é o lugar."
      />

      {/* Perks */}
      <section className="py-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16" data-stagger>
            {perks.map((p) => (
              <div key={p.title} data-stagger-item className="border border-dotted border-white/15 bg-[#0a0a0a] p-6">
                <div className="footer-icon-btn mb-4 inline-flex">
                  <p.icon size={20} className="text-[#FFC000]" strokeWidth={1.5} />
                </div>
                <h3 className="text-base text-white font-light mb-2">{p.title}</h3>
                <p className="text-xs text-[#7D7D7D] font-light leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* Openings */}
          <div className="border-t border-dotted border-white/15 pt-10">
            <p className="section-label mb-6">Vagas abertas</p>
            <div className="space-y-2">
              {openings.map((job) => (
                <a
                  key={job.role}
                  href="#"
                  data-stagger-item
                  className="group flex items-center justify-between border border-dotted border-white/15 bg-[#0a0a0a] p-5 hover:border-[#FFC000]/40 transition-all duration-200"
                >
                  <div className="flex items-center gap-4">
                    <div>
                      <h3 className="text-base text-white font-light group-hover:text-[#FFC000] transition-colors">{job.role}</h3>
                      <div className="flex items-center gap-3 mt-1.5 text-[11px] text-[#555]">
                        <span>{job.team}</span><span>·</span><span>{job.location}</span><span>·</span><span>{job.type}</span>
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={18} className="text-[#FFC000] opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
