import type { MetadataRoute } from 'next';
import { ALL_GENRES, CATALOG } from '@/lib/catalog';
import { SITE_URL, genreToSlug } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/home`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/movies`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/tv-shows`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/top-imdb`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.85,
    },
  ];

  const genreRoutes: MetadataRoute.Sitemap = ALL_GENRES.map((genre) => ({
    url: `${SITE_URL}/genre/${genreToSlug(genre)}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const titleRoutes: MetadataRoute.Sitemap = CATALOG.map((item) => ({
    url: `${SITE_URL}/watch/${item.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: item.isLatest ? 0.9 : 0.8,
  }));

  return [...staticRoutes, ...genreRoutes, ...titleRoutes];
}
