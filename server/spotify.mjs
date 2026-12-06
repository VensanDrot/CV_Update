// Mount this Fetch handler at the portfolio's /api/now-playing route.
let cached = { until: 0 };
let pending;
let accessToken;
let refreshRejected = false;

async function readPlayback(env) {
  if (!env.SPOTIFY_CLIENT_ID || !env.SPOTIFY_CLIENT_SECRET || !env.SPOTIFY_REFRESH_TOKEN || refreshRejected) return null;

  if (!accessToken || accessToken.until <= Date.now()) {
    const response = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        Authorization: 'Basic ' + btoa(env.SPOTIFY_CLIENT_ID + ':' + env.SPOTIFY_CLIENT_SECRET),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: env.SPOTIFY_REFRESH_TOKEN }),
      signal: AbortSignal.timeout(5000),
    });
    const token = await response.json();
    if (token.error === 'invalid_grant') refreshRejected = true;
    if (!response.ok || !token.access_token) return null;
    accessToken = { value: token.access_token, until: Date.now() + Math.max(0, token.expires_in - 60) * 1000 };
  }

  const response = await fetch('https://api.spotify.com/v1/me/player', {
    headers: { Authorization: 'Bearer ' + accessToken.value },
    signal: AbortSignal.timeout(5000),
  });
  if (response.status === 401) accessToken = undefined;
  if (!response.ok || response.status === 204) return null;

  const playback = await response.json();
  const item = playback.item;
  if (!playback.is_playing || playback.device?.is_private_session !== false || item?.type !== 'track' || item.is_local) return null;
  if (!item.external_urls?.spotify?.startsWith('https://open.spotify.com/track/')) return null;
  const images = item.album?.images ?? [];
  const artwork = images.find(image => image.width >= 96 && image.width <= 320) ?? images[0];
  return {
    title: item.name,
    artist: item.artists.map(artist => artist.name).join(', '),
    url: item.external_urls.spotify,
    artwork: artwork?.url ?? null,
    progressMs: playback.progress_ms,
    durationMs: item.duration_ms,
    sampledAt: Date.now(),
  };
}

export async function nowPlaying(env) {
  if (cached.until <= Date.now()) {
    pending ??= readPlayback(env).catch(() => null).then(track => {
      cached = { track, until: Date.now() + 15_000 };
      pending = undefined;
    });
    await pending;
  }
  return Response.json({ track: cached.track }, { headers: { 'Cache-Control': 'no-store' } });
}
