import type { Metadata } from 'next';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Clientes e fornecedores',
  description: 'Empresas que confiam na LOCMAIS e as marcas de equipamentos que trabalham ao nosso lado.',
  path: '/parceiros',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
