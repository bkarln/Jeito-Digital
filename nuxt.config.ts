export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: true,
  css: ['~/assets/css/main.css'],
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: 'Jeito Digital',
      titleTemplate: '%s · Jeito Digital',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Estúdio de presença digital para pequenos negócios. Sites, identidade, conteúdo e um diagnóstico gratuito da sua presença online.'
        },
        { name: 'theme-color', content: '#1B3A2F' }
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: `${process.env.NUXT_APP_BASE_URL || '/'}favicon.svg`.replace(/\/{2,}/g, '/')
        },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,650;9..144,700&family=Outfit:wght@400;500;600;700&display=swap'
        }
      ]
    }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        '/servicos',
        '/trabalhos',
        '/trabalhos/padaria-aurora',
        '/trabalhos/clinica-horizonte',
        '/trabalhos/atelie-norte',
        '/trabalhos/oficina-leme',
        '/diagnostico',
        '/orcamento',
        '/sobre',
        '/contato',
        '/nao-encontrada',
        '/404.html'
      ]
    }
  }
})
