import { Track, Era } from '../types';
import { TRACKS_1950s } from './catalog1950s';
import { TRACKS_1960s } from './catalog1960s';
import { TRACKS_1970s } from './catalog1970s';
import { TRACKS_1980s } from './catalog1980s';
import { TRACKS_1990s } from './catalog1990s';
import { TRACKS_2000s } from './catalog2000s';

export interface ArtistCatalogData {
  name: string;
  slug: string;
  tracks: Track[];
  eras: Era[];
  topAlbums: string[];
}

/**
 * Clean, stable, lowercase URL-safe slug generator.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Master list of all 570 authentic tracks from the 6 golden eras
export const ALL_TRACKS: readonly Track[] = [
  ...TRACKS_1950s,
  ...TRACKS_1960s,
  ...TRACKS_1970s,
  ...TRACKS_1980s,
  ...TRACKS_1990s,
  ...TRACKS_2000s,
];

// Pre-indexed lookup maps
const TRACKS_BY_SLUG = new Map<string, Track>();
const TRACKS_BY_ID = new Map<string, Track>();
const TRACK_TO_SLUG = new Map<string, string>();
const ARTISTS_BY_SLUG = new Map<string, ArtistCatalogData>();
const ARTIST_NAME_TO_SLUG = new Map<string, string>();

// Initialize song slugs with deterministic collision resolution
const seenSongSlugs = new Set<string>();
for (const track of ALL_TRACKS) {
  TRACKS_BY_ID.set(track.id, track);

  const baseSlug = slugify(track.title);
  let resolvedSlug = baseSlug;

  if (seenSongSlugs.has(resolvedSlug)) {
    // Disambiguate duplicate titles with primary artist name
    const primaryArtist = track.artist.split(/,\s*|\s*&\s*|\s*ft\.\s*|\s*feat\.\s*/i)[0] || '';
    resolvedSlug = `${baseSlug}-${slugify(primaryArtist)}`;
  }
  if (seenSongSlugs.has(resolvedSlug)) {
    // If still collision, add era
    resolvedSlug = `${resolvedSlug}-${track.era || 'classic'}`;
  }

  seenSongSlugs.add(resolvedSlug);
  TRACKS_BY_SLUG.set(resolvedSlug, track);
  TRACK_TO_SLUG.set(track.id, resolvedSlug);
}

// Initialize artist aggregation from authentic track data
for (const track of ALL_TRACKS) {
  const rawArtists = track.artist.split(/,\s*|\s*&\s*|\s*ft\.\s*|\s*feat\.\s*/i);
  for (let rawName of rawArtists) {
    const cleanName = rawName.trim();
    if (!cleanName) continue;

    const artistSlug = slugify(cleanName);
    ARTIST_NAME_TO_SLUG.set(cleanName.toLowerCase(), artistSlug);

    if (!ARTISTS_BY_SLUG.has(artistSlug)) {
      ARTISTS_BY_SLUG.set(artistSlug, {
        name: cleanName,
        slug: artistSlug,
        tracks: [],
        eras: [],
        topAlbums: [],
      });
    }

    const artistData = ARTISTS_BY_SLUG.get(artistSlug)!;
    artistData.tracks.push(track);

    if (track.era && !artistData.eras.includes(track.era)) {
      artistData.eras.push(track.era);
    }

    if (track.album && !artistData.topAlbums.includes(track.album)) {
      artistData.topAlbums.push(track.album);
    }
  }
}

/**
 * Lookup an artist by clean URL slug. Returns null if not present in the catalog.
 */
export function getArtistBySlug(slug: string): ArtistCatalogData | null {
  return ARTISTS_BY_SLUG.get(slug.toLowerCase()) || null;
}

/**
 * Lookup a song by clean URL slug. Returns null if not present in the catalog.
 */
export function getSongBySlug(slug: string): Track | null {
  return TRACKS_BY_SLUG.get(slug.toLowerCase()) || null;
}

/**
 * Retrieve the slug for a given track.
 */
export function getSongSlug(track: Track): string {
  return TRACK_TO_SLUG.get(track.id) || slugify(track.title);
}

/**
 * Retrieve the slug for a given artist name.
 */
export function getArtistSlug(artistName: string): string {
  const cached = ARTIST_NAME_TO_SLUG.get(artistName.trim().toLowerCase());
  if (cached) return cached;
  return slugify(artistName);
}

/**
 * Returns all catalog artists.
 */
export function getAllArtists(): ArtistCatalogData[] {
  return Array.from(ARTISTS_BY_SLUG.values());
}

/**
 * Returns all 570 catalog tracks.
 */
export function getAllSongs(): readonly Track[] {
  return ALL_TRACKS;
}

/**
 * Returns featured artists with >= 2 tracks in the authentic catalog (58 artists).
 * These represent substantial, non-thin indexable pages for search engines.
 */
export function getFeaturedArtists(): ArtistCatalogData[] {
  return Array.from(ARTISTS_BY_SLUG.values())
    .filter((a) => a.tracks.length >= 2)
    .sort((a, b) => b.tracks.length - a.tracks.length);
}

/**
 * Returns landmark songs with complete metadata (album, duration, video, and year)
 * curated across all six eras (approx. 12-15 per era, ~75 landmark tracks).
 * Non-thin, rich canonical entrypoints for search engines.
 */
export function getLandmarkSongs(): Track[] {
  const eras: Era[] = ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'];
  const landmarkList: Track[] = [];

  for (const era of eras) {
    const eraTracks = ALL_TRACKS.filter((t) => t.era === era && Boolean(t.year));
    // Pick top 12 tracks from each era
    landmarkList.push(...eraTracks.slice(0, 12));
  }

  return landmarkList;
}

export const VALID_HUBS = [
  'purane-hindi-gane',
  'evergreen-hindi-songs',
  'classic-hindi-duets',
] as const;

export type DiscoveryHubSlug = (typeof VALID_HUBS)[number];

export interface DiscoveryHubInfo {
  slug: DiscoveryHubSlug;
  h1: string;
  hindiTitle: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  introParagraphs: string[];
  eras: { era: Era; label: string }[];
  keyArtists: { name: string; slug: string }[];
  tracks: Track[];
}

export function getDiscoveryHub(slug: string): DiscoveryHubInfo | null {
  if (slug === 'purane-hindi-gane') {
    const vintageTracks = ALL_TRACKS.filter(
      (t) => (t.era === '1950s' || t.era === '1960s' || t.era === '1970s') && Boolean(t.year)
    ).slice(0, 18);

    return {
      slug: 'purane-hindi-gane',
      h1: 'Purane Hindi Gane (पुराने हिंदी गाने) — Golden Era Bollywood Classics',
      hindiTitle: 'पुराने हिंदी गाने',
      metaTitle: 'Purane Hindi Gane (पुराने हिंदी गाने) — Golden Era Bollywood Classics | Yaadon Ka Karwaan (YKK Music)',
      metaDescription: 'Listen to timeless purane Hindi gane (पुराने गाने) from the 1950s, 1960s, and 1970s golden age of Indian cinema. Stream vintage Bollywood classics by Rafi, Lata, Kishore, and Mukesh on Yaadon Ka Karwaan retro radio.',
      tagline: 'सुनहरे दौर के सदाबहार नगमे • The Golden Dawn of Vintage Bollywood',
      introParagraphs: [
        'The phrase "Purane Hindi Gane" (पुराने हिंदी गाने) represents more than just vintage music; it evokes the golden era of Indian cinema when acoustic orchestration, poetically rich Urdu-Hindi shayaris, and deeply expressive playback voices defined the cultural soul of a nation.',
        'Spanning the 1950s, 1960s, and 1970s, this collection brings together iconic melodies composed by maestros like Naushad, S.D. Burman, Shankar-Jaikishan, and R.D. Burman, sung with unmatched emotion by Mohammed Rafi, Lata Mangeshkar, Kishore Kumar, Mukesh, and Asha Bhosle.',
        'Every recording below is streamed directly on our nostalgic retro radio player, capturing the warm vinyl ambiance and authentic nostalgia of India\'s most treasured musical heritage.'
      ],
      eras: [
        { era: '1950s', label: '1950s शुरुआती दौर' },
        { era: '1960s', label: '1960s स्वर्ण युग' },
        { era: '1970s', label: '1970s सदाबहार' },
      ],
      keyArtists: [
        { name: 'Mohammed Rafi', slug: 'mohammed-rafi' },
        { name: 'Lata Mangeshkar', slug: 'lata-mangeshkar' },
        { name: 'Kishore Kumar', slug: 'kishore-kumar' },
        { name: 'Mukesh', slug: 'mukesh' },
        { name: 'Asha Bhosle', slug: 'asha-bhosle' },
        { name: 'Geeta Dutt', slug: 'geeta-dutt' },
      ],
      tracks: vintageTracks,
    };
  }

  if (slug === 'evergreen-hindi-songs') {
    const eras: Era[] = ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'];
    const evergreenTracks: Track[] = [];
    for (const era of eras) {
      const eraLandmarks = ALL_TRACKS.filter((t) => t.era === era && Boolean(t.year)).slice(0, 3);
      evergreenTracks.push(...eraLandmarks);
    }

    return {
      slug: 'evergreen-hindi-songs',
      h1: 'Evergreen Hindi Songs (सदाबहार गाने) — Timeless Bollywood Melodies Across 6 Decades',
      hindiTitle: 'सदाबहार गाने',
      metaTitle: 'Evergreen Hindi Songs (सदाबहार गाने) — Timeless Bollywood Melodies Across 6 Decades | Yaadon Ka Karwaan (YKK Music)',
      metaDescription: 'Discover evergreen Hindi songs (सदाबहार नगमे) spanning 1950s to 2000s. Stream unforgettable Bollywood melodies by legendary playback singers on Yaadon Ka Karwaan retro radio player.',
      tagline: 'जो दिल को छू ले और कभी पुराने न हों • Cross-Generational Masterpieces',
      introParagraphs: [
        'Evergreen Hindi songs (सदाबहार गाने) are masterworks that effortlessly transcend generational boundaries. Whether born in the 1950s or the 2000s, these songs carry a timeless purity that sounds as fresh and emotionally resonant today as it did when first released on vinyl or cassette.',
        'This cross-decade curation traces the evolution of Indian cinema melody across six golden decades: from the soulful acoustic ballads of the 1950s and 1960s, through the rhythmic bass grooves of the 1970s, the poignant ghazals of the 1980s, the romantic tape explosion of the 1990s, to the millennium dawn of the 2000s.',
        'Tune in directly through our authentic rotary-dial radio experience and enjoy these evergreen cultural touchstones in their original warmth.'
      ],
      eras: [
        { era: '1950s', label: '1950s शुरुआती दौर' },
        { era: '1960s', label: '1960s स्वर्ण युग' },
        { era: '1970s', label: '1970s सदाबहार' },
        { era: '1980s', label: '1980s ग़ज़ल व धुन' },
        { era: '1990s', label: '1990s रोमांटिक 90s' },
        { era: '2000s', label: '2000s नई सदी के नगमे' },
      ],
      keyArtists: [
        { name: 'Kishore Kumar', slug: 'kishore-kumar' },
        { name: 'Lata Mangeshkar', slug: 'lata-mangeshkar' },
        { name: 'Mohammed Rafi', slug: 'mohammed-rafi' },
        { name: 'Jagjit Singh', slug: 'jagjit-singh' },
        { name: 'Kumar Sanu', slug: 'kumar-sanu' },
        { name: 'Alka Yagnik', slug: 'alka-yagnik' },
        { name: 'Sonu Nigam', slug: 'sonu-nigam' },
        { name: 'KK', slug: 'kk' },
      ],
      tracks: evergreenTracks,
    };
  }

  if (slug === 'classic-hindi-duets') {
    const duetTracks = ALL_TRACKS.filter(
      (t) => (t.artist.includes(',') || t.artist.includes('&') || t.artist.includes('feat.')) && Boolean(t.year)
    ).slice(0, 18);

    return {
      slug: 'classic-hindi-duets',
      h1: 'Classic Hindi Duets (क्लासिक युगल गीत) — Romantic & Playful Vintage Pairings',
      hindiTitle: 'क्लासिक युगल गीत',
      metaTitle: 'Classic Hindi Duets (क्लासिक युगल गीत) — Legendary Bollywood Pairings | Yaadon Ka Karwaan (YKK Music)',
      metaDescription: 'Celebrate the most romantic and iconic classic Hindi duets (युगल गीत) in Bollywood history. Stream timeless duets by Rafi & Lata, Kishore & Asha, and Mukesh & Lata on Yaadon Ka Karwaan retro radio.',
      tagline: 'सुरों का संगम • Iconic Bollywood Male-Female Vocal Chemistry',
      introParagraphs: [
        'The duet (युगल गीत) holds a revered place in Indian cinematic storytelling. It is where two master vocalists blend their expressions to depict courtship, longing, playful teasing, and profound romantic union.',
        'From the infectious banter of Kishore Kumar & Asha Bhosle to the sublime harmony of Mohammed Rafi & Lata Mangeshkar, the deep poignancy of Mukesh & Lata, and the 90s romanticism of Kumar Sanu & Alka Yagnik, Hindi cinema\'s duets remain legendary achievements in playback singing.',
        'Explore this dedicated collection of authentic retro duets, with direct links to explore both artists\' catalogs and experience seamless playback on Yaadon Ka Karwaan radio.'
      ],
      eras: [
        { era: '1950s', label: '1950s शुरुआती दौर' },
        { era: '1960s', label: '1960s स्वर्ण युग' },
        { era: '1970s', label: '1970s सदाबहार' },
        { era: '1980s', label: '1980s ग़ज़ल व धुन' },
        { era: '1990s', label: '1990s रोमांटिक 90s' },
      ],
      keyArtists: [
        { name: 'Kishore Kumar', slug: 'kishore-kumar' },
        { name: 'Asha Bhosle', slug: 'asha-bhosle' },
        { name: 'Mohammed Rafi', slug: 'mohammed-rafi' },
        { name: 'Lata Mangeshkar', slug: 'lata-mangeshkar' },
        { name: 'Mukesh', slug: 'mukesh' },
        { name: 'Kumar Sanu', slug: 'kumar-sanu' },
        { name: 'Alka Yagnik', slug: 'alka-yagnik' },
      ],
      tracks: duetTracks,
    };
  }

  return null;
}
