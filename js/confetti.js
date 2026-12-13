import {$,RM} from "./dom.js";
/* confettis : un seul moment, couleurs du thème */
export function confetti(){if(RM())return;const root=document.documentElement;
 const cv=$("confetti"),x=cv.getContext("2d"),dpr=Math.min(devicePixelRatio||1,2),W=innerWidth,H=innerHeight;
 cv.hidden=false;cv.width=W*dpr;cv.height=H*dpr;x.scale(dpr,dpr);
 const st=getComputedStyle(root),col=["--accent","--ok","--ko","--back","--line"].map(v=>st.getPropertyValue(v).trim()).filter(Boolean);
 const ps=[];for(let k=0;k<170;k++){const left=k%2===0,a=(left?-60:-120)*Math.PI/180+(Math.random()-.5)*.9,v=9+Math.random()*9;
  ps.push({x:left?-10:W+10,y:H*.62,vx:Math.cos(a)*v,vy:Math.sin(a)*v,w:6+Math.random()*6,h:8+Math.random()*8,r:Math.random()*6,vr:(Math.random()-.5)*.35,c:col[k%col.length],f:Math.random()*6})}
 const t0=performance.now();
 (function fr(now){const el=now-t0;x.clearRect(0,0,W,H);
  for(const p of ps){p.vy+=.32;p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.f+=.12;
   x.save();x.globalAlpha=Math.max(0,1-Math.max(0,el-2200)/900);x.translate(p.x,p.y);x.rotate(p.r);x.scale(1,Math.cos(p.f));x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()}
  if(el<3100)requestAnimationFrame(fr);else{x.clearRect(0,0,W,H);cv.hidden=true}})(t0)}
