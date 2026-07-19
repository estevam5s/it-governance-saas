"use client";

import { useState } from "react";
import { NavBar } from "@/components/sections/NavBar";
import { Footer } from "@/components/sections/Footer";
import { useAnimeScroll } from "@/hooks/use-anime-scroll";
import { Check, ArrowRight, Shield, Zap, Building2, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Starter",
    icon: Zap,
    price: { monthly: 49, annual: 39 },
    description: "Para equipes pequenas começando com governança de TI.",
    features: [
      "Até 250 ativos",
      "5 usuários",
      "Gestão de ativos e inventário",
      "Documentação técnica",
      "Dashboards básicos",
      "Suporte por e-mail",
    ],
    featured: false,
  },
  {
    name: "Professional",
    icon: Shield,
    price: { monthly: 149, annual: 119 },
    description: "Para empresas em crescimento com necessidades de compliance.",
    features: [
      "Até 2.500 ativos",
      "25 usuários",
      "Tudo do Starter",
      "Gestão de riscos e auditorias",
      "Compliance (LGPD, ISO 27001)",
      "Gestão de mudanças e incidentes",
      "Relatórios automatizados",
      "Suporte prioritário",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    icon: Building2,
    price: { monthly: null, annual: null },
    description: "Para corporações com requisitos avançados e múltiplas unidades.",
    features: [
      "Ativos ilimitados",
      "Usuários ilimitados",
      "Tudo do Professional",
      "SSO/SAML e SCIM",
      "SLA 99,99% e infra dedicada",
      "Auditoria contínua automatizada",
      "Gerente de conta dedicado",
      "Suporte 24/7",
    ],
    featured: false,
  },
];

const extras = [
  { icon: Sparkles, title: "Implementação assistida", desc: "Nossa equipe acompanha o diagnóstico, importação e configuração inicial." },
  { icon: Shield, title: "Segurança de mercado", desc: "Criptografia AES-256, LGPD, ISO 27001 e SOC 2 — segurança em profundidade." },
  { icon: Zap, title: "Onboarding em semanas", desc: "Da assinatura à operação em poucas semanas, sem fricção e sem equipe dedicada." },
];

export default function PrecosPage() {
  useAnimeScroll();
  const [annual, setAnnual] = useState(true);

  return (
    <main className="bg-black min-h-screen">
      <NavBar />

      <section className="pt-32 pb-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="reveal section-label mb-5">Preços</p>
            <h1 className="reveal text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.05] mb-6" data-reveal-delay="100">
              Planos que escalam<br />
              <span className="text-[#FFC000] italic font-extralight">com sua operação.</span>
            </h1>
            <p className="reveal text-lg text-[#7D7D7D] font-light leading-relaxed mb-8" data-reveal-delay="200">
              Comece grátis por 14 dias. Sem cartão de crédito. Cancele quando quiser.
            </p>

            {/* Toggle */}
            <div className="reveal inline-flex items-center gap-3 p-1.5 border border-white/10" data-reveal-delay="300">
              <button
                onClick={() => setAnnual(false)}
                className={`px-5 py-2 text-xs uppercase tracking-wider transition-colors ${!annual ? "bg-[#FFC000] text-black" : "text-[#7D7D7D] hover:text-white"}`}
              >
                Mensal
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`px-5 py-2 text-xs uppercase tracking-wider transition-colors flex items-center gap-2 ${annual ? "bg-[#FFC000] text-black" : "text-[#7D7D7D] hover:text-white"}`}
              >
                Anual
                <span className={`text-[9px] px-1.5 py-0.5 ${annual ? "bg-black/20 text-black" : "bg-[#FFC000]/10 text-[#FFC000]"}`}>−20%</span>
              </button>
            </div>
          </div>

          {/* Plans */}
          <div className="grid md:grid-cols-3 gap-6 mb-20" data-stagger>
            {plans.map((plan) => (
              <div
                key={plan.name}
                data-stagger-item
                className={`pricing-card border bg-[#0a0a0a] p-8 flex flex-col ${plan.featured ? "featured border-[#FFC000]/30 relative" : "border-white/10"}`}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FFC000] text-black text-[9px] uppercase tracking-[0.2em] px-3 py-1 font-medium">
                    Mais popular
                  </span>
                )}
                <div className="w-11 h-11 border border-white/10 flex items-center justify-center mb-5">
                  <plan.icon size={20} className="text-[#FFC000]" />
                </div>
                <h3 className="text-xl font-light text-white mb-2 tracking-tight">{plan.name}</h3>
                <p className="text-xs text-[#7D7D7D] font-light leading-relaxed mb-6 min-h-[48px]">{plan.description}</p>

                <div className="mb-6 pb-6 border-b border-white/5">
                  {plan.price.monthly === null ? (
                    <div className="text-4xl font-extralight text-white">Sob consulta</div>
                  ) : (
                    <div className="flex items-end gap-1">
                      <span className="text-4xl font-extralight text-white">
                        R$ {annual ? plan.price.annual : plan.price.monthly}
                      </span>
                      <span className="text-sm text-[#7D7D7D] mb-1">/mês</span>
                    </div>
                  )}
                  {plan.price.monthly !== null && annual && (
                    <p className="text-[10px] text-[#FFC000] mt-1 uppercase tracking-wider">Cobrado anualmente</p>
                  )}
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="pricing-feature flex items-start gap-2.5 text-sm text-[#7D7D7D] font-light">
                      <Check size={15} className="text-[#FFC000] flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.price.monthly === null ? "#" : "/login"}
                  className={`w-full text-center text-xs uppercase tracking-wider py-3.5 transition-colors ${
                    plan.featured ? "btn-gold" : "btn-ghost"
                  } flex items-center justify-center gap-2`}
                >
                  {plan.price.monthly === null ? "Falar com vendas" : "Começar grátis"}
                  <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>

          {/* Extras */}
          <div className="border-t border-white/5 pt-16">
            <div className="text-center mb-12">
              <h2 className="reveal text-3xl md:text-4xl font-light text-white mb-4" data-reveal-delay="100">
                Por que escolher o <span className="text-[#FFC000]">GovTI</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6" data-stagger>
              {extras.map((e) => (
                <div key={e.title} data-stagger-item className="border border-white/5 bg-[#0a0a0a] p-8 hover:border-[#FFC000]/30 transition-colors">
                  <div className="w-11 h-11 border border-white/10 flex items-center justify-center mb-5">
                    <e.icon size={20} className="text-[#FFC000]" />
                  </div>
                  <h3 className="text-lg font-light text-white mb-3">{e.title}</h3>
                  <p className="text-sm text-[#7D7D7D] font-light leading-relaxed">{e.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="reveal text-center mt-20 pt-12 border-t border-white/5">
            <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
              Ainda em dúvida?
            </h2>
            <p className="text-[#7D7D7D] font-light mb-8">
              Teste todos os recursos gratuitamente por 14 dias. Sem cartão.
            </p>
            <a href="/login" className="btn-gold">
              Começar teste grátis <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
