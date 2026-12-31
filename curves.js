{
const svg=document.getElementById('col');let last=0;
const draw=()=>{const W=svg.clientWidth,H=svg.clientHeight;if(!W||W===last)return;last=W;
const m=W<600,c1=m?.34:.38,c2=m?.6:.66,w=m?.035:.028,S=(t,c)=>1/(1+Math.exp(-(t-c)/w));
const top=24,b=H-2,Y=v=>b-v/1.3*(b-top),l=m?16:Math.max(W*.05,(W-1160)/2);
let A='',B='';for(let x=0;x<=W+4;x+=4){const t=x/W;A+=`L${x} ${Y(S(t,c1)*(1+.3*(1-S(t,c2)))).toFixed(1)}`;B+=`L${x} ${Y(S(t,c2)).toFixed(1)}`}
svg.innerHTML=``
+`<line x1="0" x2="${W}" y1="${Y(1)}" y2="${Y(1)}" stroke="var(--ink)" stroke-width="1" stroke-dasharray="2 7" stroke-linecap="round"/>`
+`<path d="M${A.slice(1)}" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M${B.slice(1)}" fill="none" stroke="var(--hot)" stroke-width="3"/>`};
const ro=new ResizeObserver(draw);ro.observe(svg);draw();}