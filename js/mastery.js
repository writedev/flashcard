/* --- mode maîtrise ---
 Progression sauvegardée par paquet et par carte (localStorage).
 Horloge S.t = nombre de réponses données sur le paquet. Chaque carte : niveau lv, échéance due, erreurs lap.
 Ratée : niveau 0, revient après 2 autres cartes. Trouvée : niveau +1, revient après 2^(niveau+1) cartes (4, 8, 16, 32…).
 Maîtrisée à partir du niveau 3. Les nouvelles cartes reçoivent une échéance au hasard : elles sont mélangées aux révisions. */
const M_GOAL=3,M_FAIL=2,M_MAX=256;
let S={t:0,c:{}},key="";
const cid=c=>c.fr+"␟"+c.en;
/* charge la progression du paquet nommé title */
export function load(title){key="mastery:"+(title||"");
 try{S=JSON.parse(localStorage.getItem(key))}catch(e){S=null}if(!S||typeof S.t!=="number"||!S.c)S={t:0,c:{}}}
function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch(e){}}
function state(c,n){const k=cid(c);return S.c[k]||(S.c[k]={lv:0,due:S.t+Math.floor(Math.random()*n),lap:0})}
/* prochaine carte à réviser parmi P (jamais deux fois de suite la même) */
export function pick(P,cur){const n=P.length;P.forEach(c=>state(c,n));
 const C=n>1&&cur?P.filter(c=>cid(c)!==cid(cur)):P;
 let best=null,bd=Infinity,bl=-1,ties=0;
 for(const c of C){const s=S.c[cid(c)];
  if(s.due<bd||(s.due===bd&&s.lap>bl)){best=c;bd=s.due;bl=s.lap;ties=1}
  else if(s.due===bd&&s.lap===bl&&Math.random()<1/++ties)best=c}
 return best}
export function answer(c,ok){const s=S.c[cid(c)];S.t++;
 if(ok){s.lv++;s.due=S.t+Math.min(2**(s.lv+1),M_MAX)}else{s.lv=0;s.lap++;s.due=S.t+M_FAIL}
 save()}
export const done=P=>P.filter(c=>{const s=S.c[cid(c)];return s&&s.lv>=M_GOAL}).length;
export const pct=P=>Math.floor(done(P)/P.length*100);
export const laps=c=>{const s=S.c[cid(c)];return s?s.lap:0};
/* instantané pour « Annuler » */
export const snapshot=()=>JSON.stringify(S);
export function restore(snap){S=JSON.parse(snap);save()}
export function reset(){try{localStorage.removeItem(key)}catch(e){}S={t:0,c:{}}}
