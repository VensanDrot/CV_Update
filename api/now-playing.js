import { nowPlaying } from '../server/spotify.mjs';

export function GET() {
  return nowPlaying(process.env);
}
