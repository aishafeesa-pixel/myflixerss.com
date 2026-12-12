import type { Metadata } from 'next';
import StreamingApp from '@/components/StreamingApp';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Browse Movies & TV Series',
  description:
    'Explore trending movies, latest TV shows, and top IMDb releases on MyFlixer with instant search and multi-server HD playback.',
  alternates: {
    canonical: `${SITE_URL}/home`,
  },
  openGraph: {
    title: `Browse Movies & TV Series | ${SITE_NAME}`,
    description:
      'Explore trending movies, latest TV shows, and top IMDb releases on MyFlixer.',
    url: `${SITE_URL}/home`,
    siteName: SITE_NAME,
    type: 'website',
  },
};

export default async function CatalogHomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  return <StreamingApp initialNav="home" initialSearchQuery={q ?? ''} />;
}
