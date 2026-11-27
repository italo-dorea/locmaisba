import type { Metadata } from 'next';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Política de privacidade',
  description: 'Política de privacidade e termos de uso do site da LOCMAIS.',
  path: '/privacidade',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
