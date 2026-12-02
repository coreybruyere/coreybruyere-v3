// @ts-check
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://www.coreybruyere.com',
  // Match v3's URLs (/about/, /tag/css/) so existing links keep working.
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({ filter: page => !page.includes('/archive/v3/') }),
  ],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
})
