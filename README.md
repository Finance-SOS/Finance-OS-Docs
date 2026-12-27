<div align="center">
  <img src="./docs/public/favicon.svg" alt="Finance OS Docs" width="76" height="76" />
  <h1>Finance OS — Central de Ajuda &amp; Documentação</h1>
  <p><strong>Documentação oficial do <a href="https://www.osfinance.com.br/">Finance OS</a> construída com <a href="https://vitepress.dev/">VitePress</a>, identidade visual Ocean Teal, layout responsivo mobile-first, animações suaves e busca local em português.</strong></p>

  <p>
    <a href="https://finance-sos.github.io/Finance-OS-Docs/">
      <img src="https://img.shields.io/badge/Docs_Online-Ler_Agora-156773?style=for-the-badge&logo=vitepress&logoColor=white&labelColor=0D262E" alt="Abrir Central de Ajuda" />
    </a>
    &nbsp;
    <a href="https://www.osfinance.com.br/">
      <img src="https://img.shields.io/badge/Acessar_App-osfinance.com.br-059669?style=for-the-badge&logo=google-chrome&logoColor=white&labelColor=0D262E" alt="Acessar Finance OS" />
    </a>
    &nbsp;
    <a href="https://github.com/Finance-SOS/Finance-OS-Releases/releases/latest">
      <img src="https://img.shields.io/badge/Android-Baixar_APK-0F766E?style=for-the-badge&logo=android&logoColor=white&labelColor=0D262E" alt="Baixar APK Android" />
    </a>
  </p>

  <p>
    <a href="https://github.com/Finance-SOS/Finance-OS-Docs/actions/workflows/deploy-docs.yml">
      <img src="https://github.com/Finance-SOS/Finance-OS-Docs/actions/workflows/deploy-docs.yml/badge.svg" alt="Build & Deploy Docs" />
    </a>
    <img src="https://img.shields.io/badge/VitePress-1.6-156773?style=flat-square&logo=vitepress&logoColor=white" alt="VitePress 1.6" />
    <img src="https://img.shields.io/badge/Idioma-pt--BR-059669?style=flat-square" alt="Português (BR)" />
    <img src="https://img.shields.io/badge/Licen%C3%A7a-MIT-0D262E?style=flat-square" alt="Licença MIT" />
  </p>
</div>

---

## ✨ Destaques da Central de Ajuda

- **Design Ocean Teal (Claro & Escuro):** tipografia `Inter` + `JetBrains Mono`, navbar glassmórfica, botões pílula e cartões Bento com destaque sutil no hover.
- **100% Responsivo (Mobile-First):** tipografia fluida (`clamp`), empilhamento confortável de botões em telas pequenas, menu lateral adaptativo e tabelas com rolagem horizontal suave no celular.
- **Animações Suaves & Acessíveis:** barra de progresso de leitura no topo, animações de entrada no Hero, scroll-reveal progressivo via `IntersectionObserver` nos cartões Bento e suporte completo a `prefers-reduced-motion`.
- **Busca Local Instantânea em Português (`Ctrl + K`):** indexação estática embutida no build, sem dependências externas.
- **Deploy Contínuo:** cada commit na branch `main` compila e publica automaticamente no GitHub Pages.

---

## 📚 Mapa da Documentação

| Seção | Guia | Assuntos cobertos |
| :--- | :--- | :--- |
| **Guia de Uso** | [Primeiros Passos & Atalhos](https://finance-sos.github.io/Finance-OS-Docs/guia/primeiros-passos) | Login Google/e-mail, tutorial guiado, atalhos de teclado e personalização |
| **Guia de Uso** | [Caixa ao Vivo & Receitas](https://finance-sos.github.io/Finance-OS-Docs/guia/caixa-e-receitas) | Cálculo do saldo real, regra de vencimento, carryover e ajuste manual |
| **Guia de Uso** | [Faturas, Pastas & CSV/OFX](https://finance-sos.github.io/Finance-OS-Docs/guia/faturas-e-importacao) | Parcelamento até 240x, pastas, ações em lote, antecipação e importação bancária |
| **Guia de Uso** | [Assistente Financeiro Local](https://finance-sos.github.io/Finance-OS-Docs/guia/assistente-local) | Comandos em português natural 100% offline, sem API externa |
| **Guia de Uso** | [Compras Futuras & Metas](https://finance-sos.github.io/Finance-OS-Docs/guia/compras-e-metas) | Simulador de impacto em 6/12 meses e acompanhamento de metas |
| **Mobile & Offline** | [App Android, PWA & Offline](https://finance-sos.github.io/Finance-OS-Docs/mobile/android-e-pwa) | Instalação do APK assinado (SHA-256), PWA iOS/Desktop e Fila Offline |
| **Confiança** | [Segurança & LGPD (40 Controles)](https://finance-sos.github.io/Finance-OS-Docs/seguranca/seguranca-e-lgpd) | AES-256-GCM, JWT, privacidade, exportação JSON e exclusão definitiva |
| **Novidades** | [Histórico de Versões](https://finance-sos.github.io/Finance-OS-Docs/changelog) | Registro das principais entregas do Finance OS |

---

## 🗂️ Estrutura do Projeto

```text
Finance-OS-Docs/
├── .github/workflows/
│   └── deploy-docs.yml          # Build + Deploy automático no GitHub Pages
├── docs/
│   ├── .vitepress/
│   │   ├── config.ts            # Navegação, sidebar, SEO, fontes e busca pt-BR
│   │   └── theme/
│   │       ├── index.ts         # Registro do tema customizado
│   │       ├── Layout.vue       # Scroll-reveal + barra de progresso
│   │       ├── ReadingProgress.vue
│   │       └── custom.css       # Tokens Ocean Teal, responsividade e animações
│   ├── public/favicon.svg
│   ├── guia/                    # Guias práticos de uso
│   ├── mobile/                  # App Android, PWA e modo offline
│   ├── seguranca/               # Segurança & conformidade LGPD
│   ├── changelog.md
│   └── index.md                 # Página inicial com Hero + Bento Grid
└── package.json
```

---

## 💻 Desenvolvimento Local

Pré-requisito: **Node.js 20+** (recomendado Node 24).

```bash
# 1. Instalar dependências
npm install

# 2. Subir servidor de desenvolvimento com hot-reload
npm run docs:dev

# 3. Gerar build de produção (docs/.vitepress/dist)
npm run docs:build

# 4. Pré-visualizar o build localmente
npm run docs:preview
```

---

## ✍️ Como Contribuir com Novos Guias

1. Crie ou edite um arquivo `.md` dentro de `docs/guia/`, `docs/mobile/` ou `docs/seguranca/`.
2. Se criar uma nova página, registre o link na `sidebar` em [`docs/.vitepress/config.ts`](./docs/.vitepress/config.ts).
3. Rode `npm run docs:build` para validar links internos e o build estático antes de abrir um Pull Request.

---

## 🌐 Ecossistema Finance-SOS

| Repositório | Função | Link |
| :--- | :--- | :--- |
| **Finance OS (App Web)** | Aplicativo principal em produção | [osfinance.com.br](https://www.osfinance.com.br/) |
| **Finance-OS-LP** | Landing page institucional com preview interativo | [finance-sos.github.io/Finance-OS-LP](https://finance-sos.github.io/Finance-OS-LP/) |
| **Finance-OS-Releases** | Distribuição pública de APKs Android + SHA-256 + Roadmap | [github.com/Finance-SOS/Finance-OS-Releases](https://github.com/Finance-SOS/Finance-OS-Releases) |
| **Finance-OS-Status** | Monitoramento 24/7 e Status Page (Upptime) | [finance-sos.github.io/Finance-OS-Status](https://finance-sos.github.io/Finance-OS-Status/) |
| **Finance-OS-E2E** | Suíte automatizada de testes E2E (Playwright) | [github.com/Finance-SOS/Finance-OS-E2E](https://github.com/Finance-SOS/Finance-OS-E2E) |

---

<div align="center">
  <sub>Mantido pela organização <a href="https://github.com/Finance-SOS">Finance-SOS</a> · Publicado sob a <a href="./LICENSE">Licença MIT</a>.</sub>
</div>
