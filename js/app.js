/* Point d'entrée : session de révision (libre, apprentissage, maîtrise), glisser, clavier. */
import {$,esc,pref,RM,mix,shut} from "./dom.js";
import {ic} from "./icons.js";
import {mascot} from "./mascot.js";
import {confetti} from "./confetti.js";
import {EXAMPLE} from "./example.js";
import {toCards,checkDeck,cleanCards} from "./deck.js";
import {grade,canon} from "./grade.js";
import * as M from "./mastery.js";
import {initTheme} from "./theme.js";
import {initEditor} from "./editor.js";

let all=toCards(EXAMPLE);
let mast=false,mCur=null;
let deckInfo={title:EXAMPLE.title,n:EXAMPLE.cards.length,custom:false},curDeck=EXAMPLE;
function setDeck(d,custom,persist){
 all=toCards(d);curDeck=d;deckInfo={title:d.title,n:d.cards.length,custom};
 $("dsub").textContent=d.title;document.title=d.title+" – El Flashcardo Perfecto";
 if(persist){try{custom?localStorage.setItem("customDeck",JSON.stringify({title:d.title,subtitle:d.subtitle||"",cards:cleanCards(d.cards)})):localStorage.removeItem("customDeck")}catch(e){}}
 cat="";buildCats();start()}
let typing=false,checked=false,lastOK=false,noFuse=false;
function resetAns(){checked=false;const a=$("ans");a.value="";a.readOnly=false;a.className="";$("fb").textContent="";$("fb").className="fb";
 $("ok").innerHTML=ic("check")+"Valider";$("ansRow").hidden=!typing;if(typing)a.focus({preventScroll:true})}
function check(){const raw=$("ans").value;if(!canon(raw))return;
 const g=grade(raw,deck[i].en,noFuse);lastOK=g.ok;checked=true;
 $("ans").className=g.ok?"good":"bad";$("ans").readOnly=true;
 $("fb").className="fb "+(g.ok?"good":"bad");
 $("fb").textContent=!g.ok?"Pas tout à fait : "+deck[i].en:g.n?"Correct ("+g.n+" réponses valides) · toutes : "+deck[i].en:g.typo?"Correct, à une faute près : "+deck[i].en:"Correct !";
 if(!g.ok&&!RM())$("ans").animate([{transform:"none"},{transform:"translateX(-9px)"},{transform:"translateX(7px)"},{transform:"translateX(-4px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:360,easing:"ease-out"});
 card.classList.add("flip");$("ok").innerHTML=ic("right")+"Suivante"}
function proceed(){step(learn||mast?(lastOK?1:-1):-1)}
const mNext=()=>mCur=M.pick(pool(),mCur);
function mHud(){const pc=M.pct(pool());$("bar").style.width=pc+"%";$("count").textContent=pc+" % maîtrisé";$("score").textContent=""}
function mWin(party){scene.style.display="none";$("ansRow").hidden=true;$("fb").textContent="";$("flip").disabled=true;
 $("bar").style.width="100%";$("count").textContent="100 % maîtrisé";$("score").textContent="";
 const P=pool();missed=P.filter(c=>M.laps(c)).sort((a,b)=>M.laps(b)-M.laps(a));
 $("result").classList.add("win");$("rMascot").innerHTML=mascot("joy");
 $("rt").textContent="Liste maîtrisée !";
 $("rp").textContent=P.length+" carte"+(P.length>1?"s":"")+" maîtrisée"+(P.length>1?"s":"")+(cat?" dans «\u00a0"+cat+"\u00a0»":"");
 $("rm").innerHTML='<ul class="miss">'+missed.map(m=>"<li><b>"+esc(m.fr)+"</b><span>"+esc(m.en)+"</span></li>").join("")+"</ul>";
 $("rm").hidden=true;$("showMiss").innerHTML=ic("eye")+missLbl();$("showMiss").style.display=missed.length?"":"none";$("redo").style.display="none";
 $("again").innerHTML=ic("redo")+"Recommencer à zéro";
 document.body.classList.add("done");$("result").hidden=false;$("result").scrollIntoView({block:"nearest"});$("again").focus({preventScroll:true});
 if(party)confetti()}
const missLbl=()=>$("rm").hidden?(mast?"Voir les "+missed.length+" carte"+(missed.length>1?"s":"")+" qui t'ont résisté":"Voir les "+missed.length+" cartes à revoir"):"Masquer la liste";
function mReset(){M.reset();mCur=null;start()}
/* remise à zéro : double confirmation */
const dlgR=$("dlgReset");
function rzStep(n){dlgR.dataset.step=n;const b=$("rzBody");b.style.animation="none";void b.offsetWidth;b.style.animation="";
 $("rzDot2").className=n===2?"on":"";$("rzMascot").innerHTML=mascot(n===2?"scared":"worry");
 if(n===1){
  $("rzT").textContent="Remettre à zéro ?";
  $("rzP").innerHTML="Toute la progression du paquet <b>«\u00a0"+esc(deckInfo.title)+"\u00a0»</b> sera effacée, pas seulement la catégorie affichée.";
  $("rzNo").textContent="Annuler";$("rzYes").textContent="Continuer"}
 else{$("rzT").textContent="Tu es sûr de vouloir tout perdre ?";
  $("rzP").textContent="C'est définitif : chaque carte repart au niveau 0.";
  $("rzNo").textContent="Non, je garde";$("rzYes").textContent="Oui, effacer"}
 $("rzNo").focus()}
$("rzNo").onclick=()=>shut(dlgR);
dlgR.addEventListener("cancel",e=>{e.preventDefault();shut(dlgR)});
$("rzYes").onclick=()=>{if(dlgR.dataset.step==="1")rzStep(2);else{shut(dlgR);mReset()}};
let bumpSc="",hist=[],deck=[],i=0,found=0,missed=[],learn=false,drag=null,busy=false,combo=0,cats=[];
const card=$("card"),scene=$("scene"),stamp=$("stamp"),root=document.documentElement;
let cat="";
const pool=()=>cat?all.filter(c=>c.c===cat):all;
function buildCats(){const cs=cats=[...new Set(all.map(c=>c.c).filter(Boolean))];
 if(!cs.includes(cat))cat="";$("catw").hidden=cs.length<2;
 $("cat").innerHTML='<option value="">Toutes les catégories ('+all.length+')</option>'+cs.map(c=>'<option value="'+esc(c)+'"'+(c===cat?" selected":"")+'>'+esc(c)+' ('+all.filter(x=>x.c===c).length+')</option>').join("")}
function start(list){hist=[];combo=0;if(mast){M.load(curDeck.title);mCur=null;deck=[mNext()]}else deck=mix(list||pool());i=0;found=0;missed=[];$("result").hidden=true;$("result").classList.remove("win");$("again").innerHTML=ic("redo")+"Recommencer";document.body.classList.remove("done");scene.style.display="";$("flip").disabled=false;if(mast&&M.pct(pool())===100){mWin(false);return}show()}
/* texte long : on réduit un peu la taille (jamais en dessous d'un seuil lisible), puis la zone défile dans la carte */
const fade=f=>{const more=f.scrollHeight>f.clientHeight+3;f.classList.toggle("up",more&&f.scrollTop>2);f.classList.toggle("down",more&&f.scrollTop+f.clientHeight<f.scrollHeight-2)};
function fitText(){for(const f of card.querySelectorAll(".fit")){const t=f.firstElementChild;t.style.fontSize="";t.classList.remove("sm");f.classList.remove("scroll");f.scrollTop=0;
 let s=parseFloat(getComputedStyle(t).fontSize);const min=Math.max(20,Math.round(s*.7));
 while(f.scrollHeight>f.clientHeight+3&&s>min){s=Math.max(min,s*.92);t.style.fontSize=s+"px";t.classList.toggle("sm",s<26)}
 f.classList.toggle("scroll",f.scrollHeight>f.clientHeight+3);fade(f)}}
card.addEventListener("scroll",e=>{const f=e.target;if(f.classList&&f.classList.contains("fit"))fade(f)},true);
let fitW=0,fitH=0;new ResizeObserver(([e])=>{const{width:w,height:h}=e.contentRect;if(Math.abs(w-fitW)>1||Math.abs(h-fitH)>1){fitW=w;fitH=h;fitText()}}).observe(scene);
document.fonts&&document.fonts.ready.then(fitText);
function show(){const d=deck[i];card.style.transition="none";card.classList.remove("flip");void card.offsetWidth;card.style.transition="";
 $("fr").textContent=d.fr;$("en").textContent=d.en;$("note").textContent=d.n;$("tagF").textContent=$("tagB").textContent=d.c;$("tagF").dataset.ci=$("tagB").dataset.ci=Math.max(cats.indexOf(d.c),0)%6;updCombo();
 resetAns();fitText();
 $("count").textContent="Carte "+(i+1)+" / "+deck.length;
 $("bar").style.width=((learn?i:i+1)/deck.length*100)+"%";
 $("score").innerHTML=mast?"":learn?'<span class="ko" title="Pas trouvées">'+ic("x")+missed.length+'</span><span class="ok" title="Trouvées">'+ic("check")+found+'</span>':"";
 if(bumpSc){const b=$("score").querySelector("."+bumpSc);if(b)b.classList.add("bump");bumpSc=""}
 $("deck").dataset.left=mast?3:learn?Math.min(deck.length-i,3):Math.min(deck.length,3);
 $("undo").disabled=$("undoF").disabled=!hist.length;
 if(mast)mHud();
 $("shuf").innerHTML=mast?ic("redo")+"Remettre à zéro":ic("shuffle")+"Mélanger";
 const jg=learn||mast,lt=jg?"Pas trouvé":"Précédente",rt=jg?"Trouvé":"Suivante";
 $("bL").innerHTML=ic(jg?"x":"left")+'<span class="lbl">'+lt+'</span>';$("bL").setAttribute("aria-label",lt);$("bL").className=jg?"neg":"";
 $("bR").innerHTML=ic(jg?"check":"right")+'<span class="lbl">'+rt+'</span>';$("bR").setAttribute("aria-label",rt);$("bR").className=jg?"pos":""}
function undo(){if(busy||!hist.length)return;const h=hist.pop();i=h.i;found=h.found;missed=h.missed;combo=h.combo||0;if(h.m){M.restore(h.m);mCur=h.cur;deck=[mCur];i=0;$("result").classList.remove("win");$("again").innerHTML=ic("redo")+"Recommencer"}
 $("result").hidden=true;document.body.classList.remove("done");scene.style.display="";$("flip").disabled=false;reset();show();
 /* la carte revient du côté où elle était partie */
 if(!RM()&&h.dir)scene.animate([{opacity:0,transform:"translateX("+h.dir*Math.min(innerWidth*.6,420)+"px) rotate("+h.dir*14+"deg)"},{opacity:1,transform:"none"}],{duration:340,easing:"cubic-bezier(.16,1,.3,1)"})}
function flip(){card.classList.toggle("flip")}
function reset(){scene.style.transition="none";scene.style.transform="";scene.style.opacity=1;stamp.style.opacity=0;scene.style.removeProperty("--tint")}
/* la carte part dans la direction du geste, à la vitesse du doigt (v en px/ms), puis la suivante monte de la pile */
function step(dir,v){if(busy)return;busy=true;scene.getAnimations().forEach(a=>a.cancel());
 /* verdict aux boutons, au clavier ou après réponse tapée : même tampon qu'au glisser, la carte penche de son côté avant de partir */
 if((learn||mast)&&v===undefined){const R=dir>0;stamp.className="stamp "+(R?"ok":"ko");stamp.textContent=R?"Trouvé":"Pas trouvé";stamp.style.opacity=1;scene.style.setProperty("--tint",R?"var(--ok)":"var(--ko)");
  if(!RM())stamp.animate([{transform:"translateX(-50%) rotate(-4deg) scale(.6)",opacity:0},{transform:"translateX(-50%) rotate(-4deg) scale(1.08)",opacity:1,offset:.6},{transform:"translateX(-50%) rotate(-4deg)",opacity:1}],{duration:200,easing:"ease-out"});
  scene.style.transition="transform 110ms cubic-bezier(.2,.8,.2,1)";if(!RM())scene.style.transform="translateX("+dir*16+"px) rotate("+dir*3+"deg)";
  setTimeout(()=>fly(dir,v),RM()?220:110);return}
 fly(dir,v)}
function fly(dir,v){const sp=Math.max(Math.abs(v||0),1.6),dist=Math.max(innerWidth,700),ms=RM()?120:Math.round(Math.min(Math.max(dist/sp,170),300));
 scene.style.transition="transform "+ms+"ms cubic-bezier(.3,.6,.4,1),opacity "+ms+"ms ease-in";
 scene.style.transform=RM()?"none":"translateX("+dir*dist+"px) rotate("+dir*18+"deg)";scene.style.opacity=0;
 setTimeout(()=>{apply(dir);reset();busy=false;
  if(scene.style.display!=="none")deal()},ms)}
/* la carte suivante monte de la pile */
function deal(){if(!RM())scene.animate([{opacity:.6,transform:"translateY(7px) scale(.955)"},{opacity:1,transform:"none"}],{duration:260,easing:"cubic-bezier(.2,.8,.2,1)"})}
function apply(dir){
 hist.push({i,found,missed:missed.slice(),m:mast?M.snapshot():null,cur:mCur,combo,dir});bumpSc=learn?(dir>0?"ok":"ko"):"";
 if(learn||mast){combo=dir>0?combo+1:0;if(dir>0&&combo>=2){const el=$("combo");el.classList.remove("bump");void el.offsetWidth;el.classList.add("bump")}}
 if(mast){M.answer(mCur,dir>0);if(M.pct(pool())===100){mWin(true);return}deck=[mNext()];i=0}
 else if(learn){if(dir>0)found++;else missed.push(deck[i]);i++;if(i>=deck.length){finish();return}}
 else i=(i+dir+deck.length)%deck.length;
 show()}
function updCombo(){const on=(learn||mast)&&combo>=2;$("combo").classList.toggle("on",on);$("comboN").textContent=on?combo:"";$("combo").setAttribute("aria-label",on?combo+" bonnes réponses d'affilée":"")}
function finish(){scene.style.display="none";$("ansRow").hidden=true;$("fb").textContent="";$("flip").disabled=true;$("bar").style.width="100%";
 $("count").textContent="Terminé";$("score").textContent="";
 const pc=Math.round(found/deck.length*100);
 $("rt").textContent=pc===100?"Parfait, aucune erreur !":pc>=80?"Très bien !":pc>=50?"Bon travail, continue":"Courage, on recommence ?";
 $("rp").textContent=found+" trouvée"+(found>1?"s":"")+" · "+missed.length+" à revoir";
 count($("rs"),pc," %");count($("rn"),found);count($("rk"),missed.length);$("rMascot").innerHTML=mascot(pc===100?"joy":pc>=50?"happy":"meh");
 $("rm").innerHTML='<ul class="miss">'+missed.map(m=>"<li><b>"+esc(m.fr)+"</b><span>"+esc(m.en)+"</span></li>").join("")+"</ul>";
 $("rm").hidden=missed.length>6;
 $("showMiss").innerHTML=ic("eye")+($("rm").hidden?"Voir les "+missed.length+" cartes à revoir":"Masquer la liste");$("redo").innerHTML=ic("redo")+"Refaire les ratées";
 $("showMiss").style.display=$("redo").style.display=missed.length?"":"none";
 document.body.classList.add("done");$("result").hidden=false;$("result").scrollIntoView({block:"nearest"});$("again").focus({preventScroll:true});
 if(pc===100)confetti()}
/* les chiffres de fin montent jusqu'à leur valeur, au rythme de l'arrivée des tuiles */
function count(el,to,suf=""){const tk=el._tk=(el._tk||0)+1;el.textContent=(RM()||!to?to:0)+suf;if(RM()||!to)return;
 const t0=performance.now()+180,d=Math.min(400+to*12,900);
 (function f(now){if(el._tk!==tk)return;const k=Math.min(Math.max((now-t0)/d,0),1);el.textContent=Math.round(to*(1-Math.pow(1-k,3)))+suf;if(k<1)requestAnimationFrame(f)})(t0)}
/* glisser : 1:1 sous le doigt, puis décision à la distance OU à la vitesse */
scene.addEventListener("pointerdown",e=>{if(busy||e.button>0)return;const sb=e.target.closest&&e.target.closest(".fit");if(sb&&e.pointerType==="mouse"&&e.clientX>sb.getBoundingClientRect().left+sb.clientWidth)return;scene.getAnimations().forEach(a=>a.cancel());drag={x:e.clientX,dx:0,t:e.timeStamp,px:e.clientX,v:0};scene.setPointerCapture(e.pointerId);scene.style.transition="none"});
scene.addEventListener("pointermove",e=>{if(!drag)return;const dx=drag.dx=e.clientX-drag.x,dt=e.timeStamp-drag.t;
 if(dt>0){drag.v=.8*((e.clientX-drag.px)/dt)+.2*drag.v;drag.px=e.clientX;drag.t=e.timeStamp}
 scene.style.transform="translateX("+dx+"px) rotate("+dx/28+"deg)";
 if((learn||mast)&&Math.abs(dx)>8){const R=dx>0;stamp.className="stamp "+(R?"ok":"ko");stamp.textContent=R?"Trouvé":"Pas trouvé";
  stamp.style.opacity=Math.min(Math.abs(dx)/110,1);scene.style.setProperty("--tint",R?"var(--ok)":"var(--ko)")}
 else{stamp.style.opacity=0;scene.style.removeProperty("--tint")}});
function release(e){if(!drag)return;const dx=drag.dx,v=e&&e.timeStamp-drag.t>90?0:drag.v;drag=null;
 const fling=Math.abs(v)>.55&&Math.abs(dx)>30&&Math.sign(v)===Math.sign(dx);
 if(Math.abs(dx)>Math.min(110,scene.offsetWidth*.3)||fling)step(dx<0?-1:1,v);
 else{if(Math.abs(dx)<6&&(!e||e.type==="pointerup"))flip();
  scene.style.transition=RM()?"transform .12s":"transform .32s cubic-bezier(.2,1.25,.4,1)";scene.style.transform="";stamp.style.opacity=0;scene.style.removeProperty("--tint")}}
scene.addEventListener("pointerup",release);scene.addEventListener("pointercancel",release);
$("flip").onclick=flip;$("bL").onclick=()=>step(-1);$("bR").onclick=()=>step(1);$("shuf").onclick=()=>{if(mast){rzStep(1);dlgR.showModal();rzStep(1);return}if(learn&&i>0&&!confirm("Mélanger recommence la série : ta progression ("+i+" / "+deck.length+") sera perdue. Continuer ?"))return;start();
 /* on bat les cartes : la carte du dessus part de côté, puis se repose */
 if(!RM())scene.animate([{transform:"none"},{transform:"translateX(-22px) rotate(-5deg)",offset:.3},{transform:"translateX(16px) rotate(4deg)",offset:.65},{transform:"none"}],{duration:420,easing:"cubic-bezier(.3,.7,.4,1)"})};
$("again").onclick=()=>{if(mast&&$("result").classList.contains("win"))mReset();else start()};$("showMiss").onclick=()=>{$("rm").hidden=!$("rm").hidden;$("showMiss").innerHTML=ic("eye")+missLbl()};$("redo").onclick=()=>{start(missed);deal()};
/* modes : libre / apprentissage / maîtrise (contrôle segmenté, exclusifs) */
document.querySelectorAll('input[name="mode"]').forEach(r=>r.onchange=e=>{const m=e.target.value;learn=m==="learn";mast=m==="mast";pref("learn",learn?"1":"0");pref("mast",mast?"1":"0");start();deal()});
$("cat").onchange=e=>{cat=e.target.value;start();deal()};
$("ok").onclick=()=>checked?proceed():check();
$("typing").onchange=e=>{typing=e.target.checked;pref("typing",typing?"1":"0");$("rowFuse").style.display=typing?"flex":"none";resetAns()};
$("noFuse").onchange=e=>{noFuse=e.target.checked;pref("noFuse",noFuse?"1":"0")};
learn=pref("learn")==="1";mast=pref("mast")==="1"&&!learn;$(learn?"learn":mast?"mast":"mFree").checked=true;typing=$("typing").checked=pref("typing")==="1";noFuse=$("noFuse").checked=pref("noFuse")==="1";
if(typing)$("rowFuse").style.display="flex";
if(!document.fullscreenEnabled)$("fs").style.display="none";
$("fs").onclick=()=>{try{(document.fullscreenElement?document.exitFullscreen():root.requestFullscreen()).catch(()=>{})}catch(e){}};
const updFs=()=>{const on=!!document.fullscreenElement;$("fs").innerHTML=ic(on?"min":"max");$("fs").setAttribute("aria-label",on?"Quitter le plein écran":"Plein écran")};
document.addEventListener("fullscreenchange",updFs);updFs();
document.addEventListener("keydown",e=>{if(document.querySelector("dialog[open]"))return;
 if(e.key==="Escape"&&document.body.classList.contains("focus")){setFocus(false);return}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"&&e.target.id!=="ans"){e.preventDefault();undo();return}
 if(!$("result").hidden)return;
 const t=e.target;
 if(t.id==="ans"){if(e.key==="Enter"){e.preventDefault();checked?proceed():check()}return}
 if(t.matches("input:not([type=radio]):not([type=checkbox]),textarea"))return;
 if(![" ","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key))return;
 /* Espace et flèches pilotent la carte. Un bouton choisi au clavier (Tab) les garde ;
    un bouton ou un mode cliqué à la souris ou au doigt ne les capte plus : Espace ne le « reclique » pas. */
 if(t.matches("button,select,input")){if(kbNav){if(e.key===" "||!t.matches("button"))return}else t.blur()}
 e.preventDefault();
 if(e.key==="ArrowUp")card.classList.add("flip");else if(e.key==="ArrowDown")card.classList.remove("flip");
 else if(e.key==="ArrowLeft")step(-1);else if(e.key==="ArrowRight")step(1);else flip()});
/* dernière façon de naviguer : clavier (Tab) ou pointeur */
let kbNav=false;
addEventListener("pointerdown",()=>{kbNav=false},true);
addEventListener("keydown",e=>{if(e.key==="Tab")kbNav=true},true);
/* mode concentration (Échap pour sortir), retenu d'une visite à l'autre */
function setFocus(on){document.body.classList.toggle("focus",on);$("focusBtn").setAttribute("aria-pressed",on);pref("focus",on?"1":"0")}
$("focusBtn").innerHTML=ic("focus")+"Concentration";$("focusBtn").onclick=()=>setFocus(true);
$("focusX").innerHTML=ic("x");$("focusX").onclick=()=>setFocus(false);
$("undoF").innerHTML=ic("undo");$("undoF").onclick=undo;
if(pref("focus")==="1")setFocus(true);
$("flip").innerHTML=ic("flip")+"Retourner";$("shuf").innerHTML=ic("shuffle")+"Mélanger";$("undo").innerHTML=ic("undo")+"Annuler";$("undo").onclick=undo;$("again").innerHTML=ic("redo")+"Recommencer";
$("logo").innerHTML=mascot("happy");
initEditor({deck:()=>curDeck,custom:()=>deckInfo.custom,setDeck});
try{const sv=localStorage.getItem("customDeck");if(sv)setDeck(checkDeck(JSON.parse(sv)),true,false)}catch(e){try{localStorage.removeItem("customDeck")}catch(e2){}}
initTheme();
buildCats();start();
/* hors ligne : service worker (HTTPS ou localhost uniquement) */
if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1"))
 addEventListener("load",()=>{
  navigator.serviceWorker.register("sw.js").then(reg=>{
   /* appli restée ouverte en arrière-plan (iPhone) : on vérifie s'il y a une mise à jour en revenant */
   document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")reg.update().catch(()=>{})})}).catch(()=>{})});
