"use client";

import { MarketingPage, PageHero } from "@/components/sections/MarketingPage";
import { Search, BookOpen, MessageSquare, Mail, ArrowRight } from "lucide-react";

const faqs = [
  { q: "Como redefinir minha senha?", a: "Acesse a tela de login, clique em &ldquo;Esqueci minha senha&rdquo; e siga as instruções enviadas por e-mail." },
  { q: "Como convidar um novo usuário?", a: "Em Acessos &gt; Usuários, clique em &ldquo;Convidar&rdquo; e informe o e-mail. O convite expira em 7 dias." },
  { q: "Como importar ativos em massa?", a: "Em Ativos &gt; Importar, baixe o template CSV, preencha e envie. Validamos o arquivo antes de aplicar." },
  { q: "Como configurar notificações?", a: "Em Preferências, escolha os eventos e canais (e-mail, in-app, webhook) que deseja receber." },
  { q: "O GovTI atende à LGPD?", a: "Sim. A plataforma é LGPD-compliant e oferece ferramentas de mapeamento e gestão de direitos dos titulares." },
];

const categories = [
  { icon: BookOpen, title: "Guia de início rápido", count: "12 artigos" },
  { icon: MessageSquare, title: "Perguntas frequentes", count: "48 artigos" },
  { icon: Mail, title: "Falar com suporte", count: "Abra um chamado" },
];

export default function CentralDeAjudaPage() {
  return (
    <MarketingPage>
      <PageHero
        label="Central de ajuda"
        title="Encontre respostas,"
        highlight="rápido."
        description="Base de conhecimento, tutoriais e contato com o suporte para você destravar quando precisar."
      />

      {/* Search */}
      <section className="py-8 px-6 md:px-10">
        <div className="max-w-2xl mx-auto" data-page-anim>
          <div className="flex items-center gap-3 border border-dotted border-white/20 bg-[#0a0a0a] px-5 py-4">
            <Search size={18} className="text-[#FFC000]" />
            <input
              placeholder="Pesquise por palavra-chave..."
              className="bg-transparent text-sm text-white placeholder:text-[#555] outline-none flex-1"
            />
            <button className="text-[10px] uppercase tracking-wider text-[#FFC000] hover:text-white transition-colors">Buscar</button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-5 mb-14" data-stagger>
            {categories.map((c) => (
              <a key={c.title} href="#" data-stagger-item className="group border border-dotted border-white/15 bg-[#0a0a0a] p-7 hover:border-[#FFC000]/40 hover:-translate-y-1 transition-all duration-300">
                <div className="footer-icon-btn mb-4 inline-flex">
                  <c.icon size={22} className="text-[#FFC000]" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg text-white font-light mb-1 group-hover:text-[#FFC000] transition-colors">{c.title}</h3>
                <p className="text-xs text-[#7D7D7D]">{c.count}</p>
              </a>
            ))}
          </div>

          {/* FAQ */}
          <div className="border-t border-dotted border-white/15 pt-10">
            <p className="section-label mb-6">Perguntas frequentes</p>
            <div className="space-y-2">
              {faqs.map((f, i) => (
                <details key={i} className="group border border-dotted border-white/15 bg-[#0a0a0a]">
                  <summary className="cursor-pointer list-none p-5 flex items-center justify-between">
                    <span className="text-sm text-white font-light">{f.q}</span>
                    <ArrowRight size={15} className="text-[#FFC000] transition-transform group-open:rotate-90" />
                  </summary>
                  <div className="px-5 pb-5 text-xs text-[#7D7D7D] font-light leading-relaxed" dangerouslySetInnerHTML={{ __html: f.a }} />
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
