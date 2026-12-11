import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MyFlixerz — Watch HD Movies & TV Series Online',
  description:
    'Stream movies and TV series in HD with instant search, multi-server playback, episode guides, and personal watchlist.',
  openGraph: {
    title: 'MyFlixerz — Watch HD Movies & TV Series Online',
    description:
      'Stream movies and TV series in HD with instant search, multi-server playback, episode guides, and personal watchlist.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MyFlixerz — Watch HD Movies & TV Series Online',
    description:
      'Stream movies and TV series in HD with instant search, multi-server playback, episode guides, and personal watchlist.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#0f1014] text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
