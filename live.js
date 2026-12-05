/* BEN JEMAA GROUPE: live activity strip (real, anonymous events from the pay worker /live). Hidden when nothing happened in 7 days. */
(function(){
  var box = document.getElementById("bjglive");
  if (!box) return;
  var API = location.hostname.indexOf("benjemaa-staging") >= 0 ? "https://benjemaa-pay.kratosfiras.workers.dev" : "https://benjemaa-pay-main.kratosfiras.workers.dev";
  var lang = "en"; try { lang = localStorage.getItem("bjg-lang") || (navigator.language || "en").slice(0, 2); } catch (e) {}
  var L = {
    en: { live: "Live", order: "New order", pi: "paid in Pi", cash: "pay on delivery", bgbj: "New BricoGB request", bgbw: "New BricoGB worker", in: "in", shop: "New shop accepting Pi", rev: "New review", user: "A new member joined the app", m: "min", h: "h", d: "d", now: "now", more: "more" },
    fr: { live: "En direct", order: "Nouvelle commande", pi: "payée en Pi", cash: "paiement à la livraison", bgbj: "Nouvelle demande BricoGB", bgbw: "Nouvel artisan BricoGB", in: "à", shop: "Nouvelle boutique qui accepte le Pi", rev: "Nouvel avis", user: "Un nouveau membre a rejoint l'app", m: "min", h: "h", d: "j", now: "à l'instant", more: "autre(s)" },
    ar: { live: "مباشر", order: "طلب جديد", pi: "مدفوع بـ Pi", cash: "الدفع عند الاستلام", bgbj: "طلب BricoGB جديد", bgbw: "حرفي جديد في BricoGB", in: "في", shop: "متجر جديد يقبل Pi", rev: "تقييم جديد", user: "عضو جديد انضم إلى التطبيق", m: "د", h: "س", d: "ي", now: "الآن", more: "أخرى" }
  };
  var T = L[lang] || L.en;
  var ICON = { order: "cart", bgbj: "wrench", bgbw: "toolbox", shop: "shop", rev: "star", user: "user" }; // gold icons from look.js (window.bjgIcon)
  function icon(k){ return window.bjgIcon ? '<i class="gic sm">' + window.bjgIcon(ICON[k] || "star") + "</i>" : ""; }
  var PAGE = { tat: "authentic-taste.html", deglet: "authentic-taste.html", zit: "authentic-taste.html", gwb: "beauty.html", design: "design.html", bgb: "bricogb.html" };
  function name(id){ return window.BJG_NAME ? BJG_NAME(id) : String(id); }
  function ago(t){
    var s = (Date.now() - Date.parse(t)) / 1000;
    if (!(s >= 60)) return T.now;
    if (s < 3600) return Math.round(s / 60) + " " + T.m;
    if (s < 86400) return Math.round(s / 3600) + " " + T.h;
    return Math.round(s / 86400) + " " + T.d;
  }
  function line(x){
    var txt = "", href = "nefzawapay.html";
    if (x.k === "order" && x.items && x.items.length) {
      var it = x.items[0];
      txt = T.order + ": " + name(it[0]) + (it[1] > 1 ? " × " + it[1] : "") + (x.items.length > 1 ? " +" + (x.items.length - 1) + " " + T.more : "") + " · " + (x.pay === "pi" ? T.pi : T.cash);
      href = PAGE[String(it[0]).split("-")[0]] || href;
    } else if (x.k === "bgbj" || x.k === "bgbw") { txt = T[x.k] + (x.a ? " " + T.in + " " + x.a : "") + (x.s ? ": " + x.s : ""); href = "bricogb.html"; }
    else if (x.k === "shop") { txt = T.shop + ": " + x.n + (x.a ? " (" + x.a + ")" : ""); href = "nefzawapay.html#shops"; }
    else if (x.k === "rev") {
      var p = String(x.i || "").split(":"), stars = new Array(Math.max(1, Math.min(5, x.s || 5)) + 1).join("★");
      txt = T.rev + " " + stars + (p[1] ? " · " + name(p[1]) : ""); href = PAGE[p[0]] || href;
    } else if (x.k === "user") { txt = T.user; href = "account.html"; }
    else return null;
    return { i: icon(x.k), txt: txt, t: x.t, href: href };
  }
  var items = [], at = 0, timer;
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function show(first){
    if (!items.length) { box.hidden = true; return; }
    var x = items[at % items.length]; at++;
    var a = box.querySelector("a.lv");
    var html = '<span class="li" aria-hidden="true">' + x.i + '</span><span class="lt">' + esc(x.txt) + '</span><span class="la">' + esc(ago(x.t)) + '</span>';
    if (first || !a) { box.innerHTML = '<span class="lb"><i></i>' + esc(T.live) + '</span><a class="lv in" href="' + x.href + '">' + html + '</a>'; box.hidden = false; return; }
    a.classList.remove("in"); a.classList.add("out");
    setTimeout(function(){ a.innerHTML = html; a.href = x.href; a.classList.remove("out"); void a.offsetWidth; a.classList.add("in"); }, 320);
  }
  function load(){
    fetch(API + "/live", { cache: "no-store" }).then(function(r){ return r.json(); }).then(function(d){
      var n = (d.items || []).map(line).filter(Boolean);
      var first = !items.length; items = n; if (first) at = 0;
      if (!items.length) { box.hidden = true; return; }
      if (first) show(true);
      clearInterval(timer); if (items.length > 1) timer = setInterval(show, 4500);
    }).catch(function(){ /* no live strip when the server cannot be reached */ });
  }
  load(); setInterval(load, 90000);
})();
