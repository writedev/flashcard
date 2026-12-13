import {$} from "./dom.js";
import {ic} from "./icons.js";
const root=document.documentElement;
/* thème */
function updThemeColor(){const m=$("themeColor"),c=getComputedStyle(root).getPropertyValue("--bg").trim();if(m&&c)m.setAttribute("content",c)}
/* --- thème : une seule identité, en clair et en sombre (suit le téléphone par défaut) --- */
let activeTheme="auto";try{const t=localStorage.getItem("activeTheme")||localStorage.getItem("theme");activeTheme=t==="light"||t==="dark"?t:"auto"}catch(e){}
const darkMq=matchMedia("(prefers-color-scheme:dark)");
const isDark=()=>activeTheme==="dark"||(activeTheme==="auto"&&darkMq.matches);
function syncThemeUi(){const d=isDark();$("theme").innerHTML=ic(d?"sun":"moon");$("theme").setAttribute("aria-label",d?"Passer en clair":"Passer en sombre");updThemeColor()}
function applyTheme(id,persist){activeTheme=id==="light"||id==="dark"?id:"auto";
 if(activeTheme==="auto")root.removeAttribute("data-theme");else root.setAttribute("data-theme",activeTheme);
 if(persist!==false)try{localStorage.setItem("activeTheme",activeTheme)}catch(e){}
 syncThemeUi()}
/* le bouton bascule ; revenir au réglage du téléphone = « automatique » */
$("theme").onclick=()=>{const want=isDark()?"light":"dark";applyTheme(want===(darkMq.matches?"dark":"light")?"auto":want)};
darkMq.addEventListener("change",()=>{if(activeTheme==="auto")syncThemeUi()});
export function initTheme(){applyTheme(activeTheme,false)}
