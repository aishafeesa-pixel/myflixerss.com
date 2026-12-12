'use client';

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Trash2 } from 'lucide-react';
import TopNav, { type NavSection } from './TopNav';
import HeroSpotlight from './HeroSpotlight';
import FilterToolbar, { type FilterState } from './FilterToolbar';
import MediaCard from './MediaCard';
import WatchView from './WatchView';
import TrailerModal from './TrailerModal';
import Footer from './Footer';
import { ALL_GENRES, CATALOG, type MediaItem } from '@/lib/catalog';
import { genreToSlug, slugToGenre } from '@/lib/site-config';

interface HistoryEntry {
  id: string;
  progress: number;
  season?: number;
  episode?: number;
  updatedAt: number;
}

const DEFAULT_FILTERS: FilterState = {
  type: 'all',
  genre: 'all',
  year: 'all',
  country: 'all',
  quality: 'all',
  sort: 'trending',
};

const WATCHLIST_KEY = 'myflixer_watchlist_v1';
const HISTORY_KEY = 'myflixer_history_v1';
const RATINGS_KEY = 'myflixer_ratings_v1';
const STORAGE_EVENT = 'myflixer-storage';

function subscribeStorage(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function readStorageRaw(key: string, fallback: string): string {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorageJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

interface StreamingAppProps {
  initialNav?: NavSection;
  initialGenre?: string;
  initialTitleSlug?: string;
  initialSearchQuery?: string;
}

function pushPath(path: string) {
  if (typeof window !== 'undefined' && window.location.pathname !== path) {
    window.history.pushState(null, '', path);
  }
}

export default function StreamingApp({
  initialNav = 'home',
  initialGenre,
  initialTitleSlug,
  initialSearchQuery = '',
}: StreamingAppProps) {
  const [activeNav, setActiveNav] = useState<NavSection>(initialNav);
  const [showFilters, setShowFilters] = useState<boolean>(Boolean(initialGenre));
  const [filters, setFilters] = useState<FilterState>(() => {
    if (initialNav === 'movies') return { ...DEFAULT_FILTERS, type: 'movie' };
    if (initialNav === 'tv') return { ...DEFAULT_FILTERS, type: 'tv' };
    if (initialNav === 'top-imdb') return { ...DEFAULT_FILTERS, sort: 'imdb' };
    if (initialGenre) return { ...DEFAULT_FILTERS, genre: initialGenre };
    return DEFAULT_FILTERS;
  });
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [trendingTab, setTrendingTab] = useState<'movie' | 'tv'>('movie');

  const [selectedTitle, setSelectedTitle] = useState<MediaItem | null>(() => {
    if (!initialTitleSlug) return null;
    return CATALOG.find((item) => item.slug === initialTitleSlug) ?? null;
  });
  const [trailerItem, setTrailerItem] = useState<MediaItem | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path.startsWith('/watch/')) {
        const slug = path.replace('/watch/', '').split('/')[0];
        const found = CATALOG.find((item) => item.slug === slug) ?? null;
        setSelectedTitle(found);
        return;
      }
      setSelectedTitle(null);
      if (path === '/movies') {
        setActiveNav('movies');
        setFilters({ ...DEFAULT_FILTERS, type: 'movie' });
      } else if (path === '/tv-shows') {
        setActiveNav('tv');
        setFilters({ ...DEFAULT_FILTERS, type: 'tv' });
      } else if (path === '/top-imdb') {
        setActiveNav('top-imdb');
        setFilters({ ...DEFAULT_FILTERS, sort: 'imdb' });
      } else if (path.startsWith('/genre/')) {
        const gSlug = path.replace('/genre/', '').split('/')[0];
        const matched = slugToGenre(gSlug, ALL_GENRES);
        setActiveNav('home');
        setShowFilters(Boolean(matched));
        setFilters(matched ? { ...DEFAULT_FILTERS, genre: matched } : DEFAULT_FILTERS);
      } else {
        setActiveNav('home');
        setShowFilters(false);
        setFilters(DEFAULT_FILTERS);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const watchlistRaw = useSyncExternalStore(
    subscribeStorage,
    () => readStorageRaw(WATCHLIST_KEY, '[]'),
    () => '[]'
  );
  const historyRaw = useSyncExternalStore(
    subscribeStorage,
    () => readStorageRaw(HISTORY_KEY, '{}'),
    () => '{}'
  );
  const ratingsRaw = useSyncExternalStore(
    subscribeStorage,
    () => readStorageRaw(RATINGS_KEY, '{}'),
    () => '{}'
  );

  const watchlistIds = useMemo<string[]>(() => {
    try {
      const parsed = JSON.parse(watchlistRaw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [watchlistRaw]);

  const historyMap = useMemo<Record<string, HistoryEntry>>(() => {
    try {
      const parsed = JSON.parse(historyRaw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }, [historyRaw]);

  const ratingsMap = useMemo<Record<string, number>>(() => {
    try {
      const parsed = JSON.parse(ratingsRaw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }, [ratingsRaw]);

  const toggleWatchlist = useCallback(
    (id: string) => {
      const next = watchlistIds.includes(id)
        ? watchlistIds.filter((item) => item !== id)
        : [id, ...watchlistIds];
      writeStorageJson(WATCHLIST_KEY, next);
    },
    [watchlistIds]
  );

  const updateProgress = useCallback(
    (id: string, progress: number, season?: number, episode?: number) => {
      const currentRaw = readStorageRaw(HISTORY_KEY, '{}');
      let parsed: Record<string, HistoryEntry> = {};
      try {
        parsed = JSON.parse(currentRaw) || {};
      } catch {
        parsed = {};
      }
      const next: Record<string, HistoryEntry> = {
        ...parsed,
        [id]: {
          id,
          progress,
          season,
          episode,
          updatedAt: Date.now(),
        },
      };
      writeStorageJson(HISTORY_KEY, next);
    },
    []
  );

  const clearHistory = () => {
    try {
      localStorage.removeItem(HISTORY_KEY);
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore
    }
  };

  const handleRateTitle = useCallback(
    (id: string, stars: number) => {
      const next = { ...ratingsMap, [id]: stars };
      writeStorageJson(RATINGS_KEY, next);
    },
    [ratingsMap]
  );

  const handleSelectNav = (nav: NavSection) => {
    setActiveNav(nav);
    setSelectedTitle(null);
    setSearchQuery('');
    if (nav === 'movies') {
      setFilters({ ...DEFAULT_FILTERS, type: 'movie' });
      pushPath('/movies');
    } else if (nav === 'tv') {
      setFilters({ ...DEFAULT_FILTERS, type: 'tv' });
      pushPath('/tv-shows');
    } else if (nav === 'top-imdb') {
      setFilters({ ...DEFAULT_FILTERS, sort: 'imdb' });
      pushPath('/top-imdb');
    } else {
      setFilters(DEFAULT_FILTERS);
      pushPath('/home');
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectGenre = (genre: string) => {
    setSelectedTitle(null);
    setActiveNav('home');
    setShowFilters(true);
    setFilters({ ...DEFAULT_FILTERS, genre });
    pushPath(`/genre/${genreToSlug(genre)}`);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectTitle = (item: MediaItem) => {
    setSelectedTitle(item);
    pushPath(`/watch/${item.slug}`);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isFilteredMode =
    activeNav !== 'home' ||
    showFilters ||
    searchQuery.trim().length > 0 ||
    filters.type !== 'all' ||
    filters.genre !== 'all' ||
    filters.year !== 'all' ||
    filters.country !== 'all' ||
    filters.quality !== 'all' ||
    filters.sort !== 'trending';

  const filteredCatalog = useMemo(() => {
    let list = [...CATALOG];

    if (activeNav === 'watchlist') {
      list = list.filter((item) => watchlistIds.includes(item.id));
    }
    if (filters.type !== 'all') {
      list = list.filter((item) => item.type === filters.type);
    }
    if (filters.genre !== 'all') {
      list = list.filter((item) => item.genres.includes(filters.genre));
    }
    if (filters.year !== 'all') {
      list = list.filter((item) => String(item.year) === filters.year);
    }
    if (filters.country !== 'all') {
      list = list.filter((item) => item.country === filters.country);
    }
    if (filters.quality !== 'all') {
      list = list.filter((item) => item.quality === filters.quality);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.genres.some((g) => g.toLowerCase().includes(q)) ||
          item.director.toLowerCase().includes(q) ||
          item.cast.some((c) => c.toLowerCase().includes(q))
      );
    }

    switch (filters.sort) {
      case 'imdb':
        list.sort((a, b) => b.imdb - a.imdb);
        break;
      case 'year':
        list.sort((a, b) => b.year - a.year || b.imdb - a.imdb);
        break;
      case 'latest':
        list.sort((a, b) => Number(b.isLatest) - Number(a.isLatest) || b.year - a.year);
        break;
      case 'trending':
      default:
        list.sort((a, b) => b.trendingScore - a.trendingScore);
        break;
    }

    return list;
  }, [activeNav, filters, searchQuery, watchlistIds]);

  const continueWatchingItems = useMemo(() => {
    return Object.values(historyMap)
      .sort((a, b) => b.updatedAt - a.updatedAt)
      .map((entry) => {
        const media = CATALOG.find((c) => c.id === entry.id);
        return media ? { media, entry } : null;
      })
      .filter((x): x is { media: MediaItem; entry: HistoryEntry } => x !== null)
      .slice(0, 6);
  }, [historyMap]);

  const trendingItems = useMemo(() => {
    return CATALOG.filter((item) => item.type === trendingTab && !item.isComingSoon)
      .sort((a, b) => b.trendingScore - a.trendingScore)
      .slice(0, 6);
  }, [trendingTab]);

  const latestMovies = useMemo(() => {
    return CATALOG.filter((item) => item.type === 'movie' && !item.isComingSoon).slice(0, 6);
  }, []);

  const latestTvShows = useMemo(() => {
    return CATALOG.filter((item) => item.type === 'tv' && !item.isComingSoon).slice(0, 6);
  }, []);

  const comingSoonItems = useMemo(() => {
    return CATALOG.filter((item) => item.isComingSoon);
  }, []);

  const sectionHeadingLabel = useMemo(() => {
    if (searchQuery.trim()) return `Search results for "${searchQuery.trim()}"`;
    if (activeNav === 'watchlist') return 'My Watchlist';
    if (activeNav === 'movies') return 'All Movies';
    if (activeNav === 'tv') return 'All TV Shows';
    if (activeNav === 'top-imdb') return 'Top IMDb Rated';
    if (filters.genre !== 'all') return `${filters.genre} Movies & TV Shows`;
    return 'Browse Catalog';
  }, [activeNav, searchQuery, filters.genre]);

  return (
    <div className="flex min-h-screen flex-col bg-[#0f1014]">
      <TopNav
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        onToggleFilter={() => {
          setSelectedTitle(null);
          setShowFilters((prev) => !prev);
        }}
        watchlistCount={watchlistIds.length}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {selectedTitle ? (
            <motion.div
              key={`watch-${selectedTitle.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              <WatchView
                key={selectedTitle.id}
                item={selectedTitle}
                onBack={() => {
                  setSelectedTitle(null);
                  pushPath('/home');
                }}
                onSelectTitle={handleSelectTitle}
                onSelectGenre={handleSelectGenre}
                watchlistIds={watchlistIds}
                onToggleWatchlist={toggleWatchlist}
                onUpdateProgress={updateProgress}
                initialSeason={historyMap[selectedTitle.id]?.season ?? 1}
                initialEpisode={historyMap[selectedTitle.id]?.episode ?? 1}
                userRating={ratingsMap[selectedTitle.id] ?? 0}
                onRateTitle={handleRateTitle}
              />
            </motion.div>
          ) : (
            <motion.div
              key="browse-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              {activeNav === 'home' && !searchQuery.trim() && filters.genre === 'all' && (
                <HeroSpotlight
                  onSelectTitle={handleSelectTitle}
                  onOpenTrailer={(item) => setTrailerItem(item)}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  watchlistIds={watchlistIds}
                  onToggleWatchlist={toggleWatchlist}
                />
              )}

              {(activeNav !== 'home' || searchQuery.trim().length > 0 || filters.genre !== 'all') && (
                <div className="border-b border-white/[0.06] bg-[#12141b] py-6">
                  <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                    <div>
                      <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                        {sectionHeadingLabel}
                      </h1>
                      <p className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
                        {filteredCatalog.length} {filteredCatalog.length === 1 ? 'title' : 'titles'} available
                      </p>
                    </div>

                    {searchQuery.trim() && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/5"
                      >
                        Clear Search
                      </button>
                    )}
                  </div>
                </div>
              )}

              {(showFilters || isFilteredMode) && (
                <FilterToolbar
                  filters={filters}
                  onChange={setFilters}
                  onReset={() => {
                    setFilters(DEFAULT_FILTERS);
                    setSearchQuery('');
                    setActiveNav('home');
                    pushPath('/');
                  }}
                  resultCount={filteredCatalog.length}
                />
              )}

              {isFilteredMode ? (
                <section className="mx-auto max-w-[1380px] px-4 py-8 sm:px-6 lg:px-8">
                  {filteredCatalog.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                      {filteredCatalog.map((item, idx) => (
                        <MediaCard
                          key={item.id}
                          item={item}
                          onSelect={handleSelectTitle}
                          inWatchlist={watchlistIds.includes(item.id)}
                          onToggleWatchlist={toggleWatchlist}
                          progressPercent={historyMap[item.id]?.progress}
                          priority={idx < 6}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-white/[0.08] bg-[#151821] px-6 py-16 text-center">
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                        {activeNav === 'watchlist'
                          ? 'Your watchlist is empty'
                          : 'No titles match your current filters'}
                      </h3>
                      <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                        {activeNav === 'watchlist'
                          ? 'Bookmark any movie or TV series while browsing to save it for quick access.'
                          : 'Try clearing one of the genre, release year, or quality filters.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleSelectNav('home')}
                        className="mt-5 rounded-lg bg-cyan-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
                      >
                        Explore Catalog
                      </button>
                    </div>
                  )}
                </section>
              ) : (
                <div className="mx-auto max-w-[1380px] space-y-12 px-4 py-10 sm:px-6 lg:px-8">
                  {continueWatchingItems.length > 0 && (
                    <section aria-labelledby="continue-heading">
                      <div className="mb-5 flex items-center justify-between gap-4">
                        <h2
                          id="continue-heading"
                          className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl"
                        >
                          Continue Watching
                        </h2>
                        <button
                          type="button"
                          onClick={clearHistory}
                          className="flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Clear History</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                        {continueWatchingItems.map(({ media, entry }) => (
                          <MediaCard
                            key={`cw-${media.id}`}
                            item={media}
                            onSelect={handleSelectTitle}
                            inWatchlist={watchlistIds.includes(media.id)}
                            onToggleWatchlist={toggleWatchlist}
                            progressPercent={entry.progress}
                          />
                        ))}
                      </div>
                    </section>
                  )}

                  <section aria-labelledby="trending-heading">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-5">
                        <h2
                          id="trending-heading"
                          className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl"
                        >
                          Trending
                        </h2>
                        <div className="flex items-center gap-1 rounded-lg bg-[#171920] p-1 ring-1 ring-white/[0.07]">
                          <button
                            type="button"
                            onClick={() => setTrendingTab('movie')}
                            className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              trendingTab === 'movie'
                                ? 'bg-cyan-500 text-slate-950'
                                : 'text-slate-300 hover:text-white'
                            }`}
                          >
                            Movies
                          </button>
                          <button
                            type="button"
                            onClick={() => setTrendingTab('tv')}
                            className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              trendingTab === 'tv'
                                ? 'bg-cyan-500 text-slate-950'
                                : 'text-slate-300 hover:text-white'
                            }`}
                          >
                            TV Shows
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectNav(trendingTab === 'movie' ? 'movies' : 'tv')}
                        className="flex items-center gap-1 text-xs font-medium text-cyan-400 hover:text-cyan-300"
                      >
                        <span>View all</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                      {trendingItems.map((item, idx) => (
                        <MediaCard
                          key={item.id}
                          item={item}
                          onSelect={handleSelectTitle}
                          inWatchlist={watchlistIds.includes(item.id)}
                          onToggleWatchlist={toggleWatchlist}
                          progressPercent={historyMap[item.id]?.progress}
                          priority={idx < 4}
                        />
                      ))}
                    </div>
                  </section>

                  <section aria-labelledby="latest-movies-heading">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <h2
                        id="latest-movies-heading"
                        className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl"
                      >
                        Latest Movies
                      </h2>
                      <button
                        type="button"
                        onClick={() => handleSelectNav('movies')}
                        className="flex items-center gap-1 text-xs font-medium text-cyan-400 hover:text-cyan-300"
                      >
                        <span>View all</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                      {latestMovies.map((item) => (
                        <MediaCard
                          key={item.id}
                          item={item}
                          onSelect={handleSelectTitle}
                          inWatchlist={watchlistIds.includes(item.id)}
                          onToggleWatchlist={toggleWatchlist}
                          progressPercent={historyMap[item.id]?.progress}
                        />
                      ))}
                    </div>
                  </section>

                  <section aria-labelledby="latest-tv-heading">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <h2
                        id="latest-tv-heading"
                        className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl"
                      >
                        Latest TV Shows
                      </h2>
                      <button
                        type="button"
                        onClick={() => handleSelectNav('tv')}
                        className="flex items-center gap-1 text-xs font-medium text-cyan-400 hover:text-cyan-300"
                      >
                        <span>View all</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                      {latestTvShows.map((item) => (
                        <MediaCard
                          key={item.id}
                          item={item}
                          onSelect={handleSelectTitle}
                          inWatchlist={watchlistIds.includes(item.id)}
                          onToggleWatchlist={toggleWatchlist}
                          progressPercent={historyMap[item.id]?.progress}
                        />
                      ))}
                    </div>
                  </section>

                  <section aria-labelledby="coming-soon-heading">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <h2
                        id="coming-soon-heading"
                        className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl"
                      >
                        Coming Soon
                      </h2>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                      {comingSoonItems.map((item) => (
                        <MediaCard
                          key={item.id}
                          item={item}
                          onSelect={handleSelectTitle}
                          inWatchlist={watchlistIds.includes(item.id)}
                          onToggleWatchlist={toggleWatchlist}
                        />
                      ))}
                    </div>
                  </section>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onSelectNav={handleSelectNav} onSelectGenre={handleSelectGenre} />

      <TrailerModal
        item={trailerItem}
        onClose={() => setTrailerItem(null)}
        onWatchFull={handleSelectTitle}
      />
    </div>
  );
}
