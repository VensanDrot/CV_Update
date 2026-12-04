# Vensan Drot · CV website

A static Astro site built with Vite and the official React integration. The career timeline uses server-rendered React and native HTML disclosures, so it works without client-side JavaScript.

## Development

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The production build is written to `dist/`. Edit `src/cv.js` to update projects, roles, education, skills, and contact links. The project routes are generated from that file. The downloadable résumé and portfolio images are in `public/`.

Career information is based on [LinkedIn](https://www.linkedin.com/in/vensandrot/) and the [existing portfolio and résumé](https://www.vensandrot.com/).
# CV_Update

## Spotify now playing

### Local development

1. Create a Web API app in the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) and register `http://127.0.0.1:4389/spotify/callback` as a redirect URI.
2. Create `.env.spotify.local` in the project root with `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET` from the dashboard. Git ignores this file.
3. Run `npm run spotify:authorize` and open the printed URL. Approve read-only access to playback. The command saves the refresh token locally.
4. Start or restart `npm run dev` and play a track in Spotify. The hero card updates when the page loads and then every 30 seconds while visible.

### Production hosting

The card is enabled at build time with `PUBLIC_SPOTIFY_NOW_PLAYING_URL=/api/now-playing`.
Mount the Fetch-compatible `nowPlaying(env)` handler from `server/spotify.mjs`
on that path in your hosting platform. Supply `SPOTIFY_CLIENT_ID`,
`SPOTIFY_CLIENT_SECRET`, and `SPOTIFY_REFRESH_TOKEN` as server secrets.
Authorize your account through Spotify's Authorization Code flow with the
`user-read-playback-state` scope. Reauthorize when the refresh token expires.
The card appears only when a track is playing outside a private session.
