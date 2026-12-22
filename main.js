var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};

// src/hash-tables.js
var require_hash_tables = __commonJS({
  "src/hash-tables.js"(exports2, module2) {
    "use strict";
    var SHA256_K = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298];
    var SHA512_K_HI = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298, 3391569614, 3515267271, 3940187606, 4118630271, 116418474, 174292421, 289380356, 460393269, 685471733, 852142971, 1017036298, 1126000580, 1288033470, 1501505948, 1607167915, 1816402316];
    var SHA512_K_LO = [3609767458, 602891725, 3964484399, 2173295548, 4081628472, 3053834265, 2937671579, 3664609560, 2734883394, 1164996542, 1323610764, 3590304994, 4068182383, 991336113, 633803317, 3479774868, 2666613458, 944711139, 2341262773, 2007800933, 1495990901, 1856431235, 3175218132, 2198950837, 3999719339, 766784016, 2566594879, 3203337956, 1034457026, 2466948901, 3758326383, 168717936, 1188179964, 1546045734, 1522805485, 2643833823, 2343527390, 1014477480, 1206759142, 344077627, 1290863460, 3158454273, 3505952657, 106217008, 3606008344, 1432725776, 1467031594, 851169720, 3100823752, 1363258195, 3750685593, 3785050280, 3318307427, 3812723403, 2003034995, 3602036899, 1575990012, 1125592928, 2716904306, 442776044, 593698344, 3733110249, 2999351573, 3815920427, 3928383900, 566280711, 3454069534, 4000239992, 1914138554, 2731055270, 3203993006, 320620315, 587496836, 1086792851, 365543100, 2618297676, 3409855158, 4234509866, 987167468, 1246189591];
    var RMD_R = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8, 3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12, 1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2, 4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13];
    var RMD_RH = [5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2, 15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13, 8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14, 12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11];
    var RMD_S = [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12, 11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5, 11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12, 9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6];
    var RMD_SH = [8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11, 9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5, 15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8, 8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11];
    module2.exports = {
      SHA256_K,
      SHA512_K_HI,
      SHA512_K_LO,
      RMD_R,
      RMD_RH,
      RMD_S,
      RMD_SH
    };
  }
});

// src/core.js
var require_core = __commonJS({
  "src/core.js"(exports2, module2) {
    (function(global) {
      "use strict";
      var TAB = require_hash_tables();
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
        cor: "#f7931a",
        carteira: null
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
          cor: /^#[0-9a-f]{6}$/i.test(s.cor || "") ? s.cor : DEFAULTS.cor,
          carteira: sanitizarCarteira(s.carteira)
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
      function bytesDe(s) {
        var out = [];
        for (var i = 0; i < s.length; i++) out.push(s.charCodeAt(i) & 255);
        return out;
      }
      function hexDeBytes(b) {
        var out = "";
        for (var i = 0; i < b.length; i++) {
          var h = b[i].toString(16);
          out += (h.length === 1 ? "0" : "") + h;
        }
        return out;
      }
      function bytesDeHex(h) {
        var out = [];
        for (var i = 0; i + 1 < h.length; i += 2) out.push(parseInt(h.substr(i, 2), 16));
        return out;
      }
      function concatBytes(a, b) {
        return a.concat(b);
      }
      function u32be(b, off) {
        return (b[off] << 24 | b[off + 1] << 16 | b[off + 2] << 8 | b[off + 3]) >>> 0;
      }
      function ser32be(n) {
        return [n >>> 24 & 255, n >>> 16 & 255, n >>> 8 & 255, n & 255];
      }
      function somar32() {
        var s = 0;
        for (var i = 0; i < arguments.length; i++) s += arguments[i] >>> 0;
        return s >>> 0;
      }
      function rotr32(x, n) {
        return (x >>> n | x << 32 - n) >>> 0;
      }
      function rotl32(x, n) {
        return (x << n | x >>> 32 - n) >>> 0;
      }
      function preencherBits(msg, blockSize, littleEndian) {
        var bitLen = msg.length * 8;
        msg.push(128);
        var alvo = blockSize === 128 ? 112 : 56;
        while (msg.length % blockSize !== alvo) msg.push(0);
        var lenBytes = [];
        for (var i = 7; i >= 0; i--) {
          lenBytes.push(Math.floor(bitLen / Math.pow(2, 8 * i)) & 255);
        }
        if (littleEndian) lenBytes.reverse();
        if (blockSize === 128) {
          for (var z = 0; z < 8; z++) msg.push(0);
        }
        return msg.concat(lenBytes);
      }
      function sha256(bytes) {
        var K = TAB.SHA256_K;
        var H = [
          1779033703,
          3144134277,
          1013904242,
          2773480762,
          1359893119,
          2600822924,
          528734635,
          1541459225
        ];
        var msg = preencherBits(bytes.slice(), 64, false);
        var W = new Array(64);
        for (var off = 0; off < msg.length; off += 64) {
          var i;
          for (i = 0; i < 16; i++) W[i] = u32be(msg, off + i * 4);
          for (i = 16; i < 64; i++) {
            var s0 = rotr32(W[i - 15], 7) ^ rotr32(W[i - 15], 18) ^ W[i - 15] >>> 3;
            var s1 = rotr32(W[i - 2], 17) ^ rotr32(W[i - 2], 19) ^ W[i - 2] >>> 10;
            W[i] = somar32(W[i - 16], s0, W[i - 7], s1);
          }
          var a = H[0], b = H[1], c = H[2], d = H[3];
          var e = H[4], f = H[5], g = H[6], h = H[7];
          for (i = 0; i < 64; i++) {
            var S1 = rotr32(e, 6) ^ rotr32(e, 11) ^ rotr32(e, 25);
            var ch = e & f ^ ~e & g;
            var t1 = somar32(h, S1, ch, K[i], W[i]);
            var S0 = rotr32(a, 2) ^ rotr32(a, 13) ^ rotr32(a, 22);
            var maj = a & b ^ a & c ^ b & c;
            var t2 = somar32(S0, maj);
            h = g;
            g = f;
            f = e;
            e = somar32(d, t1);
            d = c;
            c = b;
            b = a;
            a = somar32(t1, t2);
          }
          H[0] = somar32(H[0], a);
          H[1] = somar32(H[1], b);
          H[2] = somar32(H[2], c);
          H[3] = somar32(H[3], d);
          H[4] = somar32(H[4], e);
          H[5] = somar32(H[5], f);
          H[6] = somar32(H[6], g);
          H[7] = somar32(H[7], h);
        }
        var out = [];
        H.forEach(function(v) {
          out.push(v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, v & 255);
        });
        return out;
      }
      var M64 = BigInt("0xFFFFFFFFFFFFFFFF");
      function rotr64(x, n) {
        var nn = BigInt(n);
        return (x >> nn | x << BigInt(64) - nn) & M64;
      }
      function shr64(x, n) {
        return x >> BigInt(n) & M64;
      }
      function sha512(bytes) {
        var H = [
          "6a09e667f3bcc908",
          "bb67ae8584caa73b",
          "3c6ef372fe94f82b",
          "a54ff53a5f1d36f1",
          "510e527fade682d1",
          "9b05688c2b3e6c1f",
          "1f83d9abfb41bd6b",
          "5be0cd19137e2179"
        ].map(function(h2) {
          return BigInt("0x" + h2);
        });
        var K = TAB.SHA512_K_HI.map(function(hi, i2) {
          return BigInt(hi >>> 0) << BigInt(32) | BigInt(TAB.SHA512_K_LO[i2] >>> 0);
        });
        var msg = preencherBits(bytes.slice(), 128, false);
        var W = new Array(80);
        for (var off = 0; off < msg.length; off += 128) {
          var i, v;
          for (i = 0; i < 16; i++) {
            v = BigInt(0);
            for (var j = 0; j < 8; j++) v = v << BigInt(8) | BigInt(msg[off + i * 8 + j]);
            W[i] = v;
          }
          for (i = 16; i < 80; i++) {
            var s0 = rotr64(W[i - 15], 1) ^ rotr64(W[i - 15], 8) ^ shr64(W[i - 15], 7);
            var s1 = rotr64(W[i - 2], 19) ^ rotr64(W[i - 2], 61) ^ shr64(W[i - 2], 6);
            W[i] = W[i - 16] + s0 + W[i - 7] + s1 & M64;
          }
          var a = H[0], b = H[1], c = H[2], d = H[3];
          var e = H[4], f = H[5], g = H[6], h = H[7];
          for (i = 0; i < 80; i++) {
            var S1 = rotr64(e, 14) ^ rotr64(e, 18) ^ rotr64(e, 41);
            var ch = e & f ^ ~e & M64 & g;
            var t1 = h + S1 + ch + K[i] + W[i] & M64;
            var S0 = rotr64(a, 28) ^ rotr64(a, 34) ^ rotr64(a, 39);
            var maj = a & b ^ a & c ^ b & c;
            var t2 = S0 + maj & M64;
            h = g;
            g = f;
            f = e;
            e = d + t1 & M64;
            d = c;
            c = b;
            b = a;
            a = t1 + t2 & M64;
          }
          var vs = [a, b, c, d, e, f, g, h];
          for (i = 0; i < 8; i++) H[i] = H[i] + vs[i] & M64;
        }
        var out = [];
        H.forEach(function(word) {
          for (var s = 56; s >= 0; s -= 8) out.push(Number(word >> BigInt(s) & BigInt(255)));
        });
        return out;
      }
      function hmacSha512(key, msg) {
        var k = key.slice();
        if (k.length > 128) k = sha512(k);
        while (k.length < 128) k.push(0);
        var inner = [], outer = [];
        for (var i = 0; i < 128; i++) {
          inner.push(k[i] ^ 54);
          outer.push(k[i] ^ 92);
        }
        return sha512(outer.concat(sha512(inner.concat(msg))));
      }
      function rmdF(j, x, y, z) {
        if (j <= 15) return (x ^ y ^ z) >>> 0;
        if (j <= 31) return (x & y | ~x & z) >>> 0;
        if (j <= 47) return ((x | ~y) ^ z) >>> 0;
        if (j <= 63) return (x & z | y & ~z) >>> 0;
        return (x ^ (y | ~z)) >>> 0;
      }
      function rmdK(j, right) {
        if (!right) {
          if (j <= 15) return 0;
          if (j <= 31) return 1518500249;
          if (j <= 47) return 1859775393;
          if (j <= 63) return 2400959708;
          return 2840853838;
        }
        if (j <= 15) return 1352829926;
        if (j <= 31) return 1548603684;
        if (j <= 47) return 1836072691;
        if (j <= 63) return 2053994217;
        return 0;
      }
      function ripemd160(bytes) {
        var H = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
        var msg = preencherBits(bytes.slice(), 64, true);
        var X = new Array(16);
        for (var off = 0; off < msg.length; off += 64) {
          var i, j;
          for (i = 0; i < 16; i++) {
            var o = off + i * 4;
            X[i] = (msg[o] | msg[o + 1] << 8 | msg[o + 2] << 16 | msg[o + 3] << 24) >>> 0;
          }
          var A = H[0], B = H[1], C = H[2], D = H[3], E = H[4];
          var Ah = A, Bh = B, Ch = C, Dh = D, Eh = E;
          for (j = 0; j < 80; j++) {
            var T = somar32(rotl32(somar32(A, rmdF(j, B, C, D), X[TAB.RMD_R[j]], rmdK(j, false)), TAB.RMD_S[j]), E);
            A = E;
            E = D;
            D = rotl32(C, 10);
            C = B;
            B = T;
            var Th = somar32(rotl32(somar32(Ah, rmdF(79 - j, Bh, Ch, Dh), X[TAB.RMD_RH[j]], rmdK(j, true)), TAB.RMD_SH[j]), Eh);
            Ah = Eh;
            Eh = Dh;
            Dh = rotl32(Ch, 10);
            Ch = Bh;
            Bh = Th;
          }
          var t = somar32(H[1], C, Dh);
          H[1] = somar32(H[2], D, Eh);
          H[2] = somar32(H[3], E, Ah);
          H[3] = somar32(H[4], A, Bh);
          H[4] = somar32(H[0], B, Ch);
          H[0] = t;
        }
        var out = [];
        H.forEach(function(v) {
          out.push(v & 255, v >>> 8 & 255, v >>> 16 & 255, v >>> 24 & 255);
        });
        return out;
      }
      function hash160(bytes) {
        return ripemd160(sha256(bytes));
      }
      var EC_P = BigInt("0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F");
      var EC_N = BigInt("0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141");
      var EC_G = {
        x: BigInt("0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798"),
        y: BigInt("0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8")
      };
      function modP(a) {
        var r = a % EC_P;
        return r < BigInt(0) ? r + EC_P : r;
      }
      function powModP(a, e) {
        var r = BigInt(1), base = modP(a);
        while (e > BigInt(0)) {
          if (e & BigInt(1)) r = r * base % EC_P;
          base = base * base % EC_P;
          e >>= BigInt(1);
        }
        return r;
      }
      function jacDouble(pt) {
        var XX = modP(pt.x * pt.x);
        var YY = modP(pt.y * pt.y);
        var YYYY = modP(YY * YY);
        var ZZ = modP(pt.z * pt.z);
        var S = modP(BigInt(2) * ((pt.x + YY) * (pt.x + YY) - XX - YYYY));
        var M = modP(BigInt(3) * XX);
        var T = modP(M * M - BigInt(2) * S);
        var y3 = modP(M * (S - T) - BigInt(8) * YYYY);
        var z3 = modP((pt.y + pt.z) * (pt.y + pt.z) - YY - ZZ);
        return { x: T, y: y3, z: z3 };
      }
      function jacAddAffine(pt, qt) {
        if (pt.z === BigInt(0)) return qt;
        if (qt.z === BigInt(0)) return pt;
        var z1z1 = modP(pt.z * pt.z);
        var z2z2 = modP(qt.z * qt.z);
        var u1 = modP(pt.x * z2z2);
        var u2 = modP(qt.x * z1z1);
        var s1 = modP(pt.y * qt.z * z2z2);
        var s2 = modP(qt.y * pt.z * z1z1);
        var h = modP(u2 - u1);
        if (h === BigInt(0)) {
          if (modP(s2 - s1) !== BigInt(0)) return { x: BigInt(0), y: BigInt(1), z: BigInt(0) };
          return jacDouble(pt);
        }
        var i2 = modP(BigInt(4) * h * h);
        var jv = modP(h * i2);
        var r = modP(BigInt(2) * (s2 - s1));
        var v = modP(u1 * i2);
        var x3 = modP(r * r - jv - BigInt(2) * v);
        var y3 = modP(r * (v - x3) - BigInt(2) * s1 * jv);
        var z3 = modP(((pt.z + qt.z) * (pt.z + qt.z) - z1z1 - z2z2) * h);
        return { x: x3, y: y3, z: z3 };
      }
      function scalarMul(k, pt) {
        var res = { x: BigInt(0), y: BigInt(1), z: BigInt(0) };
        var add = { x: pt.x, y: pt.y, z: BigInt(1) };
        var kk = k;
        while (kk > BigInt(0)) {
          if (kk & BigInt(1)) res = jacAddAffine(res, add);
          add = jacDouble(add);
          kk >>= BigInt(1);
        }
        if (res.z === BigInt(0)) return null;
        var zinv = powModP(res.z, EC_P - BigInt(2));
        var zinv2 = zinv * zinv % EC_P;
        return {
          x: res.x * zinv2 % EC_P,
          y: res.y * zinv2 * zinv % EC_P
        };
      }
      function parsePub33(b) {
        if (!b || b.length !== 33 || b[0] !== 2 && b[0] !== 3) return null;
        var x = BigInt("0x" + hexDeBytes(b.slice(1)));
        if (x >= EC_P) return null;
        var y2 = modP(x * x * x + BigInt(7));
        var y = powModP(y2, (EC_P + BigInt(1)) / BigInt(4));
        if (modP(y * y) !== y2) return null;
        if (Number(y & BigInt(1)) !== (b[0] & 1)) y = EC_P - y;
        return { x, y };
      }
      function serPub33(pt) {
        var hex = pt.x.toString(16);
        while (hex.length < 64) hex = "0" + hex;
        return [Number(pt.y & BigInt(1)) ? 3 : 2].concat(bytesDeHex(hex));
      }
      function base58Decode(str) {
        var ALPH = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
        var n = BigInt(0);
        for (var i = 0; i < str.length; i++) {
          var idx = ALPH.indexOf(str[i]);
          if (idx < 0) return null;
          n = n * BigInt(58) + BigInt(idx);
        }
        var zeros = 0;
        while (zeros < str.length && str[zeros] === "1") zeros++;
        var body = [];
        if (n > BigInt(0)) {
          var hex = n.toString(16);
          if (hex.length % 2) hex = "0" + hex;
          body = bytesDeHex(hex);
        }
        var out = [];
        for (var z = 0; z < zeros; z++) out.push(0);
        return out.concat(body);
      }
      function base58Encode(bytes) {
        var ALPH = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
        var zeros = 0;
        while (zeros < bytes.length && bytes[zeros] === 0) zeros++;
        var n = BigInt("0x" + (hexDeBytes(bytes) || "0"));
        var s = "";
        while (n > BigInt(0)) {
          s = ALPH[Number(n % BigInt(58))] + s;
          n = n / BigInt(58);
        }
        var pad = "";
        for (var i = 0; i < zeros; i++) pad += "1";
        return pad + s;
      }
      function base58CheckDecode(str) {
        var raw = base58Decode(str);
        if (!raw || raw.length < 5) return null;
        var payload = raw.slice(0, raw.length - 4);
        var check = raw.slice(raw.length - 4);
        var expect = sha256(sha256(payload)).slice(0, 4);
        for (var i = 0; i < 4; i++) if (check[i] !== expect[i]) return null;
        return payload;
      }
      function base58CheckEncode(payload) {
        return base58Encode(payload.concat(sha256(sha256(payload)).slice(0, 4)));
      }
      function bech32Encode(hrp, data) {
        var CHARSET = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";
        var GEN = [996825010, 642813549, 513874426, 1027748829, 705979059];
        function polymod(vals) {
          var chk = 1;
          for (var i2 = 0; i2 < vals.length; i2++) {
            var top = chk >> 25;
            chk = (chk & 33554431) << 5 ^ vals[i2];
            for (var j = 0; j < 5; j++) if (top >> j & 1) chk ^= GEN[j];
          }
          return chk;
        }
        var expand = [];
        var i;
        for (i = 0; i < hrp.length; i++) expand.push(hrp.charCodeAt(i) >> 5);
        expand.push(0);
        for (i = 0; i < hrp.length; i++) expand.push(hrp.charCodeAt(i) & 31);
        var modv = polymod(expand.concat(data, [0, 0, 0, 0, 0, 0])) ^ 1;
        var out = hrp + "1";
        var all = data.concat([0, 0, 0, 0, 0, 0].map(function(_, k) {
          return modv >> 5 * (5 - k) & 31;
        }));
        for (i = 0; i < all.length; i++) out += CHARSET[all[i]];
        return out;
      }
      function convertBits(data, from, to) {
        var acc = 0, bits = 0, ret = [];
        var maxv = (1 << to) - 1;
        for (var i = 0; i < data.length; i++) {
          acc = acc << from | data[i];
          bits += from;
          while (bits >= to) {
            bits -= to;
            ret.push(acc >> bits & maxv);
          }
        }
        return ret;
      }
      var XPUB_VERSOES = {
        "0x0488b21e": { tipo: "xpub", script: "legacy" },
        "0x049d7cb2": { tipo: "ypub", script: "segwit" },
        "0x04b24746": { tipo: "zpub", script: "bech32" }
      };
      function analisarXpub(str) {
        if (typeof str !== "string") return null;
        var payload = base58CheckDecode(str.trim());
        if (!payload || payload.length !== 78) return null;
        var version = "0x" + hexDeBytes(payload.slice(0, 4));
        var meta = XPUB_VERSOES[version];
        if (!meta) return null;
        var pubkey = payload.slice(45, 78);
        if (!parsePub33(pubkey)) return null;
        return {
          version,
          tipo: meta.tipo,
          script: meta.script,
          depth: payload[4],
          childNum: u32be(payload, 9),
          chainCode: payload.slice(13, 45),
          pubkey
        };
      }
      function ckdPubNo(pubkey, chainCode, index) {
        if (!(index >= 0) || index >= 2147483648) return null;
        var I = hmacSha512(chainCode, pubkey.concat(ser32be(index)));
        var il = BigInt("0x" + hexDeBytes(I.slice(0, 32)));
        if (il >= EC_N) return null;
        var parent = parsePub33(pubkey);
        var soma = scalarMul(il, EC_G);
        if (!soma || !parent) return null;
        var childPt = jacAddAffine(
          { x: soma.x, y: soma.y, z: BigInt(1) },
          { x: parent.x, y: parent.y, z: BigInt(1) }
        );
        var zinv = powModP(childPt.z, EC_P - BigInt(2));
        var zinv2 = zinv * zinv % EC_P;
        var pt = { x: childPt.x * zinv2 % EC_P, y: childPt.y * zinv2 * zinv % EC_P };
        return { pubkey: serPub33(pt), chainCode: I.slice(32) };
      }
      function enderecoDaPubkey(pubkey, script) {
        var h = hash160(pubkey);
        if (script === "bech32") {
          return bech32Encode("bc", [0].concat(convertBits(h, 8, 5)));
        }
        if (script === "segwit") {
          var redeem = [0, 20].concat(h);
          return base58CheckEncode([5].concat(hash160(redeem)));
        }
        return base58CheckEncode([0].concat(h));
      }
      function derivarEndereco(parsed, chain, index) {
        if (!parsed) return null;
        var noChain = ckdPubNo(parsed.pubkey, parsed.chainCode, chain);
        if (!noChain) return null;
        var noFolha = ckdPubNo(noChain.pubkey, noChain.chainCode, index);
        if (!noFolha) return null;
        return enderecoDaPubkey(noFolha.pubkey, parsed.script);
      }
      function urlMempoolEndereco(addr) {
        return "https://mempool.space/api/address/" + addr;
      }
      function urlMempoolTxs(addr) {
        return "https://mempool.space/api/address/" + addr + "/txs";
      }
      function urlBlockstreamEndereco(addr) {
        return "https://blockstream.info/api/address/" + addr;
      }
      function urlBlockstreamTxs(addr) {
        return "https://blockstream.info/api/address/" + addr + "/txs";
      }
      function saldoDeStats(json) {
        var cs = json && json.chain_stats || {};
        var ms = json && json.mempool_stats || {};
        function saldo(s) {
          return Math.max(Number(s.funded_txo_sum || 0) - Number(s.spent_txo_sum || 0), 0);
        }
        return {
          confirmadoSats: saldo(cs),
          naoConfirmadoSats: saldo(ms),
          txCount: Number(cs.tx_count || 0) + Number(ms.tx_count || 0)
        };
      }
      function deltaDaTx(tx, addr) {
        var delta = 0;
        (tx && tx.vin || []).forEach(function(vi) {
          var po = vi && vi.prevout;
          if (po && po.scriptpubkey_address === addr) delta -= Number(po.value || 0);
        });
        (tx && tx.vout || []).forEach(function(vo) {
          if (vo && vo.scriptpubkey_address === addr) delta += Number(vo.value || 0);
        });
        return delta;
      }
      function movimentoDaTx(tx, addr) {
        var st = tx && tx.status || {};
        return {
          txid: String(tx.txid || ""),
          endereco: addr,
          sats: deltaDaTx(tx, addr),
          ts: st.block_time ? Number(st.block_time) * 1e3 : null,
          confirmado: !!st.confirmed
        };
      }
      function sanitizarCarteira(c) {
        if (!c || typeof c !== "object") return null;
        var xpub = String(c.xpub || "").trim();
        var parsed = analisarXpub(xpub);
        if (!parsed) return null;
        function satsSeguro(v) {
          var n = Math.round(Number(v));
          return isFinite(n) && n > 0 ? n : 0;
        }
        return {
          xpub,
          rotulo: String(c.rotulo || "").slice(0, 40),
          tipo: parsed.tipo,
          saldoSats: satsSeguro(c.saldoSats),
          naoConfirmadoSats: satsSeguro(c.naoConfirmadoSats),
          atualizadoEm: typeof c.atualizadoEm === "string" ? c.atualizadoEm : null,
          enderecosUsados: Array.isArray(c.enderecosUsados) ? c.enderecosUsados.filter(function(a) {
            return typeof a === "string" && a;
          }).slice(0, 200) : [],
          transacoes: Array.isArray(c.transacoes) ? c.transacoes.filter(function(t) {
            return t && typeof t.txid === "string" && typeof t.endereco === "string" && isFinite(Number(t.sats));
          }).map(function(t) {
            return {
              txid: t.txid,
              endereco: t.endereco,
              sats: Math.round(Number(t.sats)),
              ts: isFinite(Number(t.ts)) && t.ts ? Number(t.ts) : null,
              confirmado: !!t.confirmado
            };
          }).slice(0, 30) : []
        };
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
        sha256,
        sha512,
        ripemd160,
        hash160,
        analisarXpub,
        derivarEndereco,
        enderecoDaPubkey,
        urlMempoolEndereco,
        urlMempoolTxs,
        urlBlockstreamEndereco,
        urlBlockstreamTxs,
        saldoDeStats,
        deltaDaTx,
        movimentoDaTx,
        sanitizarCarteira,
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
      /* ===== Nexus Bitcoin — visual alinhado ao Nexus Hub (crystal/dashboard):
         cards escuros com radius generoso, titulos no accent do tema, pills de
         estatistica, hover com lift + glow. Fontes/cores via variaveis do tema. ===== */
      ".nexus-hub-grid-container{position:relative}",
      ".nxbtc-panel{display:none;position:absolute;right:15px;top:15px;bottom:15px;",
      "width:min(460px,46vw);z-index:30;overflow-y:auto;padding:20px;",
      "background:var(--background-secondary);border:1px solid var(--background-modifier-border);",
      "border-radius:20px;box-shadow:var(--shadow-l)}",
      ".nxbtc-panel.is-open{display:block}",
      "@media (max-width:768px){.nxbtc-panel{right:10px;left:10px;width:auto;top:10px;bottom:10px}}",
      ".nxbtc-nav.is-active{background:rgba(var(--interactive-accent-rgb),.15);color:var(--interactive-accent)}",
      ".nxbtc-nav-simbolo{display:flex;width:24px;height:24px;align-items:center;justify-content:center;",
      "border-radius:50%;background:linear-gradient(135deg,#f7931a,#e8590c);color:#fff;font-weight:800;",
      "box-shadow:0 0 10px rgba(247,147,26,.45)}",
      ".nxbtc-view{padding:20px 20px 28px;color:var(--text-normal)}",
      /* Hero: cartao principal (halo ₿, saldo grande, toggle e acoes) */
      ".nxbtc-hero{position:relative;overflow:hidden;background:var(--background-secondary);",
      "border:1px solid var(--background-modifier-border);border-radius:20px;padding:22px;",
      "margin-bottom:16px;box-shadow:var(--shadow-s)}",
      '.nxbtc-hero::before{content:"";position:absolute;top:0;left:-150%;width:55%;height:100%;',
      "background:linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent);",
      "transform:skewX(-25deg);pointer-events:none;transition:left .8s ease}",
      ".nxbtc-hero:hover::before{left:160%}",
      ".nxbtc-hero .nxbtc-titulo{font-size:1.3em;font-weight:700;letter-spacing:-.3px}",
      ".nxbtc-hero .nxbtc-bola{width:46px;height:46px;font-size:23px;flex-shrink:0;",
      "box-shadow:0 0 18px rgba(247,147,26,.5)}",
      ".nxbtc-hero .nxbtc-saldo{margin-top:16px}",
      ".nxbtc-hero .nxbtc-btc{font-size:2.3em;font-weight:800;letter-spacing:-1px}",
      ".nxbtc-hero .nxbtc-dica{display:inline-block;margin-top:12px;padding:5px 12px;border-radius:20px;",
      "background:rgba(var(--interactive-accent-rgb),.12);",
      "border:1px solid rgba(var(--interactive-accent-rgb),.35);color:var(--text-normal);font-size:.78em}",
      /* Cabecalho e botoes */
      ".nxbtc-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}",
      ".nxbtc-titulo{display:flex;gap:10px;align-items:center;font-weight:700}",
      ".nxbtc-bola{display:inline-flex;width:24px;height:24px;border-radius:50%;",
      "align-items:center;justify-content:center;color:#fff;font-weight:800}",
      ".nxbtc-botoes{display:flex;gap:8px;flex-wrap:wrap}",
      ".nxbtc-botoes button{background:var(--background-modifier-form-field);",
      "border:1px solid var(--background-modifier-border);color:var(--text-normal);",
      "border-radius:12px;padding:7px 14px;min-height:34px;cursor:pointer;font-family:inherit;",
      "font-weight:600;transition:border-color .2s,box-shadow .2s}",
      ".nxbtc-botoes button:hover{border-color:rgba(var(--interactive-accent-rgb),.6);",
      "box-shadow:0 0 0 2px rgba(var(--interactive-accent-rgb),.18)}",
      /* Toggle BTC/SATS */
      ".nxbtc-toggle{display:inline-flex;margin:14px 0 4px;padding:4px;gap:4px;",
      "border:1px solid var(--background-modifier-border);border-radius:12px;",
      "background:var(--background-modifier-form-field)}",
      ".nxbtc-toggle button{padding:6px 18px;border:none;border-radius:8px;cursor:pointer;",
      "background:transparent;color:var(--text-muted);font-family:inherit;font-size:12px;",
      "font-weight:700;transition:background .15s,color .15s,box-shadow .15s}",
      ".nxbtc-toggle button.ativo{background:var(--interactive-accent);color:#fff;",
      "box-shadow:0 2px 10px rgba(var(--interactive-accent-rgb),.45)}",
      /* Saldo */
      ".nxbtc-saldo{display:flex;gap:8px;align-items:baseline;margin-top:12px}",
      ".nxbtc-btc{font-size:1.6em;font-weight:800;letter-spacing:-1px}",
      ".nxbtc-unidade{font-size:.85em;color:var(--text-muted)}",
      ".nxbtc-sats{font-size:.9em;color:var(--text-muted);margin-top:2px}",
      /* Cards de valores e KPIs (stat-cards do Hub) */
      ".nxbtc-valores{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));",
      "gap:10px;margin:0 0 4px}",
      ".nxbtc-mercado{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:12px 0}",
      ".nxbtc-kpi,.nxbtc-moeda{display:flex;flex-direction:column;gap:4px;padding:14px;",
      "border-radius:14px;border:1px solid var(--background-modifier-border);",
      "background:var(--background-primary);box-shadow:var(--shadow-s);",
      "transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}",
      ".nxbtc-kpi:hover,.nxbtc-moeda:hover{transform:translateY(-3px);",
      "border-color:rgba(var(--interactive-accent-rgb),.55);box-shadow:var(--shadow-l)}",
      ".nxbtc-kpi span,.nxbtc-moeda span{font-size:.68em;text-transform:uppercase;",
      "letter-spacing:1px;color:var(--text-muted)}",
      ".nxbtc-kpi b,.nxbtc-moeda b{font-size:1.02em;font-weight:700;color:var(--text-normal);overflow-wrap:anywhere}",
      ".nxbtc-kpi b.up{color:var(--text-success)}",
      ".nxbtc-kpi b.down{color:var(--text-error)}",
      ".nxbtc-moeda{padding:12px 14px}",
      /* Graficos */
      ".nxbtc-grafico-wrap{margin:10px 0;border:1px solid var(--background-modifier-border);",
      "border-radius:16px;background:var(--background-primary);padding:10px;box-shadow:var(--shadow-s)}",
      ".nxbtc-grafico-wrap canvas{width:100%;height:220px;display:block}",
      /* Secoes como paineis do Hub */
      ".nxbtc-secao,.nxbtc-conversor,.nxbtc-relatorio{margin-top:16px;",
      "background:var(--background-secondary);border:1px solid var(--background-modifier-border);",
      "border-radius:20px;padding:20px;box-shadow:var(--shadow-s)}",
      ".nxbtc-secao h3,.nxbtc-relatorio h3{margin:0 0 14px;font-size:1.25em;font-weight:700;",
      "color:var(--interactive-accent);letter-spacing:-.2px}",
      ".nxbtc-secao .nxbtc-head h3{margin:0}",
      ".nxbtc-secao .nxbtc-head{margin-bottom:8px}",
      ".nxbtc-conversor label{display:block;font-size:1.25em;font-weight:700;",
      "color:var(--interactive-accent);margin-bottom:10px}",
      ".nxbtc-sublabel{display:block;font-size:.8em;font-weight:600;color:var(--text-muted);margin-top:14px}",
      /* Formularios */
      ".nxbtc-linha{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}",
      ".nxbtc-linha input,.nxbtc-linha select{flex:1 1 90px;min-width:0;padding:9px 12px;",
      "border:1px solid var(--background-modifier-border);border-radius:10px;",
      "background:var(--background-modifier-form-field);color:var(--text-normal);font-family:inherit}",
      ".nxbtc-linha input:focus,.nxbtc-linha select:focus{outline:none;",
      "border-color:var(--interactive-accent);",
      "box-shadow:0 0 0 2px rgba(var(--interactive-accent-rgb),.25)}",
      ".nxbtc-linha button{padding:9px 16px;border-radius:10px;cursor:pointer;font-weight:700;",
      "background:var(--interactive-accent);color:#fff;border:none;transition:filter .15s,box-shadow .15s}",
      ".nxbtc-linha button:hover{filter:brightness(1.15);",
      "box-shadow:0 4px 14px rgba(var(--interactive-accent-rgb),.4)}",
      ".nxbtc-resultado{margin-top:10px;font-size:.95em;overflow-wrap:anywhere}",
      /* Tabelas */
      ".nxbtc-tabela-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch}",
      ".nxbtc-tabela{width:100%;border-collapse:collapse;font-size:.88em}",
      ".nxbtc-tabela th,.nxbtc-tabela td{padding:8px 10px;text-align:left;",
      "border-bottom:1px solid var(--background-modifier-border)}",
      ".nxbtc-tabela th{color:var(--text-muted);font-weight:700;font-size:.72em;",
      "text-transform:uppercase;letter-spacing:.5px}",
      ".nxbtc-tabela tr:hover td{background:var(--background-modifier-hover)}",
      ".nxbtc-tabela td.up{color:var(--text-success);font-weight:700}",
      ".nxbtc-tabela td.down{color:var(--text-error);font-weight:700}",
      ".nxbtc-vazio{color:var(--text-muted);font-size:.9em;padding:16px;",
      "border:1px dashed var(--background-modifier-border);border-radius:14px;",
      "background:var(--background-primary)}",
      /* Barra de meta */
      ".nxbtc-barra{height:12px;border-radius:8px;background:var(--background-modifier-form-field);",
      "border:1px solid var(--background-modifier-border);overflow:hidden;margin-top:10px}",
      ".nxbtc-barra-fill{height:100%;background:linear-gradient(90deg,#f7931a,#ffb35c);",
      "border-radius:8px;transition:width .4s ease}",
      /* Textos auxiliares */
      ".nxbtc-dica{font-size:.82em;color:var(--text-muted);margin-top:6px;line-height:1.45}",
      ".nxbtc-desc{font-size:12px;color:var(--text-muted);line-height:1.5}",
      ".nxbtc-status{margin-top:14px;font-size:.75em;color:var(--text-muted);overflow-wrap:anywhere}",
      /* Modais proprios */
      ".nxbtc-label{display:block;font-size:12px;font-weight:700;letter-spacing:.3px;margin:12px 0 5px}",
      ".nxbtc-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}",
      ".nxbtc-actions button{padding:10px 16px;border-radius:12px;cursor:pointer;",
      "border:1px solid var(--background-modifier-border);background:var(--background-modifier-form-field);",
      "color:var(--text-normal);font-family:inherit;font-size:12px;font-weight:600;",
      "transition:border-color .2s,box-shadow .2s}",
      ".nxbtc-actions button:hover{border-color:rgba(var(--interactive-accent-rgb),.6)}",
      ".nxbtc-actions button.mod-cta{background:var(--interactive-accent);color:#fff;border:none;",
      "box-shadow:0 4px 14px rgba(var(--interactive-accent-rgb),.35)}",
      ".nxbtc-check{display:flex;align-items:center;gap:8px;margin-top:14px;font-size:12px;cursor:pointer}",
      ".nxbtc-excluir{background:none;border:none;color:var(--text-muted);cursor:pointer;padding:6px 8px;",
      "border-radius:8px;transition:background .15s,color .15s}",
      ".nxbtc-excluir:hover{color:var(--text-error);background:rgba(var(--color-red-rgb,220,38,38),.12)}",
      /* Injecao no modal do Nexus Hub */
      ".nxbtc-injecao-transacao{margin-top:14px;border-top:1px dashed var(--background-modifier-border);padding-top:12px}",
      ".nxbtc-injecao-transacao input[type=number]{width:100%;padding:9px 12px;border-radius:10px;",
      "border:1px solid var(--background-modifier-border);background:var(--background-modifier-form-field);color:var(--text-normal)}",
      ".nxbtc-injecao-transacao input[type=number]:focus{outline:none;",
      "border-color:var(--interactive-accent);box-shadow:0 0 0 2px rgba(var(--interactive-accent-rgb),.25)}",
      /* Textarea da chave publica */
      ".nxbtc-chave{width:100%;padding:12px;border-radius:12px;",
      "border:1px solid var(--background-modifier-border);background:var(--background-modifier-form-field);",
      "color:var(--text-normal);font-family:var(--font-monospace);font-size:11px;word-break:break-all}",
      ".nxbtc-chave:focus{outline:none;border-color:var(--interactive-accent);",
      "box-shadow:0 0 0 2px rgba(var(--interactive-accent-rgb),.25)}",
      ".nxbtc-modal input[type=text],.nxbtc-modal input[type=number],.nxbtc-modal input[type=date],",
      ".nxbtc-modal select{width:100%;padding:9px 12px;border-radius:10px;box-sizing:border-box;",
      "border:1px solid var(--background-modifier-border);background:var(--background-modifier-form-field);",
      "color:var(--text-normal);font-family:inherit}",
      ".nxbtc-modal input:focus,.nxbtc-modal select:focus{outline:none;",
      "border-color:var(--interactive-accent);box-shadow:0 0 0 2px rgba(var(--interactive-accent-rgb),.25)}",
      /* Card legado do menu lateral */
      ".nxbtc-card{margin-top:18px;padding:20px;border-radius:20px;",
      "border:1px solid var(--background-modifier-border);",
      "background:var(--background-secondary);color:var(--text-normal);font-family:inherit;",
      "box-shadow:var(--shadow-s)}",
      /* Foco visivel consistente */
      ".nxbtc-view button:focus-visible,.nxbtc-panel button:focus-visible{",
      "outline:none;box-shadow:0 0 0 2px rgba(var(--interactive-accent-rgb),.4)}",
      /* Mobile */
      "@media (max-width:520px){",
      ".nxbtc-view{padding:14px 14px 22px}",
      ".nxbtc-hero{padding:18px}",
      ".nxbtc-secao,.nxbtc-conversor,.nxbtc-relatorio{padding:16px}",
      ".nxbtc-mercado{grid-template-columns:1fr}",
      ".nxbtc-hero .nxbtc-btc,.nxbtc-btc{font-size:1.7em}",
      ".nxbtc-botoes{width:100%}",
      ".nxbtc-botoes button{flex:1;min-height:40px}",
      ".nxbtc-toggle{width:100%}",
      ".nxbtc-toggle button{flex:1;min-height:40px}",
      ".nxbtc-linha button{min-height:40px}",
      ".nxbtc-valores{grid-template-columns:repeat(2,minmax(0,1fr))}",
      ".nxbtc-linha input,.nxbtc-linha select{flex:1 1 100%}",
      ".nxbtc-tabela{font-size:.78em;white-space:nowrap}",
      "}"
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
    el.addClass("nxbtc-modal");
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
        alerta: this.plugin.dados.alerta,
        carteira: this.plugin.dados.carteira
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
    el.addClass("nxbtc-modal");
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
var CarteiraModal = class extends Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
  }
  onOpen() {
    const el = this.contentEl;
    el.addClass("nxbtc-modal");
    const atual = this.plugin.dados.carteira;
    el.createEl("h2", { text: "Carteira watch-only (chave p\xFAblica)" });
    el.createEl("p", {
      text: "Cole a chave P\xDABLICA estendida (xpub, ypub ou zpub) da sua carteira do celular. O plugin deriva os endere\xE7os e consulta saldo e movimenta\xE7\xF5es direto da rede \u2014 sem chave privada e sem seed.",
      cls: "nxbtc-desc"
    });
    el.createEl("label", { text: "Chave p\xFAblica estendida", cls: "nxbtc-label" });
    this.campoChave = el.createEl("textarea", {
      cls: "nxbtc-chave",
      rows: "3",
      placeholder: "xpub\u2026 / ypub\u2026 / zpub\u2026"
    });
    if (atual) this.campoChave.value = atual.xpub;
    el.createEl("label", { text: "R\xF3tulo (opcional)", cls: "nxbtc-label" });
    this.campoRotulo = el.createEl("input", { type: "text", placeholder: "Ex.: Carteira principal" });
    if (atual && atual.rotulo) this.campoRotulo.value = atual.rotulo;
    el.createEl("div", {
      text: "Nunca cole chave privada (xprv, yprv, zprv), seed ou mnem\xF4nico \u2014 n\xE3o s\xE3o aceitos. A chave fica s\xF3 no seu cofre; os endere\xE7os derivados (p\xFAblicos) s\xE3o consultados na rede (blockstream.info/mempool.space).",
      cls: "nxbtc-dica"
    });
    const row = el.createDiv({ cls: "nxbtc-actions" });
    row.createEl("button", { text: "Cancelar" }).onclick = () => this.close();
    if (atual) {
      row.createEl("button", { text: "Remover carteira" }).onclick = async () => {
        this.plugin.dados.carteira = null;
        await this.plugin.salvar();
        this.plugin.atualizarViews();
        this.close();
        new Notice("Carteira watch-only removida. O saldo exibido volta a ser s\xF3 o manual.");
      };
    }
    row.createEl("button", { text: "Salvar e buscar saldo", cls: "mod-cta" }).onclick = async () => {
      const chave = (this.campoChave.value || "").trim();
      if (/^(xprv|yprv|zprv)/i.test(chave)) {
        new Notice("Isso parece chave PRIVADA (xprv/yprv/zprv). N\xE3o cole chave privada \u2014 use a p\xFAblica (xpub/ypub/zpub).");
        return;
      }
      const parsed = core.analisarXpub(chave);
      if (!parsed) {
        new Notice("Chave p\xFAblica inv\xE1lida: cole uma xpub, ypub ou zpub completa (111 caracteres).");
        return;
      }
      const anterior = this.plugin.dados.carteira;
      const mesma = anterior && anterior.xpub === chave;
      this.plugin.dados.carteira = core.sanitizarCarteira({
        xpub: chave,
        rotulo: this.campoRotulo.value,
        saldoSats: mesma ? anterior.saldoSats : 0,
        naoConfirmadoSats: mesma ? anterior.naoConfirmadoSats : 0,
        atualizadoEm: mesma ? anterior.atualizadoEm : null,
        enderecosUsados: mesma ? anterior.enderecosUsados : [],
        transacoes: mesma ? anterior.transacoes : []
      });
      await this.plugin.salvar();
      this.close();
      this.plugin.atualizarViews();
      new Notice("Carteira " + parsed.tipo + " importada. Buscando saldo na rede\u2026");
      await this.plugin.atualizarCarteira(true);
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
    this.plugin.atualizarCarteira(false);
    this.render();
    this.poll = setInterval(async () => {
      await this.plugin.buscarPrecos(true);
      this.plugin.atualizarCarteira(false);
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
    const cart = this.plugin.dados.carteira || null;
    const d = cart ? Object.assign({}, this.plugin.dados, {
      btc: (cart.saldoSats || 0) / 1e8 + Number(this.plugin.dados.btc || 0)
    }) : this.plugin.dados;
    const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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
    const curto = (s) => s && s.length > 14 ? s.slice(0, 6) + "\u2026" + s.slice(-4) : s || "\u2014";
    const cartSec = cart ? [
      '<div class="nxbtc-secao"><div class="nxbtc-head"><h3>Carteira \u2014 ' + esc(cart.rotulo || "watch-only (" + cart.tipo + ")") + '</h3><div class="nxbtc-botoes"><button data-nxbtc="atualizar-carteira" title="Buscar saldo e movimenta\xE7\xF5es na rede">\u21BB Atualizar carteira</button><button data-nxbtc="carteira" title="Configurar carteira watch-only">\u2699 Configurar</button></div></div>',
      '<div class="nxbtc-mercado">' + kpi("Saldo confirmado", core.fmtBtc((cart.saldoSats || 0) / 1e8) + " BTC") + kpi(
        "N\xE3o confirmado",
        core.fmtSats(cart.naoConfirmadoSats || 0) + " sats",
        (cart.naoConfirmadoSats || 0) > 0 ? "up" : ""
      ) + kpi("Endere\xE7os com movimento", String((cart.enderecosUsados || []).length)) + "</div>",
      '<div class="nxbtc-dica">Chave p\xFAblica ' + cart.tipo + " \xB7 somente leitura, sem chave privada" + (cart.atualizadoEm ? " \xB7 atualizado em " + new Date(cart.atualizadoEm).toLocaleString("pt-BR") : " \xB7 ainda n\xE3o atualizado") + " \xB7 saldo manual registrado: " + core.fmtBtc(this.plugin.dados.btc) + " BTC (somado ao da carteira no total exibido)</div>",
      (cart.transacoes || []).length ? '<div class="nxbtc-tabela-wrap"><table class="nxbtc-tabela"><tr><th>Data</th><th>Valor</th><th>Endere\xE7o</th><th>Transa\xE7\xE3o</th></tr>' + (cart.transacoes || []).slice(0, 10).map((mov) => "<tr><td>" + (mov.ts ? new Date(mov.ts).toLocaleDateString("pt-BR") : "pendente") + '</td><td class="' + (mov.sats >= 0 ? "up" : "down") + '">' + (mov.sats >= 0 ? "+" : "\u2212") + core.fmtSats(Math.abs(mov.sats)) + ' sats</td><td title="' + esc(mov.endereco) + '">' + esc(curto(mov.endereco)) + '</td><td title="' + esc(mov.txid) + '">' + esc(curto(mov.txid)) + "</td></tr>").join("") + "</table></div>" : '<div class="nxbtc-vazio">Nenhuma movimenta\xE7\xE3o encontrada na rede para esta chave ainda.</div>',
      "</div>"
    ].join("") : [
      '<div class="nxbtc-secao"><h3>Carteira watch-only</h3>',
      '<div class="nxbtc-vazio">Importe a chave p\xFAblica (xpub/ypub/zpub) da carteira do seu celular para ver saldo e movimenta\xE7\xF5es direto da rede \u2014 sem digitar lan\xE7amentos e sem chave privada.</div>',
      '<div class="nxbtc-botoes"><button data-nxbtc="carteira">\u{1F441} Importar chave p\xFAblica</button></div>',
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
      '<div class="nxbtc-hero">',
      '<div class="nxbtc-head"><div class="nxbtc-titulo">',
      '<span class="nxbtc-bola" style="background:',
      d.cor,
      '">\u20BF</span>',
      "<span>",
      d.etiqueta,
      " \u2014 reserva financeira</span></div>",
      '<div class="nxbtc-botoes">',
      '<button data-nxbtc="saldo" title="Adicionar/editar saldo manual (somado ao da carteira)">\uFF0B Saldo</button>',
      '<button data-nxbtc="carteira" title="Carteira watch-only (chave p\xFAblica)">\u{1F441} Carteira</button>',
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
      cart ? '<div class="nxbtc-dica">\u{1F441} Watch-only (' + cart.tipo + ") \u2014 saldo da carteira (rede) + manual somados" + (cart.atualizadoEm ? " \xB7 atualizado em " + new Date(cart.atualizadoEm).toLocaleString("pt-BR") : " \xB7 aguardando a primeira atualiza\xE7\xE3o") + "</div>" : "",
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
      cartSec,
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
        this.plugin.buscarPrecos(true).then(async () => {
          await this.plugin.atualizarCarteira(true);
          this.render();
          new Notice("Cota\xE7\xE3o do Bitcoin atualizada.");
        });
      }
      if (act === "carteira") new CarteiraModal(this.app, this.plugin).open();
      if (act === "atualizar-carteira") {
        this.plugin.atualizarCarteira(true).then(() => this.render());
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
  /* Carteira watch-only: deriva endereços da chave pública (cadeias externa
     e interna, gap limit 20) e soma saldo/movimentações da rede via mempool.space.
     Com carteira ativa, o saldo exibido soma o da rede com o manual (dados.btc),
     que continua registrado à parte e editável pelo ＋ Saldo. */
  atualizarCarteira(forcar) {
    if (this.atualizandoCarteira && this.carteiraPromise) return this.carteiraPromise;
    this.carteiraPromise = this._atualizarCarteira(forcar);
    return this.carteiraPromise;
  }
  async _atualizarCarteira(forcar) {
    const cart = this.dados.carteira;
    if (!cart || this.atualizandoCarteira) return;
    if (!forcar && cart.atualizadoEm && Date.now() - new Date(cart.atualizadoEm).getTime() < 5 * 60 * 1e3) return;
    const parsed = core.analisarXpub(cart.xpub);
    if (!parsed) return;
    this.atualizandoCarteira = true;
    const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
    const buscarJson = async (urls) => {
      let ultimo = null;
      for (const url of urls) {
        for (let t = 0; t < 3; t++) {
          try {
            const r = await requestUrl({
              url,
              method: "GET",
              headers: { accept: "application/json" }
            });
            return r.json;
          } catch (e) {
            ultimo = e;
            if (t < 2) await dormir(1200 * (t + 1));
          }
        }
      }
      throw ultimo;
    };
    try {
      let saldoConf = 0, saldoNao = 0;
      const usados = [];
      for (const chain of [0, 1]) {
        let lacuna = 0, idx = 0;
        while (lacuna < 20 && idx < 60) {
          const addr = core.derivarEndereco(parsed, chain, idx);
          if (!addr) break;
          await dormir(300);
          const stats = core.saldoDeStats(await buscarJson([
            core.urlBlockstreamEndereco(addr),
            core.urlMempoolEndereco(addr)
          ]));
          if (stats.txCount > 0) {
            usados.push(addr);
            lacuna = 0;
            saldoConf += stats.confirmadoSats;
            saldoNao += stats.naoConfirmadoSats;
          } else {
            lacuna++;
          }
          idx++;
        }
      }
      const movs = [];
      const vistos = /* @__PURE__ */ new Set();
      for (const addr of usados.slice(-25)) {
        try {
          await dormir(300);
          const jsonTxs = await buscarJson([
            core.urlBlockstreamTxs(addr),
            core.urlMempoolTxs(addr)
          ]);
          (Array.isArray(jsonTxs) ? jsonTxs : []).forEach((tx) => {
            const mov = core.movimentoDaTx(tx, addr);
            const chaveMov = mov.txid + "|" + addr;
            if (mov.txid && mov.sats !== 0 && !vistos.has(chaveMov)) {
              vistos.add(chaveMov);
              movs.push(mov);
            }
          });
        } catch (e) {
        }
      }
      movs.sort((a, b) => (b.ts || 0) - (a.ts || 0));
      cart.saldoSats = saldoConf;
      cart.naoConfirmadoSats = saldoNao;
      cart.enderecosUsados = usados;
      cart.transacoes = movs.slice(0, 30);
      cart.atualizadoEm = (/* @__PURE__ */ new Date()).toISOString();
      await this.salvar();
      this.atualizarViews();
      new Notice("Carteira atualizada: " + core.fmtBtc(saldoConf / 1e8) + " BTC na rede (" + usados.length + " endere\xE7o(s) com movimento).");
    } catch (e) {
      new Notice("N\xE3o foi poss\xEDvel atualizar a carteira agora (conex\xE3o/limite da API?). O saldo anterior foi mantido." + (e && e.status ? " HTTP " + e.status : "") + (e && e.message ? " \u2014 " + String(e.message).slice(0, 80) : ""));
    } finally {
      this.atualizandoCarteira = false;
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
