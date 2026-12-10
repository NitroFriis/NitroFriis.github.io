/* Live Pi price pill: 1 Pi = OMC (1 OMC = 1 USD inside the app) = € = TND, refreshed every 30 seconds. Same on every page.
   Other scripts can read window.piRate {usd, eur, tnd} or listen to the "pirate" event. */
(function () {
  var MAIN = true; /* true on the mainnet copy: no OMC, only Pi with euro and dinar */
  var css = '.pirate{position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:15;display:flex;align-items:center;gap:6px;white-space:nowrap;max-width:calc(100vw - 16px);background:rgba(18,48,31,.93);border:1px solid #e0b44a;border-radius:999px;padding:6px 12px;font:600 .86rem "Source Sans 3",system-ui,sans-serif;color:#fff;text-shadow:0 0 6px rgba(255,255,255,.35);box-shadow:0 4px 16px rgba(0,0,0,.5),0 0 12px rgba(224,180,74,.25);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}'
    + '.pirate[hidden],.pirate [hidden]{display:none}.pirate b{color:#e0b44a;font-weight:700;text-shadow:0 0 8px rgba(224,180,74,.6)}.pirate .sep{color:#e0b44a;opacity:.6}'
    + '.pirate .dot{flex:none;width:8px;height:8px;border-radius:50%;background:#2ecc71;box-shadow:0 0 8px #2ecc71;animation:pidot 2s infinite}.pirate.old .dot{background:#e0b44a;box-shadow:0 0 8px #e0b44a}'
    + '.pirate .v{transition:color .4s}.pirate .v.up{color:#7dffa8}.pirate .v.down{color:#ff9a8a}'
    + '.pirate{cursor:pointer}.pirate:focus-visible{outline:2px solid #e0b44a;outline-offset:2px}.pirate .chg{font-size:.74rem;font-weight:700;padding:1px 6px;border-radius:999px;margin-left:2px}.pirate .chg.up{color:#7dffa8;background:rgba(46,204,113,.15)}.pirate .chg.down{color:#ff9a8a;background:rgba(232,112,95,.15)}.pirate .chg:empty{display:none}'
    + '.picard{position:fixed;left:50%;transform:translateX(-50%);z-index:26;width:min(92vw,360px);background:rgba(12,34,24,.97);border:1px solid #e0b44a;border-radius:18px;padding:14px 16px 12px;color:#fff;font:400 .9rem "Source Sans 3",system-ui,sans-serif;box-shadow:0 10px 34px rgba(0,0,0,.6),0 0 18px rgba(224,180,74,.25);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);animation:picin .25s ease;direction:ltr}.picard[hidden]{display:none}'
    + '@keyframes picin{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translate(-50%,0)}}.picard h3{margin:0;font:700 1.05rem Georgia,serif;color:#e0b44a;display:flex;align-items:center;gap:8px}.picard .x{margin-left:auto;width:30px;height:30px;padding:0;border-radius:50%;border:1px solid #24503a;background:none;color:#e0b44a;font-size:1.1rem;cursor:pointer}'
    + '.picard .big{font:700 1.7rem Georgia,serif;margin:6px 0 0;color:#fff}.picard .big small{font:700 .85rem "Source Sans 3",sans-serif;margin-left:8px;vertical-align:middle}.picard .up{color:#7dffa8}.picard .down{color:#ff9a8a}.picard svg{display:block;width:100%;height:92px;margin:8px 0 4px}'
    + '.picard .row{display:flex;justify-content:space-between;gap:8px;font-size:.82rem;color:#e3c98a}.picard .row b{color:#fff;font-weight:600}.picard .fx3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px}.picard .fx3 span{display:flex;flex-direction:column;align-items:center;padding:6px 2px;border:1px solid #24503a;border-radius:10px;font-weight:700}.picard .fx3 small{font-size:.66rem;color:#e0b44a;letter-spacing:.08em}.picard .upd{margin:8px 0 0;font-size:.74rem;color:#a9bfa8;text-align:center}'
    + 'html[data-theme=light] .picard{background:rgba(255,250,240,.98);color:#4e3a12}html[data-theme=light] .picard .big,html[data-theme=light] .picard .row b{color:#4e3a12}html[data-theme=light] .picard .up{color:#1e8a4c}html[data-theme=light] .picard .down{color:#c0392b}'
    + '@media (max-width:360px){.pirate{font-size:.78rem;gap:4px;padding:5px 9px}.pirate .chg{display:none}}'
    + '@keyframes pidot{50%{opacity:.3}}@media (prefers-reduced-motion:reduce){.pirate .dot{animation:none}}body{padding-bottom:60px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var el = document.createElement('div');
  el.className = 'pirate'; el.hidden = true;
  el.title = 'Live Pi price, updated every 30 seconds';
  el.innerHTML = '<span class="dot" aria-hidden="true"></span><b>1 Pi</b>'
    + '<span class="sep">=</span><span class="v" id="pi-usd"></span>'
    + '<span class="fx" id="pi-eurb" hidden><span class="sep">=</span> <span class="v" id="pi-eur"></span></span>'
    + '<span class="fx" id="pi-tndb" hidden><span class="sep">=</span> <span class="v" id="pi-tnd"></span></span>'
    + '<span class="chg" id="pi-chg"></span>';
  el.setAttribute('role', 'button'); el.tabIndex = 0;
  document.body.appendChild(el);

  /* dyn 9: change over 24 h on the pill, and a card with the 24 h chart when the pill is tapped */
  var lang = 'en'; try { lang = localStorage.getItem('bjg-lang') || (navigator.language || 'en').slice(0, 2); } catch (e) {}
  var W = { en: ['Pi price · 24 h', 'High', 'Low', 'Updated', 's ago', 'Close', 'Live Pi price. Tap to see the last 24 hours'],
    fr: ['Prix du Pi · 24 h', 'Plus haut', 'Plus bas', 'Mis à jour il y a', 's', 'Fermer', 'Prix du Pi en direct. Touchez pour voir les dernières 24 h'],
    ar: ['سعر Pi · 24 ساعة', 'الأعلى', 'الأدنى', 'آخر تحديث منذ', 'ث', 'إغلاق', 'سعر Pi مباشر. اضغط لرؤية آخر 24 ساعة'] }[lang] || null;
  if (!W) W = ['Pi price · 24 h', 'High', 'Low', 'Updated', 's ago', 'Close', 'Live Pi price. Tap to see the last 24 hours'];
  el.title = W[6]; el.setAttribute('aria-label', W[6]);
  var tk = null, tkAt = 0, card = null, pts = null, cardTimer = null;
  function pct() { return tk && tk.open > 0 ? (tk.last - tk.open) / tk.open * 100 : null; }
  function chgText(p) { return (p >= 0 ? '▲ ' : '▼ ') + Math.abs(p).toFixed(1) + '%'; }
  function loadCandles() {
    return getJSON('https://www.okx.com/api/v5/market/candles?instId=PI-USDT&bar=15m&limit=96').then(function (j) {
      pts = (j.data || []).map(function (c) { return Number(c[4]); }).filter(function (v) { return v > 0; }).reverse();
    }).catch(function () {});
  }
  function spark() {
    if (!pts || pts.length < 2) return '';
    var lo = Math.min.apply(null, pts), hi = Math.max.apply(null, pts), r = hi - lo || 1, n = pts.length;
    var xy = pts.map(function (v, i) { return [(i / (n - 1)) * 300, 84 - (v - lo) / r * 76]; });
    var d = xy.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('');
    var e = xy[n - 1];
    return '<svg viewBox="0 0 300 92" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="pig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0b44a" stop-opacity=".45"/><stop offset="1" stop-color="#e0b44a" stop-opacity="0"/></linearGradient></defs>'
      + '<path d="' + d + 'L300 92L0 92Z" fill="url(#pig)"/><path d="' + d + '" fill="none" stroke="#f3d27a" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>'
      + '<circle cx="' + e[0] + '" cy="' + e[1] + '" r="4" fill="#fff6d6" stroke="#e0b44a" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>';
  }
  function drawCard() {
    if (!card || card.hidden || !tk) return;
    var p = pct(), u = tk.last, hi = tk.high, lo = tk.low;
    var M = function (x) { return MAIN ? (fx.EUR ? '€' + (x * fx.EUR).toFixed(4) : '–') : x.toFixed(4) + ' OMC'; };
    card.innerHTML = '<h3>π ' + W[0] + '<button type="button" class="x" aria-label="' + W[5] + '">×</button></h3>'
      + '<p class="big">' + M(u) + (p != null ? '<small class="' + (p >= 0 ? 'up' : 'down') + '">' + chgText(p) + '</small>' : '') + '</p>'
      + spark()
      + (hi > 0 ? '<div class="row"><span>' + W[1] + ' <b>' + M(hi) + '</b></span><span>' + W[2] + ' <b>' + M(lo) + '</b></span></div>' : '')
      + '<div class="fx3">' + (MAIN ? '' : '<span><small>OMC</small>' + u.toFixed(4) + '</span>') + '<span><small>EUR</small>' + (fx.EUR ? '€' + (u * fx.EUR).toFixed(4) : '–') + '</span><span><small>TND</small>' + (fx.TND ? (u * fx.TND).toFixed(3) + ' D' : '–') + '</span></div>'
      + '<p class="upd">' + W[3] + ' ' + Math.max(0, Math.round((Date.now() - tkAt) / 1000)) + ' ' + W[4] + '</p>';
    card.querySelector('.x').onclick = closeCard;
    var r = el.getBoundingClientRect(); if (r.top < innerHeight / 2) { card.style.top = (r.bottom + 10) + 'px'; card.style.bottom = 'auto'; } else { card.style.bottom = (innerHeight - r.top + 10) + 'px'; card.style.top = 'auto'; }
  }
  function openCard() {
    if (!card) { card = document.createElement('div'); card.className = 'picard'; card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', W[0]); document.body.appendChild(card); }
    card.hidden = false; drawCard(); loadCandles().then(drawCard);
    clearInterval(cardTimer); cardTimer = setInterval(drawCard, 1000);
  }
  function closeCard() { if (card) card.hidden = true; clearInterval(cardTimer); }
  el.addEventListener('click', function () { if (card && !card.hidden) closeCard(); else openCard(); });
  el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } });
  document.addEventListener('click', function (e) { if (card && !card.hidden && !card.contains(e.target) && !el.contains(e.target)) closeCard(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCard(); });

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
    return getJSON('https://www.okx.com/api/v5/market/ticker?instId=PI-USDT').then(function (j) {
      var d = j.data[0];
      tk = { last: Number(d.last), open: Number(d.open24h), high: Number(d.high24h), low: Number(d.low24h) }; tkAt = Date.now();
      return tk.last;
    }).catch(function () { return getJSON('https://benjemaa-pay-main.kratosfiras.workers.dev/prices').then(function (j) { return Number(j.rate); }); });
  }

  function flash(node, dir) { node.classList.remove('up', 'down'); if (dir) { node.classList.add(dir); setTimeout(function () { node.classList.remove(dir); }, 1500); } }

  function tick() {
    if (document.hidden) return;
    getUsd().then(function (usd) {
      if (!(usd > 0)) throw 0;
      var dir = last == null || usd === last ? '' : (usd > last ? 'up' : 'down');
      last = usd;
      usdEl.textContent = usd.toFixed(4) + ' OMC'; flash(usdEl, dir);
      if (MAIN) { usdEl.hidden = true; if (usdEl.previousElementSibling) usdEl.previousElementSibling.hidden = true; }
      if (fx.EUR) { eurEl.textContent = '€' + (usd * fx.EUR).toFixed(4); eurB.hidden = false; flash(eurEl, dir); } else eurB.hidden = true;
      if (fx.TND) { tndEl.textContent = (usd * fx.TND).toFixed(3) + ' D'; tndB.hidden = false; flash(tndEl, dir); } else tndB.hidden = true;
      var p = pct(), ch = q('pi-chg');
      if (p != null && tk && tk.last === usd) { ch.textContent = chgText(p); ch.className = 'chg ' + (p >= 0 ? 'up' : 'down'); } else ch.textContent = '';
      drawCard();
      el.classList.remove('old'); el.hidden = false;
      window.piRate = { usd: usd, eur: fx.EUR, tnd: fx.TND };
      try { window.dispatchEvent(new CustomEvent('pirate', { detail: window.piRate })); } catch (e) {}
    }).catch(function () { el.classList.add('old'); });
  }

  loadFx().then(tick);
  setInterval(tick, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
})();
