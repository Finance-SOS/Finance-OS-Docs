# Histórico de Versões (Changelog)

Acompanhe as principais evoluções do **Finance OS**. Para baixar o APK de qualquer release, acesse [Finance-OS-Releases](https://github.com/Finance-SOS/Finance-OS-Releases/releases).

## v3.0.12 — *Tema Obsidian Graphite / Pearl Alabaster & Metas Inteligentes*

- **Previsão & Prazo Inteligente nas Metas:** previsão de data de conclusão baseada no ritmo real de depósitos ou na folga mensal média, definição de data alvo (`targetDate`) persistida no MongoDB e 3 ritmos inteligentes (**Tranquilo**, **Equilibrado** e **Acelerado**) alinhados exatamente aos blocos pendentes da tabela.
- **Tema Visual Modernizado:** superfícies **Obsidian Graphite** no modo escuro (profundidade grafite com destaque limpo para a cor de acento e brilho especular no topo dos cards) e **Pearl Alabaster** no modo claro.
- **Título Dinâmico por Aba:** a aba do navegador agora reflete automaticamente cada tela (*Visão Geral*, *Faturas*, *Receitas*, *Compras Futuras*, *Metas de Economia*, *Ajustes*) e limpa `/login` após a autenticação.
- **Segurança & Qualidade:** `glob@15.0.21` corrigido sem downgrade do `vite-plugin-pwa`, `0 vulnerabilities` no `npm audit` e suíte expandida para **36 arquivos / 239 testes** no Vitest.

## v3.0.x — *Ocean Teal Bento, Assistente Local & Android Nativo*

- **Tutorial Guiado de Primeiro Acesso:** tour interativo em 7 etapas com spotlight inteligente, persistido em `onboardingCompleted` e reexecutável no menu do perfil ou `Ctrl+K`.
- **Seletor de Pastas na Edição Inline:** escolha ou crie pastas diretamente na edição de faturas e receitas (mobile e desktop), incluindo todas as pastas salvas.
- **Teclado Android (Gboard/IME) Nativo:** desativado `captureInput` no Capacitor 9 e adicionada capitalização automática (`autoCapitalize="sentences"`), restaurando sugestões e autocorreção.
- **Botão do Assistente Inteligente:** ocultação automática durante edições inline, modais abertos e teclado virtual ativo.
- **Cabeçalho Centralizado & Barra Mobile Fixa:** navegação desktop centralizada em grid de 3 colunas e barra inferior mobile renderizada via portal diretamente no `document.body`.
- **App Android Nativo (Capacitor 9):** bundle embarcado offline-first, ícones adaptativos vetoriais da carteira (sem sombreamento de `drawable-v24`), Android Credential Manager + Digital Asset Links e releases automáticas SemVer por commit espelhadas para `Finance-OS-Releases`.
- **Assistente Financeiro 100% Local:** consultas, lançamento por mensagem com revisão, simulação de parcelas e dicas offline.
