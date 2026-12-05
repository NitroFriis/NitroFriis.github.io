/* BEN JEMAA GROUPE: promo countdowns. window.bjgLeft(until) gives the time left as text;
   on the home page, the public promo codes (chosen in admin) show in #bjgpromo with a live countdown. */
(function(){
  var lang = "en"; try { lang = localStorage.getItem("bjg-lang") || (navigator.language || "en").slice(0, 2); } catch (e) {}
  var L = {
    en: { d: "d", ends: "Ends in", off: "off with the code", use: "Use it", over: "Ended", nc: "No end date" },
    fr: { d: "j", ends: "Se termine dans", off: "de réduction avec le code", use: "J'en profite", over: "Terminé", nc: "Sans date de fin" },
    ar: { d: "ي", ends: "ينتهي بعد", off: "تخفيض بالرمز", use: "استفد", over: "انتهى", nc: "بدون تاريخ نهاية" }
  };
  var T = L[lang] || L.en;
  function p2(x){ return (x < 10 ? "0" : "") + x; }
  function left(until){
    if (!until) return "";
    var s = Math.floor((Date.parse(until) - Date.now()) / 1000);
    if (!(s > 0)) return T.over;
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    return (d ? d + T.d + " " : "") + p2(h) + ":" + p2(m) + ":" + p2(s % 60);
  }
  window.bjgLeft = left; window.bjgLeftWords = T;

  var box = document.getElementById("bjgpromo");
  if (!box) return;
  var API = location.hostname.indexOf("benjemaa-staging") >= 0 ? "https://benjemaa-pay.kratosfiras.workers.dev" : "https://benjemaa-pay-main.kratosfiras.workers.dev";
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var list = [], tick;
  function draw(){
    var now = Date.now();
    list = list.filter(function(p){ return !p.until || Date.parse(p.until) > now; });
    if (!list.length) { box.hidden = true; clearInterval(tick); return; }
    box.innerHTML = list.slice(0, 2).map(function(p){
      return '<a class="pcard" href="nefzawapay.html?promo=' + encodeURIComponent(p.code) + '#group">'
        + '<i class="gic md pgift" aria-hidden="true">' + (window.bjgIcon ? window.bjgIcon("gift") : "") + '</i>'
        + '<span class="ptxt"><b>−' + esc(p.pct) + '%</b> ' + esc(T.off) + ' <code>' + esc(p.code) + '</code>'
        + '<small>' + (p.until ? esc(T.ends) + ' <span class="pcd" data-u="' + esc(p.until) + '">' + esc(left(p.until)) + '</span>' : esc(T.nc)) + '</small></span>'
        + '<span class="puse">' + esc(T.use) + '</span></a>';
    }).join("");
    box.hidden = false;
  }
  function step(){
    var gone = false;
    box.querySelectorAll(".pcd").forEach(function(e){ var u = e.getAttribute("data-u"); if (Date.parse(u) <= Date.now()) gone = true; else e.textContent = left(u); });
    if (gone) draw();
  }
  fetch(API + "/promos", { cache: "no-store" }).then(function(r){ return r.json(); }).then(function(j){
    list = j.promos || []; draw(); clearInterval(tick); if (list.length) tick = setInterval(step, 1000);
  }).catch(function(){});
})();
