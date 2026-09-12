import { SPOTIFY_PLAYLIST_URL } from '../data/playlistData';

export class SpotifyProvider {
  public static getEmbedUrl(trackOrPlaylistId: string, isPlaylist = false): string {
    if (isPlaylist) {
      return `https://open.spotify.com/embed/playlist/${trackOrPlaylistId}?utm_source=generator&theme=0`;
    }
    return `https://open.spotify.com/embed/track/${trackOrPlaylistId}?utm_source=generator&theme=0`;
  }

  public static openExternalPlaylist() {
    window.open(SPOTIFY_PLAYLIST_URL, '_blank', 'noopener,noreferrer');
  }
}
