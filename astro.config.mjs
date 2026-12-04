import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import spotifyDev from './server/spotify-dev.mjs';

export default defineConfig({ integrations: [react()], devToolbar: { enabled: false }, vite: { plugins: [spotifyDev] } });
