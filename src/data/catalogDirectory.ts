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
