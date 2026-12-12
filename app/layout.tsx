import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const editorial = Cormorant_Garamond({
  variable: '--font-editorial',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const body = Plus_Jakarta_Sans({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MakLia - Mentor & Konsultan Keuangan Syariah | Ex-Banker 15 Tahun',
  description:
    'Pendampingan keuangan syariah untuk keluarga dan UMKM, konsultasi privat, serta seminar muamalah bersama MakLia, mantan bankir dengan 15 tahun pengalaman.',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'MakLia - Mentor & Konsultan Keuangan Syariah | Ex-Banker 15 Tahun',
    description:
      'Pendampingan keuangan syariah untuk keluarga dan UMKM, konsultasi privat, serta seminar muamalah bersama MakLia.',
    url: 'https://maklia.my.id',
    siteName: 'MakLia Syariah',
    images: [
      {
        url: 'https://maklia.my.id/logo.png',
        width: 800,
        height: 600,
        alt: 'Logo MakLia',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${editorial.variable} ${body.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
