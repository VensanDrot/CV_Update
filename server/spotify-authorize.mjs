import { randomBytes } from 'node:crypto';
import { createServer } from 'node:http';
import { chmodSync, writeFileSync } from 'node:fs';
import { readSpotifyEnv, spotifyEnvFile } from './spotify-dev.mjs';

const { SPOTIFY_CLIENT_ID: clientId, SPOTIFY_CLIENT_SECRET: clientSecret } = readSpotifyEnv();
if (!clientId || !clientSecret) {
  console.error('Add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to .env.spotify.local first.');
  process.exit(1);
}

const redirectUri = 'http://127.0.0.1:4389/spotify/callback';
const state = randomBytes(32).toString('hex');
const authorize = new URL('https://accounts.spotify.com/authorize');
authorize.search = new URLSearchParams({
  client_id: clientId,
  response_type: 'code',
  redirect_uri: redirectUri,
  scope: 'user-read-playback-state',
  state,
}).toString();

let processing = false;
const server = createServer(async (request, response) => {
  const url = new URL(request.url, redirectUri);
  if (url.pathname !== '/spotify/callback' || url.searchParams.get('state') !== state || processing) {
    response.writeHead(404).end();
    return;
  }
  processing = true;

  try {
    const code = url.searchParams.get('code');
    if (!code) throw new Error('Authorization was declined.');
    const tokenResponse = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        Authorization: 'Basic ' + btoa(clientId + ':' + clientSecret),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: redirectUri }),
      signal: AbortSignal.timeout(10000),
    });
    const token = await tokenResponse.json();
    if (!tokenResponse.ok || !token.refresh_token) throw new Error('Spotify did not issue a refresh token.');
    writeFileSync(spotifyEnvFile, [
      'SPOTIFY_CLIENT_ID=' + JSON.stringify(clientId),
      'SPOTIFY_CLIENT_SECRET=' + JSON.stringify(clientSecret),
      'SPOTIFY_REFRESH_TOKEN=' + JSON.stringify(token.refresh_token),
      '',
    ].join('\n'), { mode: 0o600 });
    chmodSync(spotifyEnvFile, 0o600);
    response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Spotify connected. Restart the portfolio dev server.');
    console.log('Spotify connected. Restart the portfolio dev server.');
  } catch {
    response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Spotify authorization failed. Check the app settings and try again.');
    process.exitCode = 1;
  } finally {
    clearTimeout(expiration);
    server.close();
  }
});

const expiration = setTimeout(() => {
  console.error('Spotify authorization timed out.');
  process.exitCode = 1;
  server.close();
}, 300_000);

server.on('error', () => {
  clearTimeout(expiration);
  console.error('Could not start the Spotify callback listener on port 4389.');
  process.exitCode = 1;
});
server.listen(4389, '127.0.0.1', () => console.log('Open this URL to connect Spotify:\n' + authorize.href));
