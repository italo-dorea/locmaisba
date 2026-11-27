import type { Metadata } from 'next';
import { pageMeta } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Fale conosco',
  description: 'Solicite orçamento de locação ou venda de equipamentos para obra. Atendimento por telefone, WhatsApp e e-mail em Dias d\'Ávila (BA).',
  path: '/contato',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
