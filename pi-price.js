/* MAINNET ONLY (2026-12-10, Pi listing rule "all transactions in Pi"): every price written "N OMC" by the pages
   (1 OMC = 1 USD inside the app) is shown as "≈ X Pi" at the live Pi price from pi-rate.js (window.piRate, "pirate" event).
   Not loaded on invoice, admin and omar-coin pages. Elements inside .nopi, the Pi pill/card and the Omar Coin banner are left as they are. */
(function () {
  var RE = /(\d[\d   ]*(?:[.,]\d+)?)\s?OMC\b/g;
  var SKIP = "script,style,textarea,input,select,option,.pirate,.picard,.omcban,#omc,.nopi";
  function fmt(pi) { return pi >= 100 ? String(Math.round(pi)) : pi >= 10 ? pi.toFixed(1) : pi.toFixed(2); }
  var late = false; /* no Pi price after 2.5 s: show "… Pi", never the internal unit */
  function txt(v) { return !ready() ? "… Pi" : "≈ " + fmt(v / window.piRate.usd) + " Pi"; }
  function ready() { return window.piRate && window.piRate.usd > 0; }
  function walk(root) {
    if (!(ready() || late) || !root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = w.nextNode())) {
      if (n.nodeValue.indexOf("OMC") < 0) continue;
      var p = n.parentElement; if (!p || p.closest(SKIP)) continue;
      RE.lastIndex = 0; if (RE.test(n.nodeValue)) list.push(n);
    }
    list.forEach(function (t) {
      var s = t.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
      RE.lastIndex = 0;
      while ((m = RE.exec(s))) {
        var v = parseFloat(m[1].replace(/[\s  ]/g, "").replace(",", "."));
        if (!(v >= 0)) continue;
        frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        var sp = document.createElement("span"); sp.className = "pip"; sp.setAttribute("data-omc", v); sp.textContent = txt(v);
        frag.appendChild(sp); last = m.index + m[0].length;
      }
      frag.appendChild(document.createTextNode(s.slice(last)));
      if (t.parentNode) t.parentNode.replaceChild(frag, t);
    });
  }
  function update() {
    if (!ready()) return;
    document.querySelectorAll(".pip").forEach(function (s) { var t = txt(Number(s.getAttribute("data-omc"))); if (s.textContent !== t) s.textContent = t; });
    walk(document.body);
  }
  var tm; function soon() { clearTimeout(tm); tm = setTimeout(function () { walk(document.body); }, 120); }
  function start() {
    update();
    setTimeout(function () { late = true; if (!ready()) walk(document.body); }, 2500);
    window.addEventListener("pirate", update);
    new MutationObserver(soon).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
