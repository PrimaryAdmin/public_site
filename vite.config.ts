import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // '/' for `vite` dev server, '/public_site/' for GitHub Pages production build
  base: command === 'build' ? '/public_site/' : '/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    // allow tunnels (ngrok, cloudflared, localtunnel) to forward to the dev server
    allowedHosts: true,
  },
}))
