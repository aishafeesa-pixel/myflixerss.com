'use client';

import { RotateCcw } from 'lucide-react';
import { ALL_COUNTRIES, ALL_GENRES, ALL_YEARS } from '@/lib/catalog';

export interface FilterState {
  type: 'all' | 'movie' | 'tv';
  genre: string;
  year: string;
  country: string;
  quality: string;
  sort: 'trending' | 'latest' | 'imdb' | 'year';
}

interface FilterToolbarProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  resultCount: number;
}

export default function FilterToolbar({
  filters,
  onChange,
  onReset,
  resultCount,
}: FilterToolbarProps) {
  const hasActiveFilters =
    filters.type !== 'all' ||
    filters.genre !== 'all' ||
    filters.year !== 'all' ||
    filters.country !== 'all' ||
    filters.quality !== 'all' ||
    filters.sort !== 'trending';

  return (
    <section className="mx-auto max-w-[1380px] px-4 pt-6 sm:px-6 lg:px-8" aria-label="Catalog filters">
      <div className="rounded-xl border border-white/[0.08] bg-[#151821] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
              Filter Library
            </h2>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {resultCount} {resultCount === 1 ? 'title' : 'titles'}
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="flex items-center gap-1.5 rounded-md border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {/* Type */}
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-400">
            <span>Type</span>
            <select
              value={filters.type}
              onChange={(e) =>
                onChange({ ...filters, type: e.target.value as FilterState['type'] })
              }
              className="h-10 rounded-lg border border-white/10 bg-[#0f1014] px-3 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            >
              <option value="all">All Types</option>
              <option value="movie">Movies</option>
              <option value="tv">TV Shows</option>
            </select>
          </label>

          {/* Genre */}
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-400">
            <span>Genre</span>
            <select
              value={filters.genre}
              onChange={(e) => onChange({ ...filters, genre: e.target.value })}
              className="h-10 rounded-lg border border-white/10 bg-[#0f1014] px-3 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            >
              <option value="all">All Genres</option>
              {ALL_GENRES.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </label>

          {/* Release Year */}
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-400">
            <span>Released</span>
            <select
              value={filters.year}
              onChange={(e) => onChange({ ...filters, year: e.target.value })}
              className="h-10 rounded-lg border border-white/10 bg-[#0f1014] px-3 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            >
              <option value="all">All Years</option>
              {ALL_YEARS.map((yr) => (
                <option key={yr} value={String(yr)}>
                  {yr}
                </option>
              ))}
            </select>
          </label>

          {/* Country */}
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-400">
            <span>Country</span>
            <select
              value={filters.country}
              onChange={(e) => onChange({ ...filters, country: e.target.value })}
              className="h-10 rounded-lg border border-white/10 bg-[#0f1014] px-3 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            >
              <option value="all">All Countries</option>
              {ALL_COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          {/* Quality */}
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-400">
            <span>Quality</span>
            <select
              value={filters.quality}
              onChange={(e) => onChange({ ...filters, quality: e.target.value })}
              className="h-10 rounded-lg border border-white/10 bg-[#0f1014] px-3 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            >
              <option value="all">All Qualities</option>
              <option value="4K">4K Ultra HD</option>
              <option value="HD">HD 1080p</option>
              <option value="CAM">CAM</option>
            </select>
          </label>

          {/* Sort */}
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-400">
            <span>Sort By</span>
            <select
              value={filters.sort}
              onChange={(e) =>
                onChange({ ...filters, sort: e.target.value as FilterState['sort'] })
              }
              className="h-10 rounded-lg border border-white/10 bg-[#0f1014] px-3 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
            >
              <option value="trending">Most Popular</option>
              <option value="latest">Latest Added</option>
              <option value="imdb">Highest IMDb</option>
              <option value="year">Newest Release</option>
            </select>
          </label>
        </div>
      </div>
    </section>
  );
}
