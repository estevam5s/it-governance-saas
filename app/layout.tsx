import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import ChatwootLoader from "./ChatwootLoader";
const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'GovTI — Sistema de Governança de TI Corporativa',
  description:
    'Plataforma completa para gerenciamento de ativos, governança corporativa, compliance, gestão de riscos, auditorias e documentação técnica. Centralize toda a governança de TI da sua empresa.',
  keywords:
    'governança de TI, gestão de ativos, compliance, ITIL, LGPD, gestão de riscos, auditoria, ITSM, inventário TI, gestão de mudanças, gestão de incidentes',
  authors: [{ name: 'GovTI' }],
  creator: 'GovTI',
  publisher: 'GovTI',
  metadataBase: new URL('https://govti.com.br'),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://govti.com.br',
    title: 'GovTI — Sistema de Governança de TI Corporativa',
    description:
      'Plataforma completa para gerenciamento de ativos, governança corporativa, compliance, gestão de riscos, auditorias e documentação técnica.',
    siteName: 'GovTI',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'GovTI — Governança de TI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GovTI — Sistema de Governança de TI Corporativa',
    description:
      'Plataforma completa para gerenciamento de ativos, governança corporativa, compliance, gestão de riscos e auditorias.',
    images: ['/images/og-image.png'],
    creator: '@govti',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'GovTI',
              applicationCategory: 'BusinessApplication',
              description:
                'Sistema de Governança de TI para gerenciamento de ativos, compliance, riscos e auditorias corporativas.',
              url: 'https://govti.com.br',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'BRL',
              },
              operatingSystem: 'Web',
              featureList: [
                'Gestão de Ativos de TI',
                'Governança Corporativa',
                'Gestão de Riscos',
                'Auditorias',
                'Compliance',
                'Gestão de Mudanças',
                'Gestão de Incidentes',
                'Documentação Técnica',
              ],
            }),
          }}
        />
      </head>
      <body className={`${inter.className} bg-black text-white antialiased`}>
        <div className="noise" aria-hidden="true" />
        {children}
              <ChatwootLoader />
      </body>
    </html>
  );
}
