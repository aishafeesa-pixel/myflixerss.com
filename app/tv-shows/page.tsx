import type { Metadata } from 'next';
import StreamingApp from '@/components/StreamingApp';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Watch HD TV Shows & Series Online',
  description:
    'Stream trending TV series and complete season episode guides in HD on MyFlixer with zero sign-up required.',
  alternates: {
    canonical: `${SITE_URL}/tv-shows`,
  },
  openGraph: {
    title: `Watch HD TV Shows & Series Online | ${SITE_NAME}`,
    description:
      'Stream trending TV series and complete season episode guides in HD on MyFlixer.',
    url: `${SITE_URL}/tv-shows`,
    siteName: SITE_NAME,
    type: 'website',
  },
};

export default function TvShowsPage() {
  return <StreamingApp initialNav="tv" />;
}
