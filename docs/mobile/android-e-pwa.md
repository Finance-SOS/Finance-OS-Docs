# App Android Nativo, PWA & Modo Offline

O Finance OS oferece três formas de uso com sincronização automática em tempo real (**Desktop ↔ Mobile**):

## 1. App Android Nativo (APK Oficial)

O aplicativo Android é empacotado com **Capacitor 9** em modo **bundle embarcado offline-first** (abertura instantânea):

1. Acesse a página oficial de releases: **[Finance-OS-Releases](https://github.com/Finance-SOS/Finance-OS-Releases/releases/latest)**.
2. Baixe o arquivo `Financas-vX.Y.Z-release.apk` no celular.
3. Abra o arquivo para instalar (ou atualizar por cima de versões anteriores sem perder sua sessão).

### Recursos nativos no Android
- **Edge-to-Edge & Safe Areas** adaptadas à barra de status e gestos;
- **SplashScreen** nativa sem flash de tela;
- **Teclado IME nativo completo** (sugestões do Gboard, autocorreção e capitalização automática);
- **Feedback háptico** ao quitar faturas e navegar;
- **Gerenciador de Senhas do Google (Android Credential Manager)** sincronizado com `osfinance.com.br` via Digital Asset Links;
- **Sem anúncios** dentro do aplicativo nativo.

## 2. Instalar como PWA (iPhone, Android ou Desktop)

- **iPhone / iPad (Safari):** acesse [osfinance.com.br](https://www.osfinance.com.br/), toque em **Compartilhar → Adicionar à Tela de Início**.
- **Android / Desktop (Chrome / Edge):** clique no ícone de instalação na barra de endereços ou em **Menu → Instalar aplicativo**.

## 3. Fila Offline & Sync em Tempo Real

- Sem internet? Crie, edite ou quite lançamentos normalmente — a **Fila Offline** guarda as alterações localmente e sincroniza automaticamente quando a conexão voltar.
- Com internet, alterações feitas no celular aparecem no computador em segundos via `GET /api/sync`, sem recarregar a página e sem sobrescrever edições em andamento.
