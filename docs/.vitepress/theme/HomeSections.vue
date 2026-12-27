<script setup lang="ts">
import { withBase } from 'vitepress';

const quickTracks = [
  {
    badge: '5 min · Iniciante',
    title: 'Configuração inicial & Tutorial',
    desc: 'Crie sua conta com Google ou e-mail, ajuste o Caixa ao vivo e personalize tema, privacidade e atalhos.',
    cta: 'Ler guia completo →',
    href: '/guia/primeiros-passos',
  },
  {
    badge: 'CSV & OFX · Produtividade',
    title: 'Importar extratos sem dor de cabeça',
    desc: 'Traga faturas do seu banco, organize em pastas com tetos mensais e antecipe parcelas com cálculo de desconto.',
    cta: 'Ver passo a passo →',
    href: '/guia/faturas-e-importacao',
  },
  {
    badge: 'Android & iOS · Offline-First',
    title: 'Instalar no celular & Fila Offline',
    desc: 'Baixe o APK assinado com verificação SHA-256 ou adicione como PWA para lançar gastos mesmo sem conexão.',
    cta: 'Configurar mobile →',
    href: '/mobile/android-e-pwa',
  },
];

const ecosystemLinks = [
  {
    badge: 'Produção',
    title: 'Aplicativo Web',
    desc: 'Acesse o painel completo em osfinance.com.br.',
    cta: 'Abrir app ↗',
    href: 'https://www.osfinance.com.br/',
  },
  {
    badge: 'Android APK',
    title: 'Releases & SHA-256',
    desc: 'Download direto do APK assinado e roadmap público.',
    cta: 'Baixar APK ↗',
    href: 'https://github.com/Finance-SOS/Finance-OS-Releases/releases/latest',
  },
  {
    badge: 'Monitor 24/7',
    title: 'Status dos Serviços',
    desc: 'Disponibilidade e latência em tempo real via Upptime.',
    cta: 'Ver status ↗',
    href: 'https://finance-sos.github.io/Finance-OS-Status/',
  },
  {
    badge: 'Apresentação',
    title: 'Landing Page',
    desc: 'Preview interativo dos recursos e temas do Finance OS.',
    cta: 'Explorar LP ↗',
    href: 'https://finance-sos.github.io/Finance-OS-LP/',
  },
];
</script>

<template>
  <div class="fos-home-wrapper">
    <section class="fos-home-section">
      <div class="fos-section-header fos-reveal">
        <span class="fos-eyebrow">Trilhas Rápidas</span>
        <h2 class="fos-section-title">Escolha por onde começar</h2>
        <p class="fos-section-subtitle">
          Guias diretos ao ponto para colocar seu controle financeiro para rodar em poucos minutos no computador ou no celular.
        </p>
      </div>

      <div class="fos-bento-grid">
        <a
          v-for="item in quickTracks"
          :key="item.href"
          class="fos-bento-card"
          :href="withBase(item.href)"
        >
          <span class="fos-bento-card__badge">{{ item.badge }}</span>
          <span class="fos-bento-card__title">{{ item.title }}</span>
          <span class="fos-bento-card__desc">{{ item.desc }}</span>
          <span class="fos-bento-card__cta">{{ item.cta }}</span>
        </a>
      </div>
    </section>

    <section class="fos-home-section">
      <div class="fos-shortcuts-banner fos-reveal">
        <div class="fos-shortcuts-copy">
          <strong class="fos-shortcuts-title">Busca instantânea nesta documentação</strong>
          <span class="fos-shortcuts-subtitle">
            Encontre qualquer assunto em português em milissegundos usando o teclado.
          </span>
        </div>
        <div class="fos-shortcuts-pills">
          <span class="fos-shortcut-pill"><kbd>Ctrl</kbd> + <kbd>K</kbd> Buscar na Docs</span>
          <span class="fos-shortcut-pill"><kbd>N</kbd> Nova Fatura no App</span>
          <span class="fos-shortcut-pill"><kbd>P</kbd> Modo Privacidade</span>
        </div>
      </div>
    </section>

    <section class="fos-home-section fos-home-section--last">
      <div class="fos-section-header fos-reveal">
        <span class="fos-eyebrow">Ecossistema Finance-SOS</span>
        <h2 class="fos-section-title">Tudo conectado em um só lugar</h2>
      </div>

      <div class="fos-bento-grid fos-bento-grid--4">
        <a
          v-for="item in ecosystemLinks"
          :key="item.href"
          class="fos-bento-card"
          :href="item.href"
          target="_blank"
          rel="noreferrer"
        >
          <span class="fos-bento-card__badge">{{ item.badge }}</span>
          <span class="fos-bento-card__title">{{ item.title }}</span>
          <span class="fos-bento-card__desc">{{ item.desc }}</span>
          <span class="fos-bento-card__cta">{{ item.cta }}</span>
        </a>
      </div>
    </section>
  </div>
</template>
