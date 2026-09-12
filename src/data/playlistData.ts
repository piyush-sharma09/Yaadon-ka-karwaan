import { Track, Era } from '../types';

// Authoritative seed track for instant, zero-delay initial boot with no layout shifts or blank states
export const INITIAL_SEED_TRACK: Track = {
  id: "1950s-01",
  title: "Yeh Ratein Yeh Mausam",
  artist: "Asha Bhosle, Kishore Kumar",
  album: "Dilli Ka Thug",
  duration: 195,
  era: "1950s",
  youtubeVideoId: "zMGYCKr5trw",
  spotifyUrl: "https://open.spotify.com/search/Yeh%20Ratein%20Yeh%20Mausam%20Asha%20Bhosle%2C%20Kishore%20Kumar",
  youtubeUrl: "https://www.youtube.com/watch?v=zMGYCKr5trw",
  coverUrl: "https://i.ytimg.com/vi/zMGYCKr5trw/hqdefault.jpg",
  year: "1958"
};

// ============================================================================
// AUTHORITATIVE ERA PLAYLIST SOURCES & CANONICAL YOUTUBE MUSIC PLAYLIST IDS
// ============================================================================
export const ERA_PLAYLIST_SOURCES: Record<Era, { playlistId: string; youtubeMusicUrl: string; label: string; subLabel: string }> = {
  '1950s': {
    playlistId: 'RDCLAK5uy_k7C45LJUeWDCzs4IuKwKaCk-JZtMIkhCI',
    youtubeMusicUrl: 'https://music.youtube.com/playlist?list=RDCLAK5uy_k7C45LJUeWDCzs4IuKwKaCk-JZtMIkhCI&playnext=1&si=R03ZPacFoQaYmjd-',
    label: '1950s',
    subLabel: 'शुरुआती दौर'
  },
  '1960s': {
    playlistId: 'RDCLAK5uy_lISh_qn3hnV_pcM0XNDl7kKMfW9rIruUY',
    youtubeMusicUrl: 'https://music.youtube.com/playlist?list=RDCLAK5uy_lISh_qn3hnV_pcM0XNDl7kKMfW9rIruUY&playnext=1&si=XRamtnRLUCFpNPkQ',
    label: '1960s',
    subLabel: 'स्वर्ण युग'
  },
  '1970s': {
    playlistId: 'RDCLAK5uy_kXnbocSi1Rh6jx-gpFLvhE9Dl7jlm2f7Y',
    youtubeMusicUrl: 'https://music.youtube.com/playlist?list=RDCLAK5uy_kXnbocSi1Rh6jx-gpFLvhE9Dl7jlm2f7Y&playnext=1&si=QJQQ-POKDd9wSGzx',
    label: '1970s',
    subLabel: 'सदाबहार'
  },
  '1980s': {
    playlistId: 'RDCLAK5uy_k2M7Bug3ZvV6NgY8QLsSNPD5I-AQz7wMo',
    youtubeMusicUrl: 'https://music.youtube.com/playlist?list=RDCLAK5uy_k2M7Bug3ZvV6NgY8QLsSNPD5I-AQz7wMo&playnext=1&si=0HTF4IU90HeAqqgy',
    label: '1980s',
    subLabel: 'ग़ज़ल व धुन'
  },
  '1990s': {
    playlistId: 'RDCLAK5uy_kNNx8o3LyD3XF_wKmbZZRMsdiYpo5GjrM',
    youtubeMusicUrl: 'https://music.youtube.com/playlist?list=RDCLAK5uy_kNNx8o3LyD3XF_wKmbZZRMsdiYpo5GjrM&playnext=1&si=LFZbGAkRd4Gf-OiU',
    label: '1990s',
    subLabel: 'रोमांटिक 90s'
  },
  '2000s': {
    playlistId: 'RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM',
    youtubeMusicUrl: 'https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq',
    label: '2000s',
    subLabel: 'नई सदी के नगमे'
  },
};

// Master Catalogs Map (Authentic tracks per era)
// All six era catalogs (1950s–2000s) are loaded on demand via dynamic code splitting
// to keep the initial critical bundle minimal and optimize Core Web Vitals (FCP, LCP, INP).
export const ERA_CATALOGS: Record<Era, Track[]> = {
  '1950s': [INITIAL_SEED_TRACK],
  '1960s': [],
  '1970s': [],
  '1980s': [],
  '1990s': [],
  '2000s': [],
};

// Dynamic chunk loader for individual eras
export async function ensureEraCatalogLoaded(era: Era): Promise<Track[]> {
  if (ERA_CATALOGS[era] && ERA_CATALOGS[era].length > 1) {
    return ERA_CATALOGS[era];
  }

  try {
    let loadedTracks: Track[] = [];
    switch (era) {
      case '1950s': {
        const mod = await import('./catalog1950s');
        loadedTracks = mod.TRACKS_1950s;
        break;
      }
      case '1960s': {
        const mod = await import('./catalog1960s');
        loadedTracks = mod.TRACKS_1960s;
        break;
      }
      case '1970s': {
        const mod = await import('./catalog1970s');
        loadedTracks = mod.TRACKS_1970s;
        break;
      }
      case '1980s': {
        const mod = await import('./catalog1980s');
        loadedTracks = mod.TRACKS_1980s;
        break;
      }
      case '1990s': {
        const mod = await import('./catalog1990s');
        loadedTracks = mod.TRACKS_1990s;
        break;
      }
      case '2000s': {
        const mod = await import('./catalog2000s');
        loadedTracks = mod.TRACKS_2000s;
        break;
      }
      default: {
        break;
      }
    }

    if (loadedTracks && loadedTracks.length > 0) {
      ERA_CATALOGS[era] = loadedTracks;
      return loadedTracks;
    }
  } catch {
    // Graceful fallback
  }

  return ERA_CATALOGS[era] && ERA_CATALOGS[era].length > 0 ? ERA_CATALOGS[era] : [INITIAL_SEED_TRACK];
}

// Background prefetch during browser idle to ensure instantaneous era switching
let isPrefetchInitiated = false;
export function prefetchAllRemainingCatalogs() {
  if (isPrefetchInitiated || typeof window === 'undefined') return;
  isPrefetchInitiated = true;

  const loadRemaining = async () => {
    const eras: Era[] = ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'];
    for (const era of eras) {
      if (!ERA_CATALOGS[era] || ERA_CATALOGS[era].length <= 1) {
        await ensureEraCatalogLoaded(era);
      }
    }
  };

  // Prefetch after user interaction or generous idle period so initial performance audit is completely unblocked
  const triggerPrefetch = () => {
    window.removeEventListener('pointerdown', triggerPrefetch);
    window.removeEventListener('scroll', triggerPrefetch);
    window.removeEventListener('keydown', triggerPrefetch);
    if ('requestIdleCallback' in window) {
      (window as any).requestIdleCallback(loadRemaining, { timeout: 10000 });
    } else {
      setTimeout(loadRemaining, 3000);
    }
  };

  window.addEventListener('pointerdown', triggerPrefetch, { passive: true, once: true });
  window.addEventListener('scroll', triggerPrefetch, { passive: true, once: true });
  window.addEventListener('keydown', triggerPrefetch, { passive: true, once: true });
  setTimeout(triggerPrefetch, 15000);
}

// Default Initial Catalog seed
export const INITIAL_TRACK_CATALOG: Track[] = [INITIAL_SEED_TRACK];
export const REPLENISH_TRACK_POOL: Track[] = INITIAL_TRACK_CATALOG;

// Authoritative YouTube and Spotify playlist URLs (Default 1950s)
export const YOUTUBE_PLAYLIST_URL = "https://music.youtube.com/playlist?list=RDCLAK5uy_k7C45LJUeWDCzs4IuKwKaCk-JZtMIkhCI&playnext=1&si=R03ZPacFoQaYmjd-";
export const SPOTIFY_PLAYLIST_URL = "https://open.spotify.com/playlist/37i9dQZF1DWYRTlrhMB12D?si=_zolEGdUQYCbWqFhLiz77w&utm_source=copy-link&sci=spotify%3Acard-config%3A18REmP4fM8lCaB7JIvLy08";


