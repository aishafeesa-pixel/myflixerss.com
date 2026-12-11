'use client';

import { Bookmark, Check, Play } from 'lucide-react';
import PosterArtwork from './PosterArtwork';
import type { MediaItem } from '@/lib/catalog';

interface MediaCardProps {
  item: MediaItem;
  onSelect: (item: MediaItem) => void;
  inWatchlist: boolean;
  onToggleWatchlist: (id: string) => void;
  progressPercent?: number;
  priority?: boolean;
}

export default function MediaCard({
  item,
  onSelect,
  inWatchlist,
  onToggleWatchlist,
  progressPercent,
  priority = false,
}: MediaCardProps) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#171920] ring-1 ring-white/[0.07] transition-all duration-200 group-hover:ring-cyan-400/50">
        <button
          type="button"
          onClick={() => onSelect(item)}
          aria-label={`Watch ${item.title}`}
          className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <PosterArtwork item={item} priority={priority} />

          {/* Subtle top-right quality marker */}
          <span className="pointer-events-none absolute top-2.5 right-2.5 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-white backdrop-blur-sm">
            {item.quality}
          </span>

          {/* TV series episode marker on bottom-left of poster */}
          {item.type === 'tv' && item.latestSeason && item.latestEpisode && (
            <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[10px] font-medium text-cyan-300 backdrop-blur-sm tabular-nums">
              SS {item.latestSeason} · EP {item.latestEpisode}
            </span>
          )}

          {/* Hover play scrim */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30 transition-transform duration-200 group-hover:scale-105">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </div>

          {/* Continue watching progress bar */}
          {typeof progressPercent === 'number' && progressPercent > 0 && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-white/15">
              <div
                className="h-full bg-cyan-400"
                style={{ width: `${Math.min(100, Math.max(6, progressPercent))}%` }}
              />
            </div>
          )}
        </button>

        {/* Quick watchlist toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWatchlist(item.id);
          }}
          aria-label={inWatchlist ? `Remove ${item.title} from watchlist` : `Add ${item.title} to watchlist`}
          title={inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
          className={`absolute top-2.5 left-2.5 flex h-8 w-8 items-center justify-center rounded-md backdrop-blur-sm transition-all duration-150 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
            inWatchlist
              ? 'bg-cyan-500 text-slate-950 opacity-100'
              : 'bg-black/70 text-slate-200 opacity-0 hover:bg-black/90 group-hover:opacity-100'
          }`}
        >
          {inWatchlist ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
        </button>
      </div>

      {/* Card Title & unboxed metadata (no pill sandwich) */}
      <div className="mt-2.5 flex flex-col gap-0.5 px-0.5">
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="truncate text-left font-[family-name:var(--font-display)] text-[14px] font-semibold text-slate-100 transition-colors hover:text-cyan-400 focus-visible:outline-none focus-visible:text-cyan-400"
        >
          {item.title}
        </button>
        <div className="flex items-center gap-1.5 truncate font-mono text-[12px] text-slate-400 tabular-nums">
          <span>{item.year}</span>
          <span aria-hidden="true">·</span>
          <span>{item.type === 'movie' ? `${item.durationMinutes}m` : 'Series'}</span>
          <span aria-hidden="true">·</span>
          <span className="text-amber-400/90">IMDb {item.imdb.toFixed(1)}</span>
        </div>
      </div>
    </article>
  );
}
