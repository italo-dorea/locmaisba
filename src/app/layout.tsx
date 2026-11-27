import type { Metadata, Viewport } from 'next';
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from '@/lib/site';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider } from 'antd';
import { locmaisTheme } from '@/lib/theme';
import ptBR from 'antd/locale/pt_BR';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  title: {
    default: 'LOCMAIS | Locação de Equipamentos',
    template: '%s | LOCMAIS',
  },
  description: 'Há mais de 10 anos oferecendo locação de equipamentos para construção civil e indústria com segurança e qualidade.',
  keywords: ['locação', 'equipamentos', 'construção civil', 'andaimes', 'geradores', 'retroescavadeira', 'Dias d\'Ávila', 'Bahia'],
  authors: [{ name: 'LOCMAIS' }],
  creator: 'LOCMAIS',
  publisher: 'LOCMAIS',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: SITE_NAME,
    title: 'LOCMAIS | Locação de Equipamentos',
    description: 'Há mais de 10 anos oferecendo locação de equipamentos para construção civil e indústria com segurança e qualidade.',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LOCMAIS | Locação de Equipamentos',
    description: 'Locação de equipamentos para construção civil e indústria.',
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#127184',
};

// Dados estruturados da entidade (Organization + LocalBusiness + WebSite).
// Endereço, telefones e e-mail seguem o que já consta no site.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: 'Loc Mais',
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo.png`,
      image: `${SITE_URL}/og-image.jpg`,
      description: 'Locação e venda de equipamentos de pequeno e grande porte para construção civil e indústria.',
      foundingDate: '2014-07-16',
      telephone: ['+55-71-3625-6693', '+55-71-99945-4369', '+55-71-99256-3118'],
      email: 'comercial@locmaisba.com.br',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Av. Ayrton Senna, 831, Petrópolis',
        addressLocality: 'Dias d\'Ávila',
        addressRegion: 'BA',
        postalCode: '42850-000',
        addressCountry: 'BR',
      },
      areaServed: { '@type': 'AdministrativeArea', name: 'Bahia' },
      sameAs: ['https://www.instagram.com/locmais.bahia'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: 'pt-BR',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
};

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { fetchProducts } from '@/lib/api';

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const produtos = await fetchProducts();

  // Helper to build menu categories
  const buildMenu = (filterFn: (p: any) => boolean) => {
    const filteredProducts = produtos.filter(filterFn);
    
    // Group by category
    const catsMap = new Map<string, any>();
    filteredProducts.forEach(p => {
      if (!catsMap.has(p.categoryId)) {
        catsMap.set(p.categoryId, {
          key: p.categoryId,
          label: p.categoryName,
          products: []
        });
      }
      catsMap.get(p.categoryId).products.push({ id: p.id, name: p.name });
    });
    
    return Array.from(catsMap.values());
  };

  // Locação: missing businessType is assumed locação, or explicitly has 'locacao'
  const locacaoCategories = buildMenu(p => {
    const bt = (p.businessType || '').toLowerCase();
    return bt === '' || bt.includes('locacao');
  });

  const vendaNovosCategories = buildMenu(p => {
    const bt = (p.businessType || '').toLowerCase();
    return bt.includes('venda') && p.condition?.toLowerCase() === 'novo';
  });

  const vendaUsadosCategories = buildMenu(p => {
    const bt = (p.businessType || '').toLowerCase();
    return bt.includes('venda') && p.condition?.toLowerCase() === 'usado';
  });

  const allProducts = produtos.map(p => ({ id: p.id, name: p.name }));

  return (
    <html lang="pt-BR">
      <body className="flex flex-col min-h-screen bg-gray-50">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1000] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-gray-900">Ir para o conteúdo</a>
        <AntdRegistry>
          <ConfigProvider theme={locmaisTheme} locale={ptBR}>
            <Header locacaoCategories={locacaoCategories} vendaNovosCategories={vendaNovosCategories} vendaUsadosCategories={vendaUsadosCategories} allProducts={allProducts} />
            <main id="conteudo" className="flex-1 w-full bg-white min-h-[60vh]">
              {children}
            </main>
            <Footer locacaoCategories={locacaoCategories} vendaNovosCategories={vendaNovosCategories} vendaUsadosCategories={vendaUsadosCategories} />
            <WhatsAppButton />
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
