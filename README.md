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
- Cotação via CoinGecko ao abrir, com cache de 15 minutos; botão **↻ Atualizar** força a atualização. Enquanto a aba está aberta, atualiza sozinha a cada 60 s. Sem internet, mantém o último valor salvo.
- Comandos: **Abrir Bitcoin** e **Bitcoin — adicionar saldo**.

## Celular

O manifesto declara `isDesktopOnly: false`, então o plugin aparece para instalar no Obsidian Mobile. A layout se adapta a telas estreitas: KPIs em uma coluna, botões e seletor com 40 px de altura para toque, moedas em duas colunas e a tabela de histórico com rolagem horizontal. O gráfico é redesenhado ao girar a tela.

## Privacidade

O saldo fica em `data.json` do próprio plugin, nunca no GitHub. Nenhum dado é enviado além da consulta pública de preço ao CoinGecko e da taxa USD/PYG à ExchangeRate-API.

## Versão

v1.3.0 — moeda Guarani (PYG) no saldo, no conversor, no modal e no histórico.
