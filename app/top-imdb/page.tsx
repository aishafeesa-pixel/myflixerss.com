import type { Metadata } from 'next';
import StreamingApp from '@/components/StreamingApp';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Top IMDb Rated Movies & TV Series',
  description:
    'Discover the highest IMDb-rated movies and television series available to stream in HD and 4K on MyFlixer.',
  alternates: {
    canonical: `${SITE_URL}/top-imdb`,
  },
  openGraph: {
    title: `Top IMDb Rated Movies & TV Series | ${SITE_NAME}`,
    description:
      'Discover the highest IMDb-rated movies and television series available to stream in HD on MyFlixer.',
    url: `${SITE_URL}/top-imdb`,
    siteName: SITE_NAME,
    type: 'website',
  },
};

export default function TopImdbPage() {
  return <StreamingApp initialNav="top-imdb" />;
}
