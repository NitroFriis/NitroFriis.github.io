/* BEN JEMAA GROUPE · Omar guide (draft 2026-12-18): Omar shows the app on first visit, text follows the scroll.
   Avatar = omar-coin.png until the 3D picture arrives (swap AV below). Seen flag: localStorage bjg-omar. */
(function(){
  "use strict";
  var AV="omar-coin.png", KEY="bjg-omar";
  var T={
    en:{next:"Next",back:"Back",skip:"Skip",done:"Got it",who:"Omar",steps:[
      ["header.hero","Hello! I'm Omar. Let me show you Ben Jemaa Groupe: many crafts, one app."],
      ["#myspace","This is your space: your orders and your BJ Points, always at hand."],
      ["#divisions","Here are our divisions: drinks at Bubli & Co., dates and oil from The Authentic Taste, interiors by BJ Design, Glo Wline beauty, trips with Explore with Friis, MiG gaming and nefzawAPay. Tap a card to enter."],
      ["#partners","And tomorrow? More shops and services, Omar Coin growing with you, and the app listed on Pi Network. Build it with us!"]]},
    fr:{next:"Suivant",back:"Retour",skip:"Passer",done:"Compris",who:"Omar",steps:[
      ["header.hero","Bonjour ! Moi c'est Omar. Je vous fais visiter Ben Jemaa Groupe : plusieurs métiers, une seule app."],
      ["#myspace","Voici votre espace : vos commandes et vos BJ Points, toujours sous la main."],
      ["#divisions","Voici nos divisions : boissons chez Bubli & Co., dattes et huile avec The Authentic Taste, intérieurs par BJ Design, beauté Glo Wline, voyages avec Explore with Friis, gaming MiG et nefzawAPay. Touchez une carte pour entrer."],
      ["#partners","Et demain ? Plus de boutiques et de services, l'Omar Coin qui grandit avec vous, et l'app listée sur Pi Network. Construisons-la ensemble !"]]},
    ar:{next:"التالي",back:"رجوع",skip:"تخطّي",done:"فهمت",who:"عمر",steps:[
      ["header.hero","مرحبا! أنا عمر. خلّيني نعرّفك ببن جمعة قروب: حرف كثيرة في تطبيق واحد."],
      ["#myspace","هذا فضاؤك: طلباتك ونقاط BJ، دائما بين يديك."],
      ["#divisions","هذه أقسامنا: مشروبات Bubli & Co.، تمور وزيت The Authentic Taste، ديكور BJ Design، جمال Glo Wline، رحلات Explore with Friis، ألعاب MiG و nefzawAPay. اضغط على بطاقة للدخول."],
      ["#partners","وغدا؟ محلات وخدمات أكثر، عملة عمر تكبر معك، والتطبيق في Pi Network. نبنيوه مع بعض!"]]}
  };
  function L(){var l=(localStorage.getItem("bjg-lang")||document.documentElement.lang||"en").slice(0,2);return T[l]?l:"en";}
  var css="#omg{position:fixed;left:12px;right:12px;bottom:calc(128px + env(safe-area-inset-bottom,0px));z-index:2147480000;display:flex;align-items:flex-end;gap:10px;max-width:460px;margin:0 auto;opacity:0;transform:translateY(20px);transition:opacity .4s,transform .4s;pointer-events:none}"+
  "#omg.on{opacity:1;transform:none;pointer-events:auto}"+
  "#omg .oav{position:relative;flex:0 0 76px;height:96px}"+
  "#omg .oav .oc{position:absolute;left:4px;bottom:0;width:68px;height:68px;border-radius:50%;background:url("+AV+") center/cover;transform-origin:50% 100%;transform:perspective(220px) rotateX(70deg);box-shadow:0 0 0 2px #f3d27a,0 0 22px rgba(224,180,74,.8)}"+
  "#omg .oav .ob{position:absolute;left:8px;bottom:20px;width:60px;height:60px;border-radius:50%;background:url("+AV+") center/128%;box-shadow:0 0 0 2px #f3d27a,0 12px 22px rgba(0,0,0,.55),0 0 18px rgba(243,210,122,.55);animation:omgbob 3.2s ease-in-out infinite}"+
  "#omg .oav.talk .ob{animation:omgtalk .5s ease-in-out 3,omgbob 3.2s ease-in-out 1.5s infinite}"+
  "@keyframes omgbob{0%,100%{transform:perspective(300px) rotateY(-12deg) translateY(0)}50%{transform:perspective(300px) rotateY(12deg) translateY(-6px)}}"+
  "@keyframes omgtalk{0%,100%{transform:scale(1)}50%{transform:scale(1.07) translateY(-3px)}}"+
  "#omi{position:fixed;inset:0;z-index:2147480500;display:grid;place-items:center;background:radial-gradient(circle at 50% 55%,rgba(29,77,54,.85),rgba(6,20,13,.95));transition:opacity .45s;cursor:pointer}#omi.out{opacity:0}"+
  "#omi .st{position:relative;width:220px;height:300px}"+
  "#omi .ray{position:absolute;left:50%;bottom:30px;width:360px;height:360px;margin-left:-180px;border-radius:50%;background:radial-gradient(circle,rgba(255,243,201,.75),rgba(243,210,122,.25) 35%,transparent 65%);opacity:0;animation:omiray 1.4s 1.55s ease-out both}"+
  "#omi .oc{position:absolute;left:20px;bottom:20px;width:180px;height:180px;border-radius:50%;background:url("+AV+") center/cover;transform-origin:50% 100%;box-shadow:0 0 44px rgba(224,180,74,.7);animation:omicoin 1.9s cubic-bezier(.3,.7,.3,1) both}"+
  "#omi .ob{position:absolute;left:40px;bottom:40px;width:140px;height:140px;border-radius:50%;background:url("+AV+") center/128%;box-shadow:0 0 0 3px #f3d27a,0 24px 44px rgba(0,0,0,.6),0 0 44px rgba(243,210,122,.65);opacity:0;animation:omibust 1.3s 1.7s cubic-bezier(.2,1.3,.4,1) both}"+
  "#omi .nm{position:absolute;left:0;right:0;top:0;text-align:center;font:italic 700 1.6rem 'Playfair Display',Georgia,serif;color:#f3d27a;opacity:0;animation:omibust2 .6s 2.6s ease both}"+
  "@keyframes omicoin{0%{opacity:0;transform:scale(.2) rotateY(0)}15%{opacity:1}60%{transform:perspective(600px) scale(1) rotateY(720deg)}100%{opacity:1;transform:perspective(600px) scale(1) rotateY(720deg) rotateX(72deg)}}"+
  "@keyframes omibust{0%{opacity:0;transform:translateY(50px) scale(.55);filter:brightness(2.2) blur(5px)}55%{opacity:1;filter:none}100%{opacity:1;transform:translateY(-80px) scale(1)}}"+
  "@keyframes omibust2{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}"+
  "@keyframes omiray{0%{opacity:0;transform:scale(.3)}40%{opacity:1}100%{opacity:.35;transform:scale(1)}}"+
  "#omg .obub{position:relative;flex:1;padding:12px 14px 10px;border-radius:18px 18px 18px 4px;border:1px solid rgba(243,210,122,.55);background:linear-gradient(155deg,#1d4d36,#123524 60%,#0c2519);box-shadow:0 16px 34px rgba(0,0,0,.5);color:#f6efd9;font:500 .92rem/1.4 'Source Sans 3',sans-serif}"+
  "#omg .obub b{display:block;font:italic 700 1.05rem 'Playfair Display',Georgia,serif;color:#f3d27a;margin-bottom:2px}"+
  "#omg .otx{transition:opacity .25s}#omg .otx.fd{opacity:0}"+
  "#omg .orow{display:flex;align-items:center;gap:8px;margin-top:8px}"+
  "#omg .odots{display:flex;gap:4px;margin-right:auto}#omg .odots i{width:6px;height:6px;border-radius:50%;background:rgba(243,210,122,.3)}#omg .odots i.on{background:#f3d27a}"+
  "#omg button{border:0;border-radius:999px;padding:6px 14px;font:700 .8rem 'Source Sans 3',sans-serif;cursor:pointer}"+
  "#omg .opv{background:rgba(243,210,122,.14);color:#f3d27a;border:1px solid rgba(243,210,122,.45)!important}#omg .opv[hidden]{display:none}#omg .odots i{cursor:pointer;padding:0;box-sizing:content-box;border:5px solid transparent;background-clip:content-box!important}#omg .osk{background:none;color:#cdbb86}#omg .onx{background:linear-gradient(140deg,#fff3c9,#f3d27a 45%,#c8952f);color:#0c2218}"+
  "#omgb{position:fixed;left:12px;bottom:calc(128px + env(safe-area-inset-bottom,0px));z-index:190;width:46px;height:46px;border:0;border-radius:50%;background:url("+AV+") center/cover;box-shadow:0 0 0 2px #f3d27a,0 6px 16px rgba(0,0,0,.45);cursor:pointer;display:none}"+
  "#omgb.on{display:block}"+
  "[dir=rtl] #omg .obub{border-radius:18px 18px 4px 18px}[dir=rtl] #omg .odots{margin-right:0;margin-left:auto}[dir=rtl] #omgb{left:auto;right:12px}"+
  "@media (prefers-reduced-motion:reduce){#omg .oav .ob{animation:none}#omg{transition:none}}";
  var box,txt,dots,nx,pv,cur=-1,steps=[],io,t;
  function build(){
    var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);
    var b=document.createElement("button");b.id="omgb";b.type="button";b.setAttribute("aria-label","Omar");b.onclick=function(){if(window.bjgOmar)window.bjgOmar.open(start);else start();};document.body.appendChild(b);
    return b;
  }
  function show(i,scroll){
    if(i<0||i>=steps.length||i===cur)return;cur=i;
    txt.classList.add("fd");
    setTimeout(function(){txt.textContent=steps[i][1];txt.classList.remove("fd");},200);var av=box.querySelector(".oav");av.classList.remove("talk");void av.offsetWidth;av.classList.add("talk");
    [].forEach.call(dots.children,function(d,k){d.className=k===i?"on":"";});
    nx.textContent=i===steps.length-1?t.done:t.next;pv.hidden=i===0;
    if(scroll){var el=document.querySelector(steps[i][0]);if(el)el.scrollIntoView({behavior:"smooth",block:"start"});}
  }
  function close(){
    localStorage.setItem(KEY,"1");
    if(io)io.disconnect();
    if(box){box.classList.remove("on");var b=box;setTimeout(function(){b.remove();},400);box=null;}
    document.getElementById("omgb").classList.add("on");
  }
  /* intro: the coin spins, lies down, and Omar rises out of it */
  function intro(cb){
    if(matchMedia("(prefers-reduced-motion:reduce)").matches){cb();return}
    var o=document.createElement("div");o.id="omi";o.setAttribute("aria-hidden","true");
    o.innerHTML='<div class="st"><span class="nm">'+T[L()].who+'</span><i class="ray"></i><i class="oc"></i><i class="ob"></i></div>';
    document.body.appendChild(o);var gone=0;
    function end(){if(gone)return;gone=1;o.classList.add("out");setTimeout(function(){o.remove()},450);cb();}
    o.onclick=end;setTimeout(end,3600);
  }
  function start(){
    if(box||document.getElementById("omi"))return;
    intro(open);
  }
  function open(){
    if(box)return;
    t=T[L()];cur=-1;
    steps=t.steps.filter(function(s){var e=document.querySelector(s[0]);return e&&!e.hidden&&e.offsetParent!==null;});
    if(!steps.length)return;
    document.getElementById("omgb").classList.remove("on");
    box=document.createElement("div");box.id="omg";box.setAttribute("role","dialog");box.setAttribute("aria-label",t.who);
    box.innerHTML='<div class="oav" role="img" aria-label="'+t.who+'"><i class="oc"></i><i class="ob"></i></div><div class="obub"><b>'+t.who+'</b><span class="otx" aria-live="polite"></span><div class="orow"><span class="odots"></span><button type="button" class="osk">'+t.skip+'</button><button type="button" class="opv">'+t.back+'</button><button type="button" class="onx"></button></div></div>';
    document.body.appendChild(box);
    txt=box.querySelector(".otx");dots=box.querySelector(".odots");nx=box.querySelector(".onx");pv=box.querySelector(".opv");pv.onclick=function(){show(cur-1,true);};
    steps.forEach(function(_,k){var d=document.createElement("i");d.onclick=function(){show(k,true);};dots.appendChild(d);});
    box.querySelector(".osk").onclick=close;
    nx.onclick=function(){if(cur>=steps.length-1)close();else show(cur+1,true);};
    show(0);
    requestAnimationFrame(function(){requestAnimationFrame(function(){box&&box.classList.add("on");});});
    if("IntersectionObserver" in window){
      io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
        for(var i=0;i<steps.length;i++)if(e.target.matches(steps[i][0]))show(i);});},{rootMargin:"-35% 0px -45% 0px"});
      steps.forEach(function(s){io.observe(document.querySelector(s[0]));});
    }
  }
  function init(){
    build();
    if(localStorage.getItem(KEY)){document.getElementById("omgb").classList.add("on");return;}
    /* wait for the splash and the Welcome screens (look.js .bjgonb) to be gone */
    function wait(){var sp=document.getElementById("splash");
      if(document.querySelector(".bjgonb")||(sp&&sp.offsetParent!==null)){setTimeout(wait,700);return}
      setTimeout(start,700);}
    setTimeout(wait,3200);
  }
  if(document.readyState==="complete")init();else window.addEventListener("load",init);
})();
