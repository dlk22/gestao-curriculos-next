import type { Metadata } from 'next';
import './globals.css';
import { Header } from '../components/header';
import { Footer } from '../components/footer';
import { SonnerProvider } from '../components/sonner';

export const metadata: Metadata = {
  title: 'Sistema de Gestão de Currículos',
  description: 'Aplicação web para cadastro, listagem e visualização de currículos com Next.js e Tailwind CSS.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          {children}
        </main>
        <Footer />
        <SonnerProvider />
      </body>
    </html>
  );
}
