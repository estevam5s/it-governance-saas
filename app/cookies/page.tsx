import { LegalPage, P, UL, LI } from "@/components/sections/LegalPage";

export default function CookiesPage() {
  return (
    <LegalPage
      label="Legal"
      title="Política de"
      highlight="cookies."
      updated="15 de julho de 2025"
      intro="Como utilizamos cookies e tecnologias similares para operar e melhorar o GovTI."
      sections={[
        {
          heading: "O que são cookies",
          body: <P>Cookies são pequenos arquivos armazenados no seu navegador para manter estado e preferências entre páginas e sessões.</P>,
        },
        {
          heading: "Tipos que utilizamos",
          body: <UL><LI><b>Essenciais:</b> autenticação e segurança da sessão.</LI><LI><b>Preferências:</b> idioma, tema e configurações de exibição.</LI><LI><b>Analíticos:</b> métricas de uso para melhoria do produto.</LI></UL>,
        },
        {
          heading: "Cookies de terceiros",
          body: <P>Utilizamos subprocessadores para analytics e suporte, que podem definir cookies próprios. Estes são regidos por políticas próprias.</P>,
        },
        {
          heading: "Gerenciamento",
          body: <P>Você pode aceitar ou recusar cookies não essenciais no banner exibido na primeira visita. Cookies essenciais não podem ser desativados, pois são necessários ao funcionamento da plataforma.</P>,
        },
        {
          heading: "Como limpar cookies",
          body: <UL><LI>Chrome: Configurações &gt; Privacidade &gt; Cookies.</LI><LI>Firefox: Preferências &gt; Privacidade &amp; Segurança.</LI><LI>Safari: Preferências &gt; Privacidade.</LI><LI>Edge: Configurações &gt; Cookies e permissões.</LI></UL>,
        },
        {
          heading: "Retenção",
          body: <P>Cookies essenciais expiram ao fim da sessão. Cookies analíticos permanecem por até 12 meses, salvo limpeza manual.</P>,
        },
        {
          heading: "Atualizações",
          body: <P>Esta política pode ser revisada periodicamente. Mudanças materiais serão comunicadas no rodapé do site.</P>,
        },
      ]}
    />
  );
}
