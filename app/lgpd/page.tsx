import { LegalPage, P, UL, LI } from "@/components/sections/LegalPage";

export default function LgpdPage() {
  return (
    <LegalPage
      label="Legal"
      title="LGPD — Lei 13.709/2018"
      highlight="e o GovTI."
      updated="15 de julho de 2025"
      intro="Como o GovTI atende à LGPD e ajuda sua organização a cumprir a lei brasileira de proteção de dados."
      sections={[
        {
          heading: "Compromisso",
          body: <P>O GovTI foi projetado desde o início como uma plataforma LGPD-compliant. Aplicamos os princípios da lei em todo o ciclo de tratamento de dados.</P>,
        },
        {
          heading: "Princípios aplicados",
          body: <UL><LI><b>Finalidade:</b> dados tratados apenas para propósitos legítimos.</LI><LI><b>Adequação:</b> compatibilidade do tratamento com a finalidade.</LI><LI><b>Necessidade:</b> mínimo necessário para a finalidade.</LI><LI><b>Transparência:</b> informações claras e acessíveis.</LI><LI><b>Segurança:</b> criptografia, controle de acesso e auditoria.</LI><LI><b>Prevenção:</b> medidas contra vazamentos e uso indevido.</LI></UL>,
        },
        {
          heading: "Recursos da plataforma para LGPD",
          body: <UL><LI>Mapeamento de dados pessoais por ativo;</LI><LI>Registro de operações de tratamento (ROP);</LI><LI>Gestão de consentimentos e preferências;</LI><LI>Fluxo de atendimento aos direitos dos titulares;</LI><LI>Logs de auditoria imutáveis;</LI><LI>Relatórios prontos para a ANPD.</LI></UL>,
        },
        {
          heading: "Direitos dos titulares",
          body: <P>A plataforma oferece fluxos para atender pedidos de acesso, correção, eliminação, portabilidade e revogação de consentimento dentro dos prazos legais.</P>,
        },
        {
          heading: "Encarregado (DPO)",
          body: <P>Nosso DPO pode ser contatado em <a href="mailto:dpo@govti.com.br" className="text-[#FFC000] hover:underline">dpo@govti.com.br</a> para qualquer assunto relacionado à proteção de dados.</P>,
        },
        {
          heading: "Medidas técnicas",
          body: <UL><LI>Criptografia AES-256 em trânsito e repouso;</LI><LI>Controle de acesso baseado em funções (RBAC);</LI><LI>Auditoria contínua e logs imutáveis;</LI><LI>Backups criptografados e recuperação testada.</LI></UL>,
        },
        {
          heading: "Atualizações",
          body: <P>Acompanhamos as orientações da ANPD e ajustamos práticas e controles conforme a regulamentação evolui.</P>,
        },
      ]}
    />
  );
}
