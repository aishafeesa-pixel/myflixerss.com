'use client';

import Image from 'next/image';
import { useMemo, useRef, useState } from 'react';
import { Bookmark, Check, ChevronRight, Film, Play, Search, X } from 'lucide-react';
import PosterArtwork from './PosterArtwork';
import { CATALOG, HERO_SPOTLIGHTS, type MediaItem } from '@/lib/catalog';

interface HeroSpotlightProps {
  onSelectTitle: (item: MediaItem) => void;
  onOpenTrailer: (item: MediaItem) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  watchlistIds: string[];
  onToggleWatchlist: (id: string) => void;
}

export default function HeroSpotlight({
  onSelectTitle,
  onOpenTrailer,
  searchQuery,
  onSearchChange,
  watchlistIds,
  onToggleWatchlist,
}: HeroSpotlightProps) {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const featured = HERO_SPOTLIGHTS[spotlightIndex] || HERO_SPOTLIGHTS[0];
  const isSaved = watchlistIds.includes(featured.id);

  const instantMatches = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    if (!trimmed) return [];
    return CATALOG.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.genres.some((g) => g.toLowerCase().includes(trimmed)) ||
        item.director.toLowerCase().includes(trimmed) ||
        item.cast.some((c) => c.toLowerCase().includes(trimmed))
    ).slice(0, 6);
  }, [searchQuery]);

  return (
    <section className="relative border-b border-white/[0.06] bg-[#0f1014]">
      {/* MyFlixerz Signature Search Header Strip */}
      <div className="mx-auto max-w-[1380px] px-4 pt-6 pb-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="relative">
            <label htmlFor="myflixerz-search" className="sr-only">
              Search movies and TV shows
            </label>
            <div className="flex items-center overflow-hidden rounded-xl border border-white/12 bg-[#171920] shadow-lg shadow-black/30 focus-within:border-cyan-400/70 focus-within:ring-2 focus-within:ring-cyan-500/20">
              <Search className="ml-4 h-5 w-5 shrink-0 text-slate-400" />
              <input
                ref={searchInputRef}
                id="myflixerz-search"
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Enter keywords..."
                className="h-12 w-full bg-transparent px-3.5 text-sm text-white placeholder-slate-400 focus:outline-none sm:text-base"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="mr-1.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => searchInputRef.current?.focus()}
                className="flex h-12 shrink-0 items-center gap-1.5 bg-cyan-500 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
              >
                <span>Search</span>
              </button>
            </div>

            {/* Instant Predictive Search Dropdown */}
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-xl border border-white/12 bg-[#171920] shadow-2xl shadow-black/70">
                {instantMatches.length > 0 ? (
                  <div className="divide-y divide-white/[0.06]">
                    {instantMatches.map((match) => (
                      <button
                        key={match.id}
                        type="button"
                        onMouseDown={() => onSelectTitle(match)}
                        className="flex w-full items-center gap-3.5 px-4 py-2.5 text-left transition-colors hover:bg-white/[0.05]"
                      >
                        <div className="relative h-14 w-10 shrink-0 overflow-hidden rounded bg-[#101218]">
                          <PosterArtwork item={match} sizes="48px" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                            {match.title}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1.5 truncate font-mono text-xs text-slate-400 tabular-nums">
                            <span>{match.year}</span>
                            <span>·</span>
                            <span>{match.type === 'movie' ? match.duration : `${match.seasons?.length ?? 1} Seasons`}</span>
                            <span>·</span>
                            <span className="text-amber-400">IMDb {match.imdb.toFixed(1)}</span>
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-6 text-center text-sm text-slate-400">
                    No matching movies or TV shows found for &ldquo;{searchQuery}&rdquo;.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Featured Spotlight Cinema Stage */}
      <div className="mx-auto max-w-[1380px] px-4 pb-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#14161d]">
          {/* 16:9 Cinema Backdrop Layer */}
          <div className="relative min-h-[380px] sm:min-h-[430px] lg:min-h-[470px]">
            {featured.backdropImage ? (
              <Image
                src={featured.backdropImage}
                alt={`${featured.title} featured backdrop`}
                fill
                priority
                sizes="(max-width: 1380px) 100vw, 1380px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            ) : (
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 75% 30%, ${featured.posterArt.glow}75 0%, ${featured.posterArt.bgFrom} 50%, #0d0f14 100%)`,
                }}
              />
            )}

            {/* Measured contrast scrims */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d0f14] via-[#0d0f14]/82 to-[#0d0f14]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f14] via-transparent to-black/35" />

            {/* Foreground Spotlight Content */}
            <div className="relative z-10 flex h-full min-h-[380px] flex-col justify-end p-6 sm:min-h-[430px] sm:p-10 lg:min-h-[470px] lg:max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-cyan-300 tabular-nums">
                <span className="font-semibold text-white">{featured.quality}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="text-amber-400">IMDb {featured.imdb.toFixed(1)}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>{featured.year}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>{featured.duration}</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span className="text-slate-300">{featured.genres.join(', ')}</span>
              </div>

              <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
                {featured.title}
              </h1>

              <p className="mt-3 line-clamp-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {featured.synopsis}
              </p>

              {/* Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectTitle(featured)}
                  className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all duration-150 hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Watch Now</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenTrailer(featured)}
                  className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Film className="h-4 w-4 text-cyan-400" />
                  <span>Trailer</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWatchlist(featured.id)}
                  className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.06] px-4 py-3 text-sm font-medium text-slate-200 backdrop-blur-sm transition-colors hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {isSaved ? (
                    <>
                      <Check className="h-4 w-4 text-cyan-400" />
                      <span>In Watchlist</span>
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-4 w-4" />
                      <span>Watchlist</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Spotlight Title Selector */}
            <div className="relative z-10 flex items-center gap-2 border-t border-white/[0.08] bg-black/55 px-6 py-3 backdrop-blur-sm lg:absolute lg:right-6 lg:bottom-6 lg:rounded-xl lg:border lg:px-3 lg:py-2">
              {HERO_SPOTLIGHTS.map((item, idx) => {
                const active = idx === spotlightIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSpotlightIndex(idx)}
                    className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-cyan-500 text-slate-950'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
