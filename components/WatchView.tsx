'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Captions,
  Check,
  ChevronRight,
  Lightbulb,
  Maximize,
  Pause,
  Play,
  Server,
  Share2,
  SkipForward,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import PosterArtwork from './PosterArtwork';
import MediaCard from './MediaCard';
import { CATALOG, STREAM_SERVERS, type MediaItem } from '@/lib/catalog';

interface WatchViewProps {
  item: MediaItem;
  onBack: () => void;
  onSelectTitle: (item: MediaItem) => void;
  onSelectGenre: (genre: string) => void;
  watchlistIds: string[];
  onToggleWatchlist: (id: string) => void;
  onUpdateProgress: (id: string, percent: number, season?: number, episode?: number) => void;
  initialSeason?: number;
  initialEpisode?: number;
  userRating?: number;
  onRateTitle: (id: string, stars: number) => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (hrs > 0) {
    return `${hrs}:${String(remMins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(remMins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function WatchView({
  item,
  onBack,
  onSelectTitle,
  onSelectGenre,
  watchlistIds,
  onToggleWatchlist,
  onUpdateProgress,
  initialSeason = 1,
  initialEpisode = 1,
  userRating = 0,
  onRateTitle,
}: WatchViewProps) {
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [activeServer, setActiveServer] = useState<'VidCloud' | 'UpCloud' | 'MegaCloud' | 'StreamTape'>('VidCloud');
  const [seasonNum, setSeasonNum] = useState(initialSeason);
  const [episodeNum, setEpisodeNum] = useState(initialEpisode);
  const [lightsOff, setLightsOff] = useState(false);
  const [subtitlesOn, setSubtitlesOn] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);

  // Player state
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(item.durationMinutes * 60);
  const [videoFallbackMode, setVideoFallbackMode] = useState(false);

  const resetPlaybackTrack = () => {
    setCurrentTime(0);
    setVideoFallbackMode(false);
    setDuration(item.durationMinutes * 60);
  };

  const activeStream = useMemo(() => {
    return item.videoStreams.find((s) => s.server === activeServer) || item.videoStreams[0];
  }, [item.videoStreams, activeServer]);

  const currentSeason = useMemo(() => {
    if (!item.seasons || item.seasons.length === 0) return null;
    return item.seasons.find((s) => s.seasonNumber === seasonNum) || item.seasons[0];
  }, [item.seasons, seasonNum]);

  const currentEpisode = useMemo(() => {
    if (!currentSeason) return null;
    return currentSeason.episodes.find((e) => e.number === episodeNum) || currentSeason.episodes[0];
  }, [currentSeason, episodeNum]);

  // Simulated timer when fallback mode is active (if external sample CDN is blocked)
  useEffect(() => {
    if (!videoFallbackMode || !isPlaying) return;
    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + playbackRate;
        if (next >= duration) {
          setIsPlaying(false);
          return duration;
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [videoFallbackMode, isPlaying, playbackRate, duration]);

  // Persist watch progress every few seconds while playing
  useEffect(() => {
    if (!hasStarted || duration <= 0) return;
    const pct = Math.round((currentTime / duration) * 100);
    if (pct > 0) {
      onUpdateProgress(
        item.id,
        pct,
        item.type === 'tv' ? seasonNum : undefined,
        item.type === 'tv' ? episodeNum : undefined
      );
    }
  }, [hasStarted, currentTime, duration, item.id, item.type, seasonNum, episodeNum, onUpdateProgress]);

  const startPlayback = () => {
    setHasStarted(true);
    setIsPlaying(true);
    onUpdateProgress(
      item.id,
      Math.max(4, Math.round((currentTime / Math.max(duration, 1)) * 100)),
      item.type === 'tv' ? seasonNum : undefined,
      item.type === 'tv' ? episodeNum : undefined
    );
    if (videoRef.current && !videoFallbackMode) {
      videoRef.current.play().catch(() => {
        setVideoFallbackMode(true);
      });
    }
  };

  const togglePlayPause = () => {
    if (!hasStarted) {
      startPlayback();
      return;
    }
    if (videoFallbackMode) {
      setIsPlaying((p) => !p);
      return;
    }
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => setVideoFallbackMode(true));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (nextSec: number) => {
    setCurrentTime(nextSec);
    if (videoRef.current && !videoFallbackMode) {
      videoRef.current.currentTime = nextSec;
    }
  };

  const handleRateCycle = () => {
    const rates = [1, 1.25, 1.5, 0.75];
    const next = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
    setPlaybackRate(next);
    if (videoRef.current) {
      videoRef.current.playbackRate = next;
    }
  };

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (videoRef.current) {
      videoRef.current.muted = next;
    }
  };

  const handleFullscreen = () => {
    const el = playerContainerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  const handleNextEpisode = () => {
    if (!currentSeason) return;
    const nextEp = currentSeason.episodes.find((e) => e.number === episodeNum + 1);
    if (nextEp) {
      setEpisodeNum(nextEp.number);
      setHasStarted(true);
      setIsPlaying(true);
      return;
    }
    const nextSeason = item.seasons?.find((s) => s.seasonNumber === seasonNum + 1);
    if (nextSeason && nextSeason.episodes[0]) {
      setSeasonNum(nextSeason.seasonNumber);
      setEpisodeNum(nextSeason.episodes[0].number);
      setHasStarted(true);
      setIsPlaying(true);
    }
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const relatedTitles = useMemo(() => {
    return CATALOG.filter((other) => other.id !== item.id)
      .map((other) => ({
        item: other,
        overlap: other.genres.filter((g) => item.genres.includes(g)).length,
      }))
      .sort((a, b) => b.overlap - a.overlap || b.item.imdb - a.item.imdb)
      .slice(0, 6)
      .map((entry) => entry.item);
  }, [item]);

  const inWatchlist = watchlistIds.includes(item.id);
  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="relative pb-16">
      {/* Cinema Lights-Off Dimming Backdrop */}
      {lightsOff && (
        <div
          onClick={() => setLightsOff(false)}
          className="fixed inset-0 z-30 bg-black/92 transition-opacity"
          aria-hidden="true"
        />
      )}

      <div className="mx-auto max-w-[1380px] px-4 pt-6 sm:px-6 lg:px-8">
        {/* Breadcrumb & Back */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <nav className="flex items-center gap-2 text-xs text-slate-400" aria-label="Breadcrumb">
            <button
              type="button"
              onClick={onBack}
              className="hover:text-cyan-400 transition-colors"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
            <span>{item.type === 'movie' ? 'Movies' : 'TV Shows'}</span>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
            <span className="font-medium text-slate-200">{item.title}</span>
          </nav>

          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#171920] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Browse</span>
          </button>
        </div>

        {/* Theater Player Container */}
        <div
          ref={playerContainerRef}
          className={`relative overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl ${
            lightsOff ? 'z-40 ring-1 ring-cyan-500/30' : ''
          }`}
        >
          <div className="relative aspect-video w-full bg-[#07080b]">
            {!hasStarted ? (
              <div className="relative flex h-full w-full items-center justify-center">
                {item.backdropImage ? (
                  <Image
                    src={item.backdropImage}
                    alt={`${item.title} player cover`}
                    fill
                    sizes="(max-width: 1380px) 100vw, 1380px"
                    referrerPolicy="no-referrer"
                    className="object-cover opacity-55"
                  />
                ) : (
                  <div
                    className="absolute inset-0 opacity-85"
                    style={{
                      background: `radial-gradient(circle at 50% 35%, ${item.posterArt.glow}66 0%, ${item.posterArt.bgFrom} 55%, #07080b 100%)`,
                    }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/50" />

                <div className="relative z-10 flex flex-col items-center px-6 text-center">
                  <button
                    type="button"
                    onClick={startPlayback}
                    aria-label={`Play ${item.title}`}
                    className="group flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500 text-slate-950 shadow-xl shadow-cyan-500/30 transition-transform duration-200 hover:scale-105 hover:bg-cyan-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300"
                  >
                    <Play className="ml-1 h-9 w-9 fill-current" />
                  </button>
                  <p className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                    {item.title}
                    {currentEpisode ? ` — S${seasonNum} E${currentEpisode.number}: ${currentEpisode.title}` : ''}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-300">
                    Server: {activeServer} · {item.quality} Stream Ready
                  </p>
                </div>
              </div>
            ) : (
              <>
                {!videoFallbackMode ? (
                  <video
                    ref={videoRef}
                    key={`${activeStream.url}-${seasonNum}-${episodeNum}`}
                    src={activeStream.url}
                    autoPlay
                    playsInline
                    muted={isMuted}
                    onClick={togglePlayPause}
                    onLoadedMetadata={(e) => {
                      const vid = e.currentTarget;
                      if (vid.duration && Number.isFinite(vid.duration)) {
                        setDuration(vid.duration);
                      }
                      vid.playbackRate = playbackRate;
                    }}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onError={() => {
                      setVideoFallbackMode(true);
                      setIsPlaying(true);
                    }}
                    className="h-full w-full cursor-pointer object-contain bg-black"
                  />
                ) : (
                  <div
                    onClick={togglePlayPause}
                    className="relative flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden select-none"
                    style={{
                      background: `radial-gradient(circle at 50% 45%, ${item.posterArt.glow}55 0%, #090b10 70%)`,
                    }}
                  >
                    <div className="z-10 flex flex-col items-center px-6 text-center">
                      <p className="font-mono text-xs tracking-[0.2em] text-cyan-400 uppercase">
                        {activeServer} · {item.quality} Stream
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                        {item.title}
                        {currentEpisode ? ` · S${seasonNum} E${currentEpisode.number}` : ''}
                      </h3>
                      <p className="mt-2 max-w-md text-sm text-slate-300">
                        {currentEpisode ? currentEpisode.overview : item.tagline}
                      </p>
                    </div>
                  </div>
                )}

                {/* Closed Captions Overlay */}
                {subtitlesOn && isPlaying && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-16 flex justify-center px-4">
                    <span className="rounded bg-black/75 px-3 py-1 text-center text-xs text-white sm:text-sm">
                      {currentEpisode
                        ? `[${currentEpisode.title}] — Audio playing on ${activeServer} (${item.quality})`
                        : `${item.title} — ${item.tagline}`}
                    </span>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Custom Player Control Bar */}
          <div className="border-t border-white/[0.08] bg-[#12141b] px-4 py-3">
            {/* Seek Bar */}
            <div className="mb-2.5 flex items-center gap-3">
              <span className="w-12 font-mono text-[11px] text-slate-400 tabular-nums">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                aria-label="Seek video timeline"
                min={0}
                max={Math.max(duration, 1)}
                value={Math.min(currentTime, duration)}
                onChange={(e) => handleSeek(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-cyan-400"
                style={{
                  background: `linear-gradient(to right, #22d3ee ${progressPercent}%, rgba(255,255,255,0.15) ${progressPercent}%)`,
                }}
              />
              <span className="w-12 text-right font-mono text-[11px] text-slate-400 tabular-nums">
                {formatTime(duration)}
              </span>
            </div>

            {/* Playback Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlayPause}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500 text-slate-950 transition-colors hover:bg-cyan-400"
                >
                  {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
                </button>

                {item.type === 'tv' && (
                  <button
                    type="button"
                    onClick={handleNextEpisode}
                    className="flex h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs font-medium text-slate-200 hover:bg-white/5"
                  >
                    <SkipForward className="h-3.5 w-3.5" />
                    <span>Next Ep</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-200 hover:bg-white/5"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>

                <button
                  type="button"
                  onClick={handleRateCycle}
                  className="h-9 rounded-lg border border-white/10 px-2.5 font-mono text-xs text-slate-200 hover:bg-white/5 tabular-nums"
                >
                  {playbackRate}x
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSubtitlesOn((s) => !s)}
                  className={`flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors ${
                    subtitlesOn
                      ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-300'
                      : 'border-white/10 text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <Captions className="h-3.5 w-3.5" />
                  <span>CC</span>
                </button>

                <button
                  type="button"
                  onClick={() => setLightsOff((l) => !l)}
                  className={`flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors ${
                    lightsOff
                      ? 'border-amber-400/60 bg-amber-500/15 text-amber-300'
                      : 'border-white/10 text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{lightsOff ? 'Lights On' : 'Lights Off'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleFullscreen}
                  aria-label="Toggle fullscreen"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-200 hover:bg-white/5"
                >
                  <Maximize className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Multi-Server Switcher Bar */}
        <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#151821] p-4 sm:p-5">
          <p className="text-center text-xs text-slate-400">
            If current server doesn&apos;t work please try other servers below:
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
            {STREAM_SERVERS.map((server) => {
              const active = activeServer === server;
              return (
                <button
                  key={server}
                  type="button"
                  onClick={() => {
                    setActiveServer(server);
                    resetPlaybackTrack();
                    setHasStarted(true);
                    setIsPlaying(true);
                  }}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-cyan-500 text-slate-950 shadow-sm shadow-cyan-500/20'
                      : 'border border-white/10 bg-[#0f1014] text-slate-300 hover:border-cyan-400/40 hover:text-white'
                  }`}
                >
                  <Server className="h-3.5 w-3.5" />
                  <span>{server}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TV Series Season & Episode Selector */}
        {item.type === 'tv' && item.seasons && currentSeason && (
          <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#151821] p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
              <div className="flex items-center gap-3">
                <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                  Episodes
                </h2>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  Season {seasonNum} · {currentSeason.episodes.length} Episodes
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {item.seasons.map((s) => (
                  <button
                    key={s.seasonNumber}
                    type="button"
                    onClick={() => {
                      setSeasonNum(s.seasonNumber);
                      setEpisodeNum(1);
                      resetPlaybackTrack();
                    }}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      s.seasonNumber === seasonNum
                        ? 'bg-cyan-500 text-slate-950'
                        : 'border border-white/10 bg-[#0f1014] text-slate-300 hover:text-white'
                    }`}
                  >
                    Season {s.seasonNumber}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {currentSeason.episodes.map((ep) => {
                const isSelected = ep.number === episodeNum;
                return (
                  <button
                    key={ep.number}
                    type="button"
                    onClick={() => {
                      setEpisodeNum(ep.number);
                      resetPlaybackTrack();
                      setHasStarted(true);
                      setIsPlaying(true);
                    }}
                    className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors ${
                      isSelected
                        ? 'border-cyan-400/70 bg-cyan-500/15 text-white'
                        : 'border-white/[0.07] bg-[#0f1014] text-slate-300 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-medium text-cyan-400 tabular-nums">
                        EP {ep.number}
                      </p>
                      <p className="mt-0.5 truncate text-sm font-medium">{ep.title}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-slate-400 tabular-nums">
                      {ep.duration}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Title Info & Metadata Section */}
        <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#151821] p-5 sm:p-7">
          <div className="flex flex-col gap-6 md:flex-row md:gap-8">
            <div className="mx-auto w-44 shrink-0 sm:w-52 md:mx-0">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#0f1014] ring-1 ring-white/10">
                <PosterArtwork item={item} sizes="220px" />
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {item.title}
                  </h1>
                  <p className="mt-1 text-sm text-slate-400">{item.tagline}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onToggleWatchlist(item.id)}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                      inWatchlist
                        ? 'bg-cyan-500 text-slate-950'
                        : 'border border-white/15 bg-[#0f1014] text-slate-200 hover:border-cyan-400/50'
                    }`}
                  >
                    {inWatchlist ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                    <span>{inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="flex items-center gap-2 rounded-lg border border-white/15 bg-[#0f1014] px-4 py-2 text-xs font-medium text-slate-200 hover:border-white/30"
                  >
                    {copiedLink ? <Check className="h-4 w-4 text-cyan-400" /> : <Share2 className="h-4 w-4" />}
                    <span>{copiedLink ? 'Copied' : 'Share'}</span>
                  </button>
                </div>
              </div>

              {/* Clean unboxed metadata bar */}
              <div className="mt-4 flex flex-wrap items-center gap-2.5 font-mono text-xs text-slate-300 tabular-nums">
                <span className="font-semibold text-white">{item.quality}</span>
                <span className="text-slate-600">·</span>
                <span className="text-amber-400">IMDb {item.imdb.toFixed(1)}</span>
                <span className="text-slate-600">·</span>
                <span>{item.duration}</span>
                <span className="text-slate-600">·</span>
                <span>{item.year}</span>
              </div>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {item.synopsis}
              </p>

              {/* Details Grid */}
              <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-white/[0.07] pt-5 text-sm sm:grid-cols-2">
                <div className="flex gap-2">
                  <dt className="w-24 shrink-0 text-slate-400">Released:</dt>
                  <dd className="text-slate-200">{item.released}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-24 shrink-0 text-slate-400">Country:</dt>
                  <dd className="text-slate-200">{item.country}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-24 shrink-0 text-slate-400">Director:</dt>
                  <dd className="text-slate-200">{item.director}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-24 shrink-0 text-slate-400">Genre:</dt>
                  <dd className="flex flex-wrap gap-1.5 text-cyan-400">
                    {item.genres.map((g, i) => (
                      <span key={g} className="inline-flex items-center">
                        <button
                          type="button"
                          onClick={() => onSelectGenre(g)}
                          className="hover:underline"
                        >
                          {g}
                        </button>
                        {i < item.genres.length - 1 && <span className="text-slate-500">,</span>}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="flex gap-2 sm:col-span-2">
                  <dt className="w-24 shrink-0 text-slate-400">Cast:</dt>
                  <dd className="text-slate-200">{item.cast.join(', ')}</dd>
                </div>
              </dl>

              {/* User Rating Bar */}
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-4">
                <span className="text-xs font-medium text-slate-400">Rate this title:</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => onRateTitle(item.id, star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-1 text-slate-500 transition-colors hover:text-amber-400"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          star <= userRating ? 'fill-amber-400 text-amber-400' : ''
                        }`}
                      />
                    </button>
                  ))}
                </div>
                {userRating > 0 && (
                  <span className="font-mono text-xs text-amber-400 tabular-nums">
                    Your rating: {userRating}/5
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* You May Also Like */}
        <section className="mt-10" aria-labelledby="related-heading">
          <h2
            id="related-heading"
            className="mb-5 font-[family-name:var(--font-display)] text-xl font-bold text-white"
          >
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {relatedTitles.map((rel) => (
              <MediaCard
                key={rel.id}
                item={rel}
                onSelect={onSelectTitle}
                inWatchlist={watchlistIds.includes(rel.id)}
                onToggleWatchlist={onToggleWatchlist}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
