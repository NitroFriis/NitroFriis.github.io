/* Live Pi price pill: 1 Pi = $ = € = TND, refreshed every 30 seconds. Same on every page.
   Other scripts can read window.piRate {usd, eur, tnd} or listen to the "pirate" event. */
(function () {
  var css = '.pirate{position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:15;display:flex;align-items:center;gap:6px;white-space:nowrap;max-width:calc(100vw - 16px);background:rgba(18,48,31,.93);border:1px solid #e0b44a;border-radius:999px;padding:6px 12px;font:600 .86rem "Source Sans 3",system-ui,sans-serif;color:#fff;text-shadow:0 0 6px rgba(255,255,255,.35);box-shadow:0 4px 16px rgba(0,0,0,.5),0 0 12px rgba(224,180,74,.25);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}'
    + '.pirate[hidden],.pirate [hidden]{display:none}.pirate b{color:#e0b44a;font-weight:700;text-shadow:0 0 8px rgba(224,180,74,.6)}.pirate .sep{color:#e0b44a;opacity:.6}'
    + '.pirate .dot{flex:none;width:8px;height:8px;border-radius:50%;background:#2ecc71;box-shadow:0 0 8px #2ecc71;animation:pidot 2s infinite}.pirate.old .dot{background:#e0b44a;box-shadow:0 0 8px #e0b44a}'
    + '.pirate .v{transition:color .4s}.pirate .v.up{color:#7dffa8}.pirate .v.down{color:#ff9a8a}'
    + '@media (max-width:360px){.pirate{font-size:.78rem;gap:4px;padding:5px 9px}}'
    + '@keyframes pidot{50%{opacity:.3}}@media (prefers-reduced-motion:reduce){.pirate .dot{animation:none}}body{padding-bottom:60px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var el = document.createElement('div');
  el.className = 'pirate'; el.hidden = true;
  el.title = 'Live Pi price, updated every 30 seconds';
  el.innerHTML = '<span class="dot" aria-hidden="true"></span><b>1 Pi</b>'
    + '<span class="sep">=</span><span class="v" id="pi-usd"></span>'
    + '<span class="fx" id="pi-eurb" hidden><span class="sep">=</span> <span class="v" id="pi-eur"></span></span>'
    + '<span class="fx" id="pi-tndb" hidden><span class="sep">=</span> <span class="v" id="pi-tnd"></span></span>';
  document.body.appendChild(el);

  function q(id) { return el.querySelector('#' + id); }
  var usdEl = q('pi-usd'), eurEl = q('pi-eur'), tndEl = q('pi-tnd'), eurB = q('pi-eurb'), tndB = q('pi-tndb');
  var fx = { TND: null, EUR: null }, last = null;

  function getJSON(u) { return fetch(u, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }

  function loadFx() {
    try { var c = JSON.parse(localStorage.getItem('pi-fx') || 'null'); if (c && Date.now() - c.t < 6 * 3600e3) { fx = c.r; return Promise.resolve(); } } catch (e) {}
    return getJSON('https://open.er-api.com/v6/latest/USD').then(function (j) {
      if (j && j.rates && j.rates.TND > 0 && j.rates.EUR > 0) {
        fx = { TND: j.rates.TND, EUR: j.rates.EUR };
        try { localStorage.setItem('pi-fx', JSON.stringify({ r: fx, t: Date.now() })); } catch (e) {}
      }
    }).catch(function () {});
  }

  function getUsd() {
    return getJSON('https://www.okx.com/api/v5/market/ticker?instId=PI-USDT').then(function (j) { return Number(j.data[0].last); })
      .catch(function () { return getJSON('https://benjemaa-pay-main.kratosfiras.workers.dev/prices').then(function (j) { return Number(j.rate); }); });
  }

  function flash(node, dir) { node.classList.remove('up', 'down'); if (dir) { node.classList.add(dir); setTimeout(function () { node.classList.remove(dir); }, 1500); } }

  function tick() {
    if (document.hidden) return;
    getUsd().then(function (usd) {
      if (!(usd > 0)) throw 0;
      var dir = last == null || usd === last ? '' : (usd > last ? 'up' : 'down');
      last = usd;
      usdEl.textContent = '$' + usd.toFixed(4); flash(usdEl, dir);
      if (fx.EUR) { eurEl.textContent = '€' + (usd * fx.EUR).toFixed(4); eurB.hidden = false; flash(eurEl, dir); } else eurB.hidden = true;
      if (fx.TND) { tndEl.textContent = (usd * fx.TND).toFixed(3) + ' TND'; tndB.hidden = false; flash(tndEl, dir); } else tndB.hidden = true;
      el.classList.remove('old'); el.hidden = false;
      window.piRate = { usd: usd, eur: fx.EUR, tnd: fx.TND };
      try { window.dispatchEvent(new CustomEvent('pirate', { detail: window.piRate })); } catch (e) {}
    }).catch(function () { el.classList.add('old'); });
  }

  loadFx().then(tick);
  setInterval(tick, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
})();
