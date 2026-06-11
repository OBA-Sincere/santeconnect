import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import '@/styles/globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SantéConnect — Télémédecine · République du Congo',
  description: 'Plateforme intégrée de télémédecine et de gestion des stocks de médicaments pour les formations sanitaires de la République du Congo.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}
