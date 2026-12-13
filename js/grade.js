/* Correction des réponses tapées, tolérante aux fautes de frappe (Fuse.js chargé globalement). */
const STOP=new Set(["the","x","y","someone","something","somebody","sb","sth","smth"]);
export const canon=t=>{let w=t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").split(" ").filter(x=>x&&!STOP.has(x));
 if(w.length>1&&["to","a","an"].includes(w[0]))w.shift();return w.join("").replace(/z/g,"s")};
function dist(a,b){const m=a.length,n=b.length,d=[];for(let x=0;x<=m;x++)d[x]=[x];for(let y=1;y<=n;y++)d[0][y]=y;
 for(let x=1;x<=m;x++)for(let y=1;y<=n;y++){const c=a[x-1]===b[y-1]?0:1;d[x][y]=Math.min(d[x-1][y]+1,d[x][y-1]+1,d[x-1][y-1]+c);
  if(x>1&&y>1&&a[x-1]===b[y-2]&&a[x-2]===b[y-1])d[x][y]=Math.min(d[x][y],d[x-2][y-2]+1)}return d[m][n]}
export function grade(inp,en,noFuse){
 const T=[...new Set([en,en.replace(/\([^)]*\)/g,""),en.replace(/[()]/g,"")].flatMap(v=>[v,...v.split(/[\/,]/)]).map(canon).filter(Boolean))];
 const fz=(!noFuse&&typeof Fuse!=="undefined")?new Fuse(T.map(t=>({t})),{keys:["t"],includeScore:true,threshold:.25,ignoreLocation:true,distance:100}):null;
 const test=s=>{const c=canon(s);if(!c)return null;if(T.includes(c))return 0;if(noFuse||c.length<=4)return null;
  if(fz){const r=fz.search(c).find(x=>Math.abs(x.item.t.length-c.length)<=2&&dist(c,x.item.t)<=(x.item.t.length<=8?1:2));return r?1:null}
  let best=null;for(const t of T){const d=dist(c,t);if(d<=(t.length<=4?0:t.length<=8?1:2)&&(best===null||d<best))best=d}return best};
 const r=test(inp);if(r!==null)return{ok:true,typo:r>0};
 const parts=inp.split(/[,;\/]/).filter(q=>canon(q));
 if(parts.length>1){const rs=parts.map(test);if(rs.every(x=>x!==null))return{ok:true,typo:rs.some(x=>x>0),n:parts.length}}
 return{ok:false}}
