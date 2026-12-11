'use client';

import { useState } from 'react';
import { Menu, Play, SlidersHorizontal, X } from 'lucide-react';

export type NavSection = 'home' | 'movies' | 'tv' | 'top-imdb' | 'watchlist';

interface TopNavProps {
  activeNav: NavSection;
  onSelectNav: (nav: NavSection) => void;
  onToggleFilter: () => void;
  watchlistCount: number;
}

export default function TopNav({
  activeNav,
  onSelectNav,
  onToggleFilter,
  watchlistCount,
}: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavSection; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'movies', label: 'Movies' },
    { id: 'tv', label: 'TV Shows' },
    { id: 'top-imdb', label: 'Top IMDb' },
    { id: 'watchlist', label: watchlistCount > 0 ? `Watchlist (${watchlistCount})` : 'Watchlist' },
  ];

  const handleNavClick = (id: NavSection) => {
    onSelectNav(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#0f1014]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500 text-slate-950">
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </span>
          <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white">
            My<span className="text-cyan-400">Flixerz</span>
          </span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:text-cyan-400 ${
                  isActive
                    ? 'border-cyan-400 text-white'
                    : 'border-transparent text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onToggleFilter}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filter</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-200 hover:bg-white/5 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav className="border-t border-white/[0.07] bg-[#14161d] px-4 py-3 md:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                  activeNav === item.id
                    ? 'bg-cyan-500/15 text-cyan-300'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
