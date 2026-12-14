/* Petits utilitaires partagés : accès au DOM, échappement HTML, préférences. */
export const $=id=>document.getElementById(id);
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* lit (v absent) ou écrit une préférence dans localStorage */
export const pref=(k,v)=>{try{v===undefined?v=localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){}return v};
export const RM=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
export const mix=l=>{const a=l.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
/* ferme un dialogue en l'animant (la feuille redescend sur téléphone, fondu ailleurs), plus vite qu'à l'ouverture */
export function shut(d){if(!d.open||d._shut)return;if(RM()||!d.animate){d.close();return}d._shut=true;
 const phone=matchMedia("(max-width:560px)").matches,o={duration:phone?240:150,easing:"cubic-bezier(.4,0,1,1)",fill:"forwards"};
 const a=d.animate(phone?[{transform:"none"},{transform:"translateY(100%)"}]:[{opacity:1,transform:"none"},{opacity:0,transform:"translateY(10px) scale(.98)"}],o);
 try{d.animate([{opacity:1},{opacity:0}],{...o,pseudoElement:"::backdrop"})}catch(e){}
 a.finished.catch(()=>{}).then(()=>{d.close();d._shut=false;d.getAnimations({subtree:true}).forEach(x=>{if(x.effect&&x.effect.target===d)x.cancel()})})}
