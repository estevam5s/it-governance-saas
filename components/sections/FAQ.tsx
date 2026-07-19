"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "O GovTI serve para empresas de qualquer porte?",
    a: "Sim. O GovTI é desenhado para escalar desde pequenas equipes de TI até corporações multinacionais com milhares de ativos e múltiplas unidades. Os planos e módulos se adaptam ao volume da sua operação.",
  },
  {
    q: "Quanto tempo leva para implementar?",
    a: "A implementação típica leva de duas a quatro semanas, incluindo diagnóstico, importação de ativos e documentos, configuração de papéis e treinamento da equipe. Não é necessário equipe técnica dedicada.",
  },
  {
    q: "O GovTI atende à LGPD e à ISO 27001?",
    a: "Sim. O GovTI já vem com frameworks prontos para LGPD, ISO 27001, SOC 2 e ITIL, incluindo checklists, trilhas de evidências e relatórios automatizados para auditorias internas e externas.",
  },
  {
    q: "Como funciona a migração dos meus dados atuais?",
    a: "Oferecemos importação assistida a partir de planilhas, ERPs e sistemas legados. Nossa equipe acompanha o mapeamento de dados para garantir integridade e continuidade da operação.",
  },
  {
    q: "Os dados da minha empresa estão seguros?",
    a: "Todos os dados são criptografados com AES-256 em trânsito e em repouso. A infraestrutura é redundante multi-região com SLA de 99,9%, backups contínuos e trilhas de auditoria imutáveis.",
  },
  {
    q: "Posso testar antes de contratar?",
    a: "Sim. Oferecemos um período de avaliação gratuito com acesso a todos os módulos, sem necessidade de cartão de crédito. Você pode explorar a plataforma com dados de exemplo ou seus próprios dados.",
  },
  {
    q: "Existe suporte em português?",
    a: "Sim. Todo o suporte, a documentação e a interface são em português brasileiro. Nossa equipe de suporte está disponível em horário comercial nos planos padrão e 24/7 nos planos enterprise.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-28 md:py-36 bg-black">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <p className="reveal section-label mb-5">09 — FAQ</p>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.05] mb-6" data-reveal-delay="100">
            Perguntas<br />
            <span className="text-[#FFC000] italic font-extralight">
              frequentes.
            </span>
          </h2>
        </div>

        <div className="reveal border-t border-white/5">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div key={i} className="faq-item">
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-6 text-left group"
                  aria-expanded={open}
                >
                  <span className="text-base md:text-lg font-light text-white group-hover:text-[#FFC000] transition-colors">
                    {faq.q}
                  </span>
                  <span className="flex-shrink-0 w-8 h-8 border border-white/10 flex items-center justify-center group-hover:border-[#FFC000]/40 transition-colors">
                    {open ? (
                      <Minus size={14} className="text-[#FFC000]" />
                    ) : (
                      <Plus size={14} className="text-[#7D7D7D]" />
                    )}
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{
                    maxHeight: open ? "300px" : "0px",
                    opacity: open ? 1 : 0,
                  }}
                >
                  <p className="pb-6 pr-12 text-sm md:text-base text-[#7D7D7D] font-light leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
