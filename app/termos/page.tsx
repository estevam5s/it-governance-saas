import { LegalPage, P, UL, LI } from "@/components/sections/LegalPage";

export default function TermosPage() {
  return (
    <LegalPage
      label="Legal"
      title="Termos de"
      highlight="uso."
      updated="15 de julho de 2025"
      intro="Ao acessar o GovTI você concorda com os termos abaixo. Leia com atenção."
      sections={[
        {
          heading: "Aceitação dos termos",
          body: <P>Ao utilizar a plataforma GovTI (&ldquo;o Serviço&rdquo;), você concorda com estes Termos de Uso. Caso não concorde, não utilize o Serviço.</P>,
        },
        {
          heading: "Definições",
          body: <UL><LI><b>Cliente:</b> pessoa jurídica contratante do Serviço.</LI><LI><b>Usuário:</b> indivíduo autorizado pelo Cliente a acessar a plataforma.</LI><LI><b>Conteúdo:</b> dados, documentos e informações inseridos na plataforma.</LI></UL>,
        },
        {
          heading: "Uso permitido",
          body: <P>O Serviço destina-se à gestão da governança de TI do Cliente. É proibido:</P>,
        },
        {
          heading: "Proibições (continuação)",
          body: <UL><LI>Utilizar a plataforma para atividades ilícitas;</LI><LI>Realizar engenharia reversa ou descompilar o código;</LI><LI>Compartilhar credenciais de acesso entre usuários;</LI><LI>Sobrecarregar ou interromper a infraestrutura do Serviço.</LI></UL>,
        },
        {
          heading: "Contas e responsabilidade",
          body: <P>O Cliente é responsável pela precisão dos dados inseridos, pela gestão de acessos de seus Usuários e pelo uso adequado da plataforma.</P>,
        },
        {
          heading: "Planos e cobrança",
          body: <P>Os valores e limites de cada plano estão descritos na página de Preços. Cobranças são mensais ou anuais, conforme o plano. Reembolsos seguem nossa política comercial.</P>,
        },
        {
          heading: "Suspensão e rescisão",
          body: <P>Podemos suspender o acesso em caso de descumprimento destes Termos, inadimplência ou risco à segurança. O Cliente pode cancelar a qualquer momento.</P>,
        },
        {
          heading: "Limitação de responsabilidade",
          body: <P>O Serviço é fornecido &ldquo;como está&rdquo;. Não garantimos ausência total de interrupções. A responsabilidade do GovTI limita-se ao valor pago nos últimos 12 meses.</P>,
        },
        {
          heading: "Alterações",
          body: <P>Estes Termos podem ser atualizados. Clientes serão notificados com 30 dias de antecedência sobre mudanças materiais.</P>,
        },
      ]}
    />
  );
}
