"use client";

import { useState } from "react";
import { MarketingPage, PageHero } from "@/components/sections/MarketingPage";
import { Mail, Phone, MapPin, MessageSquare, ArrowRight, CheckCircle2 } from "lucide-react";

const channels = [
  { icon: Mail, title: "E-mail comercial", value: "vendas@govti.com.br", desc: "Resposta em até 4 horas úteis." },
  { icon: Phone, title: "Telefone", value: "+55 11 4000-0000", desc: "Seg–Sex, 9h–18h (BRT)." },
  { icon: MessageSquare, title: "Suporte técnico", value: "suporte@govti.com.br", desc: "Para clientes com SLA ativo." },
  { icon: MapPin, title: "Escritório", value: "São Paulo · Brasil", desc: "Av. Paulista, 1000 — 10º andar." },
];

export default function ContatoPage() {
  const [sent, setSent] = useState(false);

  return (
    <MarketingPage>
      <PageHero
        label="Contato"
        title="Vamos conversar sobre"
        highlight="sua governança."
        description="Seja para uma demonstração, dúvidas comerciais ou parcerias, nossa equipe responde rápido."
      />

      <section className="py-16 px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10">
          {/* Channels */}
          <div>
            <p className="section-label mb-6">Canais diretos</p>
            <div className="space-y-3" data-stagger>
              {channels.map((c) => (
                <div key={c.title} data-stagger-item className="border border-dotted border-white/15 bg-[#0a0a0a] p-5 flex items-start gap-4 hover:border-[#FFC000]/30 transition-colors">
                  <div className="footer-icon-btn flex-shrink-0">
                    <c.icon size={18} className="text-[#FFC000]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#555] mb-1">{c.title}</div>
                    <div className="text-sm text-white font-light mb-1">{c.value}</div>
                    <div className="text-xs text-[#7D7D7D] font-light">{c.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="border border-dotted border-white/15 bg-[#0a0a0a] p-8">
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-10">
                <div className="footer-icon-btn mb-5 inline-flex">
                  <CheckCircle2 size={28} className="text-[#FFC000]" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-light text-white mb-2">Mensagem enviada</h3>
                <p className="text-sm text-[#7D7D7D] font-light">Retornaremos em até 4 horas úteis.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="space-y-4"
              >
                <p className="section-label mb-2">Envie uma mensagem</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-[#555] mb-1.5 block">Nome</label>
                    <input required className="login-input" placeholder="Seu nome" />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-[#555] mb-1.5 block">Empresa</label>
                    <input className="login-input" placeholder="Sua empresa" />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-[#555] mb-1.5 block">E-mail</label>
                  <input required type="email" className="login-input" placeholder="voce@empresa.com" />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-[#555] mb-1.5 block">Mensagem</label>
                  <textarea required rows={5} className="login-input resize-none" placeholder="Como podemos ajudar?" />
                </div>
                <button type="submit" className="btn-gold w-full justify-center">
                  Enviar mensagem <ArrowRight size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
