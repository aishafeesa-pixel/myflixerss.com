'use client';

import { Play } from 'lucide-react';
import { genreToSlug } from '@/lib/site-config';
import type { NavSection } from './TopNav';

interface FooterProps {
  onSelectNav: (nav: NavSection) => void;
  onSelectGenre: (genre: string) => void;
}

export default function Footer({ onSelectNav, onSelectGenre }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-white/[0.07] bg-[#0b0c10] py-12">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500 text-slate-950">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              </span>
              <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white">
                My<span className="text-cyan-400">Flixer</span>
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
              MyFlixer (myflixere.com) is a fast cinema discovery and streaming index offering instant
              search, curated HD releases, multi-server playback controls, and personal watchlists.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 text-xs">
            <div>
              <h3 className="font-semibold text-white">Browse</h3>
              <ul className="mt-3 space-y-2 text-slate-400">
                <li>
                  <a
                    href="/movies"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectNav('movies');
                    }}
                    className="hover:text-cyan-400"
                  >
                    Movies
                  </a>
                </li>
                <li>
                  <a
                    href="/tv-shows"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectNav('tv');
                    }}
                    className="hover:text-cyan-400"
                  >
                    TV Shows
                  </a>
                </li>
                <li>
                  <a
                    href="/top-imdb"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectNav('top-imdb');
                    }}
                    className="hover:text-cyan-400"
                  >
                    Top IMDb
                  </a>
                </li>
                <li>
                  <button type="button" onClick={() => onSelectNav('watchlist')} className="hover:text-cyan-400">
                    My Watchlist
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white">Top Genres</h3>
              <ul className="mt-3 space-y-2 text-slate-400">
                {['Action', 'Sci-Fi', 'Thriller', 'Crime'].map((genre) => (
                  <li key={genre}>
                    <a
                      href={`/genre/${genreToSlug(genre)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectGenre(genre);
                      }}
                      className="hover:text-cyan-400"
                    >
                      {genre}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="text-xs leading-relaxed text-slate-500 md:text-right">
            <p>
              All video streams in this showcase use open-source sample media for interactive player
              demonstration.
            </p>
            <p className="mt-3 text-slate-400">
              © {new Date().getFullYear()} MyFlixer · myflixere.com
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
