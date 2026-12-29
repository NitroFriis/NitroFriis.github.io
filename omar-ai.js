/* BEN JEMAA GROUPE · Omar AI (2026-12-29): ask Omar a question. The coin of omar.js opens this chat; "Show me the app" starts the tour.
   The answer comes from the worker (POST /omar). Nothing is saved: the talk disappears when the page closes. */
(function(){
  "use strict";
  var API="https://benjemaa-pay-main.kratosfiras.workers.dev"; /* MAINNET: prices in Pi only */
  var T={
    en:{who:"Omar",sub:"AI guide · he can be wrong",hi:"Hello! Ask me about our products, prices or how the app works.",ph:"Write your question",send:"Send",close:"Close",tour:"Show me the app",think:"Omar is writing",err:"No connection. Try again.",many:"That is a lot of questions! Come back in an hour, or write to us in Messages.",contact:"Messages",note:"Never write your 24 words here.",
      q:["How much are 5 kg of dates?","How can I pay?","How do I earn points?"]},
    fr:{who:"Omar",sub:"Guide IA · il peut se tromper",hi:"Bonjour ! Posez-moi vos questions sur nos produits, les prix ou l’app.",ph:"Écrivez votre question",send:"Envoyer",close:"Fermer",tour:"Visiter l’app",think:"Omar écrit",err:"Pas de connexion. Réessayez.",many:"Ça fait beaucoup de questions ! Revenez dans une heure, ou écrivez-nous dans Messages.",contact:"Messages",note:"N’écrivez jamais vos 24 mots ici.",
      q:["Combien coûtent 5 kg de dattes ?","Comment payer ?","Comment gagner des points ?"]},
    ar:{who:"عمر",sub:"دليل بالذكاء الاصطناعي · قد يخطئ",hi:"مرحبا! اسألني على منتوجاتنا، الأسعار ولا كيفاش يخدم التطبيق.",ph:"اكتب سؤالك",send:"إرسال",close:"إغلاق",tour:"عرّفني بالتطبيق",think:"عمر يكتب",err:"ما فماش اتصال. عاود جرّب.",many:"برشا أسئلة! ارجع بعد ساعة، ولا اكتبلنا في الرسائل.",contact:"الرسائل",note:"ما تكتبش الـ24 كلمة متاعك هنا.",
      q:["قداش سوم 5 كيلو دقلة؟","كيفاش نخلص؟","كيفاش نربح نقاط؟"]}
  };
  var P={"authentic-taste.html":"The Authentic Taste","nfservices.html":"NFservices","bricogb.html":"BricoGB","beauty.html":"Glo Wline Beauty","rania.html":"Bubli & Co.","design.html":"BJ Design","quran.html":{en:"Quran",fr:"Coran",ar:"القرآن الكريم"},"mig.html":"MiG","explore.html":"Explore with Friis","account.html":{en:"My account",fr:"Mon compte",ar:"حسابي"}};
  function L(){var l="";try{l=localStorage.getItem("bjg-lang")||""}catch(e){}l=(l||document.documentElement.lang||"en").slice(0,2);return T[l]?l:"en";}
  var css="#omgb::after{content:\"?\";position:absolute;top:-5px;inset-inline-end:-5px;width:20px;height:20px;border-radius:50%;background:#f3d27a;color:#0c2218;font:700 14px/20px 'Source Sans 3',sans-serif;text-align:center;box-shadow:0 0 0 2px #10301f}"+
  "#oma{position:fixed;inset:0;z-index:2147480200;display:flex;align-items:flex-end;justify-content:center;background:rgba(4,14,9,.62);opacity:0;transition:opacity .25s}#oma.on{opacity:1}"+
  "#oma .bx{display:flex;flex-direction:column;width:100%;max-width:520px;height:min(86vh,680px);height:min(86dvh,680px);border-radius:24px 24px 0 0;border:1px solid rgba(243,210,122,.5);border-bottom:0;background:linear-gradient(170deg,#1b4933,#10301f 45%,#0b2216);color:#f6efd9;transform:translateY(24px);transition:transform .25s;overflow:hidden}#oma.on .bx{transform:none}"+
  "#oma .hd{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid rgba(243,210,122,.22)}#oma .av{flex:0 0 46px;height:46px;border-radius:50%;background:url(omar-coin.png) center/cover;box-shadow:0 0 0 2px #f3d27a}"+
  "#oma .hd div{flex:1;min-width:0}#oma .hd b{display:block;font:italic 700 1.2rem/1.2 'Playfair Display',Georgia,serif;color:#f3d27a}#oma .hd small{display:block;font:500 .78rem/1.3 'Source Sans 3',sans-serif;color:#d9cfae}"+
  "#oma button{font-family:'Source Sans 3',sans-serif;cursor:pointer}#oma .x{flex:0 0 44px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(243,210,122,.12);color:#f3d27a;font-size:1.3rem;line-height:1;padding:0}"+
  "#oma .ms{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:16px;display:flex;flex-direction:column;gap:10px}"+
  "#oma .m{max-width:84%;padding:10px 14px;border-radius:18px;font:500 1rem/1.45 'Source Sans 3',sans-serif;overflow-wrap:anywhere;white-space:pre-line}#oma .o{align-self:flex-start;border-end-start-radius:4px;background:rgba(243,210,122,.13);border:1px solid rgba(243,210,122,.28);color:#f6efd9}#oma .u{align-self:flex-end;border-end-end-radius:4px;background:#f3d27a;color:#0c2218}"+
  "#oma .lk{display:flex;flex-wrap:wrap;gap:8px;align-self:flex-start}#oma .lk a,#oma .qs button{display:inline-flex;align-items:center;min-height:40px;padding:0 15px;border-radius:999px;border:1px solid rgba(243,210,122,.6);background:none;color:#f3d27a;font:600 .92rem 'Source Sans 3',sans-serif;text-decoration:none}"+
  "#oma .qs{display:flex;flex-wrap:wrap;gap:8px}#oma .qs .tr{background:rgba(243,210,122,.14)}"+
  "#oma .dt{display:inline-flex;gap:5px;padding:4px 0}#oma .dt i{width:7px;height:7px;border-radius:50%;background:#f3d27a;animation:omadt 1s infinite}#oma .dt i:nth-child(2){animation-delay:.15s}#oma .dt i:nth-child(3){animation-delay:.3s}@keyframes omadt{0%,60%,100%{opacity:.3}30%{opacity:1}}"+
  "#oma form{display:flex;gap:10px;padding:12px 16px 6px;margin:0;border-top:1px solid rgba(243,210,122,.22)}#oma input{flex:1;min-width:0;height:48px;margin:0;padding:0 16px;border-radius:999px;border:1px solid rgba(243,210,122,.45);background:#0b2216;color:#fff;font:500 16px 'Source Sans 3',sans-serif}#oma input::placeholder{color:#b9b08f}#oma input:focus{outline:2px solid #f3d27a;outline-offset:1px}"+
  "#oma .sd{flex:0 0 48px;width:48px;height:48px;padding:0;border:0;border-radius:50%;background:linear-gradient(140deg,#fff3c9,#f3d27a 45%,#c8952f);color:#0c2218;display:grid;place-items:center}#oma .sd:disabled{opacity:.45}[dir=rtl] #oma .sd svg{transform:scaleX(-1)}"+
  "#oma .nt{margin:0;padding:0 16px calc(12px + env(safe-area-inset-bottom,0px));text-align:center;font:500 .78rem/1.3 'Source Sans 3',sans-serif;color:#d9cfae}@media (prefers-reduced-motion:reduce){#oma,#oma .bx{transition:none}#oma .dt i{animation:none}}";
  var box,ms,inp,sd,t,busy=false,prev="",tour,last,styled;
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
  function add(e){ms.appendChild(e);ms.scrollTop=ms.scrollHeight;return e;}
  function links(a){
    var w=el("div","lk");(a||[]).forEach(function(k){
      var c=k.u==="contact.html",n=P[k.u];if(!c&&!n)return;           /* only our own pages */
      var x=el("a","",c?t.contact:(typeof n==="string"?n:n[L()]));x.href=k.u;w.appendChild(x);});
    if(w.children.length)add(w);
  }
  function ask(q){
    q=String(q||"").trim();if(busy||q.length<2)return;
    var qs=box.querySelector(".qs");if(qs)qs.remove();
    busy=true;sd.disabled=true;inp.value="";add(el("div","m u",q));
    var w=el("div","m o");w.setAttribute("aria-label",t.think);w.innerHTML='<span class="dt"><i></i><i></i><i></i></span>';add(w);
    var my=box,ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){ctl&&ctl.abort()},15000);
    fetch(API+"/omar",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({q:q.slice(0,300),prev:prev.slice(0,300),ui:L()}),signal:ctl?ctl.signal:undefined})
      .then(function(r){return r.json().then(function(j){if(r.status===429)return{a:t.many,links:[{u:"contact.html"}]};if(!r.ok||!j.a)throw 0;if(!j.ready)prev=q;return j;});})
      .catch(function(){return{a:t.err,links:[{u:"contact.html"}]};})
      .then(function(j){clearTimeout(tm);busy=false;if(box!==my)return;w.remove();var m=el("div","m o",j.a);m.dir="auto";add(m);links(j.links);sd.disabled=false;});
  }
  function close(){if(!box)return;var b=box;box=null;b.classList.remove("on");document.removeEventListener("keydown",key);document.documentElement.style.overflow="";setTimeout(function(){b.remove()},260);if(last&&last.focus)last.focus();}
  function key(e){
    if(e.key==="Escape")return close();if(e.key!=="Tab"||!box)return;
    var f=[].filter.call(box.querySelectorAll("button,a,input"),function(x){return !x.disabled}),a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
  }
  function open(startTour){
    if(box)return;tour=startTour||tour;t=T[L()];busy=false;prev="";last=document.activeElement;
    box=el("div","notr");box.id="oma";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label",t.who);
    box.innerHTML='<div class="bx"><div class="hd"><span class="av"></span><div><b></b><small></small></div><button type="button" class="x">✕</button></div><div class="ms" aria-live="polite"></div><form><input type="text" maxlength="300" autocomplete="off" enterkeyhint="send"><button class="sd"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form><p class="nt"></p></div>';
    box.querySelector(".hd b").textContent=t.who;box.querySelector("small").textContent=t.sub;box.querySelector(".nt").textContent=t.note;
    var x=box.querySelector(".x");x.setAttribute("aria-label",t.close);x.onclick=close;
    ms=box.querySelector(".ms");inp=box.querySelector("input");inp.placeholder=t.ph;inp.setAttribute("aria-label",t.ph);sd=box.querySelector(".sd");sd.setAttribute("aria-label",t.send);
    box.querySelector("form").onsubmit=function(e){e.preventDefault();ask(inp.value)};
    box.onclick=function(e){if(e.target===box)close()};
    document.body.appendChild(box);document.documentElement.style.overflow="hidden";document.addEventListener("keydown",key);
    add(el("div","m o",t.hi));
    var qs=el("div","qs");t.q.forEach(function(q){var b=el("button","",q);b.type="button";b.onclick=function(){ask(q)};qs.appendChild(b)});
    if(tour){var b=el("button","tr",t.tour);b.type="button";b.onclick=function(){close();tour()};qs.appendChild(b);}
    add(qs);
    var my=box;requestAnimationFrame(function(){requestAnimationFrame(function(){my.classList.add("on")})});x.focus();
  }
  function style(){if(!styled){styled=el("style");styled.textContent=css;document.head.appendChild(styled);}}
  style();
  window.bjgOmar={open:open,ask:ask};
})();
