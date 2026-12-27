import { defineConfig } from 'vitepress';

const rawBase = (process.env.VITE_BASE_PATH || '/Finance-OS-Docs/').trim();
const normalizedBase =
  !rawBase || rawBase === '/'
    ? '/'
    : `/${rawBase.replace(/\/+/g, '/').replace(/^\/+|\/+$/g, '')}/`;

export default defineConfig({
  lang: 'pt-BR',
  title: 'Finance OS Docs',
  description:
    'Central de ajuda e documentação oficial do Finance OS — Caixa ao vivo, Faturas, CSV/OFX, Assistente 100% Local, App Android e Segurança/LGPD.',
  base: normalizedBase,
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${normalizedBase}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#156773' }],
    ['meta', { name: 'viewport', content: 'width=device-width, initial-scale=1.0' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Finance OS Docs — Central de Ajuda' }],
    [
      'meta',
      {
        property: 'og:description',
        content:
          'Guias completos do Finance OS: Caixa ao vivo, Faturas, CSV/OFX, Assistente 100% Local, Android/PWA e Segurança & LGPD.',
      },
    ],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap',
      },
    ],
  ],
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'Finance OS Docs',
    nav: [
      { text: 'Guia', link: '/guia/primeiros-passos' },
      { text: 'Android & PWA', link: '/mobile/android-e-pwa' },
      { text: 'Segurança', link: '/seguranca/seguranca-e-lgpd' },
      { text: 'Changelog', link: '/changelog' },
      {
        text: 'Ecossistema',
        items: [
          { text: 'Acessar App Web', link: 'https://www.osfinance.com.br/' },
          { text: 'Landing Page', link: 'https://finance-sos.github.io/Finance-OS-LP/' },
          {
            text: 'Baixar APK Android',
            link: 'https://github.com/Finance-SOS/Finance-OS-Releases/releases/latest',
          },
          { text: 'Status 24/7', link: 'https://finance-sos.github.io/Finance-OS-Status/' },
        ],
      },
    ],
    sidebar: [
      {
        text: 'Guia de Uso',
        collapsed: false,
        items: [
          { text: 'Primeiros Passos & Atalhos', link: '/guia/primeiros-passos' },
          { text: 'Caixa ao Vivo & Receitas', link: '/guia/caixa-e-receitas' },
          { text: 'Faturas, Pastas & CSV/OFX', link: '/guia/faturas-e-importacao' },
          { text: 'Assistente Financeiro Local', link: '/guia/assistente-local' },
          { text: 'Compras Futuras & Metas', link: '/guia/compras-e-metas' },
        ],
      },
      {
        text: 'Mobile & Offline',
        collapsed: false,
        items: [
          { text: 'App Android, PWA & Offline', link: '/mobile/android-e-pwa' },
        ],
      },
      {
        text: 'Confiança & Operação',
        collapsed: false,
        items: [
          { text: 'Segurança & LGPD (40 Controles)', link: '/seguranca/seguranca-e-lgpd' },
          { text: 'Histórico de Versões', link: '/changelog' },
        ],
      },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/Finance-SOS' }],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Buscar na documentação',
            buttonAriaLabel: 'Buscar na documentação',
          },
          modal: {
            noResultsText: 'Nenhum resultado encontrado para',
            resetButtonTitle: 'Limpar busca',
            footer: {
              selectText: 'selecionar',
              navigateText: 'navegar',
              closeText: 'fechar',
            },
          },
        },
      },
    },
    outline: {
      level: [2, 3],
      label: 'Nesta página',
    },
    lastUpdated: {
      text: 'Atualizado em',
      formatOptions: {
        dateStyle: 'medium',
      },
    },
    docFooter: {
      prev: 'Página anterior',
      next: 'Próxima página',
    },
    darkModeSwitchLabel: 'Aparência',
    lightModeSwitchTitle: 'Mudar para modo claro',
    darkModeSwitchTitle: 'Mudar para modo escuro',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Voltar ao topo',
    footer: {
      message: 'Documentação oficial do Finance OS · Organização Finance-SOS',
      copyright: '© 2026 Finance OS · Licença MIT',
    },
  },
});
