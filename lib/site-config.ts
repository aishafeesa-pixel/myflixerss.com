export const SITE_NAME = 'MyFlixer';
export const SITE_DOMAIN = 'myflixere.com';
export const SITE_URL = 'https://myflixere.com';
export const SITE_TITLE = 'MyFlixer — Watch HD Movies & TV Series Online';
export const SITE_DESCRIPTION =
  'Stream HD movies and TV series on MyFlixer with instant search, multi-server playback, episode guides, and personal watchlist.';

export function genreToSlug(genre: string): string {
  return genre.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function slugToGenre(slug: string, allGenres: readonly string[]): string | null {
  const normalized = slug.toLowerCase();
  return allGenres.find((g) => genreToSlug(g) === normalized) ?? null;
}
