export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: {
    enabled: true,
    disableAuthorization: true
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE ?? 'https://localhost:5001',
    },
  },

  // Tabler: estilos + ícones (o JS é carregado em app/plugins/tabler.client.ts)
  css: [
    '@tabler/core/dist/css/tabler.min.css',
    '@tabler/icons-webfont/dist/tabler-icons.min.css',
    '~/assets/css/main.css',
    '~/assets/css/table-sort.css',
    '~/assets/css/bootstrap-hacks.css'
  ],

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      titleTemplate: (title?: string) => (title ? `${title} · Atlas` : 'Atlas'),
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    },
  },
})
