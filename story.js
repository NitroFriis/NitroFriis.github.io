/* BEN JEMAA GROUPE 2026-12-24: Omar introduces a division with one sentence, on the first visit only (localStorage bjg-odiv).
   The small coin on the story card (.dso) plays it again. Texts per page: [English, French, Arabic]. */
(function(){
"use strict";
var card=document.querySelector("section.dst[data-div]");if(!card)return;
var KEY="bjg-odiv",D=card.getAttribute("data-div"),SAY={
"authentic-taste":["Welcome to The Authentic Taste! Here you find the dates and the olive oil of our south.","Bienvenue chez The Authentic Taste ! Vous trouvez ici les dattes et l’huile d’olive de notre sud.","مرحبا بك في The Authentic Taste! هنا تجد تمور وزيت زيتون جنوبنا."],
"beauty":["Welcome to Glo Wline Beauty! Take your time and find the scent that is really you.","Bienvenue chez Glo Wline Beauty ! Prenez votre temps et trouvez le parfum qui vous ressemble.","مرحبا بك في Glo Wline Beauty! خذ وقتك واختر العطر الذي يشبهك."],
"rania":["Welcome to Bubli & Co.! Coffee, bubble tea or matcha: what are you in the mood for?","Bienvenue chez Bubli & Co. ! Café, bubble tea ou matcha : de quoi avez-vous envie ?","مرحبا بك في Bubli & Co.! قهوة أو بابل تي أو ماتشا: ماذا تشتهي اليوم؟"],
"design":["Welcome to Ben Jemaa Design! Look at our interiors, then tell us about your project.","Bienvenue chez Ben Jemaa Design ! Regardez nos intérieurs, puis parlez-nous de votre projet.","مرحبا بك في Ben Jemaa Design! شاهد تصاميمنا ثم حدّثنا عن مشروعك."],
"explore":["Welcome to Explore with Friis! Desert or mountains? Choose your trip and let’s go.","Bienvenue chez Explore with Friis ! Désert ou montagne ? Choisissez votre voyage et c’est parti.","مرحبا بك في Explore with Friis! صحراء أو جبال؟ اختر رحلتك وهيا بنا."],
"mig":["Welcome to MiG Gaming Club! Have a look inside the club. Ready to play?","Bienvenue au MiG Gaming Club ! Jetez un œil au club. Prêt à jouer ?","مرحبا بك في MiG Gaming Club! ألقِ نظرة داخل النادي. جاهز للعب؟"],
"nfservices":["Welcome to NFservices! Need something fixed? Start with BricoGB. Taxi and parcels are coming soon.","Bienvenue chez NFservices ! Quelque chose à réparer ? Commencez par BricoGB. Taxi et colis arrivent bientôt.","مرحبا بك في NFservices! شيء يحتاج تصليح؟ ابدأ بـ BricoGB. التاكسي والطرود قريبًا."],
"bricogb":["Welcome to BricoGB! Looking for a worker, or are you one? Both are at home here.","Bienvenue chez BricoGB ! Vous cherchez un artisan, ou vous en êtes un ? Vous êtes au bon endroit.","مرحبا بك في BricoGB! تبحث عن حرفي أو أنت حرفي؟ مكانك هنا."],
"nefzawapay":["Welcome to nefzawAPay! Your cart, the Pi calculator and the shops that accept Pi are here.","Bienvenue chez nefzawAPay ! Votre panier, la calculatrice Pi et les boutiques qui acceptent Pi sont ici.","مرحبا بك في nefzawAPay! سلتك وحاسبة Pi والمحلات التي تقبل Pi كلها هنا."],
"nfacademy":["Welcome to NFAcademy! Start with the Holy Quran, read it or listen to it, at your own pace.","Bienvenue à la NFAcademy ! Commencez par le Saint Coran, à lire ou à écouter, à votre rythme.","مرحبا بك في NFAcademy! ابدأ بالقرآن الكريم، قراءةً أو استماعًا، على مهلك."],
"aes":["Welcome to AES! From installation to maintenance, we take care of your elevator.","Bienvenue chez AES ! De l’installation à l’entretien, nous prenons soin de votre ascenseur.","مرحبا بك في AES! من التركيب إلى الصيانة، نعتني بمصعدك."],
"vvsion-studio":["Meet Vvsion Studio, our first partner. Photography is their craft!","Voici Vvsion Studio, notre premier partenaire. La photographie, c’est leur métier !","تعرّف على Vvsion Studio، أول شريك لنا. التصوير حرفتهم!"]},
WHO=["Omar","Omar","عمر"],SHUT=["Close","Fermer","إغلاق"],box=null,timer=0;
if(!SAY[D])return;
function lang(){var l="";try{l=localStorage.getItem("bjg-lang")||""}catch(e){}l=(l||document.documentElement.lang||"en").slice(0,2);return l==="fr"?1:l==="ar"?2:0}
function seen(){try{return(localStorage.getItem(KEY)||"").split(",")}catch(e){return[D]}}
function mark(){var s=seen();if(s.indexOf(D)<0){s.push(D);try{localStorage.setItem(KEY,s.filter(Boolean).join(","))}catch(e){}}}
function close(){clearTimeout(timer);if(!box)return;var b=box;box=null;b.classList.remove("on");setTimeout(function(){b.remove()},400)}
function say(){close();mark();var l=lang();box=document.createElement("div");box.id="odv";box.setAttribute("role","status");box.className="notr";
 box.innerHTML='<i class="ov" aria-hidden="true"></i><div class="ot"><b></b><p style="margin:0;color:inherit"></p><button type="button" class="ox">×</button></div>';
 box.querySelector("b").textContent=WHO[l];box.querySelector("p").textContent=SAY[D][l];var x=box.querySelector(".ox");x.setAttribute("aria-label",SHUT[l]);x.onclick=close;
 document.body.appendChild(box);var b=box;setTimeout(function(){b.classList.add("on")},40);timer=setTimeout(close,10000)}
var o=card.querySelector(".dso");if(o)o.addEventListener("click",function(){box?close():say()});
function free(){return !document.hidden&&!document.querySelector(".bjgonb,dialog[open]")}
function first(n){if(seen().indexOf(D)>=0||box)return;if(free())say();else if(n<20)setTimeout(function(){first(n+1)},1500)}
setTimeout(function(){first(0)},1800);
})();
