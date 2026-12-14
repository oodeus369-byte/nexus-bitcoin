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
        { id: "CHF", locale: "de-CH", symbol: "CHF" }
      ];
      var DEFAULTS = {
        btc: 0,
        moeda: "BRL",
        precos: null,
        atualizadoEm: null,
        historico: [],
        amostras: [],
        mercado: null,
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
        try {
          return new Intl.NumberFormat(m.locale, {
            style: "currency",
            currency: m.id,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          }).format(Number(valor || 0));
        } catch (e) {
          return m.symbol + " " + Number(valor || 0).toFixed(2);
        }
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
        fiatParaBtc,
        precisaAtualizar,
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
      ".nxbtc-grafico-wrap canvas{width:100%;height:160px;display:block}",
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
      ".nxbtc-desc{font-size:12px;color:var(--text-muted)}",
      ".nxbtc-label{display:block;font-size:12px;font-weight:600;margin:10px 0 4px}",
      ".nxbtc-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}",
      ".nxbtc-actions button{padding:8px 12px;border-radius:8px;cursor:pointer;",
      "border:1px solid var(--background-modifier-border);background:var(--background-secondary);",
      "color:var(--text-normal);font-family:inherit;font-size:12px}",
      ".nxbtc-actions button.mod-cta{background:var(--interactive-accent);color:#fff;border:none}"
    ].join("\n");
  }
});

// src/main.js
var { Plugin, Modal, Notice, requestUrl } = require("obsidian");
var core = require_core();
var CSS = require_style();
var CARD_ID = "nxbtc-card";
var BitcoinModal = class extends Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
  }
  onOpen() {
    const el = this.contentEl;
    const d = this.plugin.dados;
    el.createEl("h2", { text: "Bitcoin \u2014 configura\xE7\xE3o" });
    el.createEl("p", {
      text: "Saldo em BTC, moeda preferida e etiqueta do painel dentro do Nexus Hub.",
      cls: "nxbtc-desc"
    });
    el.createEl("label", { text: "Quantidade de Bitcoin (BTC)", cls: "nxbtc-label" });
    this.campoBtc = el.createEl("input", { type: "number", step: "0.00000001", min: "0" });
    this.campoBtc.value = String(d.btc);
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
    row.createEl("button", { text: "Atualizar cota\xE7\xE3o" }).onclick = async () => {
      await this.plugin.buscarPrecos(true);
      new Notice("Cota\xE7\xE3o do Bitcoin atualizada.");
    };
    row.createEl("button", { text: "Cancelar" }).onclick = () => this.close();
    row.createEl("button", { text: "Salvar", cls: "mod-cta" }).onclick = () => {
      const btc = Number(this.campoBtc.value);
      this.plugin.dados = core.normalizar({
        btc: isFinite(btc) && btc >= 0 ? btc : 0,
        moeda: this.campoMoeda.value,
        etiqueta: this.campoEtiqueta.value,
        cor: this.campoCor.value,
        precos: this.plugin.dados.precos,
        atualizadoEm: this.plugin.dados.atualizadoEm
      });
      this.plugin.salvar();
      this.plugin.renderizarPainel();
      this.close();
      new Notice("Configura\xE7\xE3o do Bitcoin salva.");
    };
  }
  onClose() {
    this.contentEl.empty();
  }
};
module.exports = class NexusBitcoinPlugin extends Plugin {
  async onload() {
    this.dados = core.normalizar(await this.loadData());
    this.observador = null;
    this.agent = null;
    this.abaAtiva = false;
    this.addCommand({
      id: "nexus-bitcoin-configurar",
      name: "Bitcoin \u2014 configurar saldo (Nexus Hub)",
      callback: () => new BitcoinModal(this.app, this).open()
    });
    this.addCommand({
      id: "nexus-bitcoin-atualizar-preco",
      name: "Bitcoin \u2014 atualizar cota\xE7\xE3o",
      callback: async () => {
        await this.buscarPrecos(true);
        this.renderizarPainel();
        new Notice("Cota\xE7\xE3o do Bitcoin atualizada.");
      }
    });
    this.injetarEstilo();
    this.app.workspace.onLayoutReady(() => {
      this.agendarInjecao();
      this.buscarPrecos(false).then(() => this.renderizarPainel());
    });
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
      if (precos) {
        this.dados.precos = precos;
        this.dados.atualizadoEm = (/* @__PURE__ */ new Date()).toISOString();
        const mercado = core.mercadoDaResposta(r.json);
        if (mercado) this.dados.mercado = mercado;
        this.dados.amostras.push({
          t: this.dados.atualizadoEm,
          BRL: precos.BRL,
          USD: precos.USD,
          EUR: precos.EUR,
          CHF: precos.CHF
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
            CHF: precos.CHF
          });
          this.dados.historico = this.dados.historico.slice(-30);
        }
        await this.salvar();
      }
    } catch (e) {
    }
  }
  agendarInjecao() {
    if (!this.observador) {
      this.observador = new MutationObserver(() => {
        if (this.agent) return;
        this.agent = setTimeout(() => {
          this.agent = null;
          this.tentarInjetar();
        }, 120);
      });
      this.observador.observe(document.body, { childList: true, subtree: true });
    }
    this.tentarInjetar();
  }
  tentarInjetar() {
    const nav = document.querySelector(".nav-container");
    const hub = document.querySelector(".nexus-hub-grid-container");
    if (!nav || !hub) return;
    const antigo = document.getElementById(CARD_ID);
    if (antigo) antigo.remove();
    const antigaView = document.getElementById("nxbtc-view");
    if (antigaView) antigaView.remove();
    let painel = document.getElementById("nxbtc-panel");
    if (!painel) {
      painel = document.createElement("aside");
      painel.id = "nxbtc-panel";
      painel.className = "nxbtc-panel";
      hub.appendChild(painel);
    }
    let item = nav.querySelector('[data-nxbtc="nav"]');
    if (!item) {
      item = document.createElement("div");
      item.className = "nav-item nxbtc-nav";
      item.setAttribute("data-nxbtc", "nav");
      item.innerHTML = '<div class="nav-item-icon"><span class="nxbtc-nav-simbolo">\u20BF</span></div><div class="nav-item-label">Bitcoin</div>';
      nav.appendChild(item);
      item.addEventListener("click", (ev) => {
        ev.stopImmediatePropagation();
        ev.preventDefault();
        this.abaAtiva = true;
        this.renderizarPainel();
        this.iniciarPoll();
      }, true);
      nav.addEventListener("click", (ev) => {
        if (!ev.target.closest('[data-nxbtc="nav"]')) {
          this.abaAtiva = false;
          this.pararPoll();
          painel.classList.remove("is-open");
          item.classList.remove("is-active");
        }
      }, true);
    }
    item.classList.toggle("is-active", !!this.abaAtiva);
    painel.classList.toggle("is-open", !!this.abaAtiva);
    if (this.abaAtiva) this.renderizarPainel();
  }
  iniciarPoll() {
    if (this.poll) return;
    this.poll = setInterval(async () => {
      if (!this.abaAtiva) {
        this.pararPoll();
        return;
      }
      await this.buscarPrecos(true);
      this.renderizarPainel();
    }, 6e4);
  }
  pararPoll() {
    if (this.poll) {
      clearInterval(this.poll);
      this.poll = null;
    }
  }
  renderizarPainel() {
    const painel = document.getElementById("nxbtc-panel");
    if (!painel) return;
    painel.classList.add("is-open");
    const view = painel;
    const d = this.dados;
    const sats = core.btcParaSats(d.btc);
    const valores = core.converterFiat(d.btc, d.precos);
    const atualizado = d.atualizadoEm ? new Date(d.atualizadoEm).toLocaleString("pt-BR") : "ainda sem cota\xE7\xE3o";
    const historico = (d.historico || []).slice().reverse().slice(0, 10);
    const campoAtual = view.querySelector("#nxbtc-valor");
    const valorPreservado = campoAtual ? campoAtual.value : "";
    view.innerHTML = [
      '<div class="nxbtc-head">',
      '<div class="nxbtc-titulo"><span class="nxbtc-bola" style="background:',
      d.cor,
      '">\u20BF</span>',
      "<span>",
      d.etiqueta,
      "</span></div>",
      '<div class="nxbtc-botoes">',
      '<button data-nxbtc="atualizar" title="Atualizar cota\xE7\xE3o">\u21BB</button>',
      '<button data-nxbtc="configurar" title="Configurar">\u2699</button>',
      '<button data-nxbtc="fechar" title="Fechar painel">\u2715</button>',
      "</div></div>",
      '<div class="nxbtc-saldo"><span class="nxbtc-btc">',
      core.fmtBtc(d.btc),
      "</span>",
      '<span class="nxbtc-unidade">BTC</span></div>',
      '<div class="nxbtc-sats">',
      core.fmtSats(sats),
      " sats</div>",
      '<div class="nxbtc-valores">',
      core.MOEDAS.map((m) => '<div class="nxbtc-moeda"><span>' + m.id + "</span><b>" + (valores[m.id] == null ? "\u2014" : core.fmtFiat(valores[m.id], m.id)) + "</b></div>").join(""),
      "</div>",
      '<div class="nxbtc-mercado">',
      d.mercado && isFinite(d.mercado.variacao24h) ? '<div class="nxbtc-kpi"><span>Varia\xE7\xE3o 24h</span><b class="' + (d.mercado.variacao24h >= 0 ? "up" : "down") + '">' + (d.mercado.variacao24h >= 0 ? "+" : "") + d.mercado.variacao24h.toFixed(2).replace(".", ",") + "%</b></div>" : "",
      d.mercado && d.mercado.marketCap ? '<div class="nxbtc-kpi"><span>Valor de mercado</span><b>' + core.fmtFiat(d.mercado.marketCap, "BRL") + "</b></div>" : "",
      d.mercado && d.mercado.volume24h ? '<div class="nxbtc-kpi"><span>Volume 24h</span><b>' + core.fmtFiat(d.mercado.volume24h, "BRL") + "</b></div>" : "",
      d.mercado && d.mercado.maxima24h ? '<div class="nxbtc-kpi"><span>M\xE1x / m\xEDn 24h</span><b>' + core.fmtFiat(d.mercado.maxima24h, "BRL") + " / " + core.fmtFiat(d.mercado.minima24h, "BRL") + "</b></div>" : "",
      "</div>",
      '<div class="nxbtc-grafico-wrap"><canvas id="nxbtc-grafico" height="160"></canvas></div>',
      '<div class="nxbtc-conversor">',
      "<label>Converter para Bitcoin</label>",
      '<div class="nxbtc-linha">',
      '<input id="nxbtc-valor" type="number" min="0" step="0.01" placeholder="100,00">',
      '<select id="nxbtc-moeda">',
      core.MOEDAS.map((m) => '<option value="' + m.id + '"' + (m.id === d.moeda ? " selected" : "") + ">" + m.id + "</option>").join(""),
      "</select>",
      '<button data-nxbtc="converter">Calcular</button>',
      "</div>",
      '<div id="nxbtc-resultado" class="nxbtc-resultado">\u2014</div>',
      "</div>",
      '<div class="nxbtc-relatorio"><h3>Acompanhamento da cota\xE7\xE3o</h3>',
      historico.length ? '<table class="nxbtc-tabela"><tr><th>Data</th><th>BRL</th><th>USD</th><th>EUR</th><th>CHF</th></tr>' + historico.map((h) => "<tr><td>" + h.data.split("-").reverse().join("/") + "</td>" + core.MOEDAS.map((m) => "<td>" + (h[m.id] == null ? "\u2014" : core.fmtFiat(h[m.id], m.id)) + "</td>").join("") + "</tr>").join("") + "</table>" : '<div class="nxbtc-vazio">Sem hist\xF3rico ainda \u2014 atualize a cota\xE7\xE3o para come\xE7ar.</div>',
      "</div>",
      '<div class="nxbtc-status">Cota\xE7\xE3o: ',
      atualizado,
      " \xB7 CoinGecko</div>"
    ].join("");
    const campoNovo = view.querySelector("#nxbtc-valor");
    if (campoNovo && valorPreservado) campoNovo.value = valorPreservado;
    this.desenharGrafico();
    view.onclick = (ev) => {
      const el = ev.target.closest("[data-nxbtc]");
      if (!el) return;
      const act = el.getAttribute("data-nxbtc");
      if (act === "configurar") new BitcoinModal(this.app, this).open();
      if (act === "atualizar") {
        this.buscarPrecos(true).then(() => {
          this.renderizarPainel();
          new Notice("Cota\xE7\xE3o do Bitcoin atualizada.");
        });
      }
      if (act === "converter") this.converter();
      if (act === "fechar") {
        this.abaAtiva = false;
        this.pararPoll();
        painel.classList.remove("is-open");
        const navItem = document.querySelector('[data-nxbtc="nav"]');
        if (navItem) navItem.classList.remove("is-active");
      }
    };
    const entrada = view.querySelector("#nxbtc-valor");
    if (entrada) {
      entrada.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") this.converter();
      });
    }
  }
  desenharGrafico() {
    const canvas = document.getElementById("nxbtc-grafico");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const amostras = (this.dados.amostras || []).filter((a) => isFinite(a.BRL) && a.BRL > 0);
    const largura = canvas.clientWidth || 420;
    const altura = 160;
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
  converter() {
    const view = document.getElementById("nxbtc-panel");
    if (!view) return;
    const out = view.querySelector("#nxbtc-resultado");
    const valor = Number(view.querySelector("#nxbtc-valor").value);
    const moeda = view.querySelector("#nxbtc-moeda").value;
    const preco = this.dados.precos && this.dados.precos[moeda];
    const btc = core.fiatParaBtc(valor, preco);
    if (btc == null) {
      out.textContent = "Sem cota\xE7\xE3o dispon\xEDvel para " + moeda + ".";
      return;
    }
    out.innerHTML = "<b>" + core.fmtBtc(btc) + " BTC</b> \xB7 " + core.fmtSats(core.btcParaSats(btc)) + " sats";
  }
  onunload() {
    this.pararPoll();
    if (this.observador) this.observador.disconnect();
    if (this.agent) clearTimeout(this.agent);
    const s = document.getElementById("nxbtc-style");
    if (s) s.remove();
    const view = document.getElementById("nxbtc-view");
    if (view) view.remove();
    const nav = document.querySelector('[data-nxbtc="nav"]');
    if (nav) nav.remove();
  }
};
