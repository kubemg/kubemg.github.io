import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'

// The repository is named kubemg.github.io, so the site is served from the root
// of the domain and needs no `base`.
export default defineConfig({
  site: 'https://kubemg.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
})
