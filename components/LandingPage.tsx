'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Globe,
  Link2,
  Menu,
  MessageSquare,
  Play,
  Search,
  Send,
  Share2,
  X,
} from 'lucide-react';
import PosterArtwork from './PosterArtwork';
import { CATALOG } from '@/lib/catalog';
import { FAQ_ITEMS } from '@/lib/landing-data';
import { SITE_URL, genreToSlug } from '@/lib/site-config';
import heroApexHorizon from '@/src/assets/images/hero_apex_horizon_1796955084650.jpg';

const POPULAR_FEATURES = [
  {
    title: 'Free Entertainment Access',
    description:
      'Myflixer is known for offering a viewing experience without traditional monthly membership fees.',
  },
  {
    title: 'Simple Browsing',
    description:
      'Visitors can explore movie titles and television series without navigating complicated menus.',
  },
  {
    title: 'Diverse Movie Collection',
    description:
      'The platform is associated with various genres, international productions, independent films, and mainstream entertainment.',
  },
  {
    title: 'HD Video Options',
    description:
      'High-definition playback may be available depending on the title and streaming source.',
  },
  {
    title: 'Flexible Device Access',
    description:
      'Browser-based entertainment can be accessed from compatible computers, tablets, and mobile devices.',
  },
];

const MAIN_FEATURES = [
  {
    title: 'HD Viewing Experience',
    description: 'Video quality options may include standard and high-definition resolutions.',
  },
  {
    title: 'Extensive Entertainment Selection',
    description:
      'Explore different types of movies, from memorable classics to modern productions.',
  },
  {
    title: 'Convenient Access',
    description:
      'A browser-based interface reduces the need for additional software or complicated installations.',
  },
  {
    title: 'Multiple Genres',
    description:
      'Discover comedy, adventure, fantasy, romance, mystery, horror, and science fiction.',
  },
  {
    title: 'Content Discovery',
    description: 'Browse featured titles, popular releases, and television series.',
  },
  {
    title: 'Subtitle Availability',
    description:
      'Selected videos may offer subtitles for audiences who prefer different languages.',
  },
  {
    title: 'Mobile-Friendly Layout',
    description:
      'Compatible website designs allow users to browse entertainment on different screen sizes.',
  },
];

const GENRE_GUIDE = [
  {
    title: 'Action and Adventure',
    description:
      'Explore exciting stories featuring dramatic battles, thrilling journeys, and fast-paced adventures.',
  },
  {
    title: 'Romance and Drama',
    description:
      'Discover emotional narratives, heartfelt relationships, and memorable characters.',
  },
  {
    title: 'Horror and Mystery',
    description:
      'Enjoy supernatural stories, psychological suspense, and unexpected plot twists.',
  },
  {
    title: 'Comedy Movies',
    description:
      'Find humorous stories and entertaining films suitable for relaxing after a busy day.',
  },
  {
    title: 'Animation and Family Films',
    description:
      'Discover imaginative worlds, colorful characters, and family-oriented entertainment.',
  },
  {
    title: 'Science Fiction and Fantasy',
    description:
      'Explore futuristic technology, fictional universes, and extraordinary adventures.',
  },
  {
    title: 'Documentaries',
    description:
      'Learn about fascinating subjects through educational and real-life stories.',
  },
];

const ALTERNATIVES = [
  {
    name: 'Tubi',
    description:
      'An advertising-supported streaming service offering movies and television programs in supported regions.',
  },
  {
    name: 'Pluto TV',
    description:
      'Provides free entertainment through live channels and selected on-demand programming.',
  },
  {
    name: 'Plex',
    description:
      'Offers an entertainment discovery experience alongside free, advertising-supported content.',
  },
  {
    name: 'Netflix',
    description:
      'A subscription-based service featuring original productions, popular movies, and television series.',
  },
  {
    name: 'Amazon Prime Video',
    description:
      'Provides a selection of licensed movies, exclusive shows, and digital rentals.',
  },
  {
    name: 'Disney+',
    description:
      'Features animated favorites, family entertainment, blockbuster franchises, and original series.',
  },
];

export default function LandingPage() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const shareText = encodeURIComponent(
    'Discover great movies, exciting TV shows, and a world of entertainment on Myflixer.'
  );
  const shareUrl = encodeURIComponent(SITE_URL);

  const instantMatches = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    if (!trimmed) return [];
    return CATALOG.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.genres.some((g) => g.toLowerCase().includes(trimmed)) ||
        item.director.toLowerCase().includes(trimmed)
    ).slice(0, 5);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/home?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push('/home');
    }
  };

  const handleCopyShare = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(SITE_URL).catch(() => {});
    }
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2200);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0f1014] text-slate-100">
      {/* Top Bar (3-zone contract) */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#0f1014]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500 text-slate-950">
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            </span>
            <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white">
              My<span className="text-cyan-400">Flixer</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            <Link
              href="/home"
              className="shrink-0 whitespace-nowrap py-1 text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              Home
            </Link>
            <Link
              href="/movies"
              className="shrink-0 whitespace-nowrap py-1 text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              Movies
            </Link>
            <Link
              href="/tv-shows"
              className="shrink-0 whitespace-nowrap py-1 text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              TV Shows
            </Link>
            <Link
              href="/top-imdb"
              className="shrink-0 whitespace-nowrap py-1 text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              Top IMDb
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="/home"
              className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
            >
              <span>Visit Website</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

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

        {mobileMenuOpen && (
          <nav className="border-t border-white/[0.07] bg-[#14161d] px-4 py-3 md:hidden" aria-label="Mobile navigation">
            <div className="flex flex-col gap-1">
              <Link
                href="/home"
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                Home
              </Link>
              <Link
                href="/movies"
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                Movies
              </Link>
              <Link
                href="/tv-shows"
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                TV Shows
              </Link>
              <Link
                href="/top-imdb"
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                Top IMDb
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Gateway Hero Section */}
        <section className="relative overflow-hidden border-b border-white/[0.07] bg-[#0d0e13]">
          <div className="absolute inset-0">
            <Image
              src={heroApexHorizon}
              alt="Myflixer cinema backdrop"
              fill
              priority
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-cover object-center opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0f1014]/80 via-[#0f1014]/88 to-[#0f1014]" />
          </div>

          <div className="relative z-10 mx-auto max-w-[960px] px-4 py-16 text-center sm:px-6 sm:py-24">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500 text-slate-950 shadow-xl shadow-cyan-500/25">
              <Play className="ml-1 h-8 w-8 fill-current" />
            </div>

            <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Myflixer
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Discover great movies, exciting TV shows, and a world of entertainment.
            </p>

            {/* Quick Search */}
            <form onSubmit={handleSearchSubmit} className="mx-auto mt-8 max-w-2xl text-left">
              <div className="relative">
                <label htmlFor="landing-search" className="sr-only">
                  Search movies and TV shows
                </label>
                <div className="flex items-center overflow-hidden rounded-xl border border-white/15 bg-[#171920]/95 shadow-xl shadow-black/40 focus-within:border-cyan-400/70 focus-within:ring-2 focus-within:ring-cyan-500/20">
                  <Search className="ml-4 h-5 w-5 shrink-0 text-slate-400" />
                  <input
                    id="landing-search"
                    type="text"
                    value={searchQuery}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter keywords..."
                    className="h-12 w-full bg-transparent px-3.5 text-sm text-white placeholder-slate-400 focus:outline-none sm:text-base"
                  />
                  <button
                    type="submit"
                    className="flex h-12 shrink-0 items-center bg-cyan-500 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
                  >
                    Search
                  </button>
                </div>

                {searchFocused && searchQuery.trim().length > 0 && (
                  <div className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-xl border border-white/12 bg-[#171920] shadow-2xl shadow-black/80">
                    {instantMatches.length > 0 ? (
                      <div className="divide-y divide-white/[0.06]">
                        {instantMatches.map((match) => (
                          <Link
                            key={match.id}
                            href={`/watch/${match.slug}`}
                            className="flex items-center gap-3.5 px-4 py-2.5 text-left transition-colors hover:bg-white/[0.05]"
                          >
                            <div className="relative h-14 w-10 shrink-0 overflow-hidden rounded bg-[#101218]">
                              <PosterArtwork item={match} sizes="48px" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                                {match.title}
                              </p>
                              <p className="mt-0.5 truncate font-mono text-xs text-slate-400 tabular-nums">
                                {match.year} · {match.type === 'movie' ? match.duration : 'Series'} · IMDb {match.imdb.toFixed(1)}
                              </p>
                            </div>
                            <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" />
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="px-4 py-5 text-center text-sm text-slate-400">
                        Press Search to browse results for &ldquo;{searchQuery}&rdquo;.
                      </div>
                    )}
                  </div>
                )}
              </div>
            </form>

            {/* Share With Friends */}
            <div className="mt-7 flex flex-col items-center gap-3">
              <p className="text-xs font-medium text-slate-400">
                <span className="font-semibold text-slate-200">Share</span> With Friends
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <a
                  href={`https://t.me/share/url?url=${shareUrl}&text=${shareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-500/15 px-3.5 py-2 text-xs font-medium text-sky-300 transition-colors hover:bg-sky-500/25"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Telegram</span>
                </a>

                <a
                  href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-lg border border-slate-500/30 bg-slate-500/15 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-500/25"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Tweet</span>
                </a>

                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/15 px-3.5 py-2 text-xs font-medium text-blue-300 transition-colors hover:bg-blue-500/25"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>Share</span>
                </a>

                <a
                  href={`https://www.reddit.com/submit?url=${shareUrl}&title=${shareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-lg border border-orange-500/30 bg-orange-500/15 px-3.5 py-2 text-xs font-medium text-orange-300 transition-colors hover:bg-orange-500/25"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Reddit</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyShare}
                  className="flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-3.5 py-2 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-500/25"
                >
                  {copiedShare ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
                  <span>{copiedShare ? 'Link Copied' : 'ShareThis'}</span>
                </button>
              </div>
            </div>

            {/* Primary Visit Website CTA */}
            <div className="mt-8 flex justify-center">
              <Link
                href="/home"
                className="inline-flex items-center gap-2.5 rounded-xl bg-cyan-500 px-8 py-4 text-base font-bold text-slate-950 shadow-xl shadow-cyan-500/25 transition-all duration-150 hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300"
              >
                <span>Visit Website</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Editorial Guide Sections */}
        <div className="mx-auto max-w-[1040px] space-y-12 px-4 py-12 sm:px-6 lg:px-8">
          {/* Intro */}
          <article className="rounded-2xl border border-white/[0.08] bg-[#151821] p-6 sm:p-9">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-3xl">
              Myflixer – Watch Movies and TV Shows Online for Free
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              <p>
                Myflixer is a familiar name among viewers searching for free movies and television
                series on the internet. As digital entertainment becomes an essential part of
                everyday life, audiences increasingly look for convenient ways to discover films,
                explore new releases, and enjoy their favorite shows without expensive monthly
                subscriptions.
              </p>
              <p>
                Known for its straightforward browsing experience and diverse selection of
                entertainment, Myflixer attracts interest from fans of different genres. Whether you
                enjoy action-packed adventures, emotional dramas, lighthearted comedies, or
                suspenseful television series, the platform is associated with a broad range of
                viewing options.
              </p>
              <p className="font-medium text-cyan-400">
                Myflixer free movies and TV shows online
              </p>
            </div>
          </article>

          {/* What Makes Myflixer Popular */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#151821] p-6 sm:p-9">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
              What Makes Myflixer Popular Among Movie Fans?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              Online viewers have countless entertainment websites to choose from. Myflixer has
              attracted attention because of its focus on simplicity, accessibility, and
              subscription-free entertainment. Some of its commonly advertised features include:
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {POPULAR_FEATURES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/[0.07] bg-[#0f1014] p-4"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-cyan-300">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* What Is Myflixer */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#151821] p-6 sm:p-9">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
              What Is Myflixer?
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              <p>
                Myflixer is a name commonly associated with online movie and TV streaming websites
                that advertise access to entertainment without paid memberships. Its appeal comes
                from the idea of bringing different types of films and television programs together
                in a single, easy-to-navigate environment.
              </p>
              <p>
                Instead of browsing multiple entertainment catalogs, visitors may find movies
                organized by genre, popularity, or release date. This approach makes discovering
                interesting titles more convenient for casual viewers and dedicated movie enthusiasts
                alike.
              </p>
              <p>
                However, websites operating under the Myflixer name may not possess the necessary
                distribution licenses for all available content. Visitors should consider copyright
                restrictions, website authenticity, and online security before accessing any
                streaming service.
              </p>
            </div>
          </section>

          {/* Main Features */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#151821] p-6 sm:p-9">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
              Main Features of Myflixer
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              Myflixer is often associated with several features designed to make online
              entertainment easier to discover. Availability and performance may vary between
              websites using the same name.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {MAIN_FEATURES.map((feat) => (
                <li
                  key={feat.title}
                  className="rounded-xl border border-white/[0.07] bg-[#0f1014] p-4"
                >
                  <span className="font-semibold text-white">{feat.title}</span>
                  <span className="text-slate-400"> – </span>
                  <span className="text-sm text-slate-300">{feat.description}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Popular Genres */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#151821] p-6 sm:p-9">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
              Popular Movie and TV Show Genres on Myflixer
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              One reason people search for Myflixer is the variety of entertainment categories
              associated with the platform. From exciting action sequences to meaningful
              storytelling, different genres appeal to different viewing preferences.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {GENRE_GUIDE.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/[0.07] bg-[#0f1014] p-4"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Watching on Different Devices */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#151821] p-6 sm:p-9">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
              Watching Movies and TV Shows on Different Devices
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              <p>
                Modern streaming audiences value the freedom to enjoy entertainment on their
                preferred devices. Whether at home or while traveling, browser-based platforms such
                as those associated with Myflixer are designed to make content discovery accessible
                across different screen sizes.
              </p>
              <p>
                Playback quality depends on several factors, including internet connection speed,
                device compatibility, browser performance, and the reliability of the video
                provider. For a more consistent viewing experience, licensed streaming services
                generally offer dedicated applications and official device support.
              </p>
            </div>
          </section>

          {/* Best Alternatives */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#151821] p-6 sm:p-9">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
              Best Alternatives to Myflixer
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              People searching for Myflixer may also be interested in other movie and television
              streaming platforms. Licensed services provide a more reliable option for viewers who
              want to enjoy entertainment while supporting filmmakers and content creators.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {ALTERNATIVES.map((alt) => (
                <div
                  key={alt.name}
                  className="rounded-xl border border-white/[0.07] bg-[#0f1014] p-4"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-cyan-300">
                    {alt.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {alt.description}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-slate-400">
              The availability of these services and their entertainment catalogs may differ
              depending on your country or region.
            </p>
          </section>

          {/* FAQ Accordion */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#151821] p-6 sm:p-9">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
              Frequently Asked Questions About Myflixer
            </h2>
            <div className="mt-6 divide-y divide-white/[0.07]">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="py-3.5 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-1.5 text-left"
                    >
                      <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-white sm:text-base">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-cyan-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 pb-1 text-sm leading-relaxed text-slate-300">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Final Thoughts */}
          <section className="rounded-2xl border border-white/[0.08] bg-[#151821] p-6 sm:p-9">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
              Final Thoughts on Myflixer
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              <p>
                Myflixer remains a recognizable search term within the world of online
                entertainment. Its association with free movies, television series, HD viewing
                options, and straightforward navigation explains why many viewers are interested in
                the platform.
              </p>
              <p>
                From action movies and romantic dramas to animated adventures and documentaries,
                online streaming offers countless opportunities to discover entertaining stories.
                However, copyright compliance, personal privacy, and browsing security are important
                considerations when selecting a website.
              </p>
              <p>
                For audiences seeking a dependable entertainment experience, licensed free and
                subscription-based streaming platforms provide practical alternatives. Choosing
                authorized services helps ensure a safer viewing environment while supporting the
                people behind your favorite movies and TV shows.
              </p>
            </div>

            <div className="mt-7 flex justify-center sm:justify-start">
              <Link
                href="/home"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
              >
                <span>Visit Website</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.07] bg-[#0b0c10] py-12">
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
                MyFlixer (myflixere.com) is a fast cinema discovery and streaming index offering
                instant search, curated HD releases, multi-server playback controls, and personal
                watchlists.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 text-xs">
              <div>
                <h3 className="font-semibold text-white">Browse</h3>
                <ul className="mt-3 space-y-2 text-slate-400">
                  <li>
                    <Link href="/home" className="hover:text-cyan-400">
                      Home Catalog
                    </Link>
                  </li>
                  <li>
                    <Link href="/movies" className="hover:text-cyan-400">
                      Movies
                    </Link>
                  </li>
                  <li>
                    <Link href="/tv-shows" className="hover:text-cyan-400">
                      TV Shows
                    </Link>
                  </li>
                  <li>
                    <Link href="/top-imdb" className="hover:text-cyan-400">
                      Top IMDb
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-white">Top Genres</h3>
                <ul className="mt-3 space-y-2 text-slate-400">
                  {['Action', 'Sci-Fi', 'Thriller', 'Crime'].map((genre) => (
                    <li key={genre}>
                      <Link
                        href={`/genre/${genreToSlug(genre)}`}
                        className="hover:text-cyan-400"
                      >
                        {genre}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="text-xs leading-relaxed text-slate-500 md:text-right">
              <p>
                All video streams in this showcase use open-source sample media for interactive
                player demonstration.
              </p>
              <p className="mt-3 text-slate-400">
                © {new Date().getFullYear()} MyFlixer · myflixere.com
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
