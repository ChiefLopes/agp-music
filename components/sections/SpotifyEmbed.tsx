import { SpotifyPlayerSlot } from "@/components/ui/PersistentSpotifyPlayer";

/**
 * Docks the single persistent root-level Spotify player inline at full
 * 8-track height so playback survives navigation between pages.
 */
export default function SpotifyEmbed() {
  return <SpotifyPlayerSlot />;
}
