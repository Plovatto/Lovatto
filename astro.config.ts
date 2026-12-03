import react from '@astrojs/react'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://lovatto.plovatto.dev',
  trailingSlash: 'ignore',
  integrations: [react()],
})
