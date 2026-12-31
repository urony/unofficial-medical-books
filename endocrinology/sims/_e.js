/* ציורים משותפים להדמיות של ספר האנדוקרינולוגיה */
window.E={
 arrow:(x1,y1,x2,y2,c='#18212c',w=8)=>{const a=Math.atan2(y2-y1,x2-x1),h=w*2.4,q=d=>`${x2-h*Math.cos(a-d)},${y2-h*Math.sin(a-d)}`;return `<line x1="${x1}" y1="${y1}" x2="${x2-h*.7*Math.cos(a)}" y2="${y2-h*.7*Math.sin(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${q(.5)} ${q(-.5)}" fill="${c}"/>`;},
 svg:(h,vb='0 0 780 700')=>`<svg viewBox="${vb}">${h}</svg>`,
 el(t,a,host){const n=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in a)n.setAttribute(k,a[k]);host&&host.append(n);return n;},
 /* גרף: x,y טווחים, p=[שמאל,למעלה,ימין,למטה] */
 graph(s,o){const [l,t,r,b]=o.p,X=v=>l+(v-o.x[0])/(o.x[1]-o.x[0])*(r-l),lg=o.log?Math.log10:v=>v,Y=v=>b-(lg(Math.max(o.y[0],Math.min(o.y[1],v)))-lg(o.y[0]))/(lg(o.y[1])-lg(o.y[0]))*(b-t);
  const h=(o.bands||[]).map(([a,z,c])=>`<rect x="${l}" y="${Y(z)}" width="${r-l}" height="${Y(a)-Y(z)}" fill="${c}"/>`).join('')+(o.lines||[]).map(([v,c])=>`<line x1="${l}" x2="${r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${c}" stroke-width="4" stroke-dasharray="12 9"/>`).join('')
   +`<path d="M${l},${t-8} V${b} H${r+6}" fill="none" stroke="#18212c" stroke-width="4"/>`+o.xt.map(v=>`<path d="M${X(v)},${b} v9" stroke="#18212c" stroke-width="4"/><text x="${X(v)}" y="${b+38}" font-size="28" text-anchor="middle">${v}</text>`).join('')+o.yt.map(v=>`<text x="${l-21}" y="${Y(v)+10}" font-size="28" text-anchor="end">${v}</text>`).join('')
   +s.T((l+r)/2,b+76,o.xl,28)+s.T(o.ylx||(l+r)/2,t-24,o.yl,30);return{X,Y,h};},
 pts:(g,f,a,z,n=80)=>[...Array(n+1)].map((_,i)=>{const t=a+(z-a)*i/n;return g.X(t).toFixed(1)+','+g.Y(f(t)).toFixed(1);}).join(' '),
 poly:(p,c,w=9,o='')=>`<polyline points="${p}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${o}/>`,
 at:(L,t)=>{for(let i=1;i<L.length;i++)if(t<=L[i][0]){const [a,x]=L[i-1],[b,y]=L[i],q=(t-a)/(b-a);return x+(y-x)*(1-Math.cos(q*Math.PI))/2;}return L[L.length-1][1];},
 /* נקודות שזורמות לאורך קו */
 flow(host,d,o={}){const p=E.el('path',{d,fill:'none',stroke:o.c||'#7c3aed','stroke-width':o.w||5,'stroke-opacity':o.op??.45,'stroke-linecap':'round'},host),L=p.getTotalLength(),n=o.n||4,C=[...Array(n)].map(()=>E.el('circle',{r:o.r||10,fill:o.c||'#7c3aed',stroke:'#fff','stroke-width':3},host));let t=0;const F={on:true,k:1,path:p,step(dt){t+=dt*(o.v||.45)*F.k;C.forEach((c,i)=>{const q=p.getPointAtLength(((t+i/n)%1)*L);c.setAttribute('cx',q.x);c.setAttribute('cy',q.y);c.style.display=F.on&&F.k>.02&&i<Math.ceil(n*Math.min(1,F.k))?'':'none';});},hide(v){F.on=!v;p.style.display=v?'none':'';}};F.step(0);return F;}
};
