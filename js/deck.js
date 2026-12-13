/* Paquets : validation, lecture du JSON et du format texte, export. */
export const toCards=d=>d.cards.map(c=>({fr:c.fr,en:c.en,n:c.note||"",c:c.category||""}));
export const fmt=d=>'{\n  "title": '+JSON.stringify(d.title)+',\n  "subtitle": '+JSON.stringify(d.subtitle||"")+',\n  "cards": [\n'+d.cards.map(c=>'    '+JSON.stringify(c)).join(',\n')+'\n  ]\n}';
export const cleanCards=cs=>cs.map(c=>{const o={fr:c.fr,en:c.en};if(c.category)o.category=c.category;if(c.note)o.note=c.note;return o});
export function checkDeck(d){
 const arr=Array.isArray(d)?d:d&&d.cards;
 if(!Array.isArray(arr))throw new Error('Il manque la liste "cards" (un tableau de cartes).');
 if(!arr.length)throw new Error('La liste "cards" est vide.');
 if(arr.length>2000)throw new Error("Trop de cartes (maximum 2000).");
 const errs=[],cards=[],str=v=>typeof v==="string"?v.trim():"";
 arr.forEach((c,k)=>{const n="Carte n°"+(k+1)+" : ";
  if(!c||typeof c!=="object"||Array.isArray(c)){errs.push(n+'ce n\'est pas un objet { "fr": …, "en": … }.');return}
  const fr=str(c.fr),en=str(c.en);
  if(!fr)errs.push(n+'champ "fr" manquant ou vide.');
  if(!en)errs.push(n+'champ "en" manquant ou vide.');
  if(fr&&en)cards.push({fr,en,note:str(c.note),category:str(c.category)})});
 if(errs.length)throw new Error(errs.slice(0,6).join("\n")+(errs.length>6?"\n… et "+(errs.length-6)+" autre(s) erreur(s).":""));
 const obj=Array.isArray(d)?{}:d;
 return{title:str(obj.title)||"Mes flashcards",subtitle:str(obj.subtitle),cards}}
export function parseDeck(text){
 const t=text.trim().replace(/^```[a-z]*\s*/i,"").replace(/\s*```$/,"");
 if(!t)throw new Error("Le champ est vide : colle d'abord le JSON.");
 let d;
 try{d=JSON.parse(t)}catch(e){
  const a=t.search(/[\[{]/),b=Math.max(t.lastIndexOf("}"),t.lastIndexOf("]"));
  const fix=x=>x.replace(/[\u200b-\u200d\ufeff]/g,"").replace(/[\r\n\t]+/g," ").replace(/[“”„]/g,'"').replace(/,\s*([}\]])/g,"$1");
  try{if(a<0||b<a)throw e;const u=t.slice(a,b+1);try{d=JSON.parse(u)}catch(e1){d=JSON.parse(fix(u))}}catch(e2){throw new Error("JSON invalide : "+e.message)}}
 return checkDeck(d)}
/* format texte : « français = anglais », « # Catégorie » */
export function parseLines(text){const cards=[],bad=[];let cat="";
 text.split(/\r?\n/).forEach((l,k)=>{l=l.trim();if(!l)return;
  if(l[0]==="#"){cat=l.replace(/^#+\s*/,"");return}
  const p=l.split(/\s*(?:\t|=|;|→|->|\s[–—-]\s)\s*/);
  if(p.length<2||!p[0]||!p[1]){bad.push(k+1);return}
  cards.push({fr:p[0],en:p[1],note:p.slice(2).join(" ").trim(),category:cat})});
 if(bad.length)throw new Error("Ligne"+(bad.length>1?"s ":" ")+bad.slice(0,8).join(", ")+(bad.length>8?"…":"")+" : sépare le français et l'anglais par « = ».");
 return checkDeck({title:"",cards})}
export function parseAny(text){const t=text.trim();if(!t)throw new Error("Rien à importer : colle d'abord tes cartes.");
 return /^(```|\{|\[)/.test(t)?parseDeck(t):parseLines(t)}
