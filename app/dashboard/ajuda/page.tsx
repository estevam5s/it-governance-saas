"use client";

import { useDashAnimate } from "@/hooks/use-dash-animate";
import { PageHeader, Card } from "@/components/dashboard/ui";
import { HelpCircle, Search, BookOpen, Video, MessageSquare, Mail } from "lucide-react";

export default function AjudaPage() {
  useDashAnimate();

  const faqs = [
    { q: "Como adiciono um novo ativo ao inventário?", a: "Acesse Ativos → Novo ativo, preencha os metadados e atribua um responsável. A descoberta automática também pode ser usada para identificar ativos na rede." },
    { q: "Como configuro uma auditoria?", a: "Em Auditorias → Nova auditoria, defina o framework, escopo, período e auditor responsável. O GovTI coleta evidências automaticamente durante a execução." },
    { q: "Como funciona o fluxo de mudanças?", a: "Solicite a mudança em Mudanças → Solicitar. Mudanças de risco médio/alto passam pelo CAB (Change Advisory Board) antes da aprovação." },
    { q: "Como exporto relatórios?", a: "Relatórios podem ser exportados em PDF, Excel ou CSV em qualquer página via botão Exportar, ou agendados em Relatórios." },
    { q: "Como configuro MFA para usuários?", a: "Em Configurações → Segurança, ative MFA obrigatório. Usuários serão guiados no próximo login." },
  ];

  return (
    <div>
      <PageHeader title="Central de Ajuda" description="Documentação, tutoriais e suporte" />

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {[
          { icon: BookOpen, title: "Documentação", desc: "Guias completos e referência de API" },
          { icon: Video, title: "Tutoriais em vídeo", desc: "Aprenda com screencasts curtos" },
          { icon: MessageSquare, title: "Comunidade", desc: "Pergunte e responda no fórum" },
        ].map((c) => (
          <Card key={c.title} className="p-6 hover:border-[#FFC000]/30 transition-colors cursor-pointer">
            <div className="w-10 h-10 border border-white/10 flex items-center justify-center mb-4">
              <c.icon size={18} className="text-[#FFC000]" />
            </div>
            <h3 className="text-base text-white font-light mb-2">{c.title}</h3>
            <p className="text-xs text-[#7D7D7D] font-light">{c.desc}</p>
          </Card>
        ))}
      </div>

      <Card className="p-6 mb-6">
        <div className="flex items-center gap-3 mb-6">
          <HelpCircle size={20} className="text-[#FFC000]" />
          <h3 className="text-base text-white font-light">Perguntas frequentes</h3>
        </div>
        <div className="space-y-4">
          {faqs.map((f) => (
            <div key={f.q} className="border-b border-white/5 pb-4">
              <h4 className="text-sm text-white font-light mb-2">{f.q}</h4>
              <p className="text-xs text-[#7D7D7D] leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Mail size={20} className="text-[#FFC000]" />
          <h3 className="text-base text-white font-light">Falar com o suporte</h3>
        </div>
        <p className="text-sm text-[#7D7D7D] mb-4">Nossa equipe responde em até 4 horas em dias úteis.</p>
        <div className="flex flex-col md:flex-row gap-3">
          <input placeholder="Seu e-mail" className="login-input flex-1" />
          <input placeholder="Assunto" className="login-input flex-1" />
          <button className="btn-gold text-xs py-2.5 px-5">Enviar</button>
        </div>
      </Card>
    </div>
  );
}
