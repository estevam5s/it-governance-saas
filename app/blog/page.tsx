"use client";

import { MarketingPage, PageHero } from "@/components/sections/MarketingPage";
import { ArrowRight, Clock } from "lucide-react";

const posts = [
  { tag: "Compliance", title: "Como estruturar um programa de LGPD do zero em 90 dias", excerpt: "Um guia prático para equipes de TI que precisam adequar-se à LGPD sem burocracia.", date: "15 Jul 2025", read: "8 min", featured: true },
  { tag: "Riscos", title: "Matriz de riscos de TI: como priorizar o que realmente importa", excerpt: "Risco não é uma lista — é uma decisão. Aprenda a priorizar com clareza.", date: "10 Jul 2025", read: "6 min" },
  { tag: "Auditoria", title: "Os 7 erros mais comuns em auditorias internas de TI", excerpt: "E o que fazer para evitá-los antes que virem achado de auditoria externa.", date: "5 Jul 2025", read: "5 min" },
  { tag: "Ativos", title: "Gestão de ativos de TI: do inventário ao ciclo de vida", excerpt: "Por que um inventário estático não serve mais e o que substitui.", date: "28 Jun 2025", read: "7 min" },
  { tag: "ITIL", title: "ITIL 4 na prática: gestão de incidentes sem caos", excerpt: "Como aplicar os princípios do ITIL 4 sem virar um escritório de processos.", date: "20 Jun 2025", read: "9 min" },
  { tag: "Mudanças", title: "Gestão de mudanças: o papel do CAB em times modernos", excerpt: "O CAB não precisa ser um gargalo. Veja como estruturar aprovações ágeis.", date: "12 Jun 2025", read: "6 min" },
];

export default function BlogPage() {
  return (
    <MarketingPage>
      <PageHero
        label="Blog"
        title="Conhecimento para"
        highlight="governar melhor."
        description="Artigos, guias e estudos de caso sobre governança de TI, compliance, riscos e operação — escritos por quem vive o problema."
      />

      <section className="py-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          {/* Featured */}
          {posts.filter((p) => p.featured).map((p) => (
            <a
              key={p.title}
              href="#"
              data-page-anim
              className="group block border border-dotted border-white/15 bg-[#0a0a0a] hover:border-[#FFC000]/40 transition-all duration-300 mb-10"
            >
              <div className="grid md:grid-cols-2">
                <div className="h-64 md:h-auto bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(rgba(255,192,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,192,0,0.5) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
                  <span className="section-label">Em destaque</span>
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[9px] uppercase tracking-[0.18em] text-[#FFC000] border border-[#FFC000]/30 px-2.5 py-1">{p.tag}</span>
                    <span className="text-[10px] text-[#555] flex items-center gap-1.5"><Clock size={11} />{p.read} de leitura</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-light text-white mb-4 group-hover:text-[#FFC000] transition-colors leading-tight">{p.title}</h2>
                  <p className="text-sm text-[#7D7D7D] font-light leading-relaxed mb-6">{p.excerpt}</p>
                  <div className="flex items-center gap-2 text-xs text-[#7D7D7D]">
                    <span>{p.date}</span>
                    <ArrowRight size={14} className="text-[#FFC000] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            </a>
          ))}

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" data-stagger>
            {posts.filter((p) => !p.featured).map((p) => (
              <a
                key={p.title}
                href="#"
                data-stagger-item
                className="group border border-dotted border-white/15 bg-[#0a0a0a] p-6 hover:border-[#FFC000]/40 hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[9px] uppercase tracking-[0.18em] text-[#FFC000] border border-[#FFC000]/30 px-2.5 py-1">{p.tag}</span>
                  <span className="text-[10px] text-[#555] flex items-center gap-1"><Clock size={10} />{p.read}</span>
                </div>
                <h3 className="text-base text-white font-light mb-3 group-hover:text-[#FFC000] transition-colors leading-snug flex-1">{p.title}</h3>
                <p className="text-xs text-[#7D7D7D] font-light leading-relaxed mb-4">{p.excerpt}</p>
                <div className="text-[10px] text-[#555]">{p.date}</div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
