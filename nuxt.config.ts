// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

const siteUrl =
  process.env.NUXT_SITE_URL ||
  process.env.CF_PAGES_URL ||
  'https://voyageclock.marcelorodrigo.com'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: false,
  site: {
    url: siteUrl,
    name: 'VoyageClock',
  },
  sitemap: {
    zeroRuntime: true,
    exclude: [
      '/plan/result',
      ...['pt', 'es', 'fr', 'nl'].map(locale => `/${locale}/plan/result`),
    ],
  },
  devtools: { enabled: true },
  modules: ['@nuxt/test-utils/module', '@nuxtjs/seo', '@nuxt/eslint', '@nuxtjs/i18n', '@ui-sdk/vue'],
  css: ['~/assets/css/tailwind.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  ogImage: { enabled: false },
  aiReady: { llmsFullTxt: false },
  nitro: {
    prerender: {
      routes: [
        '/plan/result',
        ...['pt', 'es', 'fr', 'nl'].flatMap(locale => [
          `/${locale}`,
          `/${locale}/plan`,
          `/${locale}/plan/result`,
          `/${locale}/science`,
        ]),
      ],
    },
  },
  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    langDir: 'locales',
    detectBrowserLanguage: false,
    baseUrl: siteUrl,
    locales: [
      { code: 'en', language: 'en', name: 'English', file: 'en.json' },
      { code: 'pt', language: 'pt-BR', name: 'Português (Brasil)', file: 'pt.json' },
      { code: 'es', language: 'es', name: 'Español', file: 'es.json' },
      { code: 'fr', language: 'fr', name: 'Français', file: 'fr.json' },
      { code: 'nl', language: 'nl', name: 'Nederlands', file: 'nl.json' },
    ],
    vueI18n: '../i18n.config.ts',
  },
})
