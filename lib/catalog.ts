import type { StaticImageData } from 'next/image';

import heroApexHorizon from '@/src/assets/images/hero_apex_horizon_1796920757741.jpg';
import posterApexHorizon from '@/src/assets/images/poster_apex_horizon_1796920756468.jpg';
import posterCrimsonHarbor from '@/src/assets/images/poster_crimson_harbor_1796920757971.jpg';
import posterVelvetProtocol from '@/src/assets/images/poster_velvet_protocol_1796920757718.jpg';
import posterHollowOrbit from '@/src/assets/images/poster_hollow_orbit_1796920758482.jpg';
import posterIronMonsoon from '@/src/assets/images/poster_iron_monsoon_1796920759090.jpg';

export type MediaType = 'movie' | 'tv';
export type VideoQuality = '4K' | 'HD' | 'CAM';

export interface EpisodeItem {
  number: number;
  title: string;
  duration: string;
  overview: string;
}

export interface SeasonData {
  seasonNumber: number;
  episodes: EpisodeItem[];
}

export interface PosterArtTheme {
  bgFrom: string;
  bgTo: string;
  accent: string;
  glow: string;
  motif:
    | 'monolith'
    | 'horizon'
    | 'city'
    | 'orbit'
    | 'forest'
    | 'ocean'
    | 'desert'
    | 'prism'
    | 'mountain'
    | 'radar';
  subtitle: string;
}

export interface MediaItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  type: MediaType;
  year: number;
  released: string;
  duration: string;
  durationMinutes: number;
  quality: VideoQuality;
  imdb: number;
  genres: string[];
  country: string;
  director: string;
  cast: string[];
  synopsis: string;
  trendingScore: number;
  isLatest: boolean;
  isComingSoon?: boolean;
  posterImage?: StaticImageData;
  backdropImage?: StaticImageData;
  posterArt: PosterArtTheme;
  videoStreams: {
    server: 'VidCloud' | 'UpCloud' | 'MegaCloud' | 'StreamTape';
    url: string;
    label: string;
  }[];
  seasons?: SeasonData[];
  latestSeason?: number;
  latestEpisode?: number;
}

export const ALL_GENRES = [
  'Action',
  'Sci-Fi',
  'Thriller',
  'Drama',
  'Crime',
  'Mystery',
  'Adventure',
  'Animation',
  'Horror',
  'Comedy',
] as const;

export const ALL_COUNTRIES = [
  'United States',
  'United Kingdom',
  'South Korea',
  'Japan',
  'France',
  'Canada',
] as const;

export const ALL_YEARS = [2026, 2025, 2024, 2023, 2022] as const;

export const STREAM_SERVERS: Array<'VidCloud' | 'UpCloud' | 'MegaCloud' | 'StreamTape'> = [
  'VidCloud',
  'UpCloud',
  'MegaCloud',
  'StreamTape',
];

const SAMPLE_STREAMS = {
  tears: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  sintel: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  bunny: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  elephant: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  blazes: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  escapes: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  fun: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  joyrides: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
};

function makeStreams(primary: string, secondary: string) {
  return [
    { server: 'VidCloud' as const, url: primary, label: 'Primary 1080p' },
    { server: 'UpCloud' as const, url: secondary, label: 'Fast Mirror' },
    { server: 'MegaCloud' as const, url: SAMPLE_STREAMS.blazes, label: 'Low Latency' },
    { server: 'StreamTape' as const, url: SAMPLE_STREAMS.escapes, label: 'Backup CDN' },
  ];
}

function makeSeasons(count: number, epCount: number, prefix: string): SeasonData[] {
  return Array.from({ length: count }, (_, sIdx) => {
    const seasonNumber = sIdx + 1;
    const episodes: EpisodeItem[] = Array.from({ length: epCount }, (__, eIdx) => {
      const epNum = eIdx + 1;
      const titles = [
        'Signal Zero',
        'Cold Meridian',
        'Glass Tide',
        'Broken Relay',
        'Night Watch',
        'Static Harbor',
        'The Iron Vault',
        'After the Eclipse',
        'Silent Frequency',
        'Final Descent',
      ];
      return {
        number: epNum,
        title: `${titles[(eIdx + sIdx * 2) % titles.length]}`,
        duration: `${44 + ((eIdx * 3) % 14)}m`,
        overview: `${prefix} enters chapter ${epNum} of season ${seasonNumber} as buried evidence forces an uneasy alliance.`,
      };
    });
    return { seasonNumber, episodes };
  });
}

export const CATALOG: MediaItem[] = [
  {
    id: 'apex-horizon',
    slug: 'apex-horizon',
    title: 'Apex Horizon',
    tagline: 'Some signals were never meant to be answered.',
    type: 'movie',
    year: 2026,
    released: 'Mar 14, 2026',
    duration: '138 min',
    durationMinutes: 138,
    quality: '4K',
    imdb: 8.7,
    genres: ['Sci-Fi', 'Thriller', 'Mystery'],
    country: 'United States',
    director: 'Denis Marceau',
    cast: ['Cillian Vance', 'Rebecca Lin', 'Oscar Delgado', 'Hannah Thorne'],
    synopsis:
      'When a fractured orbital ring collapses into the North Atlantic, deep-sea acoustician Mara Vance leads a salvage crew to a submerged monolith emitting structured pulses from beneath the ocean floor.',
    trendingScore: 99,
    isLatest: true,
    posterImage: posterApexHorizon,
    backdropImage: heroApexHorizon,
    posterArt: {
      bgFrom: '#0b192c',
      bgTo: '#090d16',
      accent: '#22d3ee',
      glow: '#0891b2',
      motif: 'monolith',
      subtitle: 'BEYOND THE ORBITAL RING',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.tears, SAMPLE_STREAMS.sintel),
  },
  {
    id: 'crimson-harbor',
    slug: 'crimson-harbor',
    title: 'Crimson Harbor',
    tagline: 'Every dock keeps a ledger written in rain.',
    type: 'movie',
    year: 2026,
    released: 'Feb 20, 2026',
    duration: '126 min',
    durationMinutes: 126,
    quality: 'HD',
    imdb: 8.3,
    genres: ['Crime', 'Thriller', 'Drama'],
    country: 'United Kingdom',
    director: 'Claire Abernathy',
    cast: ['Idris Vance', 'Saoirse Byrne', 'Tomasz Kowalczyk'],
    synopsis:
      'A disgraced port inspector uncovers an off-manifest shipping syndicate operating during winter fogs, pulling him into a 48-hour standoff across Belfast’s industrial docks.',
    trendingScore: 96,
    isLatest: true,
    posterImage: posterCrimsonHarbor,
    posterArt: {
      bgFrom: '#1f1612',
      bgTo: '#0c0d11',
      accent: '#f59e0b',
      glow: '#b45309',
      motif: 'ocean',
      subtitle: 'NO MANIFEST. NO MERCY.',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.sintel, SAMPLE_STREAMS.tears),
  },
  {
    id: 'velvet-protocol',
    slug: 'velvet-protocol',
    title: 'The Velvet Protocol',
    tagline: 'Trust is the shortest contract in intelligence.',
    type: 'movie',
    year: 2025,
    released: 'Nov 08, 2025',
    duration: '132 min',
    durationMinutes: 132,
    quality: '4K',
    imdb: 8.1,
    genres: ['Action', 'Thriller', 'Crime'],
    country: 'France',
    director: 'Lucian Moreau',
    cast: ['Léa Marchand', 'Dev Patel', 'Matthias Weber'],
    synopsis:
      'After an encrypted diplomatic ledger vanishes in Frankfurt, a retired courier has one night to cross Europe’s glass skybridges ahead of three rival intelligence units.',
    trendingScore: 94,
    isLatest: true,
    posterImage: posterVelvetProtocol,
    posterArt: {
      bgFrom: '#101d2b',
      bgTo: '#0a0d14',
      accent: '#38bdf8',
      glow: '#0369a1',
      motif: 'city',
      subtitle: 'ONE NIGHT. ZERO ALLIES.',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.tears, SAMPLE_STREAMS.blazes),
  },
  {
    id: 'hollow-orbit',
    slug: 'hollow-orbit',
    title: 'Hollow Orbit',
    tagline: 'Twelve crew. One silence across Saturn.',
    type: 'tv',
    year: 2026,
    released: 'Jan 18, 2026',
    duration: '52 min',
    durationMinutes: 52,
    quality: '4K',
    imdb: 8.9,
    genres: ['Sci-Fi', 'Mystery', 'Drama'],
    country: 'United States',
    director: 'Nora Halstead',
    cast: ['Gemma Chen', 'Pedro Morales', 'Stellan Borg'],
    synopsis:
      'Cut off from Earth relay for eleven months, the research vessel Nautilus wakes from cryosleep to find an unmapped structure woven directly into Enceladus’s icy rings.',
    trendingScore: 98,
    isLatest: true,
    latestSeason: 2,
    latestEpisode: 8,
    seasons: makeSeasons(2, 8, 'The Nautilus crew'),
    posterImage: posterHollowOrbit,
    posterArt: {
      bgFrom: '#0d1828',
      bgTo: '#07090f',
      accent: '#67e8f9',
      glow: '#155e75',
      motif: 'orbit',
      subtitle: 'SEASON 2 NOW STREAMING',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.tears, SAMPLE_STREAMS.elephant),
  },
  {
    id: 'iron-monsoon',
    slug: 'iron-monsoon',
    title: 'Iron Monsoon',
    tagline: 'Stone breaks before oath.',
    type: 'movie',
    year: 2025,
    released: 'Dec 12, 2025',
    duration: '149 min',
    durationMinutes: 149,
    quality: '4K',
    imdb: 8.5,
    genres: ['Action', 'Adventure', 'Drama'],
    country: 'South Korea',
    director: 'Park Jin-ho',
    cast: ['Song Kang-il', 'Bae Su-ji', 'Lee Joon-hyuk'],
    synopsis:
      'During the monsoon siege of 1612, a disgraced fortress commander rallies forty coastal garrison scouts to hold a mountain pass against an armada.',
    trendingScore: 95,
    isLatest: true,
    posterImage: posterIronMonsoon,
    posterArt: {
      bgFrom: '#161b26',
      bgTo: '#0a0b10',
      accent: '#94a3b8',
      glow: '#334155',
      motif: 'mountain',
      subtitle: 'HOLD THE WALL UNTIL DAWN',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.sintel, SAMPLE_STREAMS.escapes),
  },
  {
    id: 'glass-meridian',
    slug: 'glass-meridian',
    title: 'Glass Meridian',
    tagline: 'Every witness remembers a different city.',
    type: 'tv',
    year: 2026,
    released: 'Mar 02, 2026',
    duration: '48 min',
    durationMinutes: 48,
    quality: 'HD',
    imdb: 8.4,
    genres: ['Mystery', 'Thriller', 'Crime'],
    country: 'United Kingdom',
    director: 'Gareth Vance',
    cast: ['Jodie Whitaker', 'Rizwan Ahmed', 'David Tennant'],
    synopsis:
      'Two forensic cartographers investigating blackouts in London discover a century-old subterranean survey grid hiding beneath the Thames.',
    trendingScore: 92,
    isLatest: true,
    latestSeason: 1,
    latestEpisode: 6,
    seasons: makeSeasons(1, 6, 'Meridian Unit'),
    posterArt: {
      bgFrom: '#0f2027',
      bgTo: '#0a0f14',
      accent: '#2dd4bf',
      glow: '#0f766e',
      motif: 'radar',
      subtitle: '6-PART LIMITED SERIES',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.blazes, SAMPLE_STREAMS.tears),
  },
  {
    id: 'solaris-drift',
    slug: 'solaris-drift',
    title: 'Solaris Drift',
    tagline: 'Sunlight arrives eight minutes too late.',
    type: 'movie',
    year: 2025,
    released: 'Oct 24, 2025',
    duration: '118 min',
    durationMinutes: 118,
    quality: '4K',
    imdb: 7.9,
    genres: ['Sci-Fi', 'Adventure'],
    country: 'Canada',
    director: 'Maya Takahashi',
    cast: ['Elliot Page', 'Tessa Thompson', 'Ke Huy Quan'],
    synopsis:
      'Solar-sail couriers racing along Mercury’s terminator line intercept an abandoned probe carrying recorded memories of Earth’s earliest launch crews.',
    trendingScore: 89,
    isLatest: true,
    posterArt: {
      bgFrom: '#231710',
      bgTo: '#0d0b0e',
      accent: '#fb923c',
      glow: '#c2410c',
      motif: 'horizon',
      subtitle: 'FIRST LIGHT BEYOND MERCURY',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.escapes, SAMPLE_STREAMS.sintel),
  },
  {
    id: 'seoul-freq',
    slug: 'seoul-freq',
    title: 'Frequency 88',
    tagline: 'Tune past midnight and the past answers.',
    type: 'tv',
    year: 2026,
    released: 'Feb 14, 2026',
    duration: '55 min',
    durationMinutes: 55,
    quality: 'HD',
    imdb: 8.6,
    genres: ['Thriller', 'Mystery', 'Sci-Fi'],
    country: 'South Korea',
    director: 'Kim Eun-seo',
    cast: ['Han Hyo-joo', 'Wi Ha-joon', 'Choi Woo-shik'],
    synopsis:
      'A late-night radio archivist in Seoul begins receiving live calls from a cold-case detective broadcasting from 1994—each broadcast altering the morning headlines.',
    trendingScore: 93,
    isLatest: true,
    latestSeason: 1,
    latestEpisode: 10,
    seasons: makeSeasons(1, 10, 'Station 88'),
    posterArt: {
      bgFrom: '#17152b',
      bgTo: '#090910',
      accent: '#38bdf8',
      glow: '#1d4ed8',
      motif: 'prism',
      subtitle: 'A TIME-SHIFT MYSTERY',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.joyrides, SAMPLE_STREAMS.tears),
  },
  {
    id: 'obsidian-canyon',
    slug: 'obsidian-canyon',
    title: 'Obsidian Canyon',
    tagline: 'No road leads back out of the basin.',
    type: 'movie',
    year: 2024,
    released: 'Sep 19, 2024',
    duration: '112 min',
    durationMinutes: 112,
    quality: 'HD',
    imdb: 7.7,
    genres: ['Action', 'Thriller'],
    country: 'United States',
    director: 'Cole Mercer',
    cast: ['Jon Bernthal', 'Emily Blunt', 'Benicio Del Toro'],
    synopsis:
      'A geological surveyor trapped in a flooded desert gorge must outmaneuver mercenary trackers using only topographic flares and seismic sensors.',
    trendingScore: 86,
    isLatest: false,
    posterArt: {
      bgFrom: '#221414',
      bgTo: '#0b0a0c',
      accent: '#f87171',
      glow: '#991b1b',
      motif: 'desert',
      subtitle: 'SURVIVAL AT ZERO VISIBILITY',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.fun, SAMPLE_STREAMS.blazes),
  },
  {
    id: 'paper-lantern-guild',
    slug: 'paper-lantern-guild',
    title: 'Lantern Guild',
    tagline: 'Crafted by hand. Guarded by shadow.',
    type: 'movie',
    year: 2025,
    released: 'Aug 07, 2025',
    duration: '104 min',
    durationMinutes: 104,
    quality: '4K',
    imdb: 8.2,
    genres: ['Animation', 'Adventure', 'Drama'],
    country: 'Japan',
    director: 'Haruto Miyazaki',
    cast: ['Kana Hanazawa', 'Yuki Kaji', 'Kenjiro Tsuda'],
    synopsis:
      'In a mountain town powered by paper starlight, an apprentice lantern maker sets out across sky-trains to relight the frozen northern beacon.',
    trendingScore: 90,
    isLatest: true,
    posterArt: {
      bgFrom: '#102029',
      bgTo: '#090e14',
      accent: '#fbbf24',
      glow: '#b45309',
      motif: 'forest',
      subtitle: 'HAND-PAINTED FEATURE FILM',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.bunny, SAMPLE_STREAMS.sintel),
  },
  {
    id: 'north-watch',
    slug: 'north-watch',
    title: 'North Watch',
    tagline: 'Six months of winter. Zero backup.',
    type: 'tv',
    year: 2025,
    released: 'Nov 22, 2025',
    duration: '50 min',
    durationMinutes: 50,
    quality: 'HD',
    imdb: 8.2,
    genres: ['Crime', 'Drama', 'Mystery'],
    country: 'Canada',
    director: 'Sarah Polley',
    cast: ['Tatiana Maslany', 'Jared Keeso', 'Graham Greene'],
    synopsis:
      'An Arctic weather station reports an empty runway and seventeen untouched meal trays, drawing a lone federal investigator into the polar night.',
    trendingScore: 88,
    isLatest: true,
    latestSeason: 3,
    latestEpisode: 7,
    seasons: makeSeasons(3, 7, 'Station North'),
    posterArt: {
      bgFrom: '#0e1d28',
      bgTo: '#080c12',
      accent: '#7dd3fc',
      glow: '#0284c7',
      motif: 'mountain',
      subtitle: 'POLAR CRIME CHRONICLES',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.elephant, SAMPLE_STREAMS.tears),
  },
  {
    id: 'silent-cartel',
    slug: 'silent-cartel',
    title: 'The Quiet Ledger',
    tagline: 'White-collar wars leave cleaner streets.',
    type: 'tv',
    year: 2024,
    released: 'May 11, 2024',
    duration: '46 min',
    durationMinutes: 46,
    quality: 'HD',
    imdb: 8.5,
    genres: ['Crime', 'Drama', 'Thriller'],
    country: 'United States',
    director: 'Vince Navarro',
    cast: ['Rhea Seehorn', 'Michael Mando', 'Jeremy Strong'],
    synopsis:
      'A forensic auditor hired to clear a boutique Swiss bank discovers every ledger line links directly to maritime insurers in Antwerp.',
    trendingScore: 87,
    isLatest: false,
    latestSeason: 2,
    latestEpisode: 10,
    seasons: makeSeasons(2, 10, 'The Compliance Desk'),
    posterArt: {
      bgFrom: '#171c22',
      bgTo: '#0a0c0f',
      accent: '#34d399',
      glow: '#047857',
      motif: 'city',
      subtitle: 'FOLLOW THE AUDIT TRAIL',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.blazes, SAMPLE_STREAMS.escapes),
  },
  {
    id: 'blackwater-echo',
    slug: 'blackwater-echo',
    title: 'Blackwater Echo',
    tagline: 'Don’t look beneath the pier.',
    type: 'movie',
    year: 2025,
    released: 'Oct 31, 2025',
    duration: '101 min',
    durationMinutes: 101,
    quality: 'HD',
    imdb: 7.4,
    genres: ['Horror', 'Mystery', 'Thriller'],
    country: 'United Kingdom',
    director: 'Robert Eggersson',
    cast: ['Anya Taylor', 'Ralph Ineson', 'Barry Keoghan'],
    synopsis:
      'Hydrophone engineers restoring a Victorian tide mill in Cornwall capture rhythmic voices beneath the floodgates whenever the tide drops past midnight.',
    trendingScore: 84,
    isLatest: true,
    posterArt: {
      bgFrom: '#0c181a',
      bgTo: '#07090b',
      accent: '#2dd4bf',
      glow: '#115e59',
      motif: 'ocean',
      subtitle: 'SOMETHING LISTENS BELOW',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.sintel, SAMPLE_STREAMS.elephant),
  },
  {
    id: 'sunday-alibi',
    slug: 'sunday-alibi',
    title: 'Sunday Alibi',
    tagline: 'Five friends. Four stories. One missing yacht.',
    type: 'movie',
    year: 2026,
    released: 'Jan 30, 2026',
    duration: '108 min',
    durationMinutes: 108,
    quality: 'HD',
    imdb: 7.6,
    genres: ['Comedy', 'Mystery', 'Crime'],
    country: 'United States',
    director: 'Rian Whitaker',
    cast: ['Daniel Craig', 'Awkwafina', 'Glenn Howerton'],
    synopsis:
      'When an eccentric tech founder’s sailboat turns up docked in the wrong country, his weekend guests stage a frantic cover-up before Monday’s board meeting.',
    trendingScore: 85,
    isLatest: true,
    posterArt: {
      bgFrom: '#16202e',
      bgTo: '#0c0f16',
      accent: '#38bdf8',
      glow: '#0284c7',
      motif: 'horizon',
      subtitle: 'A SHARP WHODUNIT CAPER',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.joyrides, SAMPLE_STREAMS.fun),
  },
  {
    id: 'kuroshio-express',
    slug: 'kuroshio-express',
    title: 'Kuroshio Express',
    tagline: 'Next stop: nowhere on the timetable.',
    type: 'tv',
    year: 2025,
    released: 'Sep 05, 2025',
    duration: '42 min',
    durationMinutes: 42,
    quality: '4K',
    imdb: 8.3,
    genres: ['Animation', 'Action', 'Sci-Fi'],
    country: 'Japan',
    director: 'Shinichiro Sato',
    cast: ['Kenjirou Tsuda', 'Saori Hayami', 'Mamoru Miyano'],
    synopsis:
      'An armored coastal rail crew smuggling medical isotopes across submerged bullet tunnels discovers an AI stowaway rewriting the track switches.',
    trendingScore: 91,
    isLatest: true,
    latestSeason: 1,
    latestEpisode: 12,
    seasons: makeSeasons(1, 12, 'Carriage Seven'),
    posterArt: {
      bgFrom: '#11192a',
      bgTo: '#080b12',
      accent: '#22d3ee',
      glow: '#0891b2',
      motif: 'radar',
      subtitle: 'CYBER-RAIL ANIME SERIES',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.bunny, SAMPLE_STREAMS.tears),
  },
  {
    id: 'paris-after-rain',
    slug: 'paris-after-rain',
    title: 'Paris After Rain',
    tagline: 'Two nights between trains.',
    type: 'movie',
    year: 2023,
    released: 'Apr 14, 2023',
    duration: '98 min',
    durationMinutes: 98,
    quality: 'HD',
    imdb: 7.8,
    genres: ['Drama', 'Comedy'],
    country: 'France',
    director: 'Céline Duras',
    cast: ['Adèle Haenel', 'Vincent Lacoste', 'Omar Sy'],
    synopsis:
      'A sound recordist and an architectural restorer cross paths during a citywide rail strike, spending forty-eight unplanned hours mapping quiet courtyards.',
    trendingScore: 79,
    isLatest: false,
    posterArt: {
      bgFrom: '#1f1926',
      bgTo: '#0c0b11',
      accent: '#cbd5e1',
      glow: '#475569',
      motif: 'city',
      subtitle: 'WINNER · FESTIVAL SELECTION',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.escapes, SAMPLE_STREAMS.bunny),
  },
  {
    id: 'the-ninth-sector',
    slug: 'the-ninth-sector',
    title: 'The Ninth Sector',
    tagline: 'Every border moves at night.',
    type: 'tv',
    year: 2024,
    released: 'Jul 19, 2024',
    duration: '54 min',
    durationMinutes: 54,
    quality: 'HD',
    imdb: 8.1,
    genres: ['Action', 'Sci-Fi', 'Thriller'],
    country: 'United States',
    director: 'Alex Garland',
    cast: ['Oscar Isaac', 'Sonoya Mizuno', 'Cailee Spaeny'],
    synopsis:
      'Drone-cartography teams patrolling a quarantined alpine valley discover acoustic dead zones where compass needles spin backward.',
    trendingScore: 83,
    isLatest: false,
    latestSeason: 2,
    latestEpisode: 8,
    seasons: makeSeasons(2, 8, 'Sector Nine'),
    posterArt: {
      bgFrom: '#131d21',
      bgTo: '#090c0e',
      accent: '#22d3ee',
      glow: '#0e7490',
      motif: 'forest',
      subtitle: 'QUARANTINE ZONE CHRONICLES',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.tears, SAMPLE_STREAMS.blazes),
  },
  {
    id: 'deep-ledger',
    slug: 'deep-ledger',
    title: 'Deep Ledger',
    tagline: 'Subsea cables carry more than data.',
    type: 'tv',
    year: 2026,
    released: 'Mar 28, 2026',
    duration: '50 min',
    durationMinutes: 50,
    quality: 'CAM',
    imdb: 8.0,
    genres: ['Thriller', 'Drama', 'Crime'],
    country: 'United Kingdom',
    director: 'Jed Mercurio',
    cast: ['Richard Madden', 'Keeley Hawes', 'Stephen Graham'],
    synopsis:
      'When transatlantic fiber trunks suffer synchronized cuts, a naval signal analyst traces the sabotage to an unlisted maintenance barge.',
    trendingScore: 82,
    isLatest: false,
    isComingSoon: true,
    latestSeason: 1,
    latestEpisode: 4,
    seasons: makeSeasons(1, 4, 'Signal Desk'),
    posterArt: {
      bgFrom: '#0d1a26',
      bgTo: '#070a0f',
      accent: '#06b6d4',
      glow: '#155e75',
      motif: 'ocean',
      subtitle: 'PREMIERING THIS SEASON',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.blazes, SAMPLE_STREAMS.sintel),
  },
  {
    id: 'amber-dunes',
    slug: 'amber-dunes',
    title: 'Amber Dunes',
    tagline: 'Across the salt flats, water is memory.',
    type: 'movie',
    year: 2026,
    released: 'May 01, 2026',
    duration: '142 min',
    durationMinutes: 142,
    quality: '4K',
    imdb: 8.4,
    genres: ['Adventure', 'Sci-Fi', 'Drama'],
    country: 'Canada',
    director: 'Chloe Zhao',
    cast: ['Austin Butler', 'Florence Pugh', 'Javier Bardem'],
    synopsis:
      'Nomadic aquifer scouts crossing a desiccated inland sea race against an incoming dust front to recover a sunken seed vault.',
    trendingScore: 81,
    isLatest: false,
    isComingSoon: true,
    posterArt: {
      bgFrom: '#261a10',
      bgTo: '#0d0b08',
      accent: '#f59e0b',
      glow: '#b45309',
      motif: 'desert',
      subtitle: 'COMING TO THEATERS & HD',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.sintel, SAMPLE_STREAMS.tears),
  },
  {
    id: 'midnight-conservatory',
    slug: 'midnight-conservatory',
    title: 'Midnight Conservatory',
    tagline: 'The final movement is never written down.',
    type: 'movie',
    year: 2026,
    released: 'Apr 18, 2026',
    duration: '119 min',
    durationMinutes: 119,
    quality: 'HD',
    imdb: 7.9,
    genres: ['Drama', 'Mystery', 'Horror'],
    country: 'France',
    director: 'Julia Ducournau',
    cast: ['Golshifteh Farahani', 'Vincent Cassel', 'Noémie Merlant'],
    synopsis:
      'An acoustic restorer hired to tune a closed Paris conservatory discovers every rehearsal room records echoes from the 1920s.',
    trendingScore: 80,
    isLatest: false,
    isComingSoon: true,
    posterArt: {
      bgFrom: '#1c1221',
      bgTo: '#09070c',
      accent: '#a78bfa',
      glow: '#5b21b6',
      motif: 'prism',
      subtitle: 'SPECIAL FESTIVAL PREVIEW',
    },
    videoStreams: makeStreams(SAMPLE_STREAMS.elephant, SAMPLE_STREAMS.sintel),
  },
];

export const HERO_SPOTLIGHTS: MediaItem[] = [
  CATALOG[0], // Apex Horizon (has 16:9 hero backdrop!)
  CATALOG[1], // Crimson Harbor
  CATALOG[3], // Hollow Orbit
  CATALOG[2], // The Velvet Protocol
];
