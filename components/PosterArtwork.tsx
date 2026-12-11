'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { MediaItem } from '@/lib/catalog';

interface PosterArtworkProps {
  item: MediaItem;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

function MotifVector({ item }: { item: MediaItem }) {
  const { accent, glow, motif } = item.posterArt;

  switch (motif) {
    case 'radar':
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="150" cy="175" r="115" fill="none" stroke={accent} strokeOpacity="0.16" strokeWidth="1" />
          <circle cx="150" cy="175" r="78" fill="none" stroke={accent} strokeOpacity="0.26" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="150" cy="175" r="42" fill={glow} fillOpacity="0.22" stroke={accent} strokeOpacity="0.5" strokeWidth="1.2" />
          <line x1="150" y1="35" x2="150" y2="315" stroke={accent} strokeOpacity="0.16" strokeWidth="1" />
          <line x1="25" y1="175" x2="275" y2="175" stroke={accent} strokeOpacity="0.16" strokeWidth="1" />
          <path d="M150 175 L235 110 A108 108 0 0 1 255 175 Z" fill={accent} fillOpacity="0.14" />
          <circle cx="195" cy="138" r="4" fill={accent} />
        </svg>
      );
    case 'horizon':
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="150" cy="160" r="68" fill={accent} fillOpacity="0.24" />
          <circle cx="150" cy="160" r="46" fill={accent} fillOpacity="0.45" />
          <rect x="0" y="190" width="300" height="210" fill="url(#horizonGrad)" />
          <line x1="28" y1="190" x2="272" y2="190" stroke={accent} strokeOpacity="0.7" strokeWidth="1.5" />
          <line x1="70" y1="212" x2="230" y2="212" stroke={accent} strokeOpacity="0.3" strokeWidth="1" />
          <line x1="100" y1="230" x2="200" y2="230" stroke={accent} strokeOpacity="0.2" strokeWidth="1" />
          <defs>
            <linearGradient id="horizonGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={glow} stopOpacity="0.35" />
              <stop offset="100%" stopColor="#07090d" stopOpacity="0.95" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <polygon points="150,62 246,238 54,238" fill={glow} fillOpacity="0.22" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
          <polygon points="150,96 218,220 82,220" fill="none" stroke={accent} strokeOpacity="0.28" strokeWidth="1" />
          <line x1="0" y1="185" x2="112" y2="150" stroke="#e2e8f0" strokeOpacity="0.4" strokeWidth="1.5" />
          <line x1="188" y1="150" x2="300" y2="122" stroke={accent} strokeOpacity="0.65" strokeWidth="2" />
          <line x1="192" y1="162" x2="300" y2="168" stroke={accent} strokeOpacity="0.35" strokeWidth="1.5" />
        </svg>
      );
    case 'desert':
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="205" cy="112" r="36" fill={accent} fillOpacity="0.45" />
          <path d="M0 240 Q90 190 185 225 T300 205 L300 400 L0 400 Z" fill={glow} fillOpacity="0.45" />
          <path d="M0 278 Q120 232 230 268 T300 255 L300 400 L0 400 Z" fill="#090a0d" fillOpacity="0.88" />
          <line x1="120" y1="220" x2="120" y2="255" stroke={accent} strokeOpacity="0.7" strokeWidth="2" />
        </svg>
      );
    case 'forest':
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="150" cy="128" r="52" fill={accent} fillOpacity="0.26" />
          <path d="M25 290 L65 170 L105 290 Z" fill="#090d12" fillOpacity="0.8" />
          <path d="M85 290 L132 145 L180 290 Z" fill="#0b1016" fillOpacity="0.92" />
          <path d="M160 290 L212 162 L265 290 Z" fill="#090d12" fillOpacity="0.86" />
          <circle cx="150" cy="128" r="4" fill={accent} />
        </svg>
      );
    case 'ocean':
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M0 195 Q75 175 150 195 T300 195 L300 400 L0 400 Z" fill={glow} fillOpacity="0.34" />
          <path d="M0 225 Q75 208 150 225 T300 225 L300 400 L0 400 Z" fill="#080c10" fillOpacity="0.78" />
          <rect x="144" y="88" width="12" height="92" fill="#e2e8f0" fillOpacity="0.22" />
          <polygon points="150,94 270,54 270,130" fill={accent} fillOpacity="0.18" />
        </svg>
      );
    case 'mountain':
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <polygon points="0,280 95,125 190,280" fill={glow} fillOpacity="0.35" />
          <polygon points="105,280 210,104 300,280" fill="#0b0f17" fillOpacity="0.85" />
          <line x1="95" y1="125" x2="128" y2="178" stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="210" y1="104" x2="238" y2="152" stroke={accent} strokeOpacity="0.6" strokeWidth="1.5" />
        </svg>
      );
    case 'city':
    default:
      return (
        <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect x="36" y="130" width="38" height="170" fill={glow} fillOpacity="0.34" />
          <rect x="86" y="88" width="52" height="212" fill="#0b1018" fillOpacity="0.9" stroke={accent} strokeOpacity="0.24" />
          <rect x="150" y="114" width="44" height="186" fill={glow} fillOpacity="0.28" />
          <rect x="206" y="72" width="56" height="228" fill="#0b1018" fillOpacity="0.92" stroke={accent} strokeOpacity="0.3" />
          <line x1="98" y1="112" x2="126" y2="112" stroke={accent} strokeOpacity="0.65" strokeWidth="2" />
          <line x1="218" y1="98" x2="248" y2="98" stroke={accent} strokeOpacity="0.65" strokeWidth="2" />
        </svg>
      );
  }
}

export default function PosterArtwork({
  item,
  className = '',
  priority = false,
  sizes = '(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw',
}: PosterArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.posterImage && !imgFailed) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#161820] ${className}`}>
        <Image
          src={item.posterImage}
          alt={`${item.title} poster`}
          fill
          priority={priority}
          sizes={sizes}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-4 select-none transition-transform duration-300 ease-out group-hover:scale-[1.03] ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 25%, ${item.posterArt.glow}55 0%, ${item.posterArt.bgFrom} 48%, ${item.posterArt.bgTo} 100%)`,
      }}
    >
      <MotifVector item={item} />
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.12) 0.5px, transparent 0.5px)',
          backgroundSize: '12px 12px',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/20" />

      <div className="relative z-10 flex items-center justify-between text-[10px] font-medium tracking-[0.18em] text-slate-300/75 uppercase">
        <span>{item.genres[0]}</span>
        <span className="font-mono tabular-nums">{item.year}</span>
      </div>

      <div className="relative z-10 mt-auto">
        <p
          className="mb-1 text-[9px] font-medium tracking-[0.16em] uppercase"
          style={{ color: item.posterArt.accent }}
        >
          {item.posterArt.subtitle}
        </p>
        <h4 className="font-[family-name:var(--font-display)] text-lg leading-tight font-bold tracking-tight text-white">
          {item.title}
        </h4>
        <p className="mt-1.5 truncate text-[10px] text-slate-400">
          Dir. {item.director}
        </p>
      </div>
    </div>
  );
}
