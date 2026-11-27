import type { Metadata } from 'next';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Sobre Nós',
  description: 'A LOCMAIS atende clientes públicos e privados em construção e locação de equipamentos de pequeno e grande porte, desde 2014, em Dias d\'Ávila (BA).',
  path: '/sobre',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
