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
  function start(){ document.body.appendChild(btn); remap(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  window.addEventListener("load", remap);
  var t; new MutationObserver(function(){ if (!light()) return; clearTimeout(t); t = setTimeout(remap, 250); }).observe(document.documentElement, { childList: true, subtree: true });
})();