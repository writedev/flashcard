/* Petits utilitaires partagés : accès au DOM, échappement HTML, préférences. */
export const $=id=>document.getElementById(id);
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* lit (v absent) ou écrit une préférence dans localStorage */
export const pref=(k,v)=>{try{v===undefined?v=localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){}return v};
export const RM=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
export const mix=l=>{const a=l.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
