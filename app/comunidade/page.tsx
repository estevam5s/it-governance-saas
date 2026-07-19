"use client";

import { MarketingPage, PageHero } from "@/components/sections/MarketingPage";
import { MessageCircle, Users, Github, MessageSquare, ArrowUpRight, type LucideIcon } from "lucide-react";

const channels: { icon: LucideIcon; title: string; desc: string; members: string; href: string }[] = [
  { icon: MessageCircle, title: "Comunidade no Slack", desc: "Tire dúvidas, compartilhe fluxos e troque com outras equipes de TI.", members: "3.200+ membros", href: "#" },
  { icon: Users, title: "Fórum de discussão", desc: "Problemas técnicos, melhores práticas e pedidos de funcionalidades.", members: "1.800+ tópicos", href: "#" },
  { icon: Github, title: "GitHub · Issues & SDKs", desc: "SDKs oficiais, exemplos de código e canal direto com engenharia.", members: "450+ stars", href: "#" },
  { icon: MessageSquare, title: "Office hours mensais", desc: "Sessões ao vivo com o time de produto para roadmap e Q&A.", members: "Toda 1ª 6ª do mês", href: "#" },
];

const events = [
  { date: "25 JUL", title: "Webinar: LGPD na prática para times de TI", type: "Online · 11h BRT" },
  { date: "08 AGO", title: "Office hours com o time de produto", type: "Online · 16h BRT" },
  { date: "22 AGO", title: "Meetup GovTI São Paulo", type: "Presencial · 18h" },
];

export default function ComunidadePage() {
  return (
    <MarketingPage>
      <PageHero
        label="Comunidade"
        title="Junte-se a milhares de"
        highlight="equipes de TI."
        description="Compartilhe desafios, aprenda com pares e ajude a moldar o futuro do GovTI. A comunidade é gratuita e aberta."
      />

      <section className="py-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-5 mb-16" data-stagger>
            {channels.map((c) => (
              <a
                key={c.title}
                href={c.href}
                data-stagger-item
                className="group border border-dotted border-white/15 bg-[#0a0a0a] p-7 hover:border-[#FFC000]/40 hover:-translate-y-1 transition-all duration-300 flex items-start gap-5"
              >
                <div className="footer-icon-btn flex-shrink-0">
                  <c.icon size={22} className="text-[#FFC000]" strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg text-white font-light group-hover:text-[#FFC000] transition-colors">{c.title}</h3>
                    <ArrowUpRight size={16} className="text-[#FFC000] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-xs text-[#7D7D7D] font-light leading-relaxed mb-3">{c.desc}</p>
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#FFC000]">{c.members}</span>
                </div>
              </a>
            ))}
          </div>

          {/* Events */}
          <div className="border-t border-dotted border-white/15 pt-10">
            <p className="section-label mb-6">Próximos eventos</p>
            <div className="space-y-2">
              {events.map((e) => (
                <div key={e.title} data-page-anim className="border border-dotted border-white/15 bg-[#0a0a0a] p-5 flex items-center gap-6">
                  <div className="text-center flex-shrink-0 w-14">
                    <div className="text-base font-light text-[#FFC000] leading-none">{e.date.split(" ")[0]}</div>
                    <div className="text-[10px] uppercase text-[#555] mt-1">{e.date.split(" ")[1]}</div>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-white font-light">{e.title}</div>
                    <div className="text-[11px] text-[#555] mt-1">{e.type}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
