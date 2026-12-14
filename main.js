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
      "}"
    ].join("\n");
  }
});

// src/main.js
var { Plugin, ItemView, Modal, Notice, requestUrl } = require("obsidian");
var core = require_core();
var CSS = require_style();
var VIEW_TYPE = "nexus-bitcoin-view";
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
        mercado: this.plugin.dados.mercado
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
      this.resizeObs = new ResizeObserver(() => this.desenharGrafico());
      this.resizeObs.observe(this.contentEl);
      this.register(() => this.resizeObs.disconnect());
    }
    this.registerDomEvent(window, "resize", () => this.desenharGrafico());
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
    const saldo = core.formatarSaldo(d.btc, d.unidade);
    const valores = core.converterFiat(d.btc, d.precos);
    const atualizado = d.atualizadoEm ? new Date(d.atualizadoEm).toLocaleString("pt-BR") : "ainda sem cota\xE7\xE3o";
    const historico = (d.historico || []).slice().reverse().slice(0, 10);
    const m = d.mercado || {};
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
    requestAnimationFrame(() => this.desenharGrafico());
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
    };
    if (campo) {
      campo.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") this.converter();
      });
    }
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
    this.injetarEstilo();
    this.app.workspace.onLayoutReady(() => this.adicionarMenuNexus());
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
    this.observerMenu = new MutationObserver(() => this.tentarMenu());
    this.observerMenu.observe(document.body, { childList: true, subtree: true });
    this.tentarMenu();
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
