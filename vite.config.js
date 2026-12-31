import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path'
import fs from 'fs'

// One place for the public address (site.config.json). Everything that needs a full URL reads it.
const SITE_URL = JSON.parse(fs.readFileSync(new URL('./site.config.json', import.meta.url), 'utf8')).url.replace(/\/$/, '')

function siteUrl() {
  return {
    name: 'site-url',
    transformIndexHtml(html) {
      const head = SITE_URL
        ? [
            `<link rel="canonical" href="${SITE_URL}/" />`,
            `<meta property="og:url" content="${SITE_URL}/" />`,
            `<link rel="alternate" hreflang="he" href="${SITE_URL}/" />`,
            `<link rel="alternate" hreflang="en" href="${SITE_URL}/?lang=en" />`,
            `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
          ].join('\n    ')
        : ''
      return html.replaceAll('%SITE_URL%', SITE_URL).replace('<!-- %SITE_LINKS% -->', head)
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', ...(SITE_URL ? ['', `Sitemap: ${SITE_URL}/sitemap.xml`] : [])].join('\n') + '\n'
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (SITE_URL) {
        const today = new Date().toISOString().slice(0, 10)
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="he" href="${SITE_URL}/" />
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}/?lang=en" />
  </url>
</urlset>
`
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), siteUrl()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
