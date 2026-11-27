import type { Metadata } from 'next';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Termos de Uso e Privacidade',
  description: 'Política de privacidade e termos de uso do site da LOCMAIS.',
  path: '/termos',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
