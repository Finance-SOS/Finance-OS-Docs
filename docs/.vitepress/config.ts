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
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${normalizedBase}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#156773' }],
  ],
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'Finance OS Docs',
    nav: [
      { text: 'Guia', link: '/guia/primeiros-passos' },
      { text: 'Android & PWA', link: '/mobile/android-e-pwa' },
      { text: 'Segurança & LGPD', link: '/seguranca/seguranca-e-lgpd' },
      { text: 'Changelog', link: '/changelog' },
      { text: 'Acessar App', link: 'https://www.osfinance.com.br/' },
    ],
    sidebar: [
      {
        text: 'Guia de Uso',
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
        items: [
          { text: 'App Android, PWA & Offline', link: '/mobile/android-e-pwa' },
        ],
      },
      {
        text: 'Confiança & Operação',
        items: [
          { text: 'Segurança & LGPD (40 Controles)', link: '/seguranca/seguranca-e-lgpd' },
          { text: 'Histórico de Versões', link: '/changelog' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Finance-SOS' },
    ],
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
      label: 'Nesta página',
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
