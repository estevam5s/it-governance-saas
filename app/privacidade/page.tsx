import { LegalPage, P, UL, LI } from "@/components/sections/LegalPage";

export default function PrivacidadePage() {
  return (
    <LegalPage
      label="Legal"
      title="Política de"
      highlight="privacidade."
      updated="15 de julho de 2025"
      intro="Como tratamos dados pessoais no GovTI — coleta, finalidade, bases legais e seus direitos."
      sections={[
        {
          heading: "Resumo",
          body: <P>Esta política descreve quais dados pessoais coletamos, por que os tratamos, por quanto tempo os mantemos e como você pode exercer seus direitos.</P>,
        },
        {
          heading: "Dados que coletamos",
          body: <UL><LI><b>Identificação:</b> nome, e-mail, cargo, departamento.</LI><LI><b>Acesso:</b> IP, user-agent, logs de auditoria.</LI><LI><b>Conteúdo do Cliente:</b> ativos, políticas, documentos inseridos na plataforma.</LI></UL>,
        },
        {
          heading: "Finalidades",
          body: <UL><LI>Fornecimento e melhoria do Serviço;</LI><LI>Suporte e comunicação;</LI><LI>Cumprimento de obrigações legais e regulatórias;</LI><LI>Segurança e prevenção a fraudes.</LI></UL>,
        },
        {
          heading: "Bases legais",
          body: <P>O tratamento ocorre com base no consentimento, na execução de contrato, no cumprimento de obrigação legal e no legítimo interesse do controlador.</P>,
        },
        {
          heading: "Compartilhamento",
          body: <P>Não vendemos dados pessoais. Compartilhamos apenas com subprocessadores necessários à operação (cloud, e-mail, analytics), sob contratos com cláusulas de proteção.</P>,
        },
        {
          heading: "Transferência internacional",
          body: <P>Alguns subprocessadores podem estar fora do Brasil. Utilizamos cláusulas contratuais padrão e salvaguardas adequadas conforme a LGPD.</P>,
        },
        {
          heading: "Seus direitos",
          body: <UL><LI>Acesso aos dados;</LI><LI>Correção ou retificação;</LI><LI>Eliminação (quando aplicável);</LI><LI>Portabilidade;</LI><LI>Revogação do consentimento.</LI></UL>,
        },
        {
          heading: "Como exercer direitos",
          body: <P>Contate nosso DPO em <a href="mailto:dpo@govti.com.br" className="text-[#FFC000] hover:underline">dpo@govti.com.br</a>. Responderemos em até 15 dias corridos.</P>,
        },
        {
          heading: "Retenção",
          body: <P>Mantemos dados pelo tempo necessário à finalidade de tratamento ou para cumprir obrigações legais. Após, anonimizamos ou eliminamos.</P>,
        },
      ]}
    />
  );
}
