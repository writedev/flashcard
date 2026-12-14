/* --- mes flashcards : éditeur de cartes + import --- */
import {$,esc,shut} from "./dom.js";
import {ic} from "./icons.js";
import {EXAMPLE} from "./example.js";
import {checkDeck,parseAny,fmt,cleanCards} from "./deck.js";
import {buildPrompt} from "./prompt.js";
/* app : {deck() → paquet en cours, custom() → paquet personnel ?, setDeck(d,custom,persist)} */
let app;
export function initEditor(a){app=a}
const dlg=$("dlg");
const setStat=(id,t,k)=>{$(id).textContent=t;$(id).className="dl-status "+(k||"")};
async function copyText(text,btn){let ok=false;
 try{await navigator.clipboard.writeText(text);ok=true}catch(e){
  const t=document.createElement("textarea");t.value=text;t.style.cssText="position:fixed;opacity:0";document.body.appendChild(t);t.select();
  try{ok=document.execCommand("copy")}catch(e2){}t.remove()}
 const old=btn.innerHTML;btn.innerHTML=ic(ok?"check":"x")+(ok?"Copié !":"Copie impossible");setTimeout(()=>btn.innerHTML=old,1800);return ok}
/* éditeur */
let draft=[],dirty=false,prevDeck=null;
function rowHtml(c,k){const more=!!(c.category||c.note);
 return '<div class="ed-row" data-i="'+k+'">'
  +'<input class="ed-fr" data-k="fr" value="'+esc(c.fr)+'" placeholder="Français" aria-label="Français, carte '+(k+1)+'" autocomplete="off">'
  +'<input class="ed-en" data-k="en" value="'+esc(c.en)+'" placeholder="Anglais" aria-label="Anglais, carte '+(k+1)+'" autocomplete="off" autocapitalize="off">'
  +'<button class="icon ed-more'+(more?" on":"")+'" aria-label="Catégorie et note" aria-expanded="false">'+ic("dots")+'</button>'
  +'<button class="icon ed-del" aria-label="Supprimer la carte '+(k+1)+'">'+ic("trash")+'</button>'
  +'<div class="ed-extra" hidden><input data-k="category" value="'+esc(c.category||"")+'" placeholder="Catégorie (optionnel)" aria-label="Catégorie"><input data-k="note" value="'+esc(c.note||"")+'" placeholder="Note (optionnel)" aria-label="Note"></div></div>'}
function updCount(){const n=draft.filter(c=>c.fr.trim()||c.en.trim()).length;$("edCount").textContent=n+" carte"+(n>1?"s":"")}
function renderEd(){$("edList").innerHTML=draft.map(rowHtml).join("");updCount()}
function loadDraft(){draft=app.deck().cards.map(c=>({fr:c.fr,en:c.en,category:c.category||"",note:c.note||""}));
 $("edTitle").value=app.deck().title;dirty=false;renderEd()}
function addCard(after){const k=after==null?draft.length:after+1;
 const prev=draft[k-1];draft.splice(k,0,{fr:"",en:"",category:prev?prev.category:"",note:""});dirty=true;renderEd();
 const r=$("edList").children[k];r.scrollIntoView({block:"nearest"});r.querySelector(".ed-fr").focus()}
function setTab(t){const ed=t==="ed";$("tabEd").setAttribute("aria-selected",ed);$("tabImp").setAttribute("aria-selected",!ed);
 $("paneEd").hidden=!ed;$("paneImp").hidden=ed}
function openDlg(){loadDraft();setStat("edStatus","");setStat("impStatus","");setTab("ed");dlg.showModal();$("dlg").querySelector(".dl-in").scrollTop=0}
function closeDlg(){if(dirty&&!confirm("Tu as des modifications non enregistrées. Fermer quand même ?"))return false;dirty=false;shut(dlg);return true}
$("edList").addEventListener("input",e=>{const r=e.target.closest(".ed-row");if(!r)return;
 const c=draft[+r.dataset.i];c[e.target.dataset.k]=e.target.value;dirty=true;r.classList.remove("bad");
 if(e.target.dataset.k==="category"||e.target.dataset.k==="note")r.querySelector(".ed-more").classList.toggle("on",!!(c.category||c.note));
 updCount()});
$("edList").addEventListener("click",e=>{const r=e.target.closest(".ed-row");if(!r)return;const k=+r.dataset.i;
 if(e.target.closest(".ed-del")){draft.splice(k,1);dirty=true;renderEd();const n=$("edList").children[Math.min(k,draft.length-1)];if(n)n.querySelector(".ed-del").focus()}
 else if(e.target.closest(".ed-more")){const x=r.querySelector(".ed-extra"),b=r.querySelector(".ed-more");x.hidden=!x.hidden;b.setAttribute("aria-expanded",!x.hidden);if(!x.hidden)x.querySelector("input").focus()}});
$("edList").addEventListener("keydown",e=>{if(e.key!=="Enter")return;const r=e.target.closest(".ed-row");if(!r)return;e.preventDefault();
 const k=+r.dataset.i;if(e.target.dataset.k==="fr"){r.querySelector(".ed-en").focus();return}
 const n=$("edList").children[k+1];if(n&&!e.shiftKey)n.querySelector(".ed-fr").focus();else addCard(k)});
$("edTitle").addEventListener("input",()=>{dirty=true});
$("edAdd").innerHTML=ic("plus")+"Ajouter une carte";$("edAdd").onclick=()=>addCard();
$("edSave").innerHTML=ic("check")+"Enregistrer";
$("edSave").onclick=()=>{const rows=[...$("edList").children];let first=null,nbad=0;
 draft.forEach((c,k)=>{const f=c.fr.trim(),en=c.en.trim();if(!!f!==!!en){nbad++;rows[k].classList.add("bad");first=first||rows[k]}});
 if(nbad){setStat("edStatus",nbad+" carte"+(nbad>1?"s incomplètes":" incomplète")+" : remplis le français et l'anglais, ou supprime-la.","bad");first.scrollIntoView({block:"center"});first.querySelector(first.querySelector(".ed-fr").value.trim()?".ed-en":".ed-fr").focus();return}
 const cards=draft.filter(c=>c.fr.trim()&&c.en.trim());
 if(!cards.length){setStat("edStatus","Ajoute au moins une carte.","bad");return}
 prevDeck=app.deck();app.setDeck(checkDeck({title:$("edTitle").value.trim()||"Mes flashcards",subtitle:app.deck().subtitle,cards}),true,true);dirty=false;shut(dlg)};
$("edNew").innerHTML=ic("plus")+"Nouveau";$("edNew").onclick=()=>{if((draft.length||dirty)&&!confirm("Commencer un paquet vide ? Le paquet actuel sera remplacé quand tu enregistreras."))return;
 draft=[{fr:"",en:"",category:"",note:""}];$("edTitle").value="";dirty=true;renderEd();$("edTitle").focus()};
$("edCopy").innerHTML=ic("copy")+"Copier (JSON)";$("edCopy").title="Copier le paquet au format JSON pour le partager ou le sauvegarder";
$("edCopy").onclick=e=>copyText(fmt({title:$("edTitle").value.trim()||app.deck().title,subtitle:app.deck().subtitle,cards:cleanCards(draft.filter(c=>c.fr.trim()&&c.en.trim()))}),e.currentTarget);
$("edExample").innerHTML=ic("redo")+"Exemple";$("edExample").title="Revenir au paquet d'exemple";
$("edExample").onclick=()=>{if(app.custom()&&!confirm("Remplacer ton paquet par le paquet d'exemple ?"))return;prevDeck=app.deck();app.setDeck(EXAMPLE,false,true);loadDraft();setStat("edStatus","Paquet d'exemple rechargé.","good")};
$("tabEd").onclick=()=>setTab("ed");$("tabImp").onclick=()=>{setTab("imp");};
/* import */
function doImport(text,mode){let d;try{d=parseAny(text)}catch(e){setStat("impStatus",e.message,"bad");return}
 if(dirty&&!confirm("Tes modifications non enregistrées dans « Mes cartes » seront perdues. Continuer ?"))return;
 prevDeck=app.deck();const n=d.cards.length;
 if(mode==="add"){const base=app.deck().cards.map(c=>({...c}));d=checkDeck({title:app.deck().title,subtitle:app.deck().subtitle,cards:base.concat(d.cards)})}
 else d.title=d.title&&d.title!=="Mes flashcards"?d.title:(app.custom()?app.deck().title:"Mes flashcards");
 app.setDeck(d,true,true);loadDraft();$("impBox").value="";setTab("ed");
 setStat("edStatus",n+" carte"+(n>1?"s":"")+(mode==="add"?" ajoutée"+(n>1?"s":""):" importée"+(n>1?"s":"")+", paquet remplacé")+".","good");
 $("edStatus").insertAdjacentHTML("beforeend",' <button class="linkbtn" id="edUndo">Annuler</button>');
 $("edUndo").onclick=()=>{app.setDeck(prevDeck,prevDeck!==EXAMPLE,true);loadDraft();setStat("edStatus","Import annulé.","good")}}
$("impReplace").innerHTML=ic("check")+"Remplacer le paquet";$("impReplace").onclick=()=>doImport($("impBox").value,"replace");
$("impAdd").innerHTML=ic("plus")+"Ajouter au paquet";$("impAdd").onclick=()=>doImport($("impBox").value,"add");
$("pasteJson").innerHTML=ic("paste")+"Coller";
$("pasteJson").onclick=async()=>{let t="";try{t=await navigator.clipboard.readText()}catch(e){}
 if(!t.trim()){$("impBox").focus();setStat("impStatus","Le navigateur bloque la lecture du presse-papiers : colle dans le champ (Ctrl+V ou appui long → Coller).","bad");return}
 $("impBox").value=t;try{const n=parseAny(t).cards.length;setStat("impStatus",n+" carte"+(n>1?"s":"")+" prête"+(n>1?"s":"")+" : choisis « Ajouter » ou « Remplacer ».","good")}catch(e){setStat("impStatus",e.message,"bad")}};
$("impBox").addEventListener("input",()=>setStat("impStatus",""));
$("importBtn").innerHTML=ic("upload")+"Importer un fichier (.json ou .txt)";$("importBtn").onclick=()=>$("fileIn").click();
$("fileIn").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
 try{$("impBox").value=await f.text();$("pasteJson").blur();const n=parseAny($("impBox").value).cards.length;setStat("impStatus",n+" carte"+(n>1?"s":"")+" prête"+(n>1?"s":"")+" : choisis « Ajouter » ou « Remplacer ».","good")}catch(err){setStat("impStatus",err.message||"Lecture du fichier impossible.","bad")}};
$("cpPrompt").innerHTML=ic("copy")+"Copier le prompt";$("cpPrompt").onclick=e=>copyText(buildPrompt($("wantCount").value.trim(),$("userContent").value.trim()),e.currentTarget);
$("myDecks").innerHTML=ic("deck")+'<span class="lbl">Mes flashcards</span>';$("myDecks").setAttribute("aria-label","Mes flashcards");$("myDecks").onclick=openDlg;
$("dlgX").innerHTML=ic("x");$("dlgX").onclick=closeDlg;
dlg.addEventListener("click",e=>{if(e.target===dlg)closeDlg()});
dlg.addEventListener("cancel",e=>{e.preventDefault();closeDlg()});
