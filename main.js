var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};

// src/core.js
var require_core = __commonJS({
  "src/core.js"(exports2, module2) {
    (function(global) {
      "use strict";
      var MOEDAS = [
        { id: "BRL", locale: "pt-BR", symbol: "R$" },
        { id: "USD", locale: "en-US", symbol: "$" },
        { id: "EUR", locale: "de-DE", symbol: "\u20AC" },
        { id: "CHF", locale: "de-CH", symbol: "CHF" },
        { id: "PYG", locale: "es-PY", symbol: "Gs" }
      ];
      var DEFAULTS = {
        btc: 0,
        moeda: "BRL",
        precos: null,
        atualizadoEm: null,
        historico: [],
        amostras: [],
        mercado: null,
        unidade: "BTC",
        operacoes: [],
        metaBtc: 0,
        alerta: null,
        etiqueta: "Bitcoin",
        cor: "#f7931a"
      };
      function normalizar(raw) {
        var s = raw && typeof raw === "object" ? raw : {};
        var moeda = MOEDAS.some(function(m) {
          return m.id === s.moeda;
        }) ? s.moeda : "BRL";
        return {
          btc: Number(s.btc) > 0 ? Number(s.btc) : 0,
          moeda,
          precos: s.precos && typeof s.precos === "object" ? s.precos : null,
          atualizadoEm: s.atualizadoEm || null,
          historico: Array.isArray(s.historico) ? s.historico.slice(-30) : [],
          amostras: Array.isArray(s.amostras) ? s.amostras.slice(-120) : [],
          mercado: s.mercado && typeof s.mercado === "object" ? s.mercado : null,
          unidade: s.unidade === "SATS" ? "SATS" : "BTC",
          operacoes: Array.isArray(s.operacoes) ? s.operacoes.filter(function(op) {
            return op && isFinite(Number(op.btc)) && Number(op.btc) > 0 && isFinite(Number(op.precoUnit)) && Number(op.precoUnit) > 0 && typeof op.data === "string" && op.data;
          }).map(function(op, i) {
            return {
              id: String(op.id || "op" + i),
              txId: op.txId ? String(op.txId) : null,
              tipo: op.tipo === "recebimento" || op.tipo === "saida" ? op.tipo : "compra",
              data: op.data,
              btc: Number(op.btc),
              moeda: MOEDAS.some(function(m) {
                return m.id === op.moeda;
              }) ? op.moeda : "BRL",
              precoUnit: Number(op.precoUnit)
            };
          }).slice(-120) : [],
          metaBtc: Number(s.metaBtc) > 0 ? Number(s.metaBtc) : 0,
          alerta: s.alerta && (s.alerta.condicao === "acima" || s.alerta.condicao === "abaixo") && isFinite(Number(s.alerta.preco)) && Number(s.alerta.preco) > 0 ? {
            condicao: s.alerta.condicao,
            preco: Number(s.alerta.preco),
            moeda: MOEDAS.some(function(m) {
              return m.id === s.alerta.moeda;
            }) ? s.alerta.moeda : "BRL"
          } : null,
          etiqueta: String(s.etiqueta || DEFAULTS.etiqueta),
          cor: /^#[0-9a-f]{6}$/i.test(s.cor || "") ? s.cor : DEFAULTS.cor
        };
      }
      function btcParaSats(btc) {
        return Math.round(Number(btc || 0) * 1e8);
      }
      function satsParaBtc(sats) {
        return Number(sats || 0) / 1e8;
      }
      function fmtBtc(btc) {
        return Number(btc || 0).toFixed(8).replace(".", ",");
      }
      function fmtSats(sats) {
        return Math.round(Number(sats || 0)).toLocaleString("pt-BR");
      }
      function fmtFiat(valor, moeda) {
        var m = MOEDAS.find(function(x) {
          return x.id === moeda;
        }) || MOEDAS[0];
        var casas = m.id === "PYG" ? 0 : 2;
        try {
          return new Intl.NumberFormat(m.locale, {
            style: "currency",
            currency: m.id,
            minimumFractionDigits: casas,
            maximumFractionDigits: casas
          }).format(Number(valor || 0));
        } catch (e) {
          return m.symbol + " " + Number(valor || 0).toFixed(casas);
        }
      }
      function pygDaResposta(precoUsd, jsonTaxas) {
        var taxa = jsonTaxas && jsonTaxas.rates ? Number(jsonTaxas.rates.PYG) : NaN;
        var usd = Number(precoUsd);
        return isFinite(taxa) && taxa > 0 && isFinite(usd) && usd > 0 ? usd * taxa : null;
      }
      function urlTaxaCambio() {
        return "https://open.er-api.com/v6/latest/USD";
      }
      function precosDaResposta(json) {
        var b = json && json.bitcoin ? json.bitcoin : null;
        if (!b) return null;
        var out = {};
        MOEDAS.forEach(function(m) {
          var v = Number(b[m.id.toLowerCase()]);
          if (isFinite(v) && v > 0) out[m.id] = v;
        });
        return Object.keys(out).length ? out : null;
      }
      function mercadoDaResposta(json) {
        const b = json && json.bitcoin ? json.bitcoin : null;
        if (!b) return null;
        return {
          variacao24h: Number(b.brl_24h_change),
          marketCap: Number(b.brl_market_cap),
          volume24h: Number(b.brl_total_volume),
          maxima24h: Number(b.brl_high_24h),
          minima24h: Number(b.brl_low_24h),
          atualizado: Number(json.last_updated_at || 0)
        };
      }
      function converterFiat(btc, precos) {
        var out = {};
        MOEDAS.forEach(function(m) {
          var p = precos && precos[m.id];
          out[m.id] = isFinite(p) && p > 0 ? Number(btc || 0) * p : null;
        });
        return out;
      }
      function paraBtc(valor, unidade) {
        var v = Number(valor);
        if (!isFinite(v) || v < 0) return 0;
        return unidade === "SATS" ? satsParaBtc(v) : v;
      }
      function formatarSaldo(btc, unidade) {
        var b = Number(btc || 0);
        if (unidade === "SATS") {
          return {
            valor: fmtSats(btcParaSats(b)),
            unidade: "SATS",
            outro: fmtBtc(b),
            outraUnidade: "BTC"
          };
        }
        return {
          valor: fmtBtc(b),
          unidade: "BTC",
          outro: fmtSats(btcParaSats(b)),
          outraUnidade: "SATS"
        };
      }
      function fiatParaBtc(valor, preco) {
        var p = Number(preco);
        var v = Number(valor);
        return isFinite(p) && p > 0 && isFinite(v) && v >= 0 ? v / p : null;
      }
      function totalOperacao(op) {
        return Number(op && op.btc) * Number(op && op.precoUnit);
      }
      function totaisInvestimento(operacoes, precos, moedaPref) {
        var pref = MOEDAS.some(function(m) {
          return m.id === moedaPref;
        }) ? moedaPref : "BRL";
        function emPref(op) {
          var total = totalOperacao(op);
          if (op.moeda === pref) return total;
          var precoOp = precos && precos[op.moeda];
          var precoPref = precos && precos[pref];
          return isFinite(precoOp) && precoOp > 0 && isFinite(precoPref) && precoPref > 0 ? total * (precoPref / precoOp) : total;
        }
        var totalBtc = 0, totalInvestido = 0, totalSaidaBtc = 0, lucroRealizado = 0;
        (operacoes || []).forEach(function(op) {
          if (op.tipo === "saida") {
            totalSaidaBtc += Number(op.btc || 0);
            return;
          }
          totalBtc += Number(op.btc || 0);
          totalInvestido += emPref(op);
        });
        var precoMedio = totalBtc > 0 ? totalInvestido / totalBtc : 0;
        (operacoes || []).forEach(function(op) {
          if (op.tipo !== "saida") return;
          lucroRealizado += emPref(op) - Number(op.btc || 0) * precoMedio;
        });
        return {
          totalBtc,
          totalInvestido,
          precoMedio,
          totalSaidaBtc,
          lucroRealizado,
          holdingsBtc: Math.max(totalBtc - totalSaidaBtc, 0)
        };
      }
      function lucroRoi(valorAtual, totalInvestido) {
        var lucro = Number(valorAtual || 0) - Number(totalInvestido || 0);
        return {
          lucro,
          roi: Number(totalInvestido || 0) > 0 ? lucro / Number(totalInvestido) * 100 : 0
        };
      }
      function progressoMeta(btc, metaBtc) {
        var meta = Number(metaBtc || 0);
        var saldo = Number(btc || 0);
        if (!(meta > 0)) return { percent: 0, falta: 0, concluida: false };
        return {
          percent: Math.min(saldo / meta * 100, 100),
          falta: Math.max(meta - saldo, 0),
          concluida: saldo >= meta
        };
      }
      function projetarPreco(btc, precoAtual, precoAlvo) {
        var atual = Number(precoAtual), alvo = Number(precoAlvo);
        return {
          valorAtual: Number(btc || 0) * atual,
          valorAlvo: Number(btc || 0) * alvo,
          variacaoPercent: atual > 0 ? (alvo - atual) / atual * 100 : 0
        };
      }
      function projetarAportes(btcAtual, aporteMensal, meses, precoAtual) {
        var preco = Number(precoAtual);
        var adicional = preco > 0 ? Number(aporteMensal || 0) * Number(meses || 0) / preco : 0;
        return {
          btcAdicional: adicional,
          btcFinal: Number(btcAtual || 0) + adicional
        };
      }
      function evolucaoPatrimonio(btc, historico, moeda) {
        var pontos = (historico || []).map(function(h) {
          var p = h && h[moeda];
          return isFinite(p) && p > 0 ? { data: h.data, valor: Number(btc || 0) * Number(p) } : null;
        }).filter(Boolean);
        var variacao = null;
        if (pontos.length >= 2 && pontos[0].valor > 0) {
          var diff = pontos[pontos.length - 1].valor - pontos[0].valor;
          variacao = { valor: diff, percent: diff / pontos[0].valor * 100 };
        }
        return { pontos, variacao };
      }
      function alertaAtingido(alerta, precos) {
        if (!alerta || !precos) return null;
        var atual = Number(precos[alerta.moeda]);
        if (!(atual > 0)) return null;
        return alerta.condicao === "acima" ? atual >= alerta.preco : atual <= alerta.preco;
      }
      function operacaoDeTransacao(tx, btc, id) {
        var qtd = Number(btc);
        var total = Number(tx && tx.amount);
        if (!tx || tx.type !== "expense" || !(qtd > 0) || !(total > 0)) return null;
        return {
          id: String(id || "tx_" + tx.id),
          txId: String(tx.id),
          tipo: "compra",
          data: tx.date,
          btc: qtd,
          moeda: "BRL",
          precoUnit: total / qtd
        };
      }
      function removerOperacoesExcluidas(operacoes, idsAtuais) {
        var atuais = {};
        (idsAtuais || []).forEach(function(id) {
          atuais[String(id)] = true;
        });
        return (operacoes || []).filter(function(op) {
          return !(op.txId && !atuais[String(op.txId)]);
        });
      }
      function sincronizarOperacao(op, tx) {
        if (!op || !tx || !op.txId || String(op.txId) !== String(tx.id)) return op;
        var total = Number(tx.amount);
        if (!(total > 0) || !(Number(op.btc) > 0)) return op;
        return {
          id: op.id,
          txId: op.txId,
          tipo: op.tipo || "compra",
          data: tx.date || op.data,
          btc: Number(op.btc),
          moeda: op.moeda,
          precoUnit: total / Number(op.btc)
        };
      }
      function operacaoDeMovimento(tx, btc, precoBrlUnit, id) {
        var qtd = Number(btc);
        var preco = Number(precoBrlUnit);
        if (!tx || !(qtd > 0) || !(preco > 0)) return null;
        return {
          id: String(id || "tx_" + tx.id),
          txId: String(tx.id),
          tipo: tx.type === "income" ? "recebimento" : "saida",
          data: tx.date,
          btc: qtd,
          moeda: "BRL",
          precoUnit: preco
        };
      }
      function ajustarTipoMovimento(op, txType, saldoAtual) {
        var saldo = Number(saldoAtual || 0);
        var qtd = Number(op && op.btc || 0);
        var esperado = txType === "income" ? "recebimento" : txType === "expense" ? "saida" : null;
        if (!op || !esperado || op.tipo !== "recebimento" && op.tipo !== "saida" || op.tipo === esperado) {
          return { op, saldo, ajustou: false };
        }
        saldo = esperado === "recebimento" ? saldo + 2 * qtd : Math.max(saldo - 2 * qtd, 0);
        saldo = Math.round(saldo * 1e8) / 1e8;
        return {
          op: {
            id: op.id,
            txId: op.txId,
            tipo: esperado,
            data: op.data,
            btc: Number(op.btc),
            moeda: op.moeda,
            precoUnit: Number(op.precoUnit)
          },
          saldo,
          ajustou: true
        };
      }
      function precisaAtualizar(atualizadoEm, agora, ttl) {
        if (!atualizadoEm) return true;
        var t = Date.parse(atualizadoEm);
        if (!isFinite(t)) return true;
        return Date.now() - t > (ttl || 15 * 60 * 1e3);
      }
      function urlPrecos() {
        return "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=brl,usd,eur,chf&include_24hr_change=true&include_market_cap=true&include_total_volume=true&include_high_24h=true&include_low_24h=true&include_last_updated_at=true";
      }
      var api = {
        MOEDAS,
        DEFAULTS,
        normalizar,
        btcParaSats,
        satsParaBtc,
        fmtBtc,
        fmtSats,
        fmtFiat,
        precosDaResposta,
        mercadoDaResposta,
        converterFiat,
        paraBtc,
        formatarSaldo,
        fiatParaBtc,
        precisaAtualizar,
        pygDaResposta,
        urlTaxaCambio,
        totalOperacao,
        totaisInvestimento,
        lucroRoi,
        progressoMeta,
        projetarPreco,
        projetarAportes,
        evolucaoPatrimonio,
        alertaAtingido,
        operacaoDeTransacao,
        removerOperacoesExcluidas,
        sincronizarOperacao,
        operacaoDeMovimento,
        ajustarTipoMovimento,
        urlPrecos
      };
      global.NexusBtcCore = api;
      if (typeof module2 !== "undefined" && module2.exports) module2.exports = api;
    })(typeof window !== "undefined" ? window : globalThis);
  }
});

// src/style.js
var require_style = __commonJS({
  "src/style.js"(exports2, module2) {
    module2.exports = [
      ".nexus-hub-grid-container{position:relative}",
      ".nxbtc-panel{display:none;position:absolute;right:15px;top:15px;bottom:15px;",
      "width:min(460px,46vw);z-index:30;overflow-y:auto;padding:14px;",
      "background:var(--background-primary);border:1px solid var(--background-modifier-border);",
      "border-radius:12px;box-shadow:0 18px 50px rgba(0,0,0,.5)}",
      ".nxbtc-panel.is-open{display:block}",
      "@media (max-width:768px){.nxbtc-panel{right:10px;left:10px;width:auto;top:10px;bottom:10px}}",
      ".nxbtc-nav.is-active{background:var(--background-modifier-active);color:var(--interactive-accent)}",
      ".nxbtc-nav-simbolo{display:flex;width:24px;height:24px;align-items:center;justify-content:center;",
      "border-radius:50%;background:#f7931a;color:#fff;font-weight:800}",
      ".nxbtc-view{padding:4px 0}",
      ".nxbtc-mercado{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:12px 0}",
      ".nxbtc-kpi{padding:9px;border-radius:8px;border:1px solid var(--background-modifier-border);",
      "background:var(--background-secondary);display:flex;flex-direction:column;gap:3px}",
      ".nxbtc-kpi span{font-size:.72em;color:var(--text-muted)}",
      ".nxbtc-kpi b{font-size:.9em;overflow-wrap:anywhere}",
      ".nxbtc-kpi b.up{color:var(--text-success)}",
      ".nxbtc-kpi b.down{color:var(--text-error)}",
      ".nxbtc-grafico-wrap{margin:10px 0;border:1px solid var(--background-modifier-border);",
      "border-radius:8px;background:var(--background-secondary);padding:6px}",
      ".nxbtc-grafico-wrap canvas{width:100%;height:220px;display:block}",
      ".nxbtc-tabela-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}",
      ".nxbtc-relatorio{margin-top:18px;border-top:1px solid var(--background-modifier-border);padding-top:14px}",
      ".nxbtc-relatorio h3{margin:0 0 10px;font-size:1em}",
      ".nxbtc-tabela{width:100%;border-collapse:collapse;font-size:.85em}",
      ".nxbtc-tabela th,.nxbtc-tabela td{padding:6px 8px;text-align:left;",
      "border-bottom:1px solid var(--background-modifier-border)}",
      ".nxbtc-tabela th{color:var(--text-muted);font-weight:600}",
      ".nxbtc-vazio{color:var(--text-muted);font-size:.9em;padding:12px;border:1px dashed var(--background-modifier-border);border-radius:8px}",
      ".nxbtc-card{margin-top:18px;padding:14px;border-radius:12px;",
      "border:1px solid var(--background-modifier-border);",
      "background:var(--background-primary);color:var(--text-normal);font-family:inherit}",
      ".nxbtc-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}",
      ".nxbtc-titulo{display:flex;gap:8px;align-items:center;font-weight:700}",
      ".nxbtc-bola{display:inline-flex;width:24px;height:24px;border-radius:50%;",
      "align-items:center;justify-content:center;color:#fff;font-weight:800}",
      ".nxbtc-botoes{display:flex;gap:6px}",
      ".nxbtc-botoes button{background:var(--background-secondary);",
      "border:1px solid var(--background-modifier-border);color:var(--text-normal);",
      "border-radius:6px;min-width:30px;min-height:30px;cursor:pointer}",
      ".nxbtc-saldo{display:flex;gap:8px;align-items:baseline;margin-top:12px}",
      ".nxbtc-btc{font-size:1.6em;font-weight:800;letter-spacing:-1px}",
      ".nxbtc-unidade{font-size:.85em;color:var(--text-muted)}",
      ".nxbtc-sats{font-size:.9em;color:var(--text-muted);margin-top:2px}",
      ".nxbtc-valores{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));",
      "gap:8px;margin:12px 0}",
      ".nxbtc-moeda{display:flex;flex-direction:column;gap:2px;padding:8px;",
      "border:1px solid var(--background-modifier-border);border-radius:8px;background:var(--background-secondary)}",
      ".nxbtc-moeda span{font-size:.75em;color:var(--text-muted)}",
      ".nxbtc-moeda b{font-size:.95em;overflow-wrap:anywhere}",
      ".nxbtc-conversor{border-top:1px solid var(--background-modifier-border);padding-top:10px}",
      ".nxbtc-conversor label{font-size:.85em;color:var(--text-muted)}",
      ".nxbtc-linha{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}",
      ".nxbtc-linha input,.nxbtc-linha select{flex:1 1 90px;min-width:0;padding:6px;",
      "border:1px solid var(--background-modifier-border);border-radius:6px;",
      "background:var(--background-secondary);color:var(--text-normal)}",
      ".nxbtc-linha button{padding:6px 10px;border-radius:6px;cursor:pointer;",
      "background:var(--interactive-accent);color:#fff;border:none}",
      ".nxbtc-resultado{margin-top:8px;font-size:.95em;overflow-wrap:anywhere}",
      ".nxbtc-status{margin-top:10px;font-size:.75em;color:var(--text-muted);overflow-wrap:anywhere}",
      ".nxbtc-toggle{display:inline-flex;margin:10px 0 4px;padding:3px;gap:3px;",
      "border:1px solid var(--background-modifier-border);border-radius:8px;",
      "background:var(--background-secondary)}",
      ".nxbtc-toggle button{padding:5px 14px;border:none;border-radius:6px;cursor:pointer;",
      "background:transparent;color:var(--text-muted);font-family:inherit;font-size:12px;",
      "font-weight:600;transition:background .15s,color .15s}",
      ".nxbtc-toggle button.ativo{background:var(--interactive-accent);color:#fff}",
      ".nxbtc-dica{font-size:.8em;color:var(--text-muted);margin-top:4px}",
      ".nxbtc-desc{font-size:12px;color:var(--text-muted)}",
      ".nxbtc-label{display:block;font-size:12px;font-weight:600;margin:10px 0 4px}",
      ".nxbtc-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}",
      ".nxbtc-actions button{padding:8px 12px;border-radius:8px;cursor:pointer;",
      "border:1px solid var(--background-modifier-border);background:var(--background-secondary);",
      "color:var(--text-normal);font-family:inherit;font-size:12px}",
      ".nxbtc-actions button.mod-cta{background:var(--interactive-accent);color:#fff;border:none}",
      "@media (max-width:520px){",
      ".nxbtc-mercado{grid-template-columns:1fr}",
      ".nxbtc-btc{font-size:1.3em}",
      ".nxbtc-botoes{width:100%}",
      ".nxbtc-botoes button{flex:1;min-height:40px}",
      ".nxbtc-toggle{width:100%}",
      ".nxbtc-toggle button{flex:1;min-height:40px}",
      ".nxbtc-linha button{min-height:40px}",
      ".nxbtc-valores{grid-template-columns:repeat(2,minmax(0,1fr))}",
      ".nxbtc-linha input,.nxbtc-linha select{flex:1 1 100%}",
      ".nxbtc-tabela{font-size:.78em;white-space:nowrap}",
      "}",
      ".nxbtc-secao{margin-top:18px;border-top:1px solid var(--background-modifier-border);padding-top:14px}",
      ".nxbtc-secao h3{margin:0;font-size:1em}",
      ".nxbtc-secao .nxbtc-head h3{margin:0}",
      ".nxbtc-sublabel{display:block;font-size:.85em;color:var(--text-muted);margin-top:12px}",
      ".nxbtc-barra{height:10px;border-radius:5px;background:var(--background-secondary);",
      "border:1px solid var(--background-modifier-border);overflow:hidden;margin-top:8px}",
      ".nxbtc-barra-fill{height:100%;background:#f7931a;border-radius:5px;transition:width .3s}",
      ".nxbtc-excluir{background:none;border:none;color:var(--text-muted);cursor:pointer;padding:4px 6px}",
      ".nxbtc-excluir:hover{color:var(--text-error)}",
      ".nxbtc-check{display:flex;align-items:center;gap:6px;margin-top:12px;font-size:12px;cursor:pointer}",
      ".nxbtc-injecao-transacao{margin-top:12px;border-top:1px solid var(--background-modifier-border);padding-top:10px}",
      ".nxbtc-injecao-transacao input[type=number]{width:100%;padding:6px;border-radius:6px;",
      "border:1px solid var(--background-modifier-border);background:var(--background-secondary);color:var(--text-normal)}"
    ].join("\n");
  }
});

// src/main.js
var { Plugin, ItemView, Modal, Notice, requestUrl } = require("obsidian");
var core = require_core();
var CSS = require_style();
var VIEW_TYPE = "nexus-bitcoin-view";
function dataLocalHoje() {
  const d = /* @__PURE__ */ new Date();
  const p = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}
function fmtPct(n) {
  return (n >= 0 ? "+" : "") + Number(n || 0).toFixed(2).replace(".", ",") + "%";
}
var BitcoinModal = class extends Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
  }
  onOpen() {
    const el = this.contentEl;
    const d = this.plugin.dados;
    el.createEl("h2", { text: "Adicionar saldo em Bitcoin" });
    el.createEl("p", {
      text: "Informe quantos BTC voc\xEA tem. A etiqueta, a cor e a moeda aparecem no painel.",
      cls: "nxbtc-desc"
    });
    this.unidade = d.unidade;
    this.valorBtc = d.btc;
    el.createEl("label", { text: "Adicionar em", cls: "nxbtc-label" });
    const alternador = el.createDiv({ cls: "nxbtc-toggle" });
    const btnBtc = alternador.createEl("button", { text: "BTC", type: "button" });
    const btnSats = alternador.createEl("button", { text: "SATS", type: "button" });
    this.labelQtd = el.createEl("label", { cls: "nxbtc-label" });
    this.campoBtc = el.createEl("input", { type: "number", step: "0.00000001", min: "0" });
    this.campoBtc.value = this.unidade === "SATS" ? String(core.btcParaSats(d.btc)) : String(d.btc);
    this.dica = el.createDiv({ cls: "nxbtc-dica" });
    const atualizarDica = () => {
      this.dica.textContent = this.unidade === "SATS" ? "Equivalente: " + core.fmtBtc(this.valorBtc) + " BTC" : "Equivalente: " + core.fmtSats(core.btcParaSats(this.valorBtc)) + " sats";
      btnBtc.classList.toggle("ativo", this.unidade === "BTC");
      btnSats.classList.toggle("ativo", this.unidade === "SATS");
      this.labelQtd.textContent = this.unidade === "SATS" ? "Quantidade em Satoshis (SATS)" : "Quantidade de Bitcoin (BTC)";
      this.campoBtc.step = this.unidade === "SATS" ? "1" : "0.00000001";
    };
    this.campoBtc.addEventListener("input", () => {
      this.valorBtc = core.paraBtc(this.campoBtc.value, this.unidade);
      atualizarDica();
    });
    const trocarUnidade = (nova) => {
      this.valorBtc = core.paraBtc(this.campoBtc.value, this.unidade);
      this.unidade = nova;
      this.campoBtc.value = nova === "SATS" ? String(core.btcParaSats(this.valorBtc)) : String(this.valorBtc);
      atualizarDica();
    };
    btnBtc.onclick = () => trocarUnidade("BTC");
    btnSats.onclick = () => trocarUnidade("SATS");
    atualizarDica();
    el.createEl("label", { text: "Moeda preferida", cls: "nxbtc-label" });
    this.campoMoeda = el.createEl("select");
    core.MOEDAS.forEach((m) => {
      this.campoMoeda.createEl("option", { value: m.id, text: m.id + " \u2014 " + m.locale });
    });
    this.campoMoeda.value = d.moeda;
    el.createEl("label", { text: "Etiqueta", cls: "nxbtc-label" });
    this.campoEtiqueta = el.createEl("input", { type: "text" });
    this.campoEtiqueta.value = d.etiqueta;
    el.createEl("label", { text: "Cor da etiqueta", cls: "nxbtc-label" });
    this.campoCor = el.createEl("input", { type: "color" });
    this.campoCor.value = d.cor;
    const row = el.createDiv({ cls: "nxbtc-actions" });
    row.createEl("button", { text: "Cancelar" }).onclick = () => this.close();
    row.createEl("button", { text: "Salvar saldo", cls: "mod-cta" }).onclick = () => {
      const btc = core.paraBtc(this.campoBtc.value, this.unidade);
      this.plugin.dados = core.normalizar({
        btc,
        unidade: this.unidade,
        moeda: this.campoMoeda.value,
        etiqueta: this.campoEtiqueta.value,
        cor: this.campoCor.value,
        precos: this.plugin.dados.precos,
        atualizadoEm: this.plugin.dados.atualizadoEm,
        historico: this.plugin.dados.historico,
        amostras: this.plugin.dados.amostras,
        mercado: this.plugin.dados.mercado,
        operacoes: this.plugin.dados.operacoes,
        metaBtc: this.plugin.dados.metaBtc,
        alerta: this.plugin.dados.alerta
      });
      this.plugin.salvar();
      this.plugin.atualizarViews();
      this.close();
      new Notice("Saldo de Bitcoin salvo: " + core.fmtBtc(this.plugin.dados.btc) + " BTC");
    };
  }
  onClose() {
    this.contentEl.empty();
  }
};
var CompraModal = class extends Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
  }
  onOpen() {
    const el = this.contentEl;
    const d = this.plugin.dados;
    el.createEl("h2", { text: "Registrar compra" });
    el.createEl("p", {
      text: "Lance uma compra para acompanhar pre\xE7o m\xE9dio, total investido e lucro/preju\xEDzo.",
      cls: "nxbtc-desc"
    });
    el.createEl("label", { text: "Data da compra", cls: "nxbtc-label" });
    this.campoData = el.createEl("input", { type: "date" });
    this.campoData.value = dataLocalHoje();
    this.unidade = d.unidade;
    this.valorBtc = 0;
    el.createEl("label", { text: "Quantidade em", cls: "nxbtc-label" });
    const alternador = el.createDiv({ cls: "nxbtc-toggle" });
    const btnBtc = alternador.createEl("button", { text: "BTC", type: "button" });
    const btnSats = alternador.createEl("button", { text: "SATS", type: "button" });
    this.labelQtd = el.createEl("label", { cls: "nxbtc-label" });
    this.campoQtd = el.createEl("input", { type: "number", step: "0.00000001", min: "0" });
    this.campoQtd.value = "0";
    el.createEl("label", { text: "Moeda do pre\xE7o pago", cls: "nxbtc-label" });
    this.campoMoeda = el.createEl("select");
    core.MOEDAS.forEach((m) => {
      this.campoMoeda.createEl("option", { value: m.id, text: m.id + " \u2014 " + m.locale });
    });
    this.campoMoeda.value = d.moeda;
    el.createEl("label", { text: "Pre\xE7o pago por 1 BTC", cls: "nxbtc-label" });
    this.campoPreco = el.createEl("input", { type: "number", step: "0.01", min: "0" });
    if (d.precos && d.precos[d.moeda]) this.campoPreco.value = String(d.precos[d.moeda]);
    this.dica = el.createDiv({ cls: "nxbtc-dica" });
    this.dicaTotal = el.createDiv({ cls: "nxbtc-dica" });
    const checkRow = el.createDiv({ cls: "nxbtc-check" });
    this.campoSomar = checkRow.createEl("input", { type: "checkbox" });
    checkRow.createEl("span", { text: " Somar esta quantidade ao saldo atual" });
    const atualizar = () => {
      btnBtc.classList.toggle("ativo", this.unidade === "BTC");
      btnSats.classList.toggle("ativo", this.unidade === "SATS");
      this.labelQtd.textContent = this.unidade === "SATS" ? "Quantidade em Satoshis (SATS)" : "Quantidade de Bitcoin (BTC)";
      this.campoQtd.step = this.unidade === "SATS" ? "1" : "0.00000001";
      this.dica.textContent = "Equivalente: " + (this.unidade === "SATS" ? core.fmtBtc(this.valorBtc) + " BTC" : core.fmtSats(core.btcParaSats(this.valorBtc)) + " sats");
      const total = this.valorBtc * Number(this.campoPreco.value);
      this.dicaTotal.textContent = total > 0 ? "Total pago: " + core.fmtFiat(total, this.campoMoeda.value) : "Total pago: \u2014";
    };
    const lerQtd = () => {
      this.valorBtc = core.paraBtc(this.campoQtd.value, this.unidade);
      atualizar();
    };
    this.campoQtd.addEventListener("input", lerQtd);
    this.campoPreco.addEventListener("input", atualizar);
    this.campoMoeda.addEventListener("change", atualizar);
    const trocar = (nova) => {
      this.valorBtc = core.paraBtc(this.campoQtd.value, this.unidade);
      this.unidade = nova;
      this.campoQtd.value = nova === "SATS" ? String(core.btcParaSats(this.valorBtc)) : String(this.valorBtc);
      atualizar();
    };
    btnBtc.onclick = () => trocar("BTC");
    btnSats.onclick = () => trocar("SATS");
    atualizar();
    const row = el.createDiv({ cls: "nxbtc-actions" });
    row.createEl("button", { text: "Cancelar" }).onclick = () => this.close();
    row.createEl("button", { text: "Salvar compra", cls: "mod-cta" }).onclick = () => {
      const btc = core.paraBtc(this.campoQtd.value, this.unidade);
      const precoUnit = Number(this.campoPreco.value);
      if (!(btc > 0) || !(precoUnit > 0) || !this.campoData.value) {
        new Notice("Confira a quantidade, o pre\xE7o e a data da compra.");
        return;
      }
      const op = {
        id: Date.now().toString(36) + Math.floor(Math.random() * 1e4),
        tipo: "compra",
        data: this.campoData.value,
        btc,
        moeda: this.campoMoeda.value,
        precoUnit
      };
      this.plugin.dados.operacoes.push(op);
      this.plugin.dados.operacoes = this.plugin.dados.operacoes.slice(-120);
      if (this.campoSomar.checked) {
        this.plugin.dados.btc = Number(this.plugin.dados.btc || 0) + btc;
      }
      this.plugin.salvar();
      this.plugin.atualizarViews();
      this.close();
      new Notice("Compra registrada: " + core.fmtBtc(btc) + " BTC");
    };
  }
  onClose() {
    this.contentEl.empty();
  }
};
var BitcoinView = class extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.poll = null;
  }
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    return "Bitcoin";
  }
  getIcon() {
    return "bitcoin";
  }
  async onOpen() {
    this.contentEl.addClass("nexus-bitcoin-view");
    if (typeof ResizeObserver !== "undefined") {
      this.resizeObs = new ResizeObserver(() => {
        this.desenharGrafico();
        this.desenharEvolucao();
      });
      this.resizeObs.observe(this.contentEl);
      this.register(() => this.resizeObs.disconnect());
    }
    this.registerDomEvent(window, "resize", () => {
      this.desenharGrafico();
      this.desenharEvolucao();
    });
    this.render();
    await this.plugin.buscarPrecos(false);
    this.render();
    this.poll = setInterval(async () => {
      await this.plugin.buscarPrecos(true);
      this.render();
    }, 6e4);
  }
  async onClose() {
    if (this.poll) {
      clearInterval(this.poll);
      this.poll = null;
    }
  }
  render() {
    const el = this.contentEl;
    const d = this.plugin.dados;
    const valorAtual = el.querySelector("#nxbtc-valor");
    const preservado = valorAtual ? valorAtual.value : "";
    const lerPreservado = (sel) => {
      const n = el.querySelector(sel);
      return n ? n.value : "";
    };
    const pAlvo = lerPreservado("#nxbtc-alvo-preco");
    const pAporte = lerPreservado("#nxbtc-aporte-valor");
    const pMeses = lerPreservado("#nxbtc-aporte-meses");
    const pAlerta = lerPreservado("#nxbtc-alerta-preco");
    const pMeta = this.unidadeAnterior && this.unidadeAnterior !== d.unidade ? "" : lerPreservado("#nxbtc-meta-valor");
    this.unidadeAnterior = d.unidade;
    const saldo = core.formatarSaldo(d.btc, d.unidade);
    const valores = core.converterFiat(d.btc, d.precos);
    const atualizado = d.atualizadoEm ? new Date(d.atualizadoEm).toLocaleString("pt-BR") : "ainda sem cota\xE7\xE3o";
    const historico = (d.historico || []).slice().reverse().slice(0, 10);
    const m = d.mercado || {};
    const pref = d.moeda;
    const kpi = (titulo, conteudo, classe) => '<div class="nxbtc-kpi"><span>' + titulo + "</span><b" + (classe ? ' class="' + classe + '"' : "") + ">" + conteudo + "</b></div>";
    const invest = core.totaisInvestimento(d.operacoes, d.precos, pref);
    const precoPref = d.precos && d.precos[pref];
    const lr = precoPref != null && invest.totalInvestido > 0 ? core.lucroRoi(invest.holdingsBtc * precoPref, invest.precoMedio * invest.holdingsBtc) : null;
    const ops = (d.operacoes || []).slice().reverse().slice(0, 10);
    const meta = core.progressoMeta(d.btc, d.metaBtc || 0);
    const metaFmt = core.formatarSaldo(d.metaBtc || 0, d.unidade);
    const faltaFmt = core.formatarSaldo(meta.falta, d.unidade);
    const evo = this.evolucaoAtual();
    const alerta = d.alerta || null;
    const alertaPrecoAtual = alerta && d.precos ? d.precos[alerta.moeda] : null;
    const alertaAtingiu = core.alertaAtingido(alerta, d.precos);
    const investSec = [
      '<div class="nxbtc-secao"><div class="nxbtc-head"><h3>Acompanhamento do investimento</h3>',
      '<div class="nxbtc-botoes"><button data-nxbtc="compra">\uFF0B Compra</button></div></div>',
      (invest.totalBtc > 0 || invest.totalSaidaBtc > 0) && lr ? '<div class="nxbtc-mercado">' + kpi("Total investido", core.fmtFiat(invest.totalInvestido, pref)) + kpi("Pre\xE7o m\xE9dio", core.fmtFiat(invest.precoMedio, pref) + " / BTC") + kpi("Lucro na posi\xE7\xE3o", core.fmtFiat(lr.lucro, pref), lr.lucro >= 0 ? "up" : "down") + kpi("ROI da posi\xE7\xE3o", fmtPct(lr.roi), lr.roi >= 0 ? "up" : "down") + (invest.totalSaidaBtc > 0 ? kpi(
        "Realizado em sa\xEDdas",
        core.fmtFiat(invest.lucroRealizado, pref),
        invest.lucroRealizado >= 0 ? "up" : "down"
      ) : "") + '</div><div class="nxbtc-dica">' + core.fmtBtc(invest.totalBtc) + " BTC comprados/recebidos \xB7 " + core.fmtBtc(invest.totalSaidaBtc) + " BTC em sa\xEDdas \xB7 " + (d.operacoes || []).length + " lan\xE7amento(s) \xB7 valores na moeda preferida (" + pref + ')</div><div class="nxbtc-tabela-wrap"><table class="nxbtc-tabela"><tr><th>Data</th><th>Tipo</th><th>Qtd</th><th>Pre\xE7o</th><th>Total</th><th></th></tr>' + ops.map((op) => "<tr><td>" + op.data.split("-").reverse().join("/") + (op.txId ? " \xB7 Hub" : "") + "</td><td>" + (op.tipo === "saida" ? "Sa\xEDda" : op.tipo === "recebimento" ? "Recebimento" : "Compra") + "</td><td>" + core.fmtBtc(op.btc) + " BTC</td><td>" + core.fmtFiat(op.precoUnit, op.moeda) + "</td><td>" + core.fmtFiat(core.totalOperacao(op), op.moeda) + '</td><td><button class="nxbtc-excluir" data-nxbtc="excluir-op" data-id="' + op.id + '" title="Remover lan\xE7amento">\u2715</button></td></tr>').join("") + "</table></div>" : '<div class="nxbtc-vazio">Nenhuma compra registrada ainda. Toque em \uFF0B Compra para lan\xE7ar uma compra e acompanhar pre\xE7o m\xE9dio, total investido e lucro.</div>',
      "</div>"
    ].join("");
    const projSec = [
      '<div class="nxbtc-secao"><h3>Proje\xE7\xE3o e metas</h3>',
      (d.metaBtc || 0) > 0 ? '<div class="nxbtc-dica">Meta: <b>' + metaFmt.valor + " " + metaFmt.unidade + "</b> (" + metaFmt.outro + " " + metaFmt.outraUnidade + ')</div><div class="nxbtc-barra"><div class="nxbtc-barra-fill" style="width:' + meta.percent.toFixed(1) + '%"></div></div><div class="nxbtc-dica">' + meta.percent.toFixed(1).replace(".", ",") + "% da meta" + (meta.concluida ? " \xB7 meta atingida!" : " \xB7 faltam " + faltaFmt.valor + " " + faltaFmt.unidade + " (" + faltaFmt.outro + " " + faltaFmt.outraUnidade + ")") + "</div>" : '<div class="nxbtc-vazio">Sem meta definida. Salve uma meta em ' + d.unidade + " para acompanhar o progresso.</div>",
      '<div class="nxbtc-linha"><input id="nxbtc-meta-valor" type="number" min="0" step="' + (d.unidade === "SATS" ? "1" : "0.00000001") + '" placeholder="Meta em ' + d.unidade + '"><button data-nxbtc="salvar-meta">Salvar meta</button>' + ((d.metaBtc || 0) > 0 ? '<button data-nxbtc="limpar-meta">Limpar</button>' : "") + "</div>",
      '<label class="nxbtc-sublabel">Se o BTC chegar a\u2026 (' + pref + " por BTC)</label>",
      '<div class="nxbtc-linha"><input id="nxbtc-alvo-preco" type="number" min="0" step="0.01" placeholder="Ex.: 600000"><button data-nxbtc="simular">Simular</button></div>',
      '<div id="nxbtc-projecao-resultado" class="nxbtc-resultado">\u2014</div>',
      '<label class="nxbtc-sublabel">Aportes mensais mantendo a cota\xE7\xE3o de hoje</label>',
      '<div class="nxbtc-linha"><input id="nxbtc-aporte-valor" type="number" min="0" step="0.01" placeholder="Aporte em ' + pref + '"><input id="nxbtc-aporte-meses" type="number" min="1" step="1" value="12" placeholder="Meses"><button data-nxbtc="simular">Simular</button></div>',
      '<div id="nxbtc-aportes-resultado" class="nxbtc-resultado">\u2014</div>',
      "</div>"
    ].join("");
    const evoSec = [
      '<div class="nxbtc-secao"><h3>Evolu\xE7\xE3o do patrim\xF4nio</h3>',
      evo.pontos.length >= 2 && evo.variacao ? '<div class="nxbtc-mercado">' + kpi(
        "Valor no in\xEDcio (" + evo.pontos[0].data.split("-").reverse().join("/") + ")",
        core.fmtFiat(evo.pontos[0].valor, evo.moeda)
      ) + kpi(
        "Varia\xE7\xE3o no per\xEDodo",
        fmtPct(evo.variacao.percent) + " (" + core.fmtFiat(evo.variacao.valor, evo.moeda) + ")",
        evo.variacao.valor >= 0 ? "up" : "down"
      ) + '</div><div class="nxbtc-grafico-wrap"><canvas id="nxbtc-evolucao" height="140"></canvas></div><div class="nxbtc-dica">Calculada sobre o seu saldo atual de ' + core.fmtBtc(d.btc) + " BTC aplicado \xE0 cota\xE7\xE3o di\xE1ria registrada (" + evo.moeda + ").</div>" : '<div class="nxbtc-vazio">A evolu\xE7\xE3o aparece com alguns dias de cota\xE7\xE3o registrada.</div>',
      "</div>"
    ].join("");
    const alertaSec = [
      '<div class="nxbtc-secao"><h3>Alerta de cota\xE7\xE3o</h3>',
      alerta ? '<div class="nxbtc-dica">Ativo: avisar ' + (alerta.condicao === "acima" ? "se o BTC ficar acima de " : "se o BTC ficar em ou abaixo de ") + "<b>" + core.fmtFiat(alerta.preco, alerta.moeda) + " (" + alerta.moeda + ")</b>" + (alertaPrecoAtual != null ? " \xB7 agora: " + core.fmtFiat(alertaPrecoAtual, alerta.moeda) + (alertaAtingiu ? " \xB7 <b>atingido!</b>" : "") : "") + "</div>" : '<div class="nxbtc-dica">Nenhum alerta ativo. O alerta usa a moeda preferida (' + pref + ") e avisa uma vez quando a cota\xE7\xE3o atingir o valor.</div>",
      '<div class="nxbtc-linha"><select id="nxbtc-alerta-cond"><option value="acima"' + (alerta && alerta.condicao === "acima" ? " selected" : "") + '>Acima de</option><option value="abaixo"' + (alerta && alerta.condicao === "abaixo" ? " selected" : "") + '>Em ou abaixo de</option></select><input id="nxbtc-alerta-preco" type="number" min="0" step="0.01" placeholder="Pre\xE7o em ' + pref + '" value="' + (alerta ? String(alerta.preco) : "") + '"><button data-nxbtc="salvar-alerta">Ativar alerta</button>' + (alerta ? '<button data-nxbtc="remover-alerta">Remover</button>' : "") + "</div>",
      "</div>"
    ].join("");
    el.innerHTML = [
      '<div class="nxbtc-view">',
      '<div class="nxbtc-head"><div class="nxbtc-titulo">',
      '<span class="nxbtc-bola" style="background:',
      d.cor,
      '">\u20BF</span>',
      "<span>",
      d.etiqueta,
      " \u2014 reserva financeira</span></div>",
      '<div class="nxbtc-botoes">',
      '<button data-nxbtc="saldo" title="Adicionar/editar saldo">\uFF0B Saldo</button>',
      '<button data-nxbtc="atualizar" title="Atualizar cota\xE7\xE3o">\u21BB Atualizar</button>',
      "</div></div>",
      '<div class="nxbtc-toggle">',
      '<button data-nxbtc="unidade" data-unidade="BTC" type="button" class="',
      d.unidade === "BTC" ? "ativo" : "",
      '">BTC</button>',
      '<button data-nxbtc="unidade" data-unidade="SATS" type="button" class="',
      d.unidade === "SATS" ? "ativo" : "",
      '">SATS</button>',
      "</div>",
      '<div class="nxbtc-saldo"><span class="nxbtc-btc">',
      saldo.valor,
      "</span>",
      '<span class="nxbtc-unidade">',
      saldo.unidade,
      "</span></div>",
      '<div class="nxbtc-sats">',
      saldo.outro,
      " ",
      saldo.outraUnidade,
      "</div>",
      '<div class="nxbtc-valores">',
      core.MOEDAS.map((x) => '<div class="nxbtc-moeda"><span>' + x.id + "</span><b>" + (valores[x.id] == null ? "\u2014" : core.fmtFiat(valores[x.id], x.id)) + "</b></div>").join(""),
      "</div>",
      '<div class="nxbtc-mercado">',
      isFinite(m.variacao24h) ? '<div class="nxbtc-kpi"><span>Varia\xE7\xE3o 24h</span><b class="' + (m.variacao24h >= 0 ? "up" : "down") + '">' + (m.variacao24h >= 0 ? "+" : "") + m.variacao24h.toFixed(2).replace(".", ",") + "%</b></div>" : "",
      m.marketCap ? '<div class="nxbtc-kpi"><span>Valor de mercado</span><b>' + core.fmtFiat(m.marketCap, "BRL") + "</b></div>" : "",
      m.volume24h ? '<div class="nxbtc-kpi"><span>Volume 24h</span><b>' + core.fmtFiat(m.volume24h, "BRL") + "</b></div>" : "",
      m.maxima24h ? '<div class="nxbtc-kpi"><span>M\xE1x / m\xEDn 24h</span><b>' + core.fmtFiat(m.maxima24h, "BRL") + " / " + core.fmtFiat(m.minima24h, "BRL") + "</b></div>" : "",
      "</div>",
      '<div class="nxbtc-grafico-wrap"><canvas id="nxbtc-grafico" height="220"></canvas></div>',
      '<div class="nxbtc-conversor"><label>Converter moeda para Bitcoin</label>',
      '<div class="nxbtc-linha">',
      '<input id="nxbtc-valor" type="number" min="0" step="0.01" placeholder="100,00">',
      '<select id="nxbtc-moeda">',
      core.MOEDAS.map((x) => '<option value="' + x.id + '"' + (x.id === d.moeda ? " selected" : "") + ">" + x.id + "</option>").join(""),
      "</select>",
      '<button data-nxbtc="converter">Calcular</button>',
      '</div><div id="nxbtc-resultado" class="nxbtc-resultado">\u2014</div></div>',
      investSec,
      projSec,
      evoSec,
      alertaSec,
      '<div class="nxbtc-relatorio"><h3>Acompanhamento da cota\xE7\xE3o</h3>',
      historico.length ? '<div class="nxbtc-tabela-wrap"><table class="nxbtc-tabela"><tr><th>Data</th>' + core.MOEDAS.map((x) => "<th>" + x.id + "</th>").join("") + "</tr>" + historico.map((h) => "<tr><td>" + h.data.split("-").reverse().join("/") + "</td>" + core.MOEDAS.map((x) => "<td>" + (h[x.id] == null ? "\u2014" : core.fmtFiat(h[x.id], x.id)) + "</td>").join("") + "</tr>").join("") + "</table></div>" : '<div class="nxbtc-vazio">Sem hist\xF3rico \u2014 use \u21BB Atualizar para come\xE7ar.</div>',
      "</div>",
      '<div class="nxbtc-status">Cota\xE7\xE3o: ',
      atualizado,
      " \xB7 CoinGecko (PYG via taxa USD/PYG)</div>",
      "</div>"
    ].join("");
    const campo = el.querySelector("#nxbtc-valor");
    if (campo && preservado) campo.value = preservado;
    const restaurar = (sel, val) => {
      const n = el.querySelector(sel);
      if (n && val) n.value = val;
    };
    restaurar("#nxbtc-meta-valor", pMeta);
    restaurar("#nxbtc-alvo-preco", pAlvo);
    restaurar("#nxbtc-aporte-valor", pAporte);
    restaurar("#nxbtc-aporte-meses", pMeses);
    restaurar("#nxbtc-alerta-preco", pAlerta);
    requestAnimationFrame(() => {
      this.desenharGrafico();
      this.desenharEvolucao();
    });
    el.onclick = (ev) => {
      const b = ev.target.closest("[data-nxbtc]");
      if (!b) return;
      const act = b.getAttribute("data-nxbtc");
      if (act === "saldo") new BitcoinModal(this.app, this.plugin).open();
      if (act === "unidade") {
        const nova = b.getAttribute("data-unidade");
        if (nova && nova !== this.plugin.dados.unidade) {
          this.plugin.dados.unidade = nova;
          this.plugin.salvar();
          this.render();
        }
      }
      if (act === "atualizar") {
        this.plugin.buscarPrecos(true).then(() => {
          this.render();
          new Notice("Cota\xE7\xE3o do Bitcoin atualizada.");
        });
      }
      if (act === "converter") this.converter();
      if (act === "compra") new CompraModal(this.app, this.plugin).open();
      if (act === "excluir-op") {
        const id = b.getAttribute("data-id");
        this.plugin.dados.operacoes = (this.plugin.dados.operacoes || []).filter((op) => op.id !== id);
        this.plugin.salvar();
        this.render();
        new Notice("Compra removida.");
      }
      if (act === "salvar-meta") this.salvarMeta();
      if (act === "limpar-meta") {
        this.plugin.dados.metaBtc = 0;
        this.plugin.salvar();
        this.render();
        new Notice("Meta removida.");
      }
      if (act === "simular") this.simularProjecao();
      if (act === "salvar-alerta") this.salvarAlerta();
      if (act === "remover-alerta") {
        this.plugin.dados.alerta = null;
        this.plugin.alertaAvisado = false;
        this.plugin.salvar();
        this.render();
        new Notice("Alerta removido.");
      }
    };
    if (campo) {
      campo.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") this.converter();
      });
    }
    const enter = (sel, fn) => {
      const n = el.querySelector(sel);
      if (n) n.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") fn();
      });
    };
    enter("#nxbtc-meta-valor", () => this.salvarMeta());
    enter("#nxbtc-alvo-preco", () => this.simularProjecao());
    enter("#nxbtc-aporte-valor", () => this.simularProjecao());
    enter("#nxbtc-aporte-meses", () => this.simularProjecao());
    enter("#nxbtc-alerta-preco", () => this.salvarAlerta());
  }
  converter() {
    const el = this.contentEl;
    const out = el.querySelector("#nxbtc-resultado");
    if (!out) return;
    const valor = Number(el.querySelector("#nxbtc-valor").value);
    const moeda = el.querySelector("#nxbtc-moeda").value;
    const preco = this.plugin.dados.precos && this.plugin.dados.precos[moeda];
    const btc = core.fiatParaBtc(valor, preco);
    if (btc == null) {
      out.textContent = "Sem cota\xE7\xE3o dispon\xEDvel para " + moeda + ".";
      return;
    }
    out.innerHTML = "<b>" + core.fmtBtc(btc) + " BTC</b> \xB7 " + core.fmtSats(core.btcParaSats(btc)) + " sats";
  }
  evolucaoAtual() {
    const d = this.plugin.dados;
    let evo = core.evolucaoPatrimonio(d.btc, d.historico, d.moeda);
    let moeda = d.moeda;
    if (evo.pontos.length < 2) {
      const alt = core.evolucaoPatrimonio(d.btc, d.historico, "BRL");
      if (alt.pontos.length >= 2) {
        evo = alt;
        moeda = "BRL";
      }
    }
    return { pontos: evo.pontos, variacao: evo.variacao, moeda };
  }
  simularProjecao() {
    const el = this.contentEl;
    const d = this.plugin.dados;
    const pref = d.moeda;
    const precoAtual = d.precos && d.precos[pref];
    const outP = el.querySelector("#nxbtc-projecao-resultado");
    const outA = el.querySelector("#nxbtc-aportes-resultado");
    if (!outP || !outA) return;
    const alvo = Number(el.querySelector("#nxbtc-alvo-preco").value);
    if (precoAtual && alvo > 0) {
      const r = core.projetarPreco(d.btc, precoAtual, alvo);
      outP.innerHTML = "<b>" + core.fmtFiat(r.valorAlvo, pref) + "</b> (" + fmtPct(r.variacaoPercent) + " vs hoje \xB7 hoje: " + core.fmtFiat(r.valorAtual, pref) + ")";
    } else {
      outP.textContent = "Informe um pre\xE7o-alvo v\xE1lido, com a cota\xE7\xE3o atualizada.";
    }
    const aporte = Number(el.querySelector("#nxbtc-aporte-valor").value);
    const meses = Number(el.querySelector("#nxbtc-aporte-meses").value);
    if (precoAtual && aporte > 0 && meses > 0) {
      const r = core.projetarAportes(d.btc, aporte, meses, precoAtual);
      outA.innerHTML = "Em " + meses + " meses: +" + core.fmtBtc(r.btcAdicional) + " BTC (" + core.fmtSats(core.btcParaSats(r.btcAdicional)) + " sats) \u2192 saldo projetado <b>" + core.fmtBtc(r.btcFinal) + " BTC</b> \xB7 " + core.fmtFiat(r.btcFinal * precoAtual, pref) + " pela cota\xE7\xE3o de hoje.";
    } else {
      outA.textContent = "Informe aporte e meses v\xE1lidos, com a cota\xE7\xE3o atualizada.";
    }
  }
  salvarMeta() {
    const campo = this.contentEl.querySelector("#nxbtc-meta-valor");
    if (!campo) return;
    const valor = Number(campo.value);
    if (!(valor > 0)) {
      new Notice("Informe uma meta v\xE1lida em " + this.plugin.dados.unidade + ".");
      return;
    }
    this.plugin.dados.metaBtc = core.paraBtc(valor, this.plugin.dados.unidade);
    this.plugin.salvar();
    this.render();
    new Notice("Meta salva: " + core.fmtBtc(this.plugin.dados.metaBtc) + " BTC");
  }
  salvarAlerta() {
    const el = this.contentEl;
    const condEl = el.querySelector("#nxbtc-alerta-cond");
    const preco = Number(el.querySelector("#nxbtc-alerta-preco").value);
    if (!condEl || !(preco > 0)) {
      new Notice("Informe um pre\xE7o v\xE1lido para o alerta.");
      return;
    }
    this.plugin.dados.alerta = {
      condicao: condEl.value,
      preco,
      moeda: this.plugin.dados.moeda
    };
    this.plugin.alertaAvisado = false;
    this.plugin.salvar();
    this.plugin.verificarAlerta(this.plugin.dados.precos);
    this.render();
    new Notice("Alerta ativado: avisar quando o BTC ficar " + (condEl.value === "acima" ? "acima de " : "em ou abaixo de ") + core.fmtFiat(preco, this.plugin.dados.moeda));
  }
  desenharEvolucao() {
    const canvas = this.contentEl.querySelector("#nxbtc-evolucao");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const evo = this.evolucaoAtual();
    const pontos = evo.pontos;
    const largura = Math.max(canvas.clientWidth || 0, 280);
    const altura = 140;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, largura, altura);
    ctx.strokeStyle = "rgba(128,128,128,.18)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, altura / 2);
    ctx.lineTo(largura, altura / 2);
    ctx.stroke();
    if (pontos.length < 2) {
      ctx.fillStyle = "rgba(150,150,150,.8)";
      ctx.font = "12px sans-serif";
      ctx.fillText("Evolu\xE7\xE3o aparece com alguns dias de cota\xE7\xE3o registrada.", 10, altura / 2);
      return;
    }
    const valores = pontos.map((p) => p.valor);
    const min = Math.min.apply(null, valores);
    const max = Math.max.apply(null, valores);
    const faixa = max - min || 1;
    const pad = 10;
    const x = (i) => pad + i * (largura - pad * 2) / (pontos.length - 1);
    const y = (v) => altura - pad - (v - min) / faixa * (altura - pad * 2);
    const grad = ctx.createLinearGradient(0, 0, 0, altura);
    grad.addColorStop(0, "rgba(247,147,26,.35)");
    grad.addColorStop(1, "rgba(247,147,26,0)");
    ctx.beginPath();
    ctx.moveTo(x(0), altura);
    pontos.forEach((p, i) => ctx.lineTo(x(i), y(p.valor)));
    ctx.lineTo(x(pontos.length - 1), altura);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.beginPath();
    pontos.forEach((p, i) => {
      if (i === 0) ctx.moveTo(x(i), y(p.valor));
      else ctx.lineTo(x(i), y(p.valor));
    });
    ctx.strokeStyle = "#f7931a";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "rgba(150,150,150,.9)";
    ctx.font = "10px sans-serif";
    ctx.fillText(core.fmtFiat(max, evo.moeda), 8, 12);
    ctx.fillText(core.fmtFiat(min, evo.moeda), 8, altura - 4);
  }
  desenharGrafico() {
    const canvas = this.contentEl.querySelector("#nxbtc-grafico");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const amostras = (this.plugin.dados.amostras || []).filter((a) => isFinite(a.BRL) && a.BRL > 0);
    const largura = Math.max(canvas.clientWidth || 0, 280);
    const altura = 220;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, largura, altura);
    ctx.strokeStyle = "rgba(128,128,128,.18)";
    ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) {
      const y2 = altura / 4 * i;
      ctx.beginPath();
      ctx.moveTo(0, y2);
      ctx.lineTo(largura, y2);
      ctx.stroke();
    }
    if (amostras.length < 2) {
      ctx.fillStyle = "rgba(150,150,150,.8)";
      ctx.font = "12px sans-serif";
      ctx.fillText(
        "Coletando cota\xE7\xF5es\u2026 o gr\xE1fico aparece ap\xF3s duas atualiza\xE7\xF5es.",
        10,
        altura / 2
      );
      return;
    }
    const valores = amostras.map((a) => a.BRL);
    const min = Math.min.apply(null, valores);
    const max = Math.max.apply(null, valores);
    const faixa = max - min || 1;
    const pad = 10;
    const x = (i) => pad + i * (largura - pad * 2) / (amostras.length - 1);
    const y = (v) => altura - pad - (v - min) / faixa * (altura - pad * 2);
    const grad = ctx.createLinearGradient(0, 0, 0, altura);
    grad.addColorStop(0, "rgba(247,147,26,.35)");
    grad.addColorStop(1, "rgba(247,147,26,0)");
    ctx.beginPath();
    ctx.moveTo(x(0), altura);
    amostras.forEach((a, i) => ctx.lineTo(x(i), y(a.BRL)));
    ctx.lineTo(x(amostras.length - 1), altura);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.beginPath();
    amostras.forEach((a, i) => {
      if (i === 0) ctx.moveTo(x(i), y(a.BRL));
      else ctx.lineTo(x(i), y(a.BRL));
    });
    ctx.strokeStyle = "#f7931a";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "rgba(150,150,150,.9)";
    ctx.font = "10px sans-serif";
    ctx.fillText(core.fmtFiat(max, "BRL"), 8, 12);
    ctx.fillText(core.fmtFiat(min, "BRL"), 8, altura - 4);
  }
};
module.exports = class NexusBitcoinPlugin extends Plugin {
  async onload() {
    this.dados = core.normalizar(await this.loadData());
    this.registerView(VIEW_TYPE, (leaf) => new BitcoinView(leaf, this));
    this.addRibbonIcon("bitcoin", "Abrir Bitcoin", () => this.ativar());
    this.addCommand({
      id: "open-nexus-bitcoin-view",
      name: "Abrir Bitcoin",
      callback: () => this.ativar()
    });
    this.addCommand({
      id: "nexus-bitcoin-saldo",
      name: "Bitcoin \u2014 adicionar saldo",
      callback: () => new BitcoinModal(this.app, this).open()
    });
    this.addCommand({
      id: "nexus-bitcoin-compra",
      name: "Bitcoin \u2014 registrar compra",
      callback: () => new CompraModal(this.app, this).open()
    });
    this.alertaAvisado = false;
    this.injetarEstilo();
    this.app.workspace.onLayoutReady(() => {
      this.adicionarMenuNexus();
      this.iniciarSincroniaNexus();
    });
  }
  async ativar() {
    const existentes = this.app.workspace.getLeavesOfType(VIEW_TYPE);
    if (existentes.length) {
      this.app.workspace.revealLeaf(existentes[0]);
      return;
    }
    const folha = this.app.workspace.getLeaf("tab");
    await folha.setViewState({ type: VIEW_TYPE, active: true });
    this.app.workspace.revealLeaf(folha);
  }
  adicionarMenuNexus() {
    this.observerMenu = new MutationObserver(() => {
      this.tentarMenu();
      this.tentarInjetarFormularioNexus();
    });
    this.observerMenu.observe(document.body, { childList: true, subtree: true });
    this.tentarMenu();
    this.tentarInjetarFormularioNexus();
  }
  tentarMenu() {
    const nav = document.querySelector(".nav-container");
    if (!nav || nav.querySelector('[data-nxbtc="nav"]')) return;
    const item = document.createElement("div");
    item.className = "nav-item nxbtc-nav";
    item.setAttribute("data-nxbtc", "nav");
    item.innerHTML = '<div class="nav-item-icon"><span class="nxbtc-nav-simbolo">\u20BF</span></div><div class="nav-item-label">Bitcoin</div>';
    item.addEventListener("click", (ev) => {
      ev.stopImmediatePropagation();
      ev.preventDefault();
      this.ativar();
    }, true);
    nav.appendChild(item);
  }
  lerTransacoesNexus() {
    const nh = this.app.plugins.plugins["nexus-hub"];
    const lista = nh && nh.settings && nh.settings.transactions;
    return Array.isArray(lista) ? lista : null;
  }
  resumoTx(tx) {
    return {
      amount: Number(tx.amount),
      date: tx.date,
      description: tx.description,
      category: tx.category,
      type: tx.type
    };
  }
  iniciarSincroniaNexus() {
    this.txSnapshot = /* @__PURE__ */ new Map();
    this.pendenteNexus = null;
    const atuais = this.lerTransacoesNexus();
    if (atuais) {
      atuais.forEach((tx) => this.txSnapshot.set(String(tx.id), this.resumoTx(tx)));
    }
    this.registerInterval(window.setInterval(() => this.sincronizarTransacoes(), 3e3));
  }
  consumirPendenteNexus(tx) {
    const pend = this.pendenteNexus;
    if (!pend) return null;
    if (Date.now() - pend.quando > 12e4) {
      this.pendenteNexus = null;
      return null;
    }
    const descOk = !pend.description || String(tx.description || "").trim() === pend.description;
    const valorOk = pend.rawQty == null || Math.abs(Number(tx.amount) - pend.rawQty) < 0.01;
    if (descOk && valorOk) {
      this.pendenteNexus = null;
      return pend;
    }
    return null;
  }
  precoBrlAtual() {
    const p = this.dados.precos;
    if (p && Number(p.BRL) > 0) return Number(p.BRL);
    const hist = this.dados.historico || [];
    const ult = hist[hist.length - 1];
    if (ult && Number(ult.BRL) > 0) return Number(ult.BRL);
    const am = this.dados.amostras || [];
    const ua = am[am.length - 1];
    return ua && Number(ua.BRL) > 0 ? Number(ua.BRL) : null;
  }
  async sincronizarTransacoes() {
    if (this.sincronizando) return;
    this.sincronizando = true;
    try {
      await this.sincronizarTransacoesInterno();
    } finally {
      this.sincronizando = false;
    }
  }
  async sincronizarTransacoesInterno() {
    const atuais = this.lerTransacoesNexus();
    if (!atuais || !this.txSnapshot) return;
    let mudou = false;
    const idsAtuais = atuais.map((tx) => String(tx.id));
    const idsSet = new Set(idsAtuais);
    const removidas = (this.dados.operacoes || []).filter((op) => op.txId && !idsSet.has(String(op.txId)));
    removidas.forEach((op) => {
      if (op.tipo === "recebimento") {
        this.dados.btc = Math.max(Number(this.dados.btc || 0) - Number(op.btc || 0), 0);
      } else if (op.tipo === "saida") {
        this.dados.btc = Number(this.dados.btc || 0) + Number(op.btc || 0);
      }
    });
    const antesOps = (this.dados.operacoes || []).length;
    this.dados.operacoes = core.removerOperacoesExcluidas(this.dados.operacoes || [], idsAtuais);
    if (this.dados.operacoes.length !== antesOps) {
      mudou = true;
      new Notice("Movimento de Bitcoin removido (transa\xE7\xE3o exclu\xEDda no Nexus Hub).");
    }
    for (const tx of atuais) {
      const id = String(tx.id);
      const antes = this.txSnapshot.get(id);
      if (!antes) {
        const pend = this.consumirPendenteNexus(tx);
        if (pend) {
          const precoBrl = this.precoBrlAtual();
          const op = precoBrl ? core.operacaoDeMovimento(tx, pend.btc, precoBrl) : null;
          if (op && !this.dados.operacoes.some((o) => o.txId === op.txId)) {
            this.dados.operacoes.push(op);
            mudou = true;
            let aviso = "";
            if (op.tipo === "recebimento") {
              this.dados.btc = Number(this.dados.btc || 0) + op.btc;
            } else {
              const saldoAntes = Number(this.dados.btc || 0);
              this.dados.btc = Math.max(saldoAntes - op.btc, 0);
              if (saldoAntes < op.btc) aviso = " Saldo zerado (sa\xEDda maior que o saldo).";
            }
            const equiv = op.btc * precoBrl;
            const nh = this.app.plugins.plugins["nexus-hub"];
            const alvo = nh && nh.settings && nh.settings.transactions.find((x) => String(x.id) === id);
            if (alvo) {
              alvo.amount = equiv;
              tx.amount = equiv;
              if (nh.saveSettings) await nh.saveSettings();
            }
            new Notice((op.tipo === "recebimento" ? "Recebimento" : "Sa\xEDda") + " em Bitcoin registrado: " + (op.tipo === "recebimento" ? "+" : "\u2212") + core.fmtBtc(op.btc) + " BTC no saldo." + aviso);
          } else if (!precoBrl) {
            new Notice("Movimento em Bitcoin n\xE3o registrado: sem cota\xE7\xE3o em BRL no momento.");
          }
        }
        this.txSnapshot.set(id, this.resumoTx(tx));
      } else {
        const idx = this.dados.operacoes.findIndex((o) => o.txId === id);
        if (idx > -1) {
          const r = core.ajustarTipoMovimento(
            this.dados.operacoes[idx],
            tx.type,
            this.dados.btc
          );
          if (r.ajustou) {
            this.dados.operacoes[idx] = r.op;
            this.dados.btc = r.saldo;
            mudou = true;
            new Notice("Tipo corrigido no Nexus Hub: lan\xE7amento virou " + (r.op.tipo === "recebimento" ? "Recebimento" : "Sa\xEDda") + " no Nexus Bitcoin (saldo ajustado).");
          }
          if (antes.amount !== Number(tx.amount) || antes.date !== tx.date) {
            this.dados.operacoes[idx] = core.sincronizarOperacao(this.dados.operacoes[idx], tx);
            mudou = true;
          }
        }
        this.txSnapshot.set(id, this.resumoTx(tx));
      }
    }
    [...this.txSnapshot.keys()].forEach((id) => {
      if (!idsSet.has(id)) this.txSnapshot.delete(id);
    });
    if (mudou) {
      this.dados.operacoes = this.dados.operacoes.slice(-120);
      await this.salvar();
      this.atualizarViews();
    }
  }
  tentarInjetarFormularioNexus() {
    const modais = document.querySelectorAll(".modal-container .modal");
    modais.forEach((modalRoot) => {
      const form = modalRoot.querySelector(".transaction-form-container");
      if (!form || modalRoot.querySelector('[data-nxbtc="form-btc"]')) return;
      const botoes = [].slice.call(modalRoot.querySelectorAll("button"));
      const salvar = botoes.find((b) => b.textContent.trim() === "Adicionar Transa\xE7\xE3o");
      if (!salvar) return;
      const inj = document.createElement("div");
      inj.className = "nxbtc-injecao-transacao";
      inj.setAttribute("data-nxbtc", "form-btc");
      inj.dataset.unidade = "BTC";
      inj.innerHTML = '<label class="nxbtc-check"><input type="checkbox" data-campo="marcar"> \xC9 transa\xE7\xE3o em Bitcoin (o Valor acima ser\xE1 lido em BTC/SATS)</label><div class="nxbtc-toggle"><button type="button" data-u="BTC" class="ativo">BTC</button><button type="button" data-u="SATS">SATS</button></div><div class="nxbtc-dica" data-campo="dica"></div>';
      const rodape = form.querySelector(".modal-footer");
      if (rodape) form.insertBefore(inj, rodape);
      else form.appendChild(inj);
      const checkbox = inj.querySelector('[data-campo="marcar"]');
      const dica = inj.querySelector('[data-campo="dica"]');
      const btns = [].slice.call(inj.querySelectorAll("[data-u]"));
      const atualizar = () => {
        const u = inj.dataset.unidade;
        btns.forEach((b) => b.classList.toggle("ativo", b.getAttribute("data-u") === u));
        dica.textContent = checkbox.checked ? "O campo Valor ser\xE1 lido em " + u + ". Receita soma no saldo Bitcoin; Despesa diminui." : "Marque para lan\xE7ar esta transa\xE7\xE3o em BTC/SATS e movimentar o saldo Bitcoin.";
      };
      btns.forEach((b) => b.addEventListener("click", () => {
        inj.dataset.unidade = b.getAttribute("data-u");
        atualizar();
      }));
      checkbox.addEventListener("change", atualizar);
      atualizar();
      if (!modalRoot.dataset.nxbtcHook) {
        modalRoot.dataset.nxbtcHook = "1";
        modalRoot.addEventListener("click", (ev) => {
          const btn = ev.target.closest && ev.target.closest("button");
          if (!btn || btn.textContent.trim() !== "Adicionar Transa\xE7\xE3o") return;
          this.capturarPendenteNexus(modalRoot);
        }, true);
      }
    });
  }
  capturarPendenteNexus(modalRoot) {
    const inj = modalRoot.querySelector('[data-nxbtc="form-btc"]');
    if (!inj) return;
    const checkbox = inj.querySelector('[data-campo="marcar"]');
    if (!checkbox || !checkbox.checked) {
      this.pendenteNexus = null;
      return;
    }
    const form = modalRoot.querySelector(".transaction-form-container");
    const campos = form ? [].slice.call(form.querySelectorAll("input,select")).filter((n) => !inj.contains(n)) : [];
    const textos = campos.filter((n) => n.tagName === "INPUT" && (n.type === "text" || n.type === ""));
    const desc = (textos[0] && textos[0].value || "").trim();
    let valorRaw = "";
    const porPlaceholder = campos.find((n) => n.getAttribute && /valor/i.test(n.getAttribute("placeholder") || ""));
    if (porPlaceholder) valorRaw = porPlaceholder.value;
    else if (textos[1]) valorRaw = textos[1].value;
    const limpo = String(valorRaw || "").replace(/[^\d.,-]/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".");
    const rawQty = parseFloat(limpo);
    const unidade = inj.dataset.unidade || "BTC";
    const btc = core.paraBtc(rawQty, unidade);
    if (!(btc > 0)) {
      new Notice("Informe o valor em " + unidade + " para movimentar o saldo Bitcoin.");
      return;
    }
    this.pendenteNexus = {
      quando: Date.now(),
      btc,
      rawQty: isFinite(rawQty) ? rawQty : null,
      description: desc || null
    };
  }
  injetarEstilo() {
    let s = document.getElementById("nxbtc-style");
    if (!s) {
      s = document.createElement("style");
      s.id = "nxbtc-style";
      document.head.appendChild(s);
    }
    s.textContent = CSS;
  }
  async salvar() {
    await this.saveData(this.dados);
  }
  async buscarPrecos(forcar) {
    if (!forcar && !core.precisaAtualizar(this.dados.atualizadoEm)) return;
    try {
      const r = await requestUrl({
        url: core.urlPrecos(),
        method: "GET",
        headers: { accept: "application/json" }
      });
      const precos = core.precosDaResposta(r.json);
      if (!precos) return;
      const taxaVelha = !this.taxaEm || Date.now() - this.taxaEm > 6 * 60 * 60 * 1e3;
      if (taxaVelha) {
        try {
          const rt = await requestUrl({
            url: core.urlTaxaCambio(),
            method: "GET",
            headers: { accept: "application/json" }
          });
          const pyg = core.pygDaResposta(precos.USD, rt.json);
          if (pyg) {
            precos.PYG = pyg;
            this.taxaEm = Date.now();
            this.pygCache = pyg;
          }
        } catch (e) {
        }
      }
      if (precos.PYG == null) {
        const antigo = this.pygCache || this.dados.precos && this.dados.precos.PYG;
        if (antigo) precos.PYG = antigo;
      }
      this.dados.precos = precos;
      this.dados.atualizadoEm = (/* @__PURE__ */ new Date()).toISOString();
      const mercado = core.mercadoDaResposta(r.json);
      if (mercado) this.dados.mercado = mercado;
      this.verificarAlerta(precos);
      this.dados.amostras.push({
        t: this.dados.atualizadoEm,
        BRL: precos.BRL,
        USD: precos.USD,
        EUR: precos.EUR,
        CHF: precos.CHF,
        PYG: precos.PYG
      });
      this.dados.amostras = this.dados.amostras.slice(-120);
      const hoje = this.dados.atualizadoEm.slice(0, 10);
      const ultimo = this.dados.historico[this.dados.historico.length - 1];
      if (!ultimo || ultimo.data !== hoje) {
        this.dados.historico.push({
          data: hoje,
          BRL: precos.BRL,
          USD: precos.USD,
          EUR: precos.EUR,
          CHF: precos.CHF,
          PYG: precos.PYG
        });
        this.dados.historico = this.dados.historico.slice(-30);
      } else if (ultimo.PYG == null && precos.PYG != null) {
        ultimo.PYG = precos.PYG;
      }
      await this.salvar();
      this.atualizarViews();
    } catch (e) {
    }
  }
  verificarAlerta(precos) {
    const alerta = this.dados.alerta;
    if (!alerta) {
      this.alertaAvisado = false;
      return;
    }
    const atingiu = core.alertaAtingido(alerta, precos);
    if (atingiu == null) return;
    if (atingiu && !this.alertaAvisado) {
      this.alertaAvisado = true;
      new Notice("Alerta Bitcoin: cota\xE7\xE3o de " + core.fmtFiat(precos[alerta.moeda], alerta.moeda) + " atingiu seu alerta de " + (alerta.condicao === "acima" ? "acima de " : "em ou abaixo de ") + core.fmtFiat(alerta.preco, alerta.moeda) + " (" + alerta.moeda + ").", 1e4);
    }
    if (!atingiu) this.alertaAvisado = false;
  }
  atualizarViews() {
    this.app.workspace.getLeavesOfType(VIEW_TYPE).forEach((folha) => {
      if (folha.view && typeof folha.view.render === "function") folha.view.render();
    });
  }
  onunload() {
    if (this.observerMenu) this.observerMenu.disconnect();
    const s = document.getElementById("nxbtc-style");
    if (s) s.remove();
  }
};
