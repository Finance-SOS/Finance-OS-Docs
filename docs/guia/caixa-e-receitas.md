# Caixa ao Vivo & Receitas

O Finance OS foi desenhado para mostrar o dinheiro que você **realmente tem disponível hoje**, evitando a falsa sensação de saldo causada por receitas futuras.

## Como o Caixa é calculado

No modo **Automático** (padrão):

```text
Caixa Atual = (Todas as receitas com data ≤ hoje) − (Todas as faturas marcadas como pagas) + Ajuste manual
```

- **Regra estrita de vencimento (`isIncomeDue`):** receitas cadastradas com data futura aparecem como *A Vencer* e só passam a compor o Caixa e as entradas do Dashboard a partir do dia em que vencem.
- **Liquidação automática:** no dia do vencimento de uma receita, o sistema exibe um aviso na Central de Notificações e a marca automaticamente como **Recebida**.
- **Saldo acumulado (*Carryover*):** o saldo livre de meses anteriores é somado automaticamente ao painel do mês atual, garantindo continuidade real do seu fluxo de caixa.

## Ajuste manual e modo manual do Caixa

Clique diretamente na pílula **Caixa** no cabeçalho para:
- **Reconciliar com seu banco (Modo Automático com ajuste):** informe o valor exato da sua conta bancária hoje e o Finance OS calcula automaticamente a diferença (com opção de **Desfazer**).
- **Definir saldo fixo (Modo Manual):** ideal para quem prefere controlar o valor do caixa manualmente.
