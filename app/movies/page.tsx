import type { Metadata } from 'next';
import StreamingApp from '@/components/StreamingApp';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Watch HD Movies Online',
  description:
    'Browse and stream the latest 4K and HD movies on MyFlixer with instant search, multi-server playback, and curated genre filters.',
  alternates: {
    canonical: `${SITE_URL}/movies`,
  },
  openGraph: {
    title: `Watch HD Movies Online | ${SITE_NAME}`,
    description:
      'Browse and stream the latest 4K and HD movies on MyFlixer with instant search and multi-server playback.',
    url: `${SITE_URL}/movies`,
    siteName: SITE_NAME,
    type: 'website',
  },
};

export default function MoviesPage() {
  return <StreamingApp initialNav="movies" />;
}
