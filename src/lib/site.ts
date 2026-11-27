import type { Metadata } from 'next';

export const SITE_URL = 'https://locmaisba.com.br';
export const SITE_NAME = 'Locmais';
export const DEFAULT_OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Locmais - Locação de equipamentos',
};

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}

// Metadata por página com canonical e Open Graph próprios.
export function pageMeta({ title, description, path, noindex }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      url: path,
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
