import type { Metadata } from 'next';
import { Cinzel, Inter } from 'next/font/google';
import './globals.css';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ParticleBackground from '../components/effects/ParticleBackground';
import SoundProvider from '../components/sound/SoundProvider';

const cinzel = Cinzel({
  variable: '--font-heading',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mystic Tarot — Free Online Tarot Card Readings',
  description:
    'Get free tarot card readings with beautiful Rider-Waite-Smith cards. Choose from Single Card, Three Card (Past/Present/Future), or Celtic Cross spreads.',
  keywords: ['tarot', 'tarot reading', 'tarot cards', 'celtic cross', 'free tarot', 'divination'],
  openGraph: {
    title: 'Mystic Tarot — Free Online Tarot Card Readings',
    description: 'Discover your path with beautiful, interactive tarot readings.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${cinzel.variable} ${inter.variable} antialiased bg-background text-foreground min-h-screen`}
      >
        <SoundProvider>
          <ParticleBackground />
          <Header />
          <main className="pt-16">{children}</main>
          <Footer />
        </SoundProvider>
      </body>
    </html>
  );
}
