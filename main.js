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
        return "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=brl,usd,eur,chf";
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
      ".nxbtc-nav.is-active{background:var(--background-modifier-active);color:var(--interactive-accent)}",
      ".nxbtc-nav-simbolo{display:flex;width:24px;height:24px;align-items:center;justify-content:center;",
      "border-radius:50%;background:#f7931a;color:#fff;font-weight:800}",
      ".nxbtc-view{padding:4px 0}",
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
      this.plugin.renderizarAba();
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
        this.renderizarAba();
        new Notice("Cota\xE7\xE3o do Bitcoin atualizada.");
      }
    });
    this.injetarEstilo();
    this.app.workspace.onLayoutReady(() => {
      this.agendarInjecao();
      this.buscarPrecos(false).then(() => this.renderizarAba());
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
        this.renderizarAba();
      }, true);
      nav.addEventListener("click", (ev) => {
        if (!ev.target.closest('[data-nxbtc="nav"]')) this.abaAtiva = false;
      }, true);
    }
    item.classList.toggle("is-active", !!this.abaAtiva);
    if (this.abaAtiva) this.renderizarAba();
  }
  renderizarAba() {
    const hub = document.querySelector(".nexus-hub-grid-container");
    if (!hub) return;
    const alvo = hub.querySelector(".grid-main-content") || hub;
    let view = document.getElementById("nxbtc-view");
    if (!view) {
      alvo.innerHTML = "";
      view = document.createElement("section");
      view.id = "nxbtc-view";
      view.className = "nxbtc-view";
      alvo.appendChild(view);
    }
    const d = this.dados;
    const sats = core.btcParaSats(d.btc);
    const valores = core.converterFiat(d.btc, d.precos);
    const atualizado = d.atualizadoEm ? new Date(d.atualizadoEm).toLocaleString("pt-BR") : "ainda sem cota\xE7\xE3o";
    const historico = (d.historico || []).slice().reverse().slice(0, 10);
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
    view.onclick = (ev) => {
      const el = ev.target.closest("[data-nxbtc]");
      if (!el) return;
      const act = el.getAttribute("data-nxbtc");
      if (act === "configurar") new BitcoinModal(this.app, this).open();
      if (act === "atualizar") {
        this.buscarPrecos(true).then(() => {
          this.renderizarAba();
          new Notice("Cota\xE7\xE3o do Bitcoin atualizada.");
        });
      }
      if (act === "converter") this.converter();
    };
    const entrada = view.querySelector("#nxbtc-valor");
    if (entrada) {
      entrada.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") this.converter();
      });
    }
  }
  converter() {
    const view = document.getElementById("nxbtc-view");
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
