"use client";

import { useState } from "react";
import { Check, ArrowRight, Zap, Shield, Building2, Crown, X } from "lucide-react";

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
    excluded: ["Gestão de riscos", "Compliance automático", "SSO/SAML"],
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
    excluded: ["SSO/SAML", "SLA 99,99%"],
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
    excluded: [],
    featured: false,
  },
];

export function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="precos" className="relative py-28 md:py-36 bg-[#050505] border-y border-dotted border-white/15">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="reveal section-label mb-5">Preços</p>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.05] mb-6" data-reveal-delay="100">
            Planos que escalam<br />
            <span className="text-[#FFC000] italic font-extralight">com sua operação.</span>
          </h2>
          <p className="reveal text-lg text-[#7D7D7D] font-light leading-relaxed mb-8" data-reveal-delay="200">
            Comece grátis por 14 dias. Sem cartão de crédito. Cancele quando quiser.
          </p>

          {/* Toggle — dotted border ring (footer.md) */}
          <div className="reveal inline-flex items-center gap-2 p-1.5 border border-dotted border-white/20 rounded-full" data-reveal-delay="300">
            <button
              onClick={() => setAnnual(false)}
              className={`px-6 py-2.5 text-xs uppercase tracking-wider transition-all rounded-full ${!annual ? "bg-[#FFC000] text-black" : "text-[#7D7D7D] hover:text-white"}`}
            >
              Mensal
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-6 py-2.5 text-xs uppercase tracking-wider transition-all rounded-full flex items-center gap-2 ${annual ? "bg-[#FFC000] text-black" : "text-[#7D7D7D] hover:text-white"}`}
            >
              Anual
              <span className={`text-[9px] px-2 py-0.5 rounded-full ${annual ? "bg-black/20 text-black" : "bg-[#FFC000]/10 text-[#FFC000]"}`}>−20%</span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6" data-stagger>
          {plans.map((plan) => (
            <div
              key={plan.name}
              data-stagger-item
              className={`pricing-card border bg-black p-8 flex flex-col ${plan.featured ? "featured border-[#FFC000]/40 relative" : "border-dotted border-white/15"}`}
            >
              {plan.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#FFC000] text-black text-[9px] uppercase tracking-[0.2em] px-4 py-1.5 font-medium">
                  <Crown size={11} />
                  Mais popular
                </div>
              )}
              <div className="footer-icon-btn mb-5">
                <plan.icon size={20} className="text-[#FFC000]" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-light text-white mb-2 tracking-tight">{plan.name}</h3>
              <p className="text-xs text-[#7D7D7D] font-light leading-relaxed mb-6 min-h-[48px]">{plan.description}</p>

              <div className="mb-6 pb-6 border-b border-dotted border-white/15">
                {plan.price.monthly === null ? (
                  <div className="text-4xl font-extralight text-white">Sob consulta</div>
                ) : (
                  <div className="flex items-end gap-1.5">
                    <span className="text-sm text-[#7D7D7D] mb-2">R$</span>
                    <span className="text-5xl font-extralight text-white">
                      {annual ? plan.price.annual : plan.price.monthly}
                    </span>
                    <span className="text-sm text-[#7D7D7D] mb-2">/mês</span>
                  </div>
                )}
                {plan.price.monthly !== null && annual && (
                  <p className="text-[10px] text-[#FFC000] mt-2 uppercase tracking-wider">Cobrado anualmente · economia de 20%</p>
                )}
                {plan.price.monthly !== null && !annual && (
                  <p className="text-[10px] text-[#7D7D7D] mt-2 uppercase tracking-wider">Mude para anual e economize 20%</p>
                )}
              </div>

              <ul className="space-y-3 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="pricing-feature flex items-start gap-2.5 text-sm text-[#7D7D7D] font-light">
                    <Check size={15} className="text-[#FFC000] flex-shrink-0 mt-0.5" strokeWidth={2} />
                    {f}
                  </li>
                ))}
                {plan.excluded.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-[#444] font-light line-through">
                    <X size={15} className="text-[#444] flex-shrink-0 mt-0.5" strokeWidth={2} />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={plan.price.monthly === null ? "/contato" : "/login"}
                className={`w-full text-center text-xs uppercase tracking-wider py-3.5 transition-all flex items-center justify-center gap-2 ${
                  plan.featured ? "btn-gold" : "btn-ghost"
                }`}
              >
                {plan.price.monthly === null ? "Falar com vendas" : "Começar grátis"}
                <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>

        {/* Comparison note */}
        <div className="reveal text-center mt-12 text-xs text-[#555]">
          Todos os planos incluem criptografia AES-256, backups diários e conformidade com a LGPD.
        </div>
      </div>
    </section>
  );
}
