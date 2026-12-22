# Bitcoin — Nexus Hub

Dashboard Bitcoin como **uma página própria do Obsidian**, integrada ao ecossistema Nexus Hub — sem modificar o bundle do plugin financeiro.

## Instalação

BRAT: adicione `oodeus369-byte/nexus-bitcoin`. Ou copie `main.js` e `manifest.json` para `.obsidian/plugins/nexus-bitcoin/`.

Requer o Nexus Hub instalado e ativo. O plugin cria a aba **₿ Bitcoin** (view `nexus-bitcoin-view`), abre pelo ícone na ribbon, pelo comando **Abrir Bitcoin** ou pelo item **₿ Bitcoin** no menu lateral do Nexus Hub. O conteúdo original dele (Transações do Mês etc.) não é alterado.

## O que faz

- **Seletor BTC ↔ SATS:** clica em um e o valor muda — tanto ao **adicionar** quanto ao **visualizar**. A unidade escolhida fica salva.
- **Adicionar/editar saldo:** botão **＋ Saldo** abre um modal com o seletor BTC/SATS, quantidade, moeda preferida, etiqueta e cor. Ao alternar, o valor digitado é convertido na hora e o equivalente aparece abaixo.
- Saldo em BTC com 8 casas decimais (`0,25000000 BTC`) ou em SATS (`25.000.000 SATS`), com o valor equivalente sempre visível em seguida.
- Valor do saldo em **BRL, USD, EUR, CHF e Guarani (PYG)**, com a formatação de cada moeda. Como a CoinGecko não publica PYG, o Guarani é derivado do preço em dólar × taxa USD/PYG (ExchangeRate-API, com cache de 6h).
- **Variação 24h** (verde/vermelho), valor de mercado, volume 24h e máxima/mínima do dia.
- **Gráfico de preço** com as cotações coletadas (canvas, sem dependência externa).
- **Conversor:** digite um valor em reais/dólar/euro/franco/guarani e veja quanto em BTC e SATS.
- **Acompanhamento:** tabela com a cotação diária guardada (até 30 dias).
- **Acompanhamento do investimento:** botão **＋ Compra** registra data, quantidade (BTC/SATS), moeda e preço pago; o painel mostra total investido, preço médio, lucro/prejuízo e ROI na moeda preferida, com lista de compras removível.
- **Projeção e metas:** meta em BTC/SATS com barra de progresso; simulador de preço-alvo ("se o BTC chegar a...") e de aportes mensais mantendo a cotação de hoje.
- **Evolução do patrimônio:** valor da reserva ao longo dos dias registrados, com variação no período e gráfico próprio.
- **Alerta de cotação:** defina acima/abaixo de um preço na moeda preferida e o plugin avisa uma vez quando a cotação atingir o valor.
- **Lançamento a partir do Nexus Hub:** no modal **Adicionar Transação** original, o plugin injeta *"É transação em Bitcoin"* com seletor BTC/SATS. Marcado, o campo Valor é lido na unidade escolhida: **Receita soma** esse BTC ao saldo (recebimento) e **Despesa diminui** (saída/gasto), registrando no acompanhamento; o valor salvo no Nexus Hub é convertido para o equivalente em R$ para não quebrar os totais dele. Excluir a transação no Nexus Hub desfaz o movimento. **Corrigir o Tipo da transação (Despesa↔Receita) depois de lançar também vale:** o lançamento vira Saída↔Recebimento e o saldo é ajustado — inclusive em lançamentos antigos já errados, corrigidos sozinhos ao carregar. O bundle do Nexus Hub não é modificado.
- **Visual alinhado ao Nexus Hub:** hero com halo ₿ e brilho, seções em cards escuros arredondados, títulos no accent do tema, pills de estatística com hover (lift + glow), barra de meta em gradiente laranja e modais com inputs em largura cheia.
- **Carteira watch-only (chave pública):** importe a **xpub/ypub/zpub** da sua carteira do celular (botão **👁 Carteira** no painel) e o plugin deriva os endereços, soma o **saldo on-chain** e lista as **movimentações** direto da rede (blockstream.info/mempool.space) — sem chave privada, sem seed, sem digitar lançamento. O saldo exibido **soma** carteira + manual como um só; o ＋ Saldo continua editando a parte manual. Gap limit de 20 endereços por cadeia; atualização espaçada com retry entre dois provedores.
- Cotação via CoinGecko ao abrir, com cache de 15 minutos; botão **↻ Atualizar** força a atualização. Enquanto a aba está aberta, atualiza sozinha a cada 60 s. Sem internet, mantém o último valor salvo.
- Comandos: **Abrir Bitcoin**, **Bitcoin — adicionar saldo** e **Bitcoin — registrar compra**.

## Celular

O manifesto declara `isDesktopOnly: false`, então o plugin aparece para instalar no Obsidian Mobile. A layout se adapta a telas estreitas: KPIs em uma coluna, botões e seletor com 40 px de altura para toque, moedas em duas colunas e a tabela de histórico com rolagem horizontal. O gráfico é redesenhado ao girar a tela.

## Privacidade

O saldo fica em `data.json` do próprio plugin, nunca no GitHub. Nenhum dado é enviado além da consulta pública de preço ao CoinGecko e da taxa USD/PYG à ExchangeRate-API.

## Versão

v1.8.0 — frente visual alinhada ao Nexus Hub (cards, hero com halo, títulos no accent, pills com hover); v1.7.0 — carteira watch-only por chave pública (xpub/ypub/zpub): saldo on-chain e movimentações da rede somados ao manual; v1.6.1 — correção: trocar o Tipo da transação (Despesa↔Receita) no Nexus Hub corrige o lançamento e o saldo; v1.6.0 — lançamento em BTC/SATS a partir do Adicionar Transação do Nexus Hub (receita soma, despesa subtrai no saldo).
