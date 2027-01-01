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
/* כלים להדמיות מ-1.1.2027 */
Object.assign(E,{IGF:'\u2066IGF-1\u2069',lerp:(a,b,p)=>a+(b-a)*p,cl:(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),
 v:h=>`<svg viewBox="0 0 780 600">${h}</svg>`,
 /* חיתוך עגול מתוך האיור של ההיפופיזה */
 pit:(x,y,w)=>`<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="215 300 460 460"><image href="art/anat_pit.webp" width="900" height="900"/></svg>`,
 cross:(x,y,r=26)=>`<path d="M${x-r},${y-r} L${x+r},${y+r} M${x+r},${y-r} L${x-r},${y+r}" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M${x-r},${y-r} L${x+r},${y+r} M${x+r},${y-r} L${x-r},${y+r}" stroke="#a3170c" stroke-width="10" stroke-linecap="round"/>`,
 liver:(x,y,k=1)=>`<g transform="translate(${x},${y}) scale(${k})"><path d="M-105,-30 C-90,-72 20,-74 78,-56 C112,-46 112,-20 84,-8 C50,8 22,16 4,44 C-10,66 -58,72 -84,46 C-106,24 -112,-4 -105,-30Z" fill="#a9573f" stroke="#4d1f12" stroke-width="6"/><path d="M12,-62 C18,-30 12,-4 2,24" fill="none" stroke="#4d1f12" stroke-width="4"/></g>`,
 fat:(x,y,k=1)=>`<g transform="translate(${x},${y}) scale(${k})" fill="#ffe39a" stroke="#8a6510" stroke-width="5">${[[-44,-20,40],[30,-32,44],[-4,34,42],[66,26,32]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}"/>`).join('')}</g>`,
 /* לולאת היפופיזה ותריס. o: tsh,t4 (1 = תקין), size, ab נוגדנים, x חסימה */
 loop(s,o){s.draw(E.v(`<g id="fl"></g>${E.pit(30,170,210)}${s.T(135,420,'היפופיזה',32)}<image href="art/anat_thyroid.webp" x="${620-118*o.size}" y="${285-118*o.size}" width="${236*o.size}" height="${236*o.size}"/>${s.T(620,o.size>1.15?470:440,'בלוטת התריס',32)}
  ${s.T(375,64,'TSH',36)}${s.T(375,104,o.tsh<.12?'כמעט אין':o.tsh<.7?'מעט':o.tsh>1.4?'הרבה':'תקין',30)}${s.T(375,528,'T4',36)}${s.T(375,568,o.t4<.6?'מעט':o.t4>1.4?'הרבה':'תקין',30)}
  ${(o.ab?[[680,128,195],[565,140,160],[735,215,245]]:[]).map(([x,y,a])=>`<g transform="translate(${x},${y}) rotate(${a})" fill="none" stroke-linecap="round"><path d="M0,34 V6 L-20,-20 M0,6 L20,-20" stroke="#fff" stroke-width="20"/><path d="M0,34 V6 L-20,-20 M0,6 L20,-20" stroke="#b91c1c" stroke-width="11"/><circle cx="-20" cy="-20" r="11" fill="#7c3aed" stroke="#fff" stroke-width="3"/></g>`).join('')}${o.ab?s.T(630,66,'נוגדנים',30):''}${o.x||''}`));
  const g=s.$('#fl'),a=E.flow(g,'M250,215 C320,120 430,120 505,215',{c:'#7c3aed',n:8,w:7}),b=E.flow(g,'M540,400 C450,490 320,490 225,385',{c:'#c2410c',n:8,w:7});a.k=E.cl(o.tsh*.5);b.k=E.cl(o.t4*.5);return[a,b];}
});
/* שקופיות מונפשות מהמצגת של אורי, מותאמות לטלפון */
Object.assign(E,{
 /* טקסט בתוך ציור. a: m מרכז, r הקצה הימני ב-x, l הקצה השמאלי ב-x */
 t:(x,y,t,z=27,c='#0f172a',a='m')=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="700" fill="${c}" text-anchor="${{m:'middle',r:'start',l:'end'}[a]}" direction="rtl" class="halo">${t}</text>`,
 /* זרימות בלי קו: [d, כמה, משך בשניות, צבע, רדיוס] */
 flows(s,L){const g=s.$('#fl'),F=L.map(([d,n,t,c,r])=>E.flow(g,d,{c,n,r:r||8,op:0,v:1/t}));s.stop();s.frame(d=>{F.forEach(f=>f.step(d));});},
 /* שלב אחר שלב, עם אפשרות לחזור. L=[[צבע התגובה, טקסט]], draw(i, השלב הקודם) */
 steps(s,L,draw,end){const at=(i,was)=>{s.clear();draw(i,was);s.react(L[i][0],L[i][1]);if(i)s.btn(s.ctl,'לשלב הקודם',()=>at(i-1,i));if(i<L.length-1)s.foot(`ממשיכים (${i+1} מתוך ${L.length})`,()=>at(i+1,i));else end();};at(0);}
});
