import { parseEnv } from 'node:util';
import { readFileSync } from 'node:fs';
import { nowPlaying } from './spotify.mjs';

export const spotifyEnvFile = new URL('../.env.spotify.local', import.meta.url);

export function readSpotifyEnv() {
  try {
    return parseEnv(readFileSync(spotifyEnvFile, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return {};
    throw error;
  }
}

export default {
  name: 'local-spotify-playback',
  apply: 'serve',
  configureServer(server) {
    const env = { ...readSpotifyEnv(), ...process.env };
    server.middlewares.use(async (request, response, next) => {
      if (request.url?.split('?')[0] !== '/api/now-playing') return next();
      if (request.method !== 'GET') {
        response.writeHead(405, { Allow: 'GET' }).end();
        return;
      }
      const playback = await nowPlaying(env);
      response.writeHead(playback.status, Object.fromEntries(playback.headers));
      response.end(await playback.text());
    });
  },
};
