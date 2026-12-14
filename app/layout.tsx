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
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MakLia Official (@maklia.official) — Pendampingan Keuangan Syariah & Barakah',
  description:
    'Oriented to Allah. Supporting peaceful financial resolutions. Praktisi perbankan 15+ tahun & trainer muamalah yang mendampingi keluarga dan UMKM memulihkan ketenangan finansial dan keberkahan.',
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'MakLia Official (@maklia.official) — Pendampingan Keuangan Syariah & Barakah',
    description:
      'Oriented to Allah. Supporting peaceful financial resolutions. Trainer & praktisi perbankan yang membantu keluarga dan UMKM menata keuangan penuh ketenangan dan barakah.',
    url: 'https://maklia.my.id',
    siteName: 'MakLia Official',
    images: [
      {
        url: 'https://maklia.my.id/logo.png',
        width: 854,
        height: 437,
        alt: 'Logo MakLia Official',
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
