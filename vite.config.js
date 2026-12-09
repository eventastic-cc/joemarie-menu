import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Link previews (WhatsApp etc.) need the full web address of the share image.
// Netlify provides the site address as URL during the build; set SITE_URL to override it.
const siteUrl = (process.env.SITE_URL || process.env.URL || '').replace(/\/$/, '')

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
    },
  ],
  base: './',
})
