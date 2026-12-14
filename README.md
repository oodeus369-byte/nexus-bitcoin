# Bitcoin — Nexus Hub

Painel Bitcoin **dentro do dashboard financeiro Nexus Hub** do Obsidian, sem modificar o plugin Nexus Hub.

## Instalação

BRAT: adicione `oodeus369-byte/nexus-bitcoin`. Ou copie `main.js` e `manifest.json` para `.obsidian/plugins/nexus-bitcoin/`.

Requer o Nexus Hub instalado e ativo. O plugin adiciona uma aba **₿ Bitcoin** no menu lateral do Nexus Hub; ao clicar nela, o conteúdo central vira o mini dashboard Bitcoin.

## O que faz

- Saldo em BTC com 8 casas decimais (`0,25000000 BTC`) e conversão para **SATS** (1 BTC = 100.000.000 sats).
- Valor do saldo em **BRL, USD, EUR e CHF** com formatação de cada moeda.
- Conversor: digite um valor em reais/dólar/euro/franco e veja quanto em BTC e SATS.
- Cotação automática via CoinGecko ao abrir, com cache de 15 minutos; botão ↻ para forçar atualização. Sem internet, usa o último valor em cache.
- **Acompanhamento:** tabela com a cotação diária guardada (até 30 dias).
- ⚙ configura saldo, moeda preferida, etiqueta e cor do painel.
- Comandos: `Bitcoin — configurar saldo (Nexus Hub)` e `Bitcoin — atualizar cotação`.

## Privacidade

O saldo fica em `data.json` do próprio plugin, nunca no GitHub. Nenhum dado é enviado além da consulta pública de preço ao CoinGecko.

## Versão

v1.0.0 — primeiro release.
