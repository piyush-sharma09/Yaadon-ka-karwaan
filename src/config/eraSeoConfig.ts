import { Era } from '../types';

export interface BreadcrumbItem {
  name: string;
  item: string;
}

export interface EraPageSeo {
  title: string;
  description: string;
  h1: string;
  intro: string;
  canonical: string;
  breadcrumb: BreadcrumbItem[];
}

export interface EraSeoData {
  era: Era;
  label: string;
  hindiLabel: string;
  englishSubLabel: string;
  trackCount: number;
  years: string;
  keyArtists: string;
  landing: EraPageSeo;
  queue: EraPageSeo;
}

export const ERA_SEO_CONFIG: Record<Era, EraSeoData> = {
  '1950s': {
    era: '1950s',
    label: '1950s',
    hindiLabel: 'शुरुआती दौर',
    englishSubLabel: 'The Golden Dawn',
    trackCount: 94,
    years: '1950 — 1959',
    keyArtists: 'Naushad, Shankar-Jaikishan, Lata Mangeshkar, Mohammed Rafi, Geeta Dutt, Talat Mahmood',
    landing: {
      title: '1950s Hindi Radio & Songs (शुरुआती दौर) — Vintage Bollywood | Yaadon Ka Karwaan',
      description: 'Tune into 1950s vintage Hindi songs and retro Bollywood radio on Yaadon Ka Karwaan. Stream 94 golden dawn classics by Lata Mangeshkar, Mohammed Rafi, Talat Mahmood, and Naushad.',
      h1: '1950s Radio Station — शुरुआती दौर (The Golden Dawn)',
      intro: 'Step into the golden dawn of Indian cinema (1950–1959). Experience 94 acoustic retro Hindi songs and classical melodies crafted by Naushad and Shankar-Jaikishan, sung by Lata Mangeshkar, Mohammed Rafi, and Geeta Dutt.',
      canonical: 'https://yaadon-ka-karwaan.online/1950sera',
      breadcrumb: [
        { name: 'Home', item: 'https://yaadon-ka-karwaan.online/' },
        { name: 'Golden Eras', item: 'https://yaadon-ka-karwaan.online/1950sera' },
        { name: '1950s Radio Station', item: 'https://yaadon-ka-karwaan.online/1950sera' },
      ],
    },
    queue: {
      title: '1950s Hindi Songs Tracklist & Queue (94 Classics) | Yaadon Ka Karwaan',
      description: 'Complete tracklist and queue of 94 vintage 1950s Hindi songs on Yaadon Ka Karwaan. Search, select, and play golden dawn Bollywood classics by Lata Mangeshkar, Mohd Rafi, and Naushad.',
      h1: '1950s Hindi Songs Queue & Master Tracklist (94 Classics)',
      intro: 'Browse, search, and queue all 94 curated vintage Hindi songs from 1950 to 1959. Select any track to start instant playback or add favorites to your personal collection.',
      canonical: 'https://yaadon-ka-karwaan.online/1950s',
      breadcrumb: [
        { name: 'Home', item: 'https://yaadon-ka-karwaan.online/' },
        { name: 'Song Queues', item: 'https://yaadon-ka-karwaan.online/1950s' },
        { name: '1950s Tracklist', item: 'https://yaadon-ka-karwaan.online/1950s' },
      ],
    },
  },
  '1960s': {
    era: '1960s',
    label: '1960s',
    hindiLabel: 'स्वर्ण युग',
    englishSubLabel: 'Romantic Symphony',
    trackCount: 92,
    years: '1960 — 1969',
    keyArtists: 'Kishore Kumar, Lata Mangeshkar, Mohammed Rafi, Mukesh, Asha Bhosle, S.D. Burman, Madan Mohan',
    landing: {
      title: '1960s Hindi Radio & Songs (स्वर्ण युग) — Romantic Symphony | Yaadon Ka Karwaan',
      description: 'Experience the 1960s golden era of retro Bollywood radio on Yaadon Ka Karwaan. Stream 92 timeless romantic Hindi songs by Kishore Kumar, Mohammed Rafi, Mukesh, and Lata Mangeshkar.',
      h1: '1960s Radio Station — स्वर्ण युग (Romantic Symphony)',
      intro: 'Celebrate the romantic golden symphony of the 1960s (1960–1969). Immerse in 92 evergreen vintage Hindi film classics with lush orchestral strings composed by S.D. Burman, Madan Mohan, and Shankar-Jaikishan.',
      canonical: 'https://yaadon-ka-karwaan.online/1960sera',
      breadcrumb: [
        { name: 'Home', item: 'https://yaadon-ka-karwaan.online/' },
        { name: 'Golden Eras', item: 'https://yaadon-ka-karwaan.online/1960sera' },
        { name: '1960s Radio Station', item: 'https://yaadon-ka-karwaan.online/1960sera' },
      ],
    },
    queue: {
      title: '1960s Hindi Songs Tracklist & Queue (92 Classics) | Yaadon Ka Karwaan',
      description: 'Full tracklist and listening queue of 92 romantic 1960s Hindi songs on Yaadon Ka Karwaan. Browse timeless Bollywood classics featuring Kishore Kumar, Mukesh, Rafi, and S.D. Burman.',
      h1: '1960s Hindi Songs Queue & Master Tracklist (92 Classics)',
      intro: 'Browse and play all 92 handpicked romantic 1960s Hindi film songs (1960–1969). Tap any melody to listen on the retro radio or inspect track details.',
      canonical: 'https://yaadon-ka-karwaan.online/1960s',
      breadcrumb: [
        { name: 'Home', item: 'https://yaadon-ka-karwaan.online/' },
        { name: 'Song Queues', item: 'https://yaadon-ka-karwaan.online/1960s' },
        { name: '1960s Tracklist', item: 'https://yaadon-ka-karwaan.online/1960s' },
      ],
    },
  },
  '1970s': {
    era: '1970s',
    label: '1970s',
    hindiLabel: 'सदाबहार',
    englishSubLabel: 'Evergreen Classics',
    trackCount: 95,
    years: '1970 — 1979',
    keyArtists: 'R.D. Burman, Kishore Kumar, Lata Mangeshkar, Asha Bhosle, Laxmikant-Pyarelal',
    landing: {
      title: '1970s Hindi Radio & Songs (सदाबहार) — Evergreen Groove | Yaadon Ka Karwaan',
      description: 'Listen to 1970s evergreen retro Bollywood radio on Yaadon Ka Karwaan. Stream 95 iconic vintage Hindi songs, brass grooves, and Pancham R.D. Burman melodies with Kishore Kumar and Asha Bhosle.',
      h1: '1970s Radio Station — सदाबहार (Evergreen Classics)',
      intro: 'Feel the musical revolution and soulful grooves of the 1970s (1970–1979). Stream 95 iconic retro Hindi songs featuring electric basslines, brass riffs, and unforgettable duets by R.D. Burman, Kishore Kumar, and Asha Bhosle.',
      canonical: 'https://yaadon-ka-karwaan.online/1970sera',
      breadcrumb: [
        { name: 'Home', item: 'https://yaadon-ka-karwaan.online/' },
        { name: 'Golden Eras', item: 'https://yaadon-ka-karwaan.online/1970sera' },
        { name: '1970s Radio Station', item: 'https://yaadon-ka-karwaan.online/1970sera' },
      ],
    },
    queue: {
      title: '1970s Hindi Songs Tracklist & Queue (95 Classics) | Yaadon Ka Karwaan',
      description: 'Curated 1970s Hindi songs tracklist and queue on Yaadon Ka Karwaan retro radio. Explore 95 evergreen Bollywood classics by R.D. Burman, Kishore Kumar, and Asha Bhosle.',
      h1: '1970s Hindi Songs Queue & Master Tracklist (95 Classics)',
      intro: 'Explore the complete catalog of 95 iconic 1970s Hindi classics (1970–1979). Search by song title, singer, film, or composer to queue your favorite retro tracks.',
      canonical: 'https://yaadon-ka-karwaan.online/1970s',
      breadcrumb: [
        { name: 'Home', item: 'https://yaadon-ka-karwaan.online/' },
        { name: 'Song Queues', item: 'https://yaadon-ka-karwaan.online/1970s' },
        { name: '1970s Tracklist', item: 'https://yaadon-ka-karwaan.online/1970s' },
      ],
    },
  },
  '1980s': {
    era: '1980s',
    label: '1980s',
    hindiLabel: 'ग़ज़ल व धुन',
    englishSubLabel: 'Ghazals & Soul',
    trackCount: 96,
    years: '1980 — 1989',
    keyArtists: 'Jagjit Singh, Khayyam, Suresh Wadkar, Kishore Kumar, Asha Bhosle, Shiv-Hari',
    landing: {
      title: '1980s Hindi Radio & Songs (ग़ज़ल व धुन) — Soulful Retro | Yaadon Ka Karwaan',
      description: 'Tune into 1980s retro Hindi radio on Yaadon Ka Karwaan. Stream 96 soulful Bollywood film songs and timeless poetic ghazals by Jagjit Singh, Khayyam, Suresh Wadkar, and Kishore Kumar.',
      h1: '1980s Radio Station — ग़ज़ल व धुन (Ghazals & Soul)',
      intro: 'Rediscover the soulful poetry and gentle melodies of the 1980s (1980–1989). Enjoy 96 expressive vintage Hindi classics and timeless ghazals composed by Khayyam, Shiv-Hari, and Laxmikant-Pyarelal.',
      canonical: 'https://yaadon-ka-karwaan.online/1980sera',
      breadcrumb: [
        { name: 'Home', item: 'https://yaadon-ka-karwaan.online/' },
        { name: 'Golden Eras', item: 'https://yaadon-ka-karwaan.online/1980sera' },
        { name: '1980s Radio Station', item: 'https://yaadon-ka-karwaan.online/1980sera' },
      ],
    },
    queue: {
      title: '1980s Hindi Songs Tracklist & Queue (96 Classics) | Yaadon Ka Karwaan',
      description: 'Explore 96 soulful 1980s Hindi songs and ghazals on Yaadon Ka Karwaan queue. Search and queue Bollywood classics by Jagjit Singh, Khayyam, Suresh Wadkar, and Kishore Kumar.',
      h1: '1980s Hindi Songs Queue & Master Tracklist (96 Classics)',
      intro: 'Browse the verified collection of 96 soulful 1980s Hindi songs and film ghazals (1980–1989). Select any track to stream with analog radio acoustics.',
      canonical: 'https://yaadon-ka-karwaan.online/1980s',
      breadcrumb: [
        { name: 'Home', item: 'https://yaadon-ka-karwaan.online/' },
        { name: 'Song Queues', item: 'https://yaadon-ka-karwaan.online/1980s' },
        { name: '1980s Tracklist', item: 'https://yaadon-ka-karwaan.online/1980s' },
      ],
    },
  },
  '1990s': {
    era: '1990s',
    label: '1990s',
    hindiLabel: 'रोमांटिक 90s',
    englishSubLabel: 'Cassette Romance',
    trackCount: 97,
    years: '1990 — 1999',
    keyArtists: 'Kumar Sanu, Alka Yagnik, Udit Narayan, Kavita Krishnamurthy, Nadeem-Shravan, Jatin-Lalit',
    landing: {
      title: '1990s Hindi Radio & Songs (रोमांटिक 90s) — Cassette Nostalgia | Yaadon Ka Karwaan',
      description: 'Relive 1990s cassette-era romantic Hindi songs on Yaadon Ka Karwaan retro radio. Stream 97 unforgettable 90s Bollywood anthems by Kumar Sanu, Alka Yagnik, Udit Narayan, and Nadeem-Shravan.',
      h1: '1990s Radio Station — रोमांटिक 90s (Cassette Romance)',
      intro: 'Relive the golden cassette era of 90s Bollywood romance (1990–1999). Stream 97 nostalgic Hindi love songs with vibrant rhythms and soulful melodies by Kumar Sanu, Alka Yagnik, Udit Narayan, and Jatin-Lalit.',
      canonical: 'https://yaadon-ka-karwaan.online/1990sera',
      breadcrumb: [
        { name: 'Home', item: 'https://yaadon-ka-karwaan.online/' },
        { name: 'Golden Eras', item: 'https://yaadon-ka-karwaan.online/1990sera' },
        { name: '1990s Radio Station', item: 'https://yaadon-ka-karwaan.online/1990sera' },
      ],
    },
    queue: {
      title: '1990s Hindi Songs Tracklist & Queue (97 Classics) | Yaadon Ka Karwaan',
      description: 'Complete 1990s Bollywood songs queue and tracklist on Yaadon Ka Karwaan. Stream 97 romantic 90s cassette anthems by Kumar Sanu, Alka Yagnik, Udit Narayan, and Jatin-Lalit.',
      h1: '1990s Hindi Songs Queue & Master Tracklist (97 Classics)',
      intro: 'Search and queue 97 timeless 1990s romantic Hindi anthems (1990–1999). Find your favorite cassette-era memories and play continuously with zero commercial breaks.',
      canonical: 'https://yaadon-ka-karwaan.online/1990s',
      breadcrumb: [
        { name: 'Home', item: 'https://yaadon-ka-karwaan.online/' },
        { name: 'Song Queues', item: 'https://yaadon-ka-karwaan.online/1990s' },
        { name: '1990s Tracklist', item: 'https://yaadon-ka-karwaan.online/1990s' },
      ],
    },
  },
  '2000s': {
    era: '2000s',
    label: '2000s',
    hindiLabel: 'नई सदी के नगमे',
    englishSubLabel: 'Millennial Classics',
    trackCount: 96,
    years: '2000 — 2009',
    keyArtists: 'Sonu Nigam, KK, Shaan, Shreya Ghoshal, Sunidhi Chauhan, A.R. Rahman',
    landing: {
      title: '2000s Hindi Radio & Songs (नई सदी के नगमे) — Millennial Melodies | Yaadon Ka Karwaan',
      description: 'Stream 2000s Bollywood millennial classics on Yaadon Ka Karwaan retro radio. Enjoy 96 timeless Hindi melodies by Sonu Nigam, KK, Shaan, Shreya Ghoshal, and A.R. Rahman.',
      h1: '2000s Radio Station — नई सदी के नगमे (Millennial Classics)',
      intro: 'Tune into the millennial renaissance of Bollywood music (2000–2009). Stream 96 modern retro Hindi classics blending acoustic warmth and heartfelt emotion by Sonu Nigam, KK, Shreya Ghoshal, and A.R. Rahman.',
      canonical: 'https://yaadon-ka-karwaan.online/2000sera',
      breadcrumb: [
        { name: 'Home', item: 'https://yaadon-ka-karwaan.online/' },
        { name: 'Golden Eras', item: 'https://yaadon-ka-karwaan.online/2000sera' },
        { name: '2000s Radio Station', item: 'https://yaadon-ka-karwaan.online/2000sera' },
      ],
    },
    queue: {
      title: '2000s Hindi Songs Tracklist & Queue (96 Classics) | Yaadon Ka Karwaan',
      description: 'Discover 96 millennial Bollywood classics in the 2000s Hindi songs queue on Yaadon Ka Karwaan. Search and stream favorites by Sonu Nigam, KK, Shaan, Shreya Ghoshal, and Rahman.',
      h1: '2000s Hindi Songs Queue & Master Tracklist (96 Classics)',
      intro: 'Explore 96 millennial Hindi classics from the 2000s (2000–2009). Filter and queue tracks by Sonu Nigam, KK, Shaan, Shreya Ghoshal, and A.R. Rahman.',
      canonical: 'https://yaadon-ka-karwaan.online/2000s',
      breadcrumb: [
        { name: 'Home', item: 'https://yaadon-ka-karwaan.online/' },
        { name: 'Song Queues', item: 'https://yaadon-ka-karwaan.online/2000s' },
        { name: '2000s Tracklist', item: 'https://yaadon-ka-karwaan.online/2000s' },
      ],
    },
  },
};
