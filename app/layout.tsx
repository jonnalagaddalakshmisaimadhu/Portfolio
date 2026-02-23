import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sai Madhu — Web + ML Engineer',
  description: 'Portfolio of Sai Madhu, a powerful Web + Machine Learning Engineer who builds scalable web systems and intelligent AI/ML solutions.',
  keywords: ['Web Engineer', 'Machine Learning Engineer', 'Full Stack Developer', 'AI Developer', 'Portfolio'],
  openGraph: {
    title: 'Sai Madhu — Web + ML Engineer',
    description: 'Portfolio of Sai Madhu — building scalable web systems and intelligent AI/ML solutions.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

