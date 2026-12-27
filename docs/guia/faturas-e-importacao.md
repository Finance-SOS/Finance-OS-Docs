# Faturas, Pastas & Importação CSV/OFX

## Lançamentos inteligentes

Ao clicar em **Nova Fatura** (ou pressionar `N`):
- **Tipos:** à vista, fixa/recorrente (semanal, mensal ou anual) ou parcelada em até **240x** com projeção automática nos meses seguintes.
- **Alternância Total / Parcela:** digite o valor total ou o valor de cada parcela — o Finance OS calcula o restante automaticamente.
- **Detecção automática de categoria:** reconhece palavras-chave (editáveis em **Ajustes → Categorias**) e aprende com o seu histórico.
- **Salvar e nova:** ideal para lançar várias notas fiscais seguidas sem fechar o modal.
- **Desfazer (Undo):** excluiu ou marcou como paga por engano? Clique em **Desfazer** no aviso exibido na tela.

## Organizando com Pastas

Use **Pastas** para agrupar gastos de projetos específicos (ex.: *Viagem*, *Reforma*, *IPVA*, *Casamento*):
- Selecione uma pasta existente ou crie uma nova direto no modal **Nova Fatura**, na edição inline (mobile e desktop) ou em lote pela barra de seleção múltipla.
- Clique na tag da pasta em qualquer fatura para filtrar todas as despesas daquele projeto.

## Importação de extratos bancários (CSV e OFX)

Na aba **Faturas**, clique em **Importar extrato (CSV/OFX)**:
1. Exporte o arquivo `.ofx` (recomendado) ou `.csv` no app ou internet banking do seu banco (**Nubank, Itaú, Inter, Bradesco, Santander, Mercado Pago, C6** e similares).
2. Arraste ou selecione o arquivo no Finance OS.
3. Revise a prévia: o sistema **detecta automaticamente lançamentos duplicados** e sugere a categoria de cada linha.
4. Confirme a importação em lote.

::: tip Dica para OFX vs. CSV
Sempre que o seu banco oferecer exportação **OFX**, dê preferência a ele: o formato OFX traz datas, valores e identificadores padronizados com menos chance de variação de colunas.
:::
