# Bitcoin — Nexus Hub

Dashboard Bitcoin como **uma página própria do Obsidian**, integrada ao ecossistema Nexus Hub — sem modificar o bundle do plugin financeiro.

## Instalação

BRAT: adicione `oodeus369-byte/nexus-bitcoin`. Ou copie `main.js` e `manifest.json` para `.obsidian/plugins/nexus-bitcoin/`.

Requer o Nexus Hub instalado e ativo. O plugin cria a aba **₿ Bitcoin** (view `nexus-bitcoin-view`), abre pelo ícone na ribbon, pelo comando **Abrir Bitcoin** ou pelo item **₿ Bitcoin** no menu lateral do Nexus Hub. O conteúdo original dele (Transações do Mês etc.) não é alterado.

## O que faz

- **Adicionar/editar saldo:** botão **＋ Saldo** abre um modal para informar a quantidade em BTC, moeda preferida, etiqueta e cor.
- Saldo em BTC com 8 casas decimais (`0,25000000 BTC`) e conversão para **SATS** (1 BTC = 100.000.000 sats).
- Valor do saldo em **BRL, USD, EUR e CHF** com a formatação de cada moeda.
- **Variação 24h** (verde/vermelho), valor de mercado, volume 24h e máxima/mínima do dia.
- **Gráfico de preço** com as cotações coletadas (canvas, sem dependência externa).
- **Conversor:** digite um valor em reais/dólar/euro/franco e veja quanto em BTC e SATS.
- **Acompanhamento:** tabela com a cotação diária guardada (até 30 dias).
- Cotação via CoinGecko ao abrir, com cache de 15 minutos; botão **↻ Atualizar** força a atualização. Enquanto a aba está aberta, atualiza sozinha a cada 60 s. Sem internet, mantém o último valor salvo.
- Comandos: **Abrir Bitcoin** e **Bitcoin — adicionar saldo**.

## Privacidade

O saldo fica em `data.json` do próprio plugin, nunca no GitHub. Nenhum dado é enviado além da consulta pública de preço ao CoinGecko.

## Versão

v1.1.0 — aba Bitcoin própria, modal de saldo e botões funcionais.
