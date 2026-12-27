# Segurança & Conformidade LGPD (40 Controles)

O Finance OS implementa **40 controles de segurança, privacidade e conformidade com a LGPD (Lei nº 13.709/2018)**.

## Autenticação & Controle de Acesso

- Senhas armazenadas com hash **bcryptjs** (custo 12) e política de senha forte.
- Sessões assinadas com **JWT `HS256`** (`iss`, `aud`, `sub`, `jti`) e validação de `tokenVersion` no banco em todas as rotas.
- **Cookies `HttpOnly`** na web e proteção contra CSRF.
- **Lockout atômico** contra força bruta (login, troca de senha, exclusão de conta e OTP).
- **Encerramento remoto** de todas as sessões ativas em **Ajustes → Segurança**.
- Recuperação de senha por código temporário (**OTP CSPRNG de 6 dígitos**) vinculado ao usuário.

## Proteção de Dados

- Isolamento estrito por `userId` em todas as 11 coleções (zero IDOR).
- Criptografia opcional **AES-256-GCM** para dados sensíveis (telefone, biografia, ocupação e notas).
- Cabeçalhos **HSTS (`preload`)**, **CSP**, `Cache-Control: no-store` nas APIs e sanitização contra NoSQL Injection / Prototype Pollution.
- **Limpeza completa do cache local** (`localStorage` + fila offline + histórico do Assistente no `sessionStorage`) ao sair da conta.

## Direitos do Titular (LGPD)

- Páginas públicas permanentes: [Sobre](https://www.osfinance.com.br/sobre), [Privacidade](https://www.osfinance.com.br/privacidade), [Cookies](https://www.osfinance.com.br/cookies) e [Termos](https://www.osfinance.com.br/termos).
- Consentimento granular de cookies (opt-in explícito para AdSense e Microsoft Clarity em Consent Mode V2).
- **Portabilidade:** exporte todos os seus dados em JSON a qualquer momento em **Ajustes → Dados**.
- **Exclusão definitiva:** remova permanentemente sua conta e todas as 11 coleções diretamente no aplicativo.

## Reporte de Vulnerabilidades

Encontrou uma falha de segurança? **Não abra uma issue pública.** Consulte a [Política de Segurança da organização Finance-SOS](https://github.com/Finance-SOS/.github/blob/main/SECURITY.md).
