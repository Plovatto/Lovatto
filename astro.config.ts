import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://lovatto.plovatto.dev',
  trailingSlash: 'ignore',
  integrations: [
    react(),
    sitemap({ i18n: { defaultLocale: 'pt', locales: { pt: 'pt-BR', en: 'en' } } }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
