import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import StreamingApp from '@/components/StreamingApp';
import { ALL_GENRES } from '@/lib/catalog';
import { SITE_NAME, SITE_URL, genreToSlug, slugToGenre } from '@/lib/site-config';

export function generateStaticParams() {
  return ALL_GENRES.map((genre) => ({
    genre: genreToSlug(genre),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ genre: string }>;
}): Promise<Metadata> {
  const { genre: genreSlug } = await params;
  const genreName = slugToGenre(genreSlug, ALL_GENRES);

  if (!genreName) {
    return {
      title: 'Genre Not Found',
    };
  }

  const url = `${SITE_URL}/genre/${genreSlug}`;
  return {
    title: `${genreName} Movies & TV Shows`,
    description: `Watch the best ${genreName} movies and TV series in HD and 4K on MyFlixer. Filter by release year, country, and IMDb score.`,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${genreName} Movies & TV Shows | ${SITE_NAME}`,
      description: `Watch the best ${genreName} movies and TV series in HD on MyFlixer.`,
      url,
      siteName: SITE_NAME,
      type: 'website',
    },
  };
}

export default async function GenrePage({
  params,
}: {
  params: Promise<{ genre: string }>;
}) {
  const { genre: genreSlug } = await params;
  const genreName = slugToGenre(genreSlug, ALL_GENRES);

  if (!genreName) {
    notFound();
  }

  return <StreamingApp initialNav="home" initialGenre={genreName} />;
}
