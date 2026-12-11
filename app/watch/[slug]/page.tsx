import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import StreamingApp from '@/components/StreamingApp';
import { CATALOG } from '@/lib/catalog';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export function generateStaticParams() {
  return CATALOG.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = CATALOG.find((entry) => entry.slug === slug);

  if (!item) {
    return {
      title: 'Title Not Found',
    };
  }

  const url = `${SITE_URL}/watch/${item.slug}`;
  const titleText = `${item.title} (${item.year}) — Watch ${item.quality} Online`;
  const description = item.synopsis.slice(0, 158);

  return {
    title: titleText,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${titleText} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type: item.type === 'movie' ? 'video.movie' : 'video.tv_show',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${titleText} | ${SITE_NAME}`,
      description,
    },
  };
}

export default async function WatchPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = CATALOG.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': item.type === 'movie' ? 'Movie' : 'TVSeries',
    name: item.title,
    description: item.synopsis,
    datePublished: String(item.year),
    genre: item.genres,
    countryOfOrigin: {
      '@type': 'Country',
      name: item.country,
    },
    director: {
      '@type': 'Person',
      name: item.director,
    },
    actor: item.cast.map((name) => ({
      '@type': 'Person',
      name,
    })),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: item.imdb,
      bestRating: 10,
      ratingCount: 1200,
    },
    url: `${SITE_URL}/watch/${item.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <StreamingApp initialTitleSlug={item.slug} />
    </>
  );
}
