'use client';

import { useEffect } from 'react';
import { Play, X } from 'lucide-react';
import type { MediaItem } from '@/lib/catalog';

interface TrailerModalProps {
  item: MediaItem | null;
  onClose: () => void;
  onWatchFull: (item: MediaItem) => void;
}

export default function TrailerModal({ item, onClose, onWatchFull }: TrailerModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} trailer`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/12 bg-[#14161d] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
              {item.title} — Official Preview
            </h3>
            <p className="font-mono text-xs text-slate-400 tabular-nums">
              {item.year} · {item.genres.join(', ')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trailer"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <video
            src={item.videoStreams[0]?.url}
            controls
            autoPlay
            playsInline
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] px-5 py-3.5">
          <p className="line-clamp-1 text-xs text-slate-400">{item.tagline}</p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onWatchFull(item);
            }}
            className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Watch Full Title</span>
          </button>
        </div>
      </div>
    </div>
  );
}
