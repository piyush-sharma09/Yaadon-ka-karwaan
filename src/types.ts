export type PlaybackState = 'idle' | 'loading' | 'ready' | 'playing' | 'paused' | 'buffering' | 'ended' | 'unavailable' | 'error';

export type Era = '1950s' | '1960s' | '1970s' | '1980s' | '1990s' | '2000s';

export type ThemeId = 
  | 'street-sunset' 
  | 'railway-sunset' 
  | 'marine-drive-night' 
  | 'village-courtyard' 
  | 'monsoon-cafe';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  hindiName: string;
  emoji: string;
  tagline: string;
  description: string;
  portraitBg: string;
  portraitAvif?: string;
  portraitWebp?: string;
  portraitAvifMobile?: string;
  portraitWebpMobile?: string;
  landscapeBg: string;
  landscapeAvif?: string;
  landscapeWebp?: string;
  landscapeAvifMobile?: string;
  landscapeWebpMobile?: string;
  fallbackBgColor: string;
  accentColor: string;
  accentGradient: string;
  glowColor: string;
  particleEffect?: 'golden-dust' | 'steam-embers' | 'city-lights' | 'marigold-petals' | 'monsoon-rain';
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  year?: string;
  album?: string;
  duration: number; // in seconds
  youtubeVideoId: string;
  youtubeUrl: string;
  spotifyUrl: string;
  coverUrl: string;
  artwork?: string;
  artworkUrl?: string;
  era?: Era;
  provider?: 'youtube' | 'spotify';
  providerTrackId?: string;
  externalUrl?: string;
  audioUrl?: string;
}

export interface MusicBrainState {
  currentTrack: Track | null;
  playbackState: PlaybackState;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  queue: Track[];
  playedHistory: Track[];
  recentlyPlayedIds: string[];
  shuffleEnabled: boolean;
  repeatMode: 'off' | 'all' | 'one';
  selectedEra: Era;
  isPlayingFavorites?: boolean;
  eraCyclingMode: boolean;
  activeProvider: 'youtube' | 'spotify';
  error: string | null;
  networkNotice: string | null;
  totalQueueDuration: number;
  tracksCompletedCount: number;
  meaningfulSongsListenedCount: number;
  eraSwitchCount: number;
  sleepTimerDurationMinutes: number | null;
  sleepTimerRemainingSeconds: number | null;
}

export interface PresenceInfo {
  displayedListenerCount: number;
}
