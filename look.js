/* top bar: the light/dark switch and the language switch sit in the bar with notifications and messages; the @name pill is alone above them */
/* 2026-12-10: the language, light/dark and sound switches live only in Account > Settings (#set-lang, #set-ts);
   on other pages they wait in a hidden holder. The live Pi price pill stays where it was (bottom, above the nav). */
window.bjgDock = function(){
  if (!document.getElementById("bjgdock-css")) { var st = document.createElement("style"); st.id = "bjgdock-css"; st.textContent =
    "#bjghold{display:none!important}" +
    "#bjgset .bjgtheme,#bjgset .bjglang{position:static!important;box-shadow:none!important;transform:none!important}" +
    "#bjgset .bjgtheme{width:40px!important;height:40px!important;flex:none}#set-ts{display:flex;gap:10px}" +
    ".bjgset{display:grid;gap:10px;margin:8px 0 18px}.setrow{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:16px;border:1px solid rgba(224,180,74,.35);background:rgba(18,48,31,.55)}" +
    ".setrow>span{font-weight:700;color:var(--gold,#e0b44a)}html[data-theme=light] .setrow{background:rgba(255,250,240,.7)}" +
    ".bjggear{display:flex;align-items:center;gap:7px;width:max-content;margin:10px 0 4px auto;padding:8px 14px;border-radius:999px;border:1px solid rgba(224,180,74,.6);background:rgba(18,48,31,.7);color:var(--gold,#e0b44a);font-weight:700;text-decoration:none}" +
    ".bjggear svg{width:20px;height:20px}html[dir=rtl] .bjggear{margin:10px auto 4px 0}html[data-theme=light] .bjggear{background:rgba(255,250,240,.8)}#settings{scroll-margin-top:70px}";
    document.head.appendChild(st); }
  var set = document.getElementById("bjgset"), hold = document.getElementById("bjghold");
  if (!set && !hold) { hold = document.createElement("div"); hold.id = "bjghold"; hold.setAttribute("aria-hidden", "true"); document.body.appendChild(hold); }
  var lgBox = set ? document.getElementById("set-lang") : hold, thBox = set ? document.getElementById("set-ts") : hold;
  var th = document.querySelector(".bjgtheme:not(.bjgsnd)"), lg = document.querySelector(".bjglang");
  if (lg && lg.parentNode !== lgBox) lgBox.appendChild(lg);
  if (th && th.parentNode !== thBox) thBox.insertBefore(th, thBox.firstChild);
};
window.addEventListener("load", function(){ window.bjgDock(); setTimeout(window.bjgDock, 800); });
/* Gold line icons in a green circle with a gold ring (the app theme). window.bjgIcon(name) gives the SVG; <i class="gic" data-ic="name"> is filled on load. */
(function(){
  var P = {
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.4 11h10.2L20 8H6.2"/>',
    shop: '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5 11v9h14v-9"/><path d="M10 20v-5h4v5"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><rect x="8" y="6" width="8" height="3" rx=".5"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01"/>',
    add: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
    calendar: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 10h16M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    pi: '<path d="M5 7.5h14M9.5 7.5v11M15 7.5v8a2.5 2.5 0 0 0 4 2"/>',
    toolbox: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M3 13h18M10 13v2h4v-2"/>',
    user: '<circle cx="10" cy="8" r="4"/><path d="M3 20a7 7 0 0 1 14 0M19 8v6M16 11h6"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8C10 4 6 4 6 6.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    cloudsun: '<path d="M12 2v2M4.9 4.9l1.4 1.4M2 12h2M19.1 4.9l-1.4 1.4"/><path d="M8.3 11a4 4 0 0 1 7.4-2.3"/><path d="M17 20H8.5a3.8 3.8 0 1 1 1.2-7.4A5 5 0 0 1 19 14.2 2.9 2.9 0 0 1 17 20z"/>',
    sunset: '<path d="M12 2v7M9 6l3 3 3-3M4.9 11l1.4 1.4M2 18h2M20 18h2M17.7 12.4l1.4-1.4M22 22H2M16 18a4 4 0 0 0-8 0"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M17 4v3M15.5 5.5h3"/>'
  };
  window.bjgIcon = function(n){
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || P.star) + '</svg>';
  };
  function fill(){ document.querySelectorAll("i.gic[data-ic]:not(.ok)").forEach(function(e){ e.innerHTML = window.bjgIcon(e.getAttribute("data-ic")); e.classList.add("ok"); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill); else fill();
})();

/* BEN JEMAA GROUPE shared look: turns the top of each page (logo, title, tagline) into a hero.
   Photos come from <body data-hero="a.jpg,b.jpg">; without photos the hero gets a gold-dust background. */
(function(){
  var main = document.querySelector("main");
  if (!main || document.querySelector(".hero,.phero")) return;
  var h1 = main.querySelector("h1");
  if (!h1) return;
  var hero = document.createElement("header");
  hero.className = "phero";
  var pin = document.createElement("div");
  pin.className = "pin";
  var take = [], el = h1.previousElementSibling;
  while (el && el.matches(".dlogo,.plogo,.pbadge")) { take.unshift(el); el = el.previousElementSibling; }
  take.push(h1);
  el = h1.nextElementSibling;
  if (el && el.matches("p.tag,p.lead")) take.push(el);
  var head = h1.parentElement.tagName === "HEADER" ? h1.parentElement : null;
  if (head) head.parentNode.insertBefore(hero, head); else h1.parentNode.insertBefore(hero, take[0]);
  take.forEach(function (n) { pin.appendChild(n); });
  hero.appendChild(pin);
  var back = main.querySelector("a.back");
  if (back) main.insertBefore(back, main.firstChild);
  var list = (document.body.getAttribute("data-hero") || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
  if (!list.length) { hero.classList.add("amb"); return; }
  hero.classList.add("photo");
  var box = document.createElement("div");
  box.className = "pslides";
  box.setAttribute("aria-hidden", "true");
  hero.insertBefore(box, pin);
  var els = list.map(function () { var i = document.createElement("i"); box.appendChild(i); return i; });
  function load(i) { if (!els[i].style.backgroundImage) els[i].style.backgroundImage = "url(" + list[i] + ")"; }
  var k = 0;
  load(0); els[0].classList.add("on");
  if (list.length < 2) return;
  load(1);
  setInterval(function () {
    if (document.hidden) return;
    els[k].classList.remove("on");
    k = (k + 1) % list.length;
    load(k); load((k + 1) % list.length);
    els[k].classList.add("on");
  }, 5500);
})();

/* step 1: shine on gold buttons, step 6: reveal on scroll */
(function(){
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function isGold(el){
    var cs = getComputedStyle(el), m = cs.backgroundColor.match(/\d+/g);
    if (m && +m[0] > 200 && +m[1] > 150 && +m[1] < 200 && +m[2] < 110 && (m[3] === undefined || +m[3] > 0)) return true;
    return /gradient/.test(cs.backgroundImage) && /224, 180, 74|243, 210, 122/.test(cs.backgroundImage);
  }
  function shine(root){
    (root.querySelectorAll ? root : document).querySelectorAll("button,a.iglink,a.nfplink,a.tgo,a.btn,.btn,.ipi,a.linkbtn").forEach(function(el){
      if (el.classList.contains("shine") || el.offsetWidth < 70 || el.offsetHeight < 26) return;
      if (getComputedStyle(el, "::after").content !== "none") return;
      if (isGold(el)) el.classList.add("shine");
    });
  }
  var SEL = "main>section,.intro,.card,.ocard,.pcard,.trip,.post,.tips li,.prod,.ichips a";
  var io = !reduce && "IntersectionObserver" in window ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting) { var x = e.target; x.classList.add("in"); io.unobserve(x); setTimeout(function(){ x.style.transitionDelay = ""; }, 1300); } });
  }, { rootMargin: "0px 0px -6% 0px" }) : null;
  function reveal(){
    if (!io) return;
    document.querySelectorAll(SEL).forEach(function(el){
      if (el.classList.contains("rv") || el.closest(".phero,.hero,dialog,.bjgbar")) return;
      var sib = 0, p = el.previousElementSibling;
      while (p && sib < 6) { if (p.matches(SEL)) sib++; p = p.previousElementSibling; }
      el.style.transitionDelay = (sib * 70) + "ms";
      el.classList.add("rv");
      io.observe(el);
    });
  }
  function run(){ shine(document); reveal(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
  window.addEventListener("load", function(){ shine(document); });
  var t;
  new MutationObserver(function(){ clearTimeout(t); t = setTimeout(function(){ shine(document); }, 300); }).observe(document.body, { childList: true, subtree: true });
})();
/* light / dark switch for the whole app (localStorage bjg-theme) */
(function(){
  var root = document.documentElement, KEY = "bjg-theme";
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  function light(){ return root.getAttribute("data-theme") === "light"; }
  /* dark green boxes written in page styles get a light background in light mode */
  function remap(){
    if (!light()) return;
    var all = document.body.getElementsByTagName("*");
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.hasAttribute("data-lt") || el.closest(".phero,.hero,.hslides,.pslides,svg,#gal,#tview,.bjgtheme")) continue;
      var bg = getComputedStyle(el).backgroundColor, m = bg.match(/[\d.]+/g);
      var fg = getComputedStyle(el).color.match(/[\d.]+/g);
      if ((!m || (m[3] !== undefined && +m[3] < 0.35)) && fg && +fg[0] > 235 && +fg[1] > 225 && +fg[2] > 200 && !el.closest("button.shine,.shine,.ipi")) { el.setAttribute("data-lt", "1"); el.style.setProperty("color", "#4e3a12", "important"); continue; }
      if (!m || (m[3] !== undefined && +m[3] < 0.35)) continue;
      var r = +m[0], g = +m[1], b = +m[2];
      if (Math.max(r, g, b) < 80 && g >= r && g >= b) { el.setAttribute("data-lt", "1"); el.style.setProperty("background-color", "#fffaf0", "important"); el.style.setProperty("color", "#4e3a12", "important"); }
    }
  }
  function unmap(){
    document.querySelectorAll("[data-lt]").forEach(function(el){ el.style.removeProperty("background-color"); el.style.removeProperty("color"); el.removeAttribute("data-lt"); });
  }
  var btn = document.createElement("button");
  btn.type = "button"; btn.className = "bjgtheme";
  function paint(){ btn.innerHTML = light() ? MOON : SUN; btn.setAttribute("aria-label", light() ? "Dark mode" : "Light mode"); btn.title = btn.getAttribute("aria-label"); }
  btn.onclick = function(){
    if (light()) { root.removeAttribute("data-theme"); try { localStorage.setItem(KEY, "dark"); } catch (e) {} unmap(); }
    else { root.setAttribute("data-theme", "light"); try { localStorage.setItem(KEY, "light"); } catch (e) {} remap(); }
    paint();
    var mc = document.querySelector('meta[name="theme-color"]'); if (mc) mc.content = light() ? "#f8f1df" : "#0c2218";
  };
  paint();
  function start(){ document.body.appendChild(btn); window.bjgDock(); remap(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  window.addEventListener("load", remap);
  var t; new MutationObserver(function(){ if (!light()) return; clearTimeout(t); t = setTimeout(remap, 250); }).observe(document.documentElement, { childList: true, subtree: true });
})();
/* step 10: bottom navigation. 2026-12-10: Home, Shops, Cart, Wallet (testnet) or Messages (mainnet), Account.
   Messages stay in the top bar chip. WALLET = true only in the testnet copy of this file. */
(function(){
  var WALLET = false;
  var lang = "en"; try { lang = localStorage.getItem("bjg-lang") || (navigator.language || "en").slice(0, 2); } catch (e) {}
  var T = { fr: ["Accueil", "Boutiques", "Panier", WALLET ? "Wallet" : "Messages", "Compte"], ar: ["الرئيسية", "المتاجر", "السلة", WALLET ? "المحفظة" : "الرسائل", "حسابي"] }[lang] || ["Home", "Shops", "Cart", WALLET ? "Wallet" : "Messages", "Account"];
  var I = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    shop: '<path d="M4 7h16l-1.5 11a2 2 0 0 1-2 1.8H7.5a2 2 0 0 1-2-1.8z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
    wal: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18"/><circle cx="16.5" cy="14.5" r="1.3"/>',
    cart: '<path d="M3 4h2l2.4 11h10.2L20 7H6.3"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>',
    msg: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    acc: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'
  };
  function ic(k){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[k] + '</svg>'; }
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (page === "") page = "index.html";
  if (page.indexOf(".") < 0) page += ".html"; // the testnet serves pages without .html
  var acc = page === "account.html", nfp = page === "nefzawapay.html";
  var cartp = nfp && (!WALLET || location.hash === "#group");
  var walp = WALLET && ((nfp && location.hash !== "#group") || page === "session.html");
  var shopp = /^(design|authentic-taste|explore|beauty|rania|mig|bricogb|aes|nfacademy|vvsion-studio)\.html$/.test(page);
  var nav = document.createElement("nav");
  nav.className = "bjgnav"; nav.setAttribute("aria-label", "Main");
  nav.innerHTML =
    '<a href="index.html" class="' + (page === "index.html" || page === "" ? "on" : "") + '">' + ic("home") + '<span>' + T[0] + '</span></a>' +
    '<a href="index.html#divisions" data-k="shops" class="' + (shopp ? "on" : "") + '">' + ic("shop") + '<span>' + T[1] + '</span></a>' +
    '<a href="nefzawapay.html#group" class="mid' + (cartp ? " on" : "") + '"><span class="ring">' + ic("cart") + '</span><span>' + T[2] + '</span><b id="bjgncart"></b></a>' +
    (WALLET
      ? '<a href="nefzawapay.html" data-k="wallet" class="' + (walp ? "on" : "") + '">' + ic("wal") + '<span>' + T[3] + '</span></a>'
      : '<a href="contact.html" class="' + (page === "contact.html" ? "on" : "") + '">' + ic("msg") + '<span>' + T[3] + '</span><b id="bjgnmsg"></b></a>') +
    '<a href="account.html" class="' + (acc ? "on" : "") + '">' + ic("acc") + '<span>' + T[4] + '</span></a>';
  function goShops(){ var t = document.getElementById("search") || document.getElementById("divisions"); if (!t) return false; t.scrollIntoView({ behavior: "smooth", block: "start" }); return true; }
  nav.querySelector('[data-k="shops"]').addEventListener("click", function(e){ if (page === "index.html" && goShops()) e.preventDefault(); });
  function focusSearch(){ var q = document.getElementById("bjgq"); if (q) { q.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(function(){ q.focus(); }, 400); return true; } return false; }
  function cartCount(){
    var n = 0;
    ["tat-cart", "gwb-cart", "design-cart", "bgb-cart"].forEach(function(k){
      try { var v = JSON.parse(localStorage.getItem(k) || "null"); if (v && typeof v === "object") n += Array.isArray(v) ? v.length : Object.keys(v).length; } catch (e) {}
    });
    return n;
  }
  function badges(){
    var c = cartCount(), cb = document.getElementById("bjgncart"); if (cb) cb.textContent = c ? (c > 9 ? "9+" : c) : "";
    var chip = document.querySelector(".bjgc i, .bjgc b"), mb = document.getElementById("bjgnmsg");
    if (mb) { var t = chip ? chip.textContent.trim() : ""; mb.textContent = /^\d+$/.test(t) && t !== "0" ? t : ""; }
  }
  /* dyn 2: icon bounces on tap and a gold light slides to the tapped item */
  var ind = document.createElement("i"); ind.className = "bjgind"; nav.appendChild(ind);
  function place(a, now){
    if (!a) { ind.style.opacity = "0"; return; }
    if (now) ind.style.transition = "none";
    ind.style.left = (a.offsetLeft + a.offsetWidth / 2) + "px"; ind.style.opacity = "1";
    if (now) { void ind.offsetWidth; ind.style.transition = ""; }
  }
  nav.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("a"); if (!a) return;
    a.classList.remove("tap"); void a.offsetWidth; a.classList.add("tap");
    try { navigator.vibrate && navigator.vibrate(8); } catch (x) {}
    place(a);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var u = new URL(a.href, location.href);
    if (u.pathname === location.pathname && u.hash) return;
    e.preventDefault(); setTimeout(function(){ location.href = a.href; }, 200);
  });
  window.addEventListener("hashchange", function(){
    if (page !== "nefzawapay.html") return;
    var k = !WALLET || location.hash === "#group" ? 2 : 3, links = nav.querySelectorAll("a");
    links.forEach(function(x, i){ x.classList.toggle("on", i === k); }); place(links[k]);
  });
  function start(){
    document.body.appendChild(nav); document.body.classList.add("hasnav"); badges();
    place(nav.querySelector("a.on"), true); window.addEventListener("resize", function(){ place(nav.querySelector("a.on"), true); });
    if (page === "index.html" && location.hash === "#searcht") setTimeout(focusSearch, 700);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  window.addEventListener("storage", badges); window.addEventListener("focus", badges);
  setInterval(badges, 3000);
})();
/* steps 7, 8, 9, 12, 14, 15 */
(function(){
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = "en"; try { lang = localStorage.getItem("bjg-lang") || (navigator.language || "en").slice(0, 2); } catch (e) {}
  var L = {
    fr: { trip: "Voyage", zit: "Zit", deglet: "Deglet", design: "Design", beauty: "Beauté", see: "Voir", projects: "projets", products: "produits", divisions: "divisions", t1: "Journée dans le Sahara", t2: "Huile d'olive pure", t3: "Dattes Deglet Nour", t4: "90 projets d'intérieur", t5: "Nouveaux parfums" },
    ar: { trip: "رحلة", zit: "زيت", deglet: "دقلة", design: "تصميم", beauty: "تجميل", see: "شاهد", projects: "مشروع", products: "منتج", divisions: "أقسام", t1: "رحلة يوم في الصحراء", t2: "زيت زيتون صافٍ", t3: "تمور دقلة نور", t4: "90 مشروع ديكور", t5: "عطور جديدة" },
    en: { trip: "Trip", zit: "Zit", deglet: "Deglet", design: "Design", beauty: "Beauty", see: "See more", projects: "projects", products: "products", divisions: "divisions", t1: "Sahara day trip", t2: "Pure olive oil", t3: "Deglet Nour dates", t4: "90 interior projects", t5: "New perfumes" }
  };
  var W = L[lang] || L.en;

  /* 7: fade out before going to another page of the app */
  document.addEventListener("click", function(e){
    if (reduce || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target || a.hasAttribute("download")) return;
    var href = a.getAttribute("href");
    if (!/\.html(\?|#|$)/.test(href) || /^(https?:)?\/\//.test(href) && a.host !== location.host) return;
    var url = new URL(a.href, location.href);
    if (url.pathname === location.pathname) return;
    if (document.startViewTransition || CSS.supports && CSS.supports("view-transition-name: none")) return;
    e.preventDefault(); document.body.classList.add("leaving");
    setTimeout(function(){ location.href = a.href; }, 160);
  });
  window.addEventListener("pageshow", function(){ document.body.classList.remove("leaving"); });

  /* 8: small 3D tilt on cards for mouse users */
  if (!reduce && matchMedia("(hover: hover)").matches) {
    document.addEventListener("pointermove", function(e){
      var c = e.target.closest && e.target.closest("a.card,.pcard,.ocard,.trip");
      document.querySelectorAll(".tilt").forEach(function(x){ if (x !== c) { x.classList.remove("tilt"); x.style.transform = ""; } });
      if (!c) return;
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.classList.add("tilt"); c.style.transform = "perspective(700px) rotateY(" + (x * 7) + "deg) rotateX(" + (-y * 7) + "deg) translateY(-2px)";
    });
  }

  /* 9: gold sparkles + vibration when something is added to a cart */
  var lastX = innerWidth / 2, lastY = innerHeight / 2, lastT = null;
  document.addEventListener("pointerdown", function(e){ lastX = e.clientX; lastY = e.clientY; lastT = e.target; }, true);
  /* dyn 1: the product photo flies into the cart of the bottom bar */
  function fly(done){
    var ring = document.querySelector(".bjgnav a.mid .ring");
    if (reduce || !ring || !ring.animate) return false;
    var box = lastT && lastT.closest && lastT.closest("dialog[open],.pcard,.prod,.card,.trip,.project,article,li,section");
    var src = box && box.querySelector("img:not(.back img)"), r = src && src.getBoundingClientRect();
    if (r && !r.width) r = null;
    if (r && (r.bottom < 0 || r.top > innerHeight)) { var k = 72 / Math.max(r.width, r.height); r = { left: lastX - r.width * k / 2, top: lastY - r.height * k / 2, width: r.width * k, height: r.height * k }; }
    var el, w, h, cx, cy;
    if (r) {
      el = document.createElement("img"); el.src = src.currentSrc || src.src; el.alt = "";
      w = Math.min(r.width, 150); h = r.height * w / r.width; cx = r.left + r.width / 2; cy = r.top + r.height / 2;
    } else { el = document.createElement("i"); w = h = 34; cx = lastX; cy = lastY; }
    el.className = "bjgfly" + (r ? "" : " dot");
    el.style.width = w + "px"; el.style.height = h + "px"; el.style.left = (cx - w / 2) + "px"; el.style.top = (cy - h / 2) + "px";
    document.body.appendChild(el);
    var t = ring.getBoundingClientRect(), dx = t.left + t.width / 2 - cx, dy = t.top + t.height / 2 - cy, s = 30 / Math.max(w, h);
    var a = el.animate([
      { transform: "translate(0,0) scale(1) rotate(0)", opacity: 1 },
      { transform: "translate(" + dx * .45 + "px," + (dy * .45 - 90) + "px) scale(.62) rotate(-8deg)", opacity: 1, offset: .5 },
      { transform: "translate(" + dx + "px," + dy + "px) scale(" + s + ") rotate(6deg)", opacity: .35 }
    ], { duration: 780, easing: "cubic-bezier(.45,0,.55,1)" });
    a.onfinish = function(){ el.remove(); done(); };
    return true;
  }
  function count(v){ try { v = JSON.parse(v || "null"); } catch (e) { return 0; } if (!v || typeof v !== "object") return 0; var n = 0; for (var k in v) n += typeof v[k] === "number" ? v[k] : 1; return n; }
  function sparkle(){
    try { navigator.vibrate && navigator.vibrate([18, 30, 18]); } catch (e) {}
    if (reduce) return;
    for (var i = 0; i < 16; i++) {
      var s = document.createElement("i"), a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 60;
      s.className = "spark"; s.style.left = lastX + "px"; s.style.top = lastY + "px";
      s.style.setProperty("--dx", Math.cos(a) * d + "px"); s.style.setProperty("--dy", Math.sin(a) * d - 20 + "px");
      s.style.animationDelay = (Math.random() * 80) + "ms";
      document.body.appendChild(s); setTimeout(function(x){ return function(){ x.remove(); }; }(s), 1000);
    }
    function land(){
      var b = document.querySelector(".bjgnav a.mid .ring"); if (b) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
      window.dispatchEvent(new Event("focus"));
      try { navigator.vibrate && navigator.vibrate(12); } catch (e) {}
    }
    if (!fly(land)) land();
  }
  try {
    var set = Storage.prototype.setItem;
    Storage.prototype.setItem = function(k, v){
      var before = (this === localStorage && /-cart$/.test(k)) ? count(this.getItem(k)) : null;
      set.apply(this, arguments);
      if (before !== null && count(v) > before) sparkle();
    };
  } catch (e) {}

  /* 15: shimmer on images until they are loaded */
  function sk(img){
    if (img.complete && img.naturalWidth) return;
    if (img.closest(".phero,.hero,#splash,.bjgnav,.back")) return;
    img.classList.add("sk");
    function done(){ img.classList.remove("sk"); }
    img.addEventListener("load", done, { once: true }); img.addEventListener("error", done, { once: true });
  }
  function skAll(){ document.querySelectorAll("main img").forEach(sk); }

  /* 12 + 14: stories and counters on the home page */
  function home(){
    var hero = document.querySelector("header.hero");
    if (!hero) return;
    var S = [
      { k: "trip", img: "explore/desert-trip/1.jpg", t: W.t1, d: "Explore with Friis", h: "explore.html#trips" },
      { k: "zit", img: "hero/3.jpg", t: W.t2, d: "The Authentic Taste", h: "authentic-taste.html" },
      { k: "deglet", img: "hero/7.jpg", t: W.t3, d: "The Authentic Taste", h: "authentic-taste.html" },
      { k: "design", img: "hero/9.jpg", t: W.t4, d: "Ben Jemaa Design", h: "design.html" },
      { k: "beauty", img: "hero/6.jpg", t: W.t5, d: "Glo Wline Beauty", h: "beauty.html" }
    ];
    var seen = {}; try { seen = JSON.parse(localStorage.getItem("bjg-stories") || "{}"); } catch (e) {}
    var row = document.createElement("div"); row.className = "bjgstories notr";
    S.forEach(function(s, i){
      var b = document.createElement("button"); b.type = "button"; if (seen[s.k]) b.classList.add("seen");
      b.innerHTML = '<span class="sr2"><span style="background-image:url(' + s.img + ')"></span></span>' + W[s.k];
      b.onclick = function(){ openStory(i); };
      row.appendChild(b);
    });
    var after = document.querySelector("header.hafter");
    if (after) after.insertBefore(row, after.firstChild);
    var v = document.createElement("div"); v.className = "bjgsv notr"; v.setAttribute("role", "dialog");
    v.innerHTML = '<div class="sim"></div><div class="sbars">' + S.map(function(){ return "<i><b></b></i>"; }).join("") + '</div><div class="shd"></div><button type="button" class="sx" aria-label="Close">×</button><div class="stap l"></div><div class="stap r"></div><div class="sft"><h3></h3><a href="#"></a></div>';
    document.body.appendChild(v);
    var cur = 0, timer = null, start = 0, DUR = 5000, raf;
    function bars(p){ v.querySelectorAll(".sbars b").forEach(function(b, i){ b.style.width = i < cur ? "100%" : i > cur ? "0" : (p * 100) + "%"; }); }
    function tick(){ var p = Math.min(1, (Date.now() - start) / DUR); bars(p); if (p >= 1) next(); else raf = requestAnimationFrame(tick); }
    function show(i){
      cur = i; var s = S[i];
      v.querySelector(".sim").style.backgroundImage = "url(" + s.img + ")";
      v.querySelector(".shd").textContent = s.d; v.querySelector("h3").textContent = s.t;
      var a = v.querySelector(".sft a"); a.textContent = W.see; a.href = s.h;
      seen[s.k] = 1; try { localStorage.setItem("bjg-stories", JSON.stringify(seen)); } catch (e) {}
      row.children[i].classList.add("seen");
      cancelAnimationFrame(raf); start = Date.now(); tick();
    }
    function next(){ if (cur < S.length - 1) show(cur + 1); else close(); }
    function prev(){ show(Math.max(0, cur - 1)); }
    function close(){ cancelAnimationFrame(raf); v.classList.remove("open"); document.documentElement.style.overflow = ""; }
    function openStory(i){ v.classList.add("open"); document.documentElement.style.overflow = "hidden"; show(i); }
    v.querySelector(".sx").onclick = close; v.querySelector(".stap.r").onclick = next; v.querySelector(".stap.l").onclick = prev;
    document.addEventListener("keydown", function(e){ if (!v.classList.contains("open")) return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); });

    var intro = document.querySelector(".intro");
    if (intro) {
      var st = document.createElement("div"); st.className = "bjgstats notr";
      st.innerHTML = '<div><b data-to="90">0</b><span>' + W.projects + '</span></div><div><b data-to="58">0</b><span>' + W.products + '</span></div><div><b data-to="10">0</b><span>' + W.divisions + '</span></div>';
      var pi = intro.querySelector(".ipi"); intro.insertBefore(st, pi || null);
    }
  }
  function counters(){
    var els = document.querySelectorAll(".bjgstats b[data-to], .stats b");
    if (!els.length) return;
    function run(b){
      var raw = b.getAttribute("data-to") || b.textContent, m = raw.match(/(\d+)(.*)/); if (!m) return;
      var to = +m[1], suf = m[2] || "", t0 = null;
      if (reduce) { b.textContent = to + suf; return; }
      function step(t){ if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3); b.textContent = Math.round(to * e) + suf; if (p < 1) requestAnimationFrame(step); }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }); }, { threshold: .4 });
    els.forEach(function(b){ if (!b.getAttribute("data-to")) { b.setAttribute("data-to", b.textContent.trim()); b.textContent = "0"; } io.observe(b); });
  }
  function go(){ skAll(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
/* gold logos: metallic gold like the big BJG logo + shine sweep */
(function(){
  function run(){
    var logos = document.querySelectorAll("svg.dlogo");
    if (!logos.length || document.getElementById("bjgGold")) return;
    var NS = "http://www.w3.org/2000/svg";
    var defs = document.createElementNS(NS, "svg");
    defs.setAttribute("width", "0"); defs.setAttribute("height", "0"); defs.setAttribute("aria-hidden", "true");
    defs.style.position = "absolute";
    var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    defs.innerHTML =
      '<defs>' +
      '<linearGradient id="bjgGold" gradientUnits="userSpaceOnUse" x1="60" y1="30" x2="140" y2="170">' +
        '<stop offset="0" stop-color="#fff3c4"/><stop offset=".28" stop-color="#f3d27a"/><stop offset=".5" stop-color="#d9aa4c"/>' +
        '<stop offset=".68" stop-color="#f6df98"/><stop offset="1" stop-color="#b07e2c"/></linearGradient>' +
      '<radialGradient id="bjgGreen" gradientUnits="userSpaceOnUse" cx="100" cy="80" r="110">' +
        '<stop offset="0" stop-color="#1f5038"/><stop offset=".6" stop-color="#12301f"/><stop offset="1" stop-color="#081a11"/></radialGradient>' +
      '<linearGradient id="bjgSweep" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="200" y2="200">' +
        '<stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff6d6" stop-opacity=".55"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/>' +
        (calm ? '' : '<animateTransform attributeName="gradientTransform" type="translate" values="-260 -260;-260 -260;260 260" keyTimes="0;.55;1" dur="4.5s" repeatCount="indefinite"/>') +
      '</linearGradient>' +
      '<clipPath id="bjgDisc" clipPathUnits="userSpaceOnUse"><circle cx="100" cy="100" r="97"/></clipPath>' +
      '</defs>';
    document.body.insertBefore(defs, document.body.firstChild);
    logos.forEach(function(s){
      if (calm || s.querySelector(".bjgsw")) return;
      var c = document.createElementNS(NS, "rect");
      c.setAttribute("class", "bjgsw"); c.setAttribute("width", "200"); c.setAttribute("height", "200");
      c.setAttribute("fill", "url(#bjgSweep)"); c.setAttribute("clip-path", "url(#bjgDisc)");
      s.appendChild(c);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();

/* dyn 7: gold confetti when a payment or an order is done (window.bjgConfetti) */
(function(){
  window.bjgConfetti = function(){
    try { navigator.vibrate && navigator.vibrate([30, 40, 30, 40, 80]); } catch (e) {}
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cv = document.createElement("canvas"), dpr = Math.min(window.devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
    cv.className = "bjgconf"; cv.width = W * dpr; cv.height = H * dpr; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var g = cv.getContext("2d"); g.scale(dpr, dpr);
    var C = ["#fff3c4", "#f3d27a", "#e0b44a", "#c9953c", "#b07e2c", "#ffffff", "#2f7d55"], P = [];
    function burst(x, dir){
      for (var i = 0; i < 70; i++) {
        var a = (-90 + dir * (15 + Math.random() * 40)) * Math.PI / 180, v = 9 + Math.random() * 9;
        P.push({ x: x, y: H + 10, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 1.35, r: Math.random() * 6.28, vr: (Math.random() - .5) * .35,
          w: 6 + Math.random() * 7, h: 4 + Math.random() * 5, c: C[i % C.length], s: Math.random() < .25 ? "o" : Math.random() < .12 ? "p" : "r", f: Math.random() * 6.28 });
      }
    }
    burst(0, 1); burst(W, -1);
    setTimeout(function(){ burst(W * .5, Math.random() < .5 ? 1 : -1); }, 260);
    var t0 = performance.now();
    (function step(t){
      var k = t - t0; g.clearRect(0, 0, W, H);
      P.forEach(function(p){
        p.vy += .32; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.f += .15;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = k > 2600 ? Math.max(0, 1 - (k - 2600) / 700) : 1;
        g.fillStyle = p.c; g.shadowColor = "rgba(224,180,74,.7)"; g.shadowBlur = 6;
        if (p.s === "o") { g.beginPath(); g.arc(0, 0, p.h / 1.6, 0, 6.28); g.fill(); }
        else if (p.s === "p") { g.font = "700 " + (p.w + 8) + "px Georgia,serif"; g.fillText("π", -p.w / 2, p.h / 2); }
        else g.fillRect(-p.w / 2, -p.h / 2 * Math.abs(Math.cos(p.f)), p.w, p.h * Math.abs(Math.cos(p.f)) + .5);
        g.restore();
      });
      if (k < 3300) requestAnimationFrame(step); else cv.remove();
    })(t0);
  };
})();

/* dyn 3: parallax (hero photos move slower than the page, division covers and trip photos move a little inside their frame) */
(function(){
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var ticking = false, heroes = [], covers = [], trips = [];
  function collect(){
    heroes = [].map.call(document.querySelectorAll("header.hero,header.phero"), function(h){
      return { h: h, bg: h.querySelector(".hslides,.pslides") || null, amb: h.classList.contains("amb"), fg: h.querySelector(".hin,.pin") };
    });
    covers = [].slice.call(document.querySelectorAll(".divs .card.cov"));
    trips = [].slice.call(document.querySelectorAll(".tstrip"));
  }
  function frame(){
    ticking = false;
    var y = window.scrollY || 0, vh = innerHeight;
    heroes.forEach(function(o){
      var hh = o.h.offsetHeight || 1, k = Math.min(y, hh);
      if (o.bg) o.bg.style.transform = "translate3d(0," + (k * .4).toFixed(1) + "px,0)";
      else if (o.amb) o.h.style.backgroundPosition = "50% " + (k * .3).toFixed(1) + "px";
      if (o.fg) { o.fg.style.transform = "translate3d(0," + (-k * .12).toFixed(1) + "px,0)"; o.fg.style.opacity = Math.max(0, 1 - k / (hh * .85)).toFixed(3); }
    });
    covers.forEach(function(c){
      var r = c.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh + 50) return;
      var p = (r.top + r.height / 2 - vh / 2) / vh; c.style.setProperty("--py", (p * -16).toFixed(1) + "px");
    });
    trips.forEach(function(t){
      var r = t.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh + 50) return;
      var p = (r.top + r.height / 2 - vh / 2) / vh; t.style.setProperty("--ty", (p * -18).toFixed(1) + "px");
    });
  }
  function on(){ if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  function start(){ collect(); frame(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on); }
  if (document.readyState === "complete") start(); else window.addEventListener("load", start);
})();

/* dyn 4: on phones, pop-up windows become bottom sheets: they slide up, and a swipe down closes them */
(function(){
  var SEL = "dialog.dlg,dialog.bjgbd";
  var mq = window.matchMedia ? matchMedia("(max-width: 700px)") : { matches: false };
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function isSheet(d){ return mq.matches && d && d.matches && d.matches(SEL); }
  try {
    var close0 = HTMLDialogElement.prototype.close;
    HTMLDialogElement.prototype.close = function(){
      var d = this, args = arguments;
      if (!isSheet(d) || calm || !d.open || d.__closing) return close0.apply(d, args);
      d.__closing = true; if (d.style.transform) d.style.transform = "translateY(100%)"; else d.classList.add("sheetout");
      setTimeout(function(){ d.classList.remove("sheetout"); d.style.transform = ""; d.__closing = false; close0.apply(d, args); }, 230);
    };
  } catch (e) {}
  var drag = null;
  document.addEventListener("touchstart", function(e){
    var d = e.target.closest && e.target.closest(SEL);
    if (!isSheet(d) || !d.open || d.scrollTop > 0 || e.target.closest("input,select,textarea,.tstrip,.pgal")) return;
    drag = { d: d, y0: e.touches[0].clientY, y: 0, t0: Date.now(), on: false };
  }, { passive: true });
  document.addEventListener("touchmove", function(e){
    if (!drag) return;
    var dy = e.touches[0].clientY - drag.y0;
    if (!drag.on) { if (dy > 8 && drag.d.scrollTop <= 0) { drag.on = true; drag.d.classList.add("sheetdrag"); } else if (dy < -4) { drag = null; return; } else return; }
    drag.y = Math.max(0, dy - 8); drag.d.style.transform = "translateY(" + drag.y + "px)";
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  document.addEventListener("touchend", function(){
    if (!drag) return;
    var g = drag; drag = null; if (!g.on) return;
    g.d.classList.remove("sheetdrag");
    var fast = g.y / Math.max(1, Date.now() - g.t0) > .5;
    if (g.y > 110 || (fast && g.y > 40)) { g.d.close(); try { navigator.vibrate && navigator.vibrate(8); } catch (x) {} }
    else g.d.style.transform = "";
  });
})();

/* dyn 6: numbers roll to their new value (cart totals, balance, points, calculator, Pi price) */
(function(){
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var SEL = ".tot b,.bjgc .v,#c-out,#t-cn,#pi-usd,#pi-eur,#pi-tnd,.picard .big";
  var last = {}, RX = /^([^\d-]*?)(-?\d[\d\s]*(?:[.,]\d+)?)(.*)$/;
  function key(el){
    var t = el.closest(".tot");
    if (t) { var s = el.parentNode && el.parentNode.querySelector("small"); return "tot:" + (t.id || "") + ":" + (s ? s.textContent : ""); }
    return el.id || (el.className || el.tagName) + ":" + [].indexOf.call(document.querySelectorAll(SEL), el);
  }
  function parse(s){
    var m = RX.exec(String(s).trim()); if (!m) return null;
    var num = m[2].replace(/\s/g, ""), comma = num.indexOf(",") >= 0 && num.indexOf(".") < 0;
    var v = parseFloat(num.replace(",", ".")); if (isNaN(v)) return null;
    var d = (num.split(/[.,]/)[1] || "").length;
    return { pre: m[1], v: v, d: d, post: m[3], comma: comma };
  }
  function fmt(p, v){ var s = v.toFixed(p.d); if (p.comma) s = s.replace(".", ","); return p.pre + s + p.post; }
  function roll(el, from, to){
    var t0 = performance.now(), dur = 650, id = (el.__rid || 0) + 1;
    el.__rid = id; el.__rolling = true;
    (function step(t){
      if (el.__rid !== id) return;
      if (el.__w != null && el.textContent !== el.__w) { el.__rolling = false; el.__w = null; check(el); return; } // the page wrote a newer value: follow it
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3), v = from + (to.v - from) * e;
      el.__cur = v; el.__w = k < 1 ? fmt(to, v) : fmt(to, to.v); el.textContent = el.__w;
      if (k < 1) requestAnimationFrame(step); else { el.__rolling = false; el.__w = null; }
    })(t0);
  }
  function check(el){
    if (el.__rolling || el.children.length) return;
    var p = parse(el.textContent); if (!p) return;
    var k = key(el), old = el.__cur != null ? el.__cur : last[k]; last[k] = p.v; el.__cur = null;
    if (old != null && old !== p.v && Math.abs(old - p.v) > 1e-12) roll(el, old, p);
  }
  function scan(root){
    if (!root || root.nodeType !== 1) return;
    if (root.matches && root.matches(SEL)) check(root);
    if (root.querySelectorAll) root.querySelectorAll(SEL).forEach(check);
  }
  function start(){
    scan(document.body);
    new MutationObserver(function(ms){
      ms.forEach(function(m){
        var n = m.type === "characterData" ? m.target.parentNode : m.target;
        if (!n || n.nodeType !== 1) return;
        if (n.matches && n.matches(SEL)) check(n); else if (n.closest && n.closest(SEL)) check(n.closest(SEL));
        else m.addedNodes && [].forEach.call(m.addedNodes, scan);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

/* dyn 10: greeting on the home page by time of day, with the name of the person when signed in */
(function(){
  function draw(){
    var intro = document.querySelector(".intro"); if (!intro) return;
    var g = intro.querySelector(".bjghi");
    if (!g) { g = document.createElement("p"); g.className = "bjghi notr"; g.setAttribute("aria-live", "polite"); intro.insertBefore(g, intro.firstChild); }
    var lang = "en"; try { lang = localStorage.getItem("bjg-lang") || (navigator.language || "en").slice(0, 2); } catch (e) {}
    var h = new Date().getHours(), p = h >= 5 && h < 12 ? 0 : h >= 12 && h < 18 ? 1 : h >= 18 && h < 22 ? 2 : 3;
    var W = { en: ["Good morning", "Good afternoon", "Good evening", "Good night"], fr: ["Bonjour", "Bon après-midi", "Bonsoir", "Bonne nuit"], ar: ["صباح الخير", "نهارك سعيد", "مساء الخير", "ليلة سعيدة"] }[lang] || ["Good morning", "Good afternoon", "Good evening", "Good night"];
    var I = ["sun", "cloudsun", "sunset", "moon"].map(function(k){ return '<i class="gic sm">' + window.bjgIcon(k) + "</i>"; });
    var n = ""; try { var u = localStorage.getItem("bjg-tok") && localStorage.getItem("bjg-user"); n = u ? "@" + u : (localStorage.getItem("bjg-guest") && localStorage.getItem("bjg-gname")) || ""; } catch (e) {}
    var txt = W[p] + (n ? ", " + n : "");
    if (g.dataset.t === txt) return; g.dataset.t = txt;
    g.innerHTML = '<span class="ic" aria-hidden="true">' + I[p] + '</span><span class="tx"></span>';
    g.querySelector(".tx").textContent = txt;
    g.classList.remove("on"); void g.offsetWidth; g.classList.add("on");
  }
  function start(){ draw(); window.addEventListener("bjglogin", function(){ setTimeout(draw, 50); }); setInterval(draw, 60000); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

/* dyn 12: pulsing "New" badge on new things, until the person has seen them (or 30 days after they were added).
   To mark something new later, add a line to NEW: page, CSS selector (or text of its title), id, date added. */
(function(){
  var NEW = [
    { p: "explore.html", s: '.trip[data-dir="explore/desert-trip"]', id: "trip-desert", d: "2026-12-04" },
    { p: "index.html", s: '.divs a[href="explore.html"]', id: "trip-desert", d: "2026-12-04" },
    { p: "authentic-taste.html", t: ".prod h2", x: "Zit El Cheikh", id: "zit", d: "2026-12-02" },
    { p: "index.html", s: '.divs a[href="authentic-taste.html"]', id: "zit", d: "2026-12-02" },
    { p: "index.html", s: '.divs a[href="nefzawapay.html"]', id: "nfp", d: "2026-12-03" },
    { p: "index.html", s: 'a[href="vvsion-studio.html"]', id: "vvsion", d: "2026-12-03" }
  ];
  var DAYS = 30, KEY = "bjg-newseen";
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase() || "index.html";
  if (page.indexOf(".") < 0) page += ".html"; // the testnet serves pages without .html
  var lang = "en"; try { lang = localStorage.getItem("bjg-lang") || (navigator.language || "en").slice(0, 2); } catch (e) {}
  var LB = { fr: "Nouveau", ar: "جديد" }[lang] || "New";
  function seen(){ try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  function see(id){ var s = seen(); if (s[id]) return; s[id] = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} document.querySelectorAll('.bjgnew[data-id="' + id + '"]').forEach(function(b){ b.classList.add("bye"); setTimeout(function(){ b.remove(); }, 400); }); }
  function fresh(d){ return (Date.now() - Date.parse(d)) / 864e5 <= DAYS; }
  function badge(el, id){
    if (!el || el.querySelector('.bjgnew[data-id="' + id + '"]')) return;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    var b = document.createElement("span"); b.className = "bjgnew notr"; if (getComputedStyle(el).overflow !== "visible") b.classList.add("inside"); b.dataset.id = id; b.textContent = LB;
    el.appendChild(b);
    el.addEventListener("click", function(){ see(id); });
    return b;
  }
  function own(el, id){ /* on the item's own page: seen after it stays on screen for 3 seconds */
    if (!("IntersectionObserver" in window)) return;
    var t; new IntersectionObserver(function(es){ es.forEach(function(e){ clearTimeout(t); if (e.isIntersecting) t = setTimeout(function(){ see(id); }, 3000); }); }, { threshold: .5 }).observe(el);
  }
  function run(){
    var s = seen();
    NEW.forEach(function(n){
      if (n.p !== page || s[n.id] || !fresh(n.d)) return;
      var el = n.s ? document.querySelector(n.s) : [].filter.call(document.querySelectorAll(n.t), function(h){ return h.textContent.trim() === n.x; }).map(function(h){ return h.closest(".prod,.card,.trip,article,li") || h.parentNode; })[0];
      if (!el) return;
      badge(el, n.id);
      if (!/index\.html$/.test(page)) own(el, n.id);
    });
    /* news: the newest post in the last 30 days is new until news.html is opened */
    if (page === "news.html") {
      var top = document.querySelector("article.post time[datetime]");
      if (top) { var id = "news-" + top.getAttribute("datetime"); document.querySelectorAll('article.post time[datetime="' + top.getAttribute("datetime") + '"]').forEach(function(tm){ if (!s[id] && fresh(top.getAttribute("datetime"))) badge(tm.closest("article"), id); }); setTimeout(function(){ document.querySelectorAll("article.post time[datetime]").forEach(function(tm){ see("news-" + tm.getAttribute("datetime")); }); }, 4000); }
    } else if (page === "index.html") {
      var a = document.querySelector('a[href="news.html"]');
      if (a) fetch("news.html", { cache: "no-store" }).then(function(r){ return r.text(); }).then(function(h){
        var m = /<time datetime="(\d{4}-\d\d-\d\d)"/.exec(h); if (!m) return; var id = "news-" + m[1];
        if (!seen()[id] && fresh(m[1])) { var b = badge(a, id); if (b) b.classList.add("mini"); }
      }).catch(function(){});
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();

/* dyn 15: pull to refresh with the BJG logo turning (touch screens, from the top of the page) */
(function(){
  if (!("ontouchstart" in window)) return;
  var MAX = 120, GO = 80, y0 = null, x0 = 0, d = 0, on = false, busy = false, el = null;
  function ui(){
    if (el) return el;
    el = document.createElement("div"); el.className = "bjgptr"; el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<span class="pr"><img src="bjg-logo-sm-glow.jpg" alt=""></span>';
    document.body.appendChild(el); return el;
  }
  function skip(t){
    if (document.querySelector("dialog[open]")) return true;
    if (t.closest && t.closest("input,textarea,select,[contenteditable],.tstrip,.picard,#tview,.wheelbox")) return true;
    for (var n = t; n && n !== document.body && n.nodeType === 1; n = n.parentNode) {
      if (n.scrollHeight > n.clientHeight + 2 && n.scrollTop > 0 && /(auto|scroll)/.test(getComputedStyle(n).overflowY)) return true;
    }
    return false;
  }
  function set(v){
    var e = ui(), k = Math.min(1, v / GO);
    e.style.transform = "translate(-50%," + (v - 60) + "px)";
    e.style.opacity = String(Math.min(1, v / 40));
    e.querySelector(".pr").style.transform = "rotate(" + (v * 3) + "deg) scale(" + (.6 + .4 * k) + ")";
    e.classList.toggle("ready", v >= GO);
  }
  function reset(){
    if (!el) return;
    el.classList.add("back"); el.style.transform = "translate(-50%,-60px)"; el.style.opacity = "0";
    setTimeout(function(){ if (el) el.classList.remove("back", "ready"); }, 300);
  }
  document.addEventListener("touchstart", function(e){
    if (busy || e.touches.length !== 1 || (window.scrollY || document.documentElement.scrollTop) > 0 || skip(e.target)) { y0 = null; return; }
    y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; d = 0; on = false;
  }, { passive: true });
  document.addEventListener("touchmove", function(e){
    if (y0 == null) return;
    var dy = e.touches[0].clientY - y0, dx = Math.abs(e.touches[0].clientX - x0);
    if (!on) {
      if (dy > 10 && dy > dx * 1.5 && (window.scrollY || 0) <= 0) on = true;
      else if (dy < 0 || dx > 12) { y0 = null; return; }
      else return;
    }
    d = Math.min(MAX, Math.max(0, (dy - 10) * .55));
    if (e.cancelable) e.preventDefault();
    set(d);
  }, { passive: false });
  function end(){
    if (y0 == null) return; y0 = null;
    if (!on) return; on = false;
    if (d >= GO) {
      busy = true; set(GO); el.classList.add("spin");
      try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {}
      setTimeout(function(){ location.reload(); }, 650);
    } else reset();
    d = 0;
  }
  document.addEventListener("touchend", end, { passive: true });
  document.addEventListener("touchcancel", function(){ y0 = null; on = false; reset(); }, { passive: true });
})();

/* product gallery 2026-12-06: tap a product photo -> full screen, swipe between photos, pinch or double tap to zoom, swipe down or X to close */
(function(){var SEL="img.pimg,#pvimg,img[data-gal]";
 function group(img){var all;if(img.id==="pvimg"){all=[].slice.call(document.querySelectorAll(".pcard img")).map(function(i){return{s:i.currentSrc||i.src,a:i.alt}});var me=img.currentSrc||img.src,k=all.findIndex(function(x){return x.s===me});if(k<0){all.unshift({s:me,a:img.alt});k=0}return{L:all,i:k}}
  all=[].slice.call(document.querySelectorAll(img.matches("img.pimg")?"img.pimg":"img[data-gal]"));return{L:all.map(function(i){return{s:i.currentSrc||i.src,a:i.alt}}),i:Math.max(0,all.indexOf(img))}}
 var d,tr,cap,cnt,L=[],cur=0,sc=1,tx=0,ty=0;
 function build(){if(d)return;var st=document.createElement("style");st.textContent=
  ".bjggal{position:fixed;inset:0;width:100%;max-width:none;height:100%;max-height:none;margin:0;padding:0;border:0;background:rgba(4,14,9,.97);color:#f4e1ad;overflow:hidden;touch-action:none}.bjggal::backdrop{background:rgba(0,0,0,.6)}"+
  ".bjggal .gt{display:flex;height:100%;transition:transform .32s cubic-bezier(.3,.7,.3,1)}.bjggal .gs{flex:0 0 100%;display:grid;place-items:center;overflow:hidden}"+
  ".bjggal .gs img{max-width:100%;max-height:82vh;object-fit:contain;transform-origin:center;transition:transform .2s;user-select:none;-webkit-user-drag:none}"+
  ".bjggal .gx{position:absolute;top:calc(14px + env(safe-area-inset-top));right:14px;z-index:3;width:44px;height:44px;border-radius:50%;border:1px solid #e0b44a;background:rgba(12,34,24,.8);color:#f3d27a;font-size:1.5rem;cursor:pointer}"+
  ".bjggal .gc{position:absolute;top:calc(22px + env(safe-area-inset-top));left:16px;z-index:3;font-weight:800;color:#f3d27a;font-variant-numeric:tabular-nums}"+
  ".bjggal .gp{position:absolute;left:0;right:0;bottom:calc(18px + env(safe-area-inset-bottom));z-index:3;text-align:center;padding:0 20px;font-size:.92rem;color:#e3c98a}"+
  ".bjggal .gd{position:absolute;bottom:calc(52px + env(safe-area-inset-bottom));left:0;right:0;display:flex;justify-content:center;gap:6px;z-index:3}.bjggal .gd i{width:7px;height:7px;border-radius:50%;background:rgba(243,210,122,.35)}.bjggal .gd i.on{background:#f3d27a;width:18px;border-radius:4px}"+
  ".bjggal .ga{position:absolute;top:50%;z-index:3;width:44px;height:44px;margin-top:-22px;border-radius:50%;border:1px solid rgba(224,180,74,.6);background:rgba(12,34,24,.7);color:#f3d27a;font-size:1.4rem;cursor:pointer}.bjggal .ga.l{left:10px}.bjggal .ga.r{right:10px}@media (hover:none){.bjggal .ga{display:none}}"+
  "img.pimg,#pvimg,img[data-gal]{cursor:zoom-in}";document.head.appendChild(st);
  d=document.createElement("dialog");d.className="bjggal";d.setAttribute("aria-label","Photos");
  d.innerHTML='<span class="gc notr"></span><button type="button" class="gx" aria-label="Close">×</button><button type="button" class="ga l" aria-label="Previous">‹</button><button type="button" class="ga r" aria-label="Next">›</button><div class="gt"></div><div class="gd"></div><p class="gp"></p>';
  document.body.appendChild(d);tr=d.querySelector(".gt");cap=d.querySelector(".gp");cnt=d.querySelector(".gc");
  d.querySelector(".gx").onclick=close;d.querySelector(".ga.l").onclick=function(){go(cur-1)};d.querySelector(".ga.r").onclick=function(){go(cur+1)};
  d.addEventListener("keydown",function(e){if(e.key==="ArrowRight")go(cur+1);if(e.key==="ArrowLeft")go(cur-1)});d.addEventListener("cancel",function(e){e.preventDefault();close()});
  /* touch: swipe, pinch, pan, double tap */
  var p={},start=null,pinch=0,base=1,lastTap=0;
  function im(){return tr.children[cur]&&tr.children[cur].querySelector("img")}
  function apply(){var i=im();if(i)i.style.transform="translate("+tx+"px,"+ty+"px) scale("+sc+")"}
  d.addEventListener("pointerdown",function(e){if(e.target.closest("button"))return;p[e.pointerId]={x:e.clientX,y:e.clientY};var k=Object.keys(p);
   if(k.length===2){var a=p[k[0]],b=p[k[1]];pinch=Math.hypot(a.x-b.x,a.y-b.y);base=sc;start=null}else{start={x:e.clientX,y:e.clientY,tx:tx,ty:ty,t:Date.now()};tr.style.transition="none"}});
  d.addEventListener("pointermove",function(e){if(!p[e.pointerId])return;p[e.pointerId]={x:e.clientX,y:e.clientY};var k=Object.keys(p);
   if(k.length===2&&pinch){var a=p[k[0]],b=p[k[1]];sc=Math.max(1,Math.min(4,base*Math.hypot(a.x-b.x,a.y-b.y)/pinch));if(sc===1){tx=ty=0}apply();return}
   if(!start)return;var dx=e.clientX-start.x,dy=e.clientY-start.y;
   if(sc>1){tx=start.tx+dx;ty=start.ty+dy;apply()}else if(Math.abs(dx)>Math.abs(dy)){tr.style.transform="translateX(calc("+(-cur*100)+"% + "+dx+"px))"}else if(dy>0){tr.style.transform="translateX("+(-cur*100)+"%) translateY("+dy+"px)";d.style.background="rgba(4,14,9,"+Math.max(.3,.97-dy/500)+")"}});
  function up(e){if(!p[e.pointerId])return;delete p[e.pointerId];if(Object.keys(p).length)return;pinch=0;tr.style.transition="";d.style.background="";
   if(!start)return;var dx=e.clientX-start.x,dy=e.clientY-start.y,t=Date.now()-start.t;start=null;
   if(Math.abs(dx)<10&&Math.abs(dy)<10&&t<300){var now=Date.now();if(now-lastTap<320){sc=sc>1?1:2.5;tx=ty=0;apply();lastTap=0}else lastTap=now;go(cur,true);return}
   if(sc>1)return;if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>60)go(cur+(dx<0?1:-1));else if(dy>110&&Math.abs(dy)>Math.abs(dx))close();else go(cur,true)}
  d.addEventListener("pointerup",up);d.addEventListener("pointercancel",up);
  d.addEventListener("wheel",function(e){e.preventDefault();sc=Math.max(1,Math.min(4,sc*(e.deltaY<0?1.15:.87)));if(sc===1)tx=ty=0;apply()},{passive:false})}
 function go(n,keep){if(n<0||n>=L.length){n=Math.max(0,Math.min(L.length-1,n))}if(n!==cur||!keep){var old=tr.children[cur]&&tr.children[cur].querySelector("img");if(old)old.style.transform="";sc=1;tx=ty=0}cur=n;
  tr.style.transform="translateX("+(-cur*100)+"%)";cnt.textContent=(cur+1)+" / "+L.length;cap.textContent=L[cur].a||"";
  [].forEach.call(d.querySelectorAll(".gd i"),function(x,i){x.classList.toggle("on",i===cur)});d.querySelector(".ga.l").hidden=cur===0;d.querySelector(".ga.r").hidden=cur===L.length-1}
 function open(img){build();var g=group(img);L=g.L;if(!L.length)return;
  tr.innerHTML=L.map(function(x){return'<div class="gs"><img src="'+x.s.replace(/"/g,"&quot;")+'" alt="'+String(x.a||"").replace(/"/g,"&quot;")+'" draggable="false"></div>'}).join("");
  d.querySelector(".gd").innerHTML=L.length>1&&L.length<=15?L.map(function(){return"<i></i>"}).join(""):"";
  tr.style.transition="none";cur=g.i;go(cur);d.showModal();setTimeout(function(){tr.style.transition=""},50);try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}
 function close(){if(d&&d.open)d.close()}
 document.addEventListener("click",function(e){var img=e.target.closest&&e.target.closest(SEL);if(!img||e.target.closest(".bjggal"))return;
  if(img.closest(".pcard"))return; /* beauty cards open their own sheet first */
  e.preventDefault();e.stopPropagation();open(img)},true);
})();

/* soft coin sound 2026-12-06: window.bjgSound("coin"|"win"|"tap"), plays with every confetti and on add to cart; round button next to the theme switch turns it off (localStorage bjg-sound=off) */
(function(){var K="bjg-sound",ctx=null;
 function on(){try{return localStorage.getItem(K)!=="off"}catch(e){return true}}
 function ac(){if(!ctx){var A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ctx=new A()}if(ctx.state==="suspended")ctx.resume();return ctx}
 function tone(c,f,t,d,v,type){var o=c.createOscillator(),g=c.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02)}
 window.bjgSound=function(k){if(!on())return;var c=ac();if(!c)return;var t=c.currentTime+.01;
  if(k==="tap"){tone(c,1320,t,.09,.05,"triangle");return}
  /* coin: two bright bell tones */
  tone(c,1567.98,t,.35,.12);tone(c,3135.96,t,.25,.04);tone(c,2093,t+.09,.5,.12);tone(c,4186,t+.09,.3,.035);
  if(k==="win"){tone(c,2637,t+.2,.6,.09);tone(c,3136,t+.3,.7,.07)}};
 /* every confetti (payment done, session collected, new badge, wheel) gets the sound */
 var wrap=function(){var f=window.bjgConfetti;if(!f||f.__s)return;var g=function(){window.bjgSound("win");return f.apply(this,arguments)};g.__s=1;window.bjgConfetti=g};wrap();setTimeout(wrap,500);
 /* add to cart: a small coin (carts are saved under *-cart keys) */
 try{var si=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){var r=si.apply(this,arguments);if(/-cart$/.test(k)&&this===window.localStorage){try{window.bjgSound("coin")}catch(e){}}return r}}catch(e){}
 /* the switch */
 var IC={on:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
  off:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>'};
 function T(s){return window.bjg&&bjg.t?bjg.t(s):s}
 function draw(b){var o=on();b.innerHTML=o?IC.on:IC.off;b.setAttribute("aria-pressed",o?"true":"false");b.setAttribute("aria-label",T(o?"Sound on":"Sound off"));b.title=T(o?"Sound on":"Sound off");b.style.opacity=o?"":".6"}
 function place(){var th=document.querySelector(".bjgtheme");if(!th)return;var b=document.querySelector(".bjgsnd");
  if(!b){b=document.createElement("button");b.type="button";b.className="bjgtheme bjgsnd";b.addEventListener("click",function(e){e.stopPropagation();try{localStorage.setItem(K,on()?"off":"on")}catch(x){}draw(b);if(on())window.bjgSound("coin")});draw(b)}
  draw(b);if(b.previousSibling!==th)th.parentNode.insertBefore(b,th.nextSibling)}
 var d=window.bjgDock;window.bjgDock=function(){var r=d&&d.apply(this,arguments);place();return r};
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(place,300)});else setTimeout(place,300);
 window.addEventListener("load",function(){setTimeout(place,600)});
})();

/* onboarding 2026-12-06: 3 slides shown once to a new visitor on the home page; slides come from window.BJG_ONB (set in index.html, different on testnet and mainnet) */
(function(){var K="bjg-onb";
 function seen(){try{return!!localStorage.getItem(K)}catch(e){return true}}
 function T(s){return window.bjg&&bjg.t?bjg.t(s):s}
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return"&#"+c.charCodeAt(0)+";"})}
 function show(){var L=window.BJG_ONB;if(!L||!L.length||seen()||document.querySelector(".bjgonb"))return;
  if(document.getElementById("splash")){setTimeout(show,700);return}
  var st=document.createElement("style");st.textContent=
   ".bjgonb{position:fixed;inset:0;z-index:2147482000;display:flex;flex-direction:column;background:radial-gradient(circle at 50% 30%,#1d5a3a,#06170f 75%);color:#f4e1ad;opacity:0;transition:opacity .35s;touch-action:pan-y}.bjgonb.on{opacity:1}"+
   ".bjgonb .og{position:absolute;top:6%;left:50%;width:460px;height:460px;margin-left:-230px;border-radius:50%;background:radial-gradient(circle,rgba(243,210,122,.2),transparent 65%);transform:translateX(var(--gx,0));transition:transform .7s cubic-bezier(.3,.7,.3,1);pointer-events:none}"+
   ".bjgonb .odust{position:absolute;inset:0;overflow:hidden;pointer-events:none}.bjgonb .odust b{position:absolute;bottom:-8px;left:var(--x);width:var(--s);height:var(--s);border-radius:50%;background:#fff1c4;box-shadow:0 0 6px #f3d27a;opacity:0;animation:sprise var(--t) linear var(--d) infinite}"+
   ".bjgonb .ot{position:relative;flex:1;display:flex;transition:transform .45s cubic-bezier(.3,.7,.3,1)}.bjgonb .ot.drag{transition:none}.bjgonb .os{flex:0 0 100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:30px 28px;text-align:center}"+
   ".bjgonb .oi{position:relative;width:170px;height:170px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle,rgba(243,210,122,.25),transparent 70%)}"+
   ".bjgonb .oi::before{content:'';position:absolute;inset:-6px;border-radius:50%;border:1.5px dashed rgba(224,180,74,.5);animation:sprot 7s linear infinite}"+
   ".bjgonb .oi::after{content:'';position:absolute;top:-10px;left:50%;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:#fff1c4;box-shadow:0 0 10px #f3d27a,0 0 22px #e0b44a;transform-origin:4.5px 95px;animation:sprot 4s linear infinite}"+
   ".bjgonb .os .oi,.bjgonb .os h2,.bjgonb .os p{opacity:0}"+
   ".bjgonb .os.cur .oi{animation:onbin .75s cubic-bezier(.2,1.35,.4,1) both,onbf 3s ease-in-out .75s infinite}.bjgonb .os.cur h2{animation:onbup .6s ease .15s both}.bjgonb .os.cur p{animation:onbup .6s ease .3s both}"+
   "@keyframes onbin{from{opacity:0;transform:scale(.4) rotate(-60deg);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}@keyframes onbup{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}"+
   ".bjgonb .oi img{width:132px;height:132px;border-radius:50%;box-shadow:0 0 0 3px #e0b44a,0 0 34px rgba(224,180,74,.6)}@keyframes onbf{50%{transform:translateY(-8px)}}"+
   ".bjgonb h2{margin:6px 0 0;font:700 2rem 'Cormorant Garamond',Georgia,serif;color:#f3d27a}.bjgonb p{margin:0;max-width:340px;font-size:1.02rem;line-height:1.5;color:#e3c98a}"+
   ".bjgonb .ob{padding:0 24px calc(26px + env(safe-area-inset-bottom));display:grid;gap:14px}.bjgonb .od{display:flex;justify-content:center;gap:7px}.bjgonb .od i{width:8px;height:8px;border-radius:4px;background:rgba(243,210,122,.35);transition:all .3s;cursor:pointer}.bjgonb .od i.on{width:24px;background:#f3d27a}"+
   ".bjgonb .on2{display:block;width:100%;padding:15px;border:0;border-radius:16px;font:800 1.05rem 'Source Sans 3',sans-serif;background:linear-gradient(135deg,#f3d27a,#c99a2e);color:#0c2218!important;text-shadow:none!important;cursor:pointer;box-shadow:0 10px 24px rgba(224,180,74,.3)}"+
   ".bjgonb .on2 .lb,.bjgonb .on2 .ar{position:relative;z-index:2}.bjgonb .on2 .ar{display:inline-block;margin-left:8px;animation:onbar 1.2s ease-in-out infinite}html[dir=rtl] .bjgonb .on2 .ar{margin:0 8px 0 0;transform:scaleX(-1);animation-name:onbarr}"+
   ".bjgonb .on2.last{animation:onbp 1.6s ease-in-out infinite} onbar{50%{transform:translateX(5px)}} onbarr{0%,100%{transform:scaleX(-1)}50%{transform:scaleX(-1) translateX(5px)}}"+
   " onbp{0%,100%{box-shadow:0 10px 24px rgba(224,180,74,.3),0 0 0 0 rgba(243,210,122,.55)}50%{box-shadow:0 10px 24px rgba(224,180,74,.3),0 0 0 10px rgba(243,210,122,0)}}"+
   " (prefers-reduced-motion:reduce){.bjgonb *,.bjgonb *::before,.bjgonb *::after{animation:none!important}.bjgonb .os .oi,.bjgonb .os h2,.bjgonb .os p{opacity:1}}"+
   ".bjgonb .osk{position:absolute;top:calc(16px + env(safe-area-inset-top));right:18px;background:none;border:0;color:#e3c98a;font:600 .95rem 'Source Sans 3',sans-serif;cursor:pointer}";
  document.head.appendChild(st);
  var o=document.createElement("div");o.className="bjgonb";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label",T("Welcome"));
  var du="";for(var j=0;j<16;j++)du+='<b style="--x:'+(Math.random()*100).toFixed(1)+'%;--d:'+(Math.random()*4).toFixed(2)+'s;--t:'+(4+Math.random()*4).toFixed(2)+'s;--w:'+((Math.random()-.5)*60).toFixed(0)+'px;--s:'+(2+Math.random()*2.5).toFixed(1)+'px"></b>';
  o.innerHTML='<div class="og"></div><div class="odust">'+du+'</div><button type="button" class="osk">'+esc(T("Skip"))+'</button><div class="ot">'+L.map(function(s){return'<div class="os"><div class="oi"><img src="'+esc(s.img)+'" alt=""></div><h2>'+esc(T(s.t))+'</h2><p>'+esc(T(s.p))+'</p></div>'}).join("")+'</div><div class="ob"><div class="od">'+L.map(function(){return"<i></i>"}).join("")+'</div><button type="button" class="on2"></button></div>';
  document.body.appendChild(o);requestAnimationFrame(function(){o.classList.add("on")});setTimeout(function(){o.classList.add("on")},60);
  var cur=0,tr=o.querySelector(".ot"),btn=o.querySelector(".on2"),rtl=document.documentElement.dir==="rtl";
  function go(n){var was=cur;cur=Math.max(0,Math.min(L.length-1,n));tr.style.transform="translateX("+(rtl?cur*100:-cur*100)+"%)";o.style.setProperty("--gx",((rtl?-1:1)*(cur-(L.length-1)/2)*70)+"px");[].forEach.call(o.querySelectorAll(".os"),function(x,i){if(i===cur&&(was!==cur||!x.classList.contains("cur"))){x.classList.remove("cur");void x.offsetWidth;x.classList.add("cur")}else if(i!==cur)x.classList.remove("cur")});if(was!==cur)try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}[].forEach.call(o.querySelectorAll(".od i"),function(x,i){x.classList.toggle("on",i===cur)});btn.innerHTML='<span class="lb">'+esc(T(cur===L.length-1?"Let's go":"Next"))+'</span>'+'<span class="ar" aria-hidden="true">→</span>';btn.classList.toggle("last",cur===L.length-1);o.querySelector(".osk").hidden=cur===L.length-1}
  function done(){try{localStorage.setItem(K,"1")}catch(e){}o.classList.remove("on");setTimeout(function(){o.remove()},350);try{window.bjgSound&&bjgSound("coin")}catch(e){}}
  [].forEach.call(o.querySelectorAll(".od i"),function(x,i){x.onclick=function(){go(i)}});btn.onclick=function(){if(cur===L.length-1)done();else go(cur+1)};o.querySelector(".osk").onclick=done;
  var sx=null;o.addEventListener("touchstart",function(e){sx=e.touches[0].clientX;tr.classList.add("drag")},{passive:true});o.addEventListener("touchmove",function(e){if(sx==null)return;var dx=e.touches[0].clientX-sx,edge=(cur===0&&dx*(rtl?-1:1)>0)||(cur===L.length-1&&dx*(rtl?-1:1)<0);tr.style.transform="translateX(calc("+(rtl?cur*100:-cur*100)+"% + "+(edge?dx/3:dx)+"px))"},{passive:true});o.addEventListener("touchend",function(e){tr.classList.remove("drag");if(sx==null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)<=50){go(cur);return}if(Math.abs(dx)>50)go(cur+((dx<0)!==rtl?1:-1))},{passive:true});
  go(0)}
 window.addEventListener("load",function(){setTimeout(show,1200)});
})();

/* search 2026-12-06: recent searches as chips, matches in gold in the results */
(function(){var K="bjg-recent";
 function T(s){return window.bjg&&bjg.t?bjg.t(s):s}
 function get(){try{return JSON.parse(localStorage.getItem(K)||"[]")}catch(e){return[]}}
 function put(v){v=String(v||"").trim();if(v.length<2)return;var l=get().filter(function(x){return x.toLowerCase()!==v.toLowerCase()});l.unshift(v);try{localStorage.setItem(K,JSON.stringify(l.slice(0,6)))}catch(e){}}
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return"&#"+c.charCodeAt(0)+";"})}
 function init(){var q=document.getElementById("bjgq"),out=document.getElementById("bjgres");if(!q||!out||q.__rc)return;q.__rc=1;
  var st=document.createElement("style");st.textContent=".bjgrc{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 2px;align-items:center}.bjgrc[hidden]{display:none}.bjgrc small{width:100%;color:var(--mute);font-size:.8rem}"+
   ".bjgrc button{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;border:1px solid rgba(224,180,74,.55);background:rgba(224,180,74,.1);color:var(--ink);font:600 .86rem inherit;cursor:pointer}"+
   ".bjgrc button svg{width:14px;height:14px;fill:none;stroke:var(--gold);stroke-width:2;stroke-linecap:round}.bjgrc .clr{border:0;background:none;color:var(--mute);text-decoration:underline;padding:6px 4px}"+
   ".bjgres mark{background:none;color:var(--gold);font-weight:800}";document.head.appendChild(st);
  var box=document.createElement("div");box.className="bjgrc";q.closest(".bjgsearch").insertAdjacentElement("afterend",box);
  var ic='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>';
  function draw(){var l=get();if(q.value.trim()||!l.length){box.hidden=true;return}box.hidden=false;
   box.innerHTML='<small>'+esc(T("Recent searches"))+'</small>'+l.map(function(x){return'<button type="button" data-q="'+esc(x)+'">'+ic+esc(x)+'</button>'}).join("")+'<button type="button" class="clr">'+esc(T("Clear"))+'</button>'}
  box.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.classList.contains("clr")){try{localStorage.removeItem(K)}catch(x){}draw();return}
   q.value=b.getAttribute("data-q");q.dispatchEvent(new Event("input"));q.focus()});
  /* gold matches: runs after the page fills the list */
  var mo=new MutationObserver(function(){var w=q.value.trim().toLowerCase().split(/\s+/).filter(function(x){return x.length>1});if(!w.length)return;mo.disconnect();
   out.querySelectorAll("b").forEach(function(b){var t=b.textContent,lo=t.toLowerCase(),on=[];for(var i=0;i<t.length;i++)on.push(false);w.forEach(function(x){var p=lo.indexOf(x);while(p>=0){for(var k=p;k<p+x.length;k++)on[k]=true;p=lo.indexOf(x,p+x.length)}});var h="",m=false;for(var j=0;j<t.length;j++){if(on[j]&&!m){h+="<mark>";m=true}if(!on[j]&&m){h+="</mark>";m=false}h+=esc(t[j])}if(m)h+="</mark>";b.innerHTML=h});mo.observe(out,{childList:true})});
  mo.observe(out,{childList:true});
  var tm=null;q.addEventListener("input",function(){draw();clearTimeout(tm);tm=setTimeout(function(){if(out.children.length)put(q.value)},1500)});
  out.addEventListener("click",function(e){if(e.target.closest("a"))put(q.value)});q.addEventListener("focus",draw);draw()}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(init,400)});else setTimeout(init,400);window.addEventListener("load",function(){setTimeout(init,300)});
})();
/* 2026-12-10: back logo (a.back) is alive: no blue Android tap flash, a gold press + spin, then it goes home.
   The blue tap flash is also removed on every link and button of the app. */
(function(){
  var st = document.createElement("style");
  st.textContent = "html{-webkit-tap-highlight-color:transparent}a:focus:not(:focus-visible),button:focus:not(:focus-visible){outline:none}" +
    ".back:focus-visible{outline:2px solid #e0b44a;outline-offset:4px;border-radius:50%}" +
    ".back img{border-radius:50%;transition:transform .22s cubic-bezier(.3,1.6,.5,1),box-shadow .22s}" +
    ".back:hover img{box-shadow:0 0 0 2px rgba(224,180,74,.8),0 0 16px rgba(224,180,74,.55)}" +
    ".back:active img,.back.tap img{transform:scale(.86) rotate(-14deg);box-shadow:0 0 0 3px #e0b44a,0 0 24px rgba(224,180,74,.85)}" +
    ".back.go img{animation:bjgback .32s ease-in forwards}@keyframes bjgback{to{transform:scale(.6) rotate(-200deg);opacity:.2}}" +
    "@media (prefers-reduced-motion:reduce){.back img{transition:none}.back.go img{animation:none}}";
  document.head.appendChild(st);
  document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("a.back"); if (!a) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
    try { navigator.vibrate && navigator.vibrate(10); } catch (x) {}
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault(); a.classList.add("go");
    setTimeout(function(){ location.href = a.href; }, 280);
  });
  window.addEventListener("pageshow", function(){ document.querySelectorAll("a.back.go").forEach(function(a){ a.classList.remove("go"); }); });
})();
