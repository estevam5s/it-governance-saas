"use client";

import { MarketingPage, PageHero } from "@/components/sections/MarketingPage";
import { Code2, Key, Webhook, Zap, ArrowRight, type LucideIcon } from "lucide-react";

const features: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Code2, title: "REST API", desc: "Endpoints padronizados para ativos, riscos, políticas, incidentes, auditorias e usuários." },
  { icon: Key, title: "Autenticação por API Key", desc: "Tokens com escopos granulares e rotação sem downtime." },
  { icon: Webhook, title: "Webhooks em tempo real", desc: "Receba eventos de incidentes, mudanças e aprovações no seu sistema." },
  { icon: Zap, title: "Rate limit generoso", desc: "1.000 req/min por chave, com planos Enterprise escaláveis." },
];

const endpoints = [
  { method: "GET", path: "/v1/assets", desc: "Lista ativos com filtros e paginação" },
  { method: "POST", path: "/v1/assets", desc: "Cria um novo ativo" },
  { method: "GET", path: "/v1/risks", desc: "Lista riscos com severidade e status" },
  { method: "GET", path: "/v1/audits", desc: "Lista auditorias e seus achados" },
  { method: "POST", path: "/v1/incidents", desc: "Registra um incidente" },
  { method: "GET", path: "/v1/policies", desc: "Lista políticas corporativas" },
  { method: "GET", path: "/v1/webhooks", desc: "Lista webhooks configurados" },
  { method: "POST", path: "/v1/webhooks", desc: "Cria um novo webhook" },
];

const methodCls: Record<string, string> = {
  GET: "text-[#FFC000] border-[#FFC000]/30 bg-[#FFC000]/5",
  POST: "text-green-400 border-green-400/30 bg-green-400/5",
};

export default function ApiDocsPage() {
  return (
    <MarketingPage>
      <PageHero
        label="API"
        title="Integre o GovTI com"
        highlight="seus sistemas."
        description="API REST documentada, autenticação por chave, webhooks em tempo real e SDKs oficiais para Python, Node.js e Go."
      />

      {/* Features */}
      <section className="py-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16" data-stagger>
            {features.map((f) => (
              <div key={f.title} data-stagger-item className="border border-dotted border-white/15 bg-[#0a0a0a] p-6 hover:border-[#FFC000]/40 transition-all duration-300">
                <div className="footer-icon-btn mb-4 inline-flex">
                  <f.icon size={20} className="text-[#FFC000]" strokeWidth={1.5} />
                </div>
                <h3 className="text-base text-white font-light mb-2">{f.title}</h3>
                <p className="text-xs text-[#7D7D7D] font-light leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Code sample */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            <div data-page-anim>
              <p className="section-label mb-4">Exemplo de requisição</p>
              <pre className="border border-dotted border-white/15 bg-[#0a0a0a] p-6 text-xs text-[#7D7D7D] font-mono leading-relaxed overflow-x-auto">
{`curl -X GET https://api.govti.com.br/v1/assets \\
  -H "Authorization: Bearer gti_live_xxxxxxxx" \\
  -H "Content-Type: application/json"`}
              </pre>
            </div>
            <div data-page-anim>
              <p className="section-label mb-4">Resposta</p>
              <pre className="border border-dotted border-white/15 bg-[#0a0a0a] p-6 text-xs text-[#7D7D7D] font-mono leading-relaxed overflow-x-auto">
{`{
  "data": [
    {
      "id": "ast_8f2...",
      "name": "srv-prod-01",
      "type": "server",
      "status": "active",
      "criticality": "high"
    }
  ],
  "page": 1,
  "total": 1248
}`}
              </pre>
            </div>
          </div>

          {/* Endpoints */}
          <div className="border-t border-dotted border-white/15 pt-10">
            <p className="section-label mb-6">Endpoints principais</p>
            <div className="space-y-2">
              {endpoints.map((e, i) => (
                <div key={i} data-page-anim className="border border-dotted border-white/15 bg-[#0a0a0a] p-4 flex items-center gap-4 hover:border-[#FFC000]/30 transition-colors">
                  <span className={`text-[10px] uppercase tracking-wider px-2.5 py-1 border font-mono font-medium ${methodCls[e.method]}`}>{e.method}</span>
                  <code className="text-sm text-white font-mono">{e.path}</code>
                  <span className="text-xs text-[#555] font-light ml-auto hidden md:inline">{e.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center border-t border-dotted border-white/15 pt-12">
            <h2 className="text-2xl md:text-3xl font-light text-white mb-4" data-page-anim>
              Pronto para integrar?
            </h2>
            <p className="text-sm text-[#7D7D7D] font-light mb-6" data-page-anim>
              Gere sua API Key no painel ou fale com nosso time técnico.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4" data-page-anim>
              <a href="/documentacao" className="btn-ghost">Ver documentação completa <ArrowRight size={14} /></a>
              <a href="/contato" className="btn-gold">Falar com vendas <ArrowRight size={14} /></a>
            </div>
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}
