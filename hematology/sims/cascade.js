/* קרישה בהילוך איטי. המקור: ההנפשה מהמצגת של אורי (coag.js). הותאם לטלפון: מבט קרוב על הפצע, תוויות גדולות ומקרא בפס התחתון. השלב "שני המסלולים" נוסף לספר */
const NS='http://www.w3.org/2000/svg';
const S=(t,a,p,txt)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;if(p)p.appendChild(e);return e;};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)), ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2, lerp=(a,b,t)=>a+(b-a)*t;
function rng(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646;};}
const D=6.0;                       // שניות לשלב
const W=1240,VH=450, CX=620;        // גודל הציור, מרכז הפצע
const TOPO=36,TOPI=100,BOTI=326,BOTO=390;   // דפנות כלי הדם
// ערכי מפתח בסוף כל שלב (0-9)
const K={cons:[0,0,1,1,1,1,1,1,.8,0], flow:[1,1,.45,.4,.38,.34,.34,.34,.7,1], gap:[0,60,60,60,60,60,60,60,60,0], endo:[0,100,100,100,100,100,100,100,100,0],
 puddle:[0,1,1,1,1,1,1,1,1,0], act:[0,0,0,0,1,1,1,1,1,1], gran:[0,0,0,0,1,.35,0,0,0,0], tok:[0,0,0,0,0,0,1,1,0,0], conv:[0,0,0,0,0,0,1,1,1,1],
 fib:[0,0,0,0,0,0,0,1,1,0], trap:[0,0,0,0,0,0,0,0,1,0], pfade:[1,1,1,1,1,1,1,1,1,0], lab0:[1,1,0,0,0,0,0,0,0,0], plasmin:[0,0,0,0,0,0,0,0,0,1], squeeze:[1,1,1,1,1,1,1,1,.92,1]};
const LEAK=[0,7,3,2.4,1.4,.3,0,0,0,0];
function val(k,s,p){const a=K[k];return s<=0?a[0]:lerp(a[s-1],a[s],ease(p));}
const off=(x,c)=>c*34*Math.exp(-Math.pow((x-CX)/250,2));
// משבצות הטסיות ביחס למרכז הפצע (dx, dy; dy חיובי = לתוך הדופן)
const ADH=[[-92,-5],[-76,-6],[92,-5],[76,-6],[-52,12],[52,12],[-52,36],[52,36]];
const AGG=[];[[56,6],[42,6],[28,6],[14,6],[0,6]].forEach(([dy,n])=>{for(let i=0;i<n;i++)AGG.push([-45+i*18,dy]);});
[[-10,7,20],[-24,5,20]].forEach(([dy,n,st])=>{for(let i=0;i<n;i++)AGG.push([-(n-1)*st/2+i*st,dy]);});
const SLOTS=ADH.map(a=>({d:a,st:3})).concat(AGG.map(a=>({d:a,st:5})));
SLOTS.forEach((s,i)=>{const L=SLOTS.filter(o=>o.st===s.st);s.k=L.indexOf(s);s.n=L.length;});
const T0=(x,y,t,z=24,o='')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" direction="rtl" ${o}>${t}</text>`;
const G={},st={leak:[],acc:0,t0:0,last:0,s:0};
const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
function build(svg){
  const defs=S('defs',{},svg);
  const pm=S('pattern',{id:'cmus',width:18,height:12,patternUnits:'userSpaceOnUse'},defs);
  S('rect',{width:18,height:12,fill:'#f3b0a8'},pm);S('path',{d:'M0 6 Q4.5 2 9 6 T18 6',fill:'none',stroke:'#e07a6f','stroke-width':2},pm);
  const mk=S('marker',{id:'carr',viewBox:'0 0 10 10',refX:8,refY:5,markerWidth:6,markerHeight:6,orient:'auto'},defs);S('path',{d:'M0 0L10 5L0 10z',fill:'#1e293b'},mk);
  G.tis=S('rect',{x:0,y:0,width:W,height:VH,fill:'#fbefe3'},svg);
  G.puddle=S('ellipse',{cx:CX,cy:422,rx:170,ry:24,fill:'#b91c1c',opacity:0},svg);
  G.glow=S('ellipse',{cx:CX,cy:400,rx:90,ry:30,fill:'#fb923c',opacity:0},svg);
  G.lumen=S('path',{fill:'#fde2e2'},svg);
  G.leak=S('g',{},svg);
  G.mt=S('path',{fill:`url(#cmus)`,stroke:'#c2410c','stroke-width':1},svg);  // שריר עליון
  G.ct=S('path',{fill:'#f6d86b'},svg); G.et=S('path',{fill:'#fb7185'},svg);
  G.mbL=S('path',{fill:`url(#cmus)`,stroke:'#c2410c','stroke-width':1},svg); G.mbR=S('path',{fill:`url(#cmus)`,stroke:'#c2410c','stroke-width':1},svg);
  G.cbL=S('path',{fill:'#f6d86b'},svg); G.cbR=S('path',{fill:'#f6d86b'},svg);
  G.ebL=S('path',{fill:'#fb7185'},svg); G.ebR=S('path',{fill:'#fb7185'},svg);
  G.vwf=S('g',{opacity:0},svg);
  for(const [dx] of ADH.slice(0,4))S('path',{class:'vw','data-dx':dx,fill:'none',stroke:'#0f766e','stroke-width':3},G.vwf);
  G.plt=S('g',{},svg); G.trap=S('g',{},svg); G.fib=S('g',{},svg); G.gran=S('g',{},svg); G.flow=S('g',{},svg); G.tok=S('g',{},svg); G.pl=S('g',{},svg); G.lab=S('g',{},svg);
  const R=rng(11);
  // תאי דם אדומים וטסיות חופשיות בזרם
  G.rbc=[];for(let i=0;i<44;i++){const g=S('g',{},G.flow);S('ellipse',{rx:15,ry:9,fill:'#dc2626',stroke:'#991b1b','stroke-width':1.5},g);S('ellipse',{rx:7,ry:4,fill:'#b91c1c',opacity:.7},g);
    G.rbc.push({g,x:R()*W,u:.08+R()*.84,ph:R()*6.28});}
  G.fp=[];for(let i=0;i<14;i++){const e=S('ellipse',{rx:7,ry:4.5,fill:'#ddd6fe',stroke:'#6d28d9','stroke-width':1.5},G.flow);G.fp.push({e,x:R()*W,u:.1+R()*.8});}
  // טסיות במשבצות
  G.slots=SLOTS.map((s,i)=>{const p=S('path',{fill:'#c4b5fd',stroke:'#5b21b6','stroke-width':1.6},G.plt);return Object.assign({p,j:R()*6.28,sx:CX+s.d[0]+240+R()*120,su:.25+R()*.5},s);});
  // גרגרים שמשתחררים
  G.gr=[];['#eab308','#ec4899','#16a34a'].forEach((col,ci)=>{for(let i=0;i<12;i++){const c=S('circle',{r:4.5,fill:col},G.gran);G.gr.push({c,slot:i%8,ang:R()*6.28,ph:R()+ci*.33});}});
  // פיברין: קווים מהאמצע החוצה
  G.fl=[];for(let i=0;i<34;i++){const mx=CX-80+R()*160,my=-40+R()*92,a=R()*3.14,L=70+R()*100;const u=S('line',{stroke:'#78350f','stroke-width':6,'stroke-linecap':'round',opacity:.35},G.fib),l=S('line',{stroke:'#fcd34d','stroke-width':3.4,'stroke-linecap':'round'},G.fib);
    G.fl.push({u,l,mx,my,a,L,d:R()*.5});}
  // תאים אדומים שנלכדים
  G.tr=[];for(let i=0;i<10;i++){const g=S('g',{},G.trap);S('ellipse',{rx:13,ry:8,fill:'#dc2626',stroke:'#991b1b','stroke-width':1.5},g);G.tr.push({g,dx:-50+R()*100,dy:-26+R()*70,sx:CX+260+R()*200,su:.3+R()*.4,d:R()*.5,rot:R()*60-30});}
  // פרותרומבין/תרומבין
  G.tk=[[-170,-70],[-105,-118],[-40,-84],[30,-128],[95,-88],[165,-66],[-5,-162]].map(([dx,dy],i)=>{const g=S('g',{},G.tok);
    const a=S('circle',{r:15,fill:'#93c5fd',stroke:'#1d4ed8','stroke-width':2.5},g);const b=S('path',{d:'M0 0 L15 -9 A17.5 17.5 0 1 0 15 9 Z',fill:'#fb923c',stroke:'#9a3412','stroke-width':2.5},g);
    return {g,a,b,dx,dy,d:i/9};});
  G.ca=[];for(let i=0;i<6;i++){const g=S('g',{},G.tok);S('circle',{r:13,fill:'#fff',stroke:'#64748b','stroke-width':2},g);S('text',{y:5,'font-size':13,'font-weight':800,'text-anchor':'middle',fill:'#0f172a',direction:'ltr'},g,'Ca');G.ca.push({g,i});}
  // פלסמין
  G.pm=[];for(let i=0;i<5;i++){const g=S('g',{},G.pl);S('circle',{r:13,fill:'#86efac',stroke:'#15803d','stroke-width':2.5},g);S('text',{y:6,'font-size':16,'text-anchor':'middle'},g,'✂');G.pm.push({g,i});}
  // תוויות
  const T=(x,y,t,o)=>{o=o||{};const e=S('text',{x,y,'font-size':o.fs||24,'font-weight':o.w||800,'text-anchor':o.a||'middle',fill:o.fill||'#0f172a',stroke:'#fff','stroke-width':6,'stroke-linejoin':'round','paint-order':'stroke'},G.lab,t);e.setAttribute('direction',o.ltr?'ltr':'rtl');return e;};
  const ln=(x1,y1,x2,y2)=>S('line',{x1,y1,x2,y2,stroke:'#334155','stroke-width':2},G.lab);
  const grp=(...els)=>{const g=S('g',{opacity:0},G.lab);els.forEach(e=>g.appendChild(e));return g;};
  G.L={};
  /* מותאם לטלפון: התוויות סמוכות לפצע, והמקרא בפס שמתחת לכלי הדם */
  const key=(...L)=>{const g=S('g',{opacity:0},G.lab);S('rect',{x:360,y:454,width:520,height:86,fill:'#fff'},g);L.forEach(([x,y,t,ic])=>{const q=S('g',{transform:`translate(${x} ${y})`},g);ic&&ic(q);g.appendChild(T(x-22,y+8,t,{a:'start',fs:23}));});return g;};
  const blue=q=>S('circle',{r:13,fill:'#93c5fd',stroke:'#1d4ed8','stroke-width':2.5},q),pac=q=>S('path',{d:'M0 0 L13 -8 A15 15 0 1 0 13 8 Z',fill:'#fb923c',stroke:'#9a3412','stroke-width':2.5},q),ca=q=>{S('circle',{r:13,fill:'#fff',stroke:'#64748b','stroke-width':2},q);S('text',{y:5,'font-size':14,'text-anchor':'middle',direction:'ltr'},q,'Ca');};
  const wire=(a,w)=>q=>S('line',{x1:-15,x2:15,y1:0,y2:0,stroke:a,'stroke-width':w,'stroke-linecap':'round'},q),gold=q=>{wire('#78350f',8)(q);wire('#fcd34d',5)(q);},dot=a=>q=>S('circle',{r:8,fill:a,stroke:'#18212c','stroke-width':1.5},q);
  G.L.layers=grp(T(424,168,'אנדותל'),ln(424,144,440,98),T(560,168,'קולגן'),ln(560,144,575,86),T(722,168,'שריר חלק'),ln(722,144,735,58),T(620,258,'זרימת הדם'),S('line',{x1:700,y1:282,x2:540,y2:282,stroke:'#18212c','stroke-width':5,'marker-end':'url(#carr)'}));
  G.L.inj=grp(T(790,428,'הדם בורח החוצה'));
  G.L.col=grp(T(442,284,'קולגן חשוף'),ln(480,292,545,336));
  G.L.sq=grp(T(CX,28,'השריר החלק מתכווץ'));
  G.L.vwf=grp(T(806,250,'vWF',{ltr:true}),ln(786,258,712,316));
  G.L.gran=key([860,478,'ADP',dot('#eab308')],[750,478,'סרוטונין',dot('#ec4899')],[590,478,'טרומבוקסן',dot('#16a34a')],[860,516,'האותות מושכים עוד ועוד טסיות']);
  G.L.tok=key([860,478,'פרותרומבין',blue],[690,478,'תרומבין, אנזים פעיל',pac],[860,518,'יוני סידן',ca]);G.L.tok.appendChild(T(CX,432,'פקטור רקמתי מהרקמה'));
  G.L.fib=key([858,478,'פיברינוגן, מסיס בפלזמה',wire('#475569',7)],[858,516,'פיברין, סיבים לא מסיסים',gold]);
  G.L.clot=grp(T(780,190,'קריש יציב',{fs:28}),ln(760,200,CX+66,258));
  G.L.lys=key([860,478,'פלסמין מפרק את סיבי הפיברין',q=>S('circle',{r:13,fill:'#86efac',stroke:'#15803d','stroke-width':2.5},q)]);
  // סבב 1: משוב חיובי בשלב ההפעלה. לוח שמראה את המעגל, וגלי אותות כימיים שיוצאים מהפצע
  G.ring=[0,1,2].map(()=>S('circle',{fill:'none',stroke:'#a16207','stroke-width':3,opacity:0},G.lab));
}
function frame(s,now){
  const el=(now-st.t0)/1000,dt=Math.min(.05,(now-st.last)/1000),tt=now/1000;st.last=now;const p=red?1:cl(el/D,0,1);
  const v=k=>val(k,s,p);
  const c=v('cons'), gap=s===1?lerp(0,60,ease(cl(el/1.2,0,1))):v('gap'), endo=s===1?lerp(0,100,ease(cl(el/1.2,0,1))):v('endo');
  const ti=x=>TOPI+off(x,c), bi=x=>BOTI-off(x,c);
  // דפנות
  const xs=[];for(let x=0;x<=W;x+=20)xs.push(x);
  const band=(f1,f2,x0,x1)=>{const a=xs.filter(x=>x>=x0&&x<=x1);if(a[0]!==x0)a.unshift(x0);if(a[a.length-1]!==x1)a.push(x1);
    return 'M'+a.map(x=>`${x} ${f1(x).toFixed(1)}`).join('L')+'L'+a.slice().reverse().map(x=>`${x} ${f2(x).toFixed(1)}`).join('L')+'Z';};
  const sh=x=>off(x,c);
  G.lumen.setAttribute('d',band(ti,bi,0,W));
  G.mt.setAttribute('d',band(x=>TOPO+sh(x),x=>TOPI-22+sh(x),0,W));G.ct.setAttribute('d',band(x=>TOPI-22+sh(x),x=>TOPI-8+sh(x),0,W));G.et.setAttribute('d',band(x=>TOPI-8+sh(x),x=>TOPI+sh(x),0,W));
  const g0=CX-gap,g1=CX+gap,e0=CX-endo,e1=CX+endo;
  const bm1=x=>BOTI+22-sh(x),bm2=x=>BOTO-sh(x),bc1=x=>BOTI+8-sh(x),bc2=x=>BOTI+22-sh(x),be1=x=>BOTI-sh(x),be2=x=>BOTI+8-sh(x);
  G.mbL.setAttribute('d',band(bm1,bm2,0,g0));G.mbR.setAttribute('d',band(bm1,bm2,g1,W));
  G.cbL.setAttribute('d',band(bc1,bc2,0,g0));G.cbR.setAttribute('d',band(bc1,bc2,g1,W));
  // אנדותל: בשלב 9 גדל מעל הפרצה
  if(s===9){const grow=ease(p);G.ebL.setAttribute('d',band(be1,be2,0,lerp(e0,CX,grow)));G.ebR.setAttribute('d',band(be1,be2,lerp(e1,CX,grow),W));}
  else{G.ebL.setAttribute('d',band(be1,be2,0,e0));G.ebR.setAttribute('d',band(be1,be2,e1,W));}
  // זרימה
  const flow=v('flow'), base=95*flow;
  const ptop=v('act')>0||s>=5?(x=>Math.abs(x-CX)<120?bi(x)-38*Math.cos((x-CX)/120*1.57)*cl(s>=5?(s===5?ease(p):1):0,0,1)*v('pfade'):bi(x)):bi;
  const pos=(x,u)=>{const a=ti(x)+16,b=(typeof ptop==='function'?ptop(x):bi(x))-16;return lerp(a,b,u);};
  G.rbc.forEach(r=>{r.x-=base*dt*(.85+.3*r.u);if(r.x<-30)r.x+=W+60;const y=pos(r.x,r.u)+Math.sin(tt*1.3+r.ph)*2;r.g.setAttribute('transform',`translate(${r.x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.sin(tt+r.ph)*14).toFixed(0)})`);});
  G.fp.forEach(r=>{r.x-=base*dt*(.8+.3*r.u);if(r.x<-20)r.x+=W+40;r.e.setAttribute('cx',r.x.toFixed(1));r.e.setAttribute('cy',pos(r.x,r.u).toFixed(1));});
  // דליפה
  const rate=red?0:LEAK[s]*(s===1?cl(el/1.2,0,1):1);st.acc+=rate*dt;
  while(st.acc>=1){st.acc-=1;const e=S('ellipse',{rx:9,ry:6,fill:'#dc2626',stroke:'#991b1b','stroke-width':1},G.leak);st.leak.push({e,x:CX-gap*.7+Math.random()*gap*1.4,y:bi(CX)+4,vx:(Math.random()-.5)*40});}
  st.leak=st.leak.filter(o=>{o.y+=70*dt;o.x+=o.vx*dt;o.e.setAttribute('cx',o.x.toFixed(1));o.e.setAttribute('cy',o.y.toFixed(1));o.e.setAttribute('opacity',cl((446-o.y)/50,0,1).toFixed(2));if(o.y>446){o.e.remove();return false;}return true;});
  G.puddle.setAttribute('opacity',(.55*v('puddle')).toFixed(2));G.puddle.setAttribute('rx',(170*Math.max(.2,v('puddle'))).toFixed(0));
  // טסיות במשבצות
  const hy=bi(CX), act=v('act'), pf=v('pfade'), sq=v('squeeze');
  const slotPos=o=>{const x=CX+o.d[0]*sq*(s===9?lerp(1,.5,ease(p)):1),y=hy+o.d[1]*sq;return [x,y];};
  G.slots.forEach(o=>{let q;
    if(s<o.st){o.p.setAttribute('opacity',0);return;}
    if(s===o.st){q=red?1:cl((el-(o.k/o.n)*.72*D)/1.5,0,1);}else q=1;
    const [tx,ty]=slotPos(o);const sx=o.sx,sy=pos(sx,o.su);const qq=ease(q);
    const x=lerp(sx,tx,qq),y=lerp(sy,ty,qq)-Math.sin(qq*3.14)*18;
    const a=o.st===3?act:(s>=5?act:0);const spikes=a*(q>=1?1:q);
    let d='';const n=14;for(let i=0;i<n;i++){const th=i/n*6.283+o.j;const r=(i%2?7:7+8*spikes)+(i%2?0:Math.sin(tt*2+o.j+i)*spikes);const rx=r*(1+.4*(1-spikes)),ry=r*(1-.25*(1-spikes));d+=(i?'L':'M')+(x+Math.cos(th)*rx).toFixed(1)+' '+(y+Math.sin(th)*ry).toFixed(1);}
    o.p.setAttribute('d',d+'Z');o.p.setAttribute('fill',spikes>.5?'#a78bfa':'#c4b5fd');o.p.setAttribute('opacity',(pf).toFixed(2));});
  // vWF
  G.vwf.setAttribute('opacity',(s===3?ease(p):(s>3&&s<9?.6:0)).toFixed(2));
  [...G.vwf.children].forEach(pth=>{const dx=+pth.dataset.dx,x=CX+dx*sq,y=hy+2;pth.setAttribute('d',`M${x-10} ${y+8} q5 -10 10 -4 t10 -6`);});
  // גרגרים
  const gi=v('gran');G.gr.forEach(g=>{const o=G.slots[g.slot];const [x,y]=slotPos(o);const ph=(tt*.6+g.ph)%1;const r=10+ph*70;
    g.c.setAttribute('cx',(x+Math.cos(g.ang)*r).toFixed(1));g.c.setAttribute('cy',(y-Math.abs(Math.sin(g.ang))*r).toFixed(1));g.c.setAttribute('opacity',(gi*(1-ph)).toFixed(2));});
  // פרותרומבין ← תרומבין
  const tv=v('tok'),cv=s===6?p:v('conv');
  G.tk.forEach(o=>{const q=cl((cv-o.d)/.45,0,1),qq=ease(q);const pull=s===7?ease(p)*.45:(s>7?.45:0);
    const x=CX+o.dx*(1-pull),y=hy+o.dy*(1-pull)+Math.sin(tt*1.5+o.dx)*4;o.g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(tt*40+o.dx)%360|0})`);
    o.a.setAttribute('opacity',(1-qq).toFixed(2));o.b.setAttribute('opacity',qq.toFixed(2));o.g.setAttribute('opacity',tv.toFixed(2));});
  G.ca.forEach(o=>{const ph=((tt*.25)+o.i/6)%1;const x=864-ph*(160+o.i*16),y=hy-34-o.i*10;o.g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);o.g.setAttribute('opacity',(s===6?Math.min(1,p*3)*(1-ph*.3):0).toFixed(2));});
  G.glow.setAttribute('opacity',(s===6?.45*(.6+.4*Math.sin(tt*3)):0).toFixed(2));
  // פיברין
  const fv=s===7?p:v('fib');
  G.fl.forEach(o=>{const q=s===7?cl((fv-o.d)/.5,0,1):(s===9?1:fv);const len=lerp(16,o.L,ease(q))*sq;const cx=o.mx,cy=hy+o.my*sq;const dx=Math.cos(o.a)*len/2,dy=Math.sin(o.a)*len/2;
    const op=s===9?1-ease(cl(p*1.3,0,1)):(s>=7?1:0);
    [o.u,o.l].forEach(L=>{L.setAttribute('x1',(cx-dx).toFixed(1));L.setAttribute('y1',(cy-dy).toFixed(1));L.setAttribute('x2',(cx+dx).toFixed(1));L.setAttribute('y2',(cy+dy).toFixed(1));});
    o.l.setAttribute('opacity',op.toFixed(2));o.u.setAttribute('opacity',(op*.35).toFixed(2));
    o.l.setAttribute('stroke',q<.3&&s===7?'#475569':'#fcd34d');});
  // תאים לכודים
  G.tr.forEach(o=>{let q,op=1,x,y;
    if(s<8){o.g.setAttribute('opacity',0);return;}
    if(s===8){q=red?1:cl((el-o.d*D*.6)/1.8,0,1);}else q=1;
    const qq=ease(q),sx=o.sx,sy=pos(sx,o.su);x=lerp(sx,CX+o.dx*sq,qq);y=lerp(sy,hy+o.dy*sq,qq);
    if(s===9){const r=ease(cl(p*1.4-.3,0,1));x-=r*500;y=lerp(y,pos(x,o.su),r);op=1-r;}
    o.g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${o.rot})`);o.g.setAttribute('opacity',op.toFixed(2));});
  // פלסמין
  G.pm.forEach(o=>{const a=o.i/5*6.283+tt*.6;const x=CX+Math.cos(a)*90,y=hy+20+Math.sin(a)*40;o.g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);o.g.setAttribute('opacity',(s===9?Math.min(1,p*3)*(1-cl((p-.85)/.15,0,1)):0).toFixed(2));});
  // תוויות
  const show=(g,o)=>{if(o<=0)return g.remove();if(!g.parentNode)G.lab.append(g);g.setAttribute('opacity',cl(o,0,1).toFixed(2));};
  [[G.ca,s===6],[G.pm,s===9]].forEach(([L,on])=>L.forEach(o=>{o.g.style.display=on?'':'none';o.g.lastChild.textContent=on?(L===G.ca?'Ca':'✂'):'';}));
  show(G.L.layers,v('lab0'));show(G.L.inj,s===1?Math.min(1,el/1.5):(s===2?1-p:0));show(G.L.col,s===1?cl((el-1.5)/1.5,0,1):(s===2||s===3?1:0));
  show(G.L.sq,s===2?Math.min(1,p*3):0);show(G.L.vwf,s===3?Math.min(1,p*2):0);show(G.L.gran,s===4?Math.min(1,p*2):0);
  G.ring.forEach((c,i)=>{const ph=((tt+i*.6)%1.8)/1.8;c.setAttribute('cx',CX);c.setAttribute('cy',(hy-10).toFixed(0));c.setAttribute('r',(24+ph*230).toFixed(0));c.setAttribute('opacity',(s===4?(1-ph)*.75:0).toFixed(2));});
  show(G.L.tok,s===6?Math.min(1,p*3):0);show(G.L.fib,s===7?Math.min(1,p*3):0);show(G.L.clot,s===8?cl(p*2-.4,0,1):0);show(G.L.lys,s===9?Math.min(1,p*3):0);
}
/* שני המסלולים: לוח שנפתח מעל הציור */
const bx=(x,y,w,a,b,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${b?76:56}" rx="14" fill="${c}" stroke="#18212c" stroke-width="3"/>${T0(x+w/2,y+(b?32:37),a,25)}${b?T0(x+w/2,y+62,b,22):''}`;
const ROUTE=`<rect x="360" y="0" width="520" height="540" fill="#fff"/>`+[bx(632,18,236,'המסלול הפנימי','מגע עם קולגן','#cfe0f5')+bx(372,18,236,'המסלול החיצוני','פקטור רקמתי','#cfe6d5'),
 H.arrow(750,98,750,160)+H.arrow(490,98,490,160)+bx(632,164,236,'פקטור מפעיל פקטור','','#cfe0f5')+bx(372,164,236,'פקטור מפעיל פקטור','','#cfe6d5'),
 H.arrow(750,224,650,290)+H.arrow(490,224,590,290)+bx(470,294,300,'המסלול המשותף','','#ffe08a')+H.arrow(620,354,620,398)+bx(440,402,360,'פרותרומבין הופך לתרומבין','','#ffd0a6'),
 T0(620,500,'דרוש סידן, וגם ויטמין K לייצור הפקטורים בכבד',23)].map(h=>`<g class="rt" opacity="0">${h}</g>`).join('');
/* [שלב בציור המקורי, כותרת, הסבר] */
const ST=[[0,'כלי דם תקין','הדם זורם בחופשיות. הטסיות לא נדבקות לדופן כשהאנדותל, השכבה הפנימית של כלי הדם, שלם.'],
 [1,'פציעה','דופן כלי הדם נקרעת. הקולגן שמתחת לאנדותל נחשף, והדם בורח החוצה.'],
 [2,'כלי הדם מתכווץ','השריר החלק בדופן מתכווץ מיד. כלי הדם נעשה צר, הזרימה מואטת והדימום קטן.'],
 [3,'הטסיות נדבקות','טסיות שעוברות ליד הפצע נדבקות לקולגן החשוף, בעזרת חלבון מהפלזמה: פקטור פון וילברנד (vWF).'],
 [4,'הטסיות מופעלות','הטסיות משנות צורה ומשחררות ADP, סרוטונין וטרומבוקסן. החומרים האלה מכווצים את כלי הדם ומפעילים עוד טסיות. זה משוב חיובי.'],
 [5,'נוצר פקק טסיות','עוד ועוד טסיות נצמדות זו לזו. הפקק סוגר את הפרצה, אבל הוא עדיין רופף.'],
 [-1,'שני מסלולים מפעילים את הקרישה','בכל מסלול פקטור קרישה אחד מפעיל את הבא אחריו. שני המסלולים מתחברים למסלול משותף, ובו נוצר תרומבין.'],
 [6,'פרותרומבין הופך לתרומבין','הפרותרומבין הוא חלבון לא פעיל שנוצר בכבד. ליד הפצע, בנוכחות סידן, הוא הופך לאנזים פעיל: תרומבין.'],
 [7,'פיברינוגן הופך לפיברין','התרומבין חותך את הפיברינוגן המסיס והופך אותו לסיבי פיברין לא מסיסים. הסיבים נשזרים לרשת על פקק הטסיות.'],
 [8,'קריש יציב','הרשת לוכדת תאי דם אדומים וטסיות, והקריש מתהדק. הדימום נעצר, והזרימה בכלי הדם חוזרת.'],
 [9,'אחרי כמה ימים: תיקון ופירוק','תאי הדופן מתחלקים וסוגרים את הפרצה. פלסמינוגן הופך לאנזים פלסמין, והוא מפרק את רשת הפיברין.']];
Sim({take:['קודם כלי הדם מתכווץ, ומיד אחר כך הטסיות יוצרות פקק ראשוני ורופף.','במקביל פועלים פקטורי הקרישה בשני מסלולים, שמתחברים ויוצרים תרומבין.','התרומבין הופך פיברינוגן לפיברין, והרשת שנוצרת מחזקת את הפקק.','כשהדופן מתוקנת, הפלסמין מפרק את הקריש.'],note:'הגדלים והמהירויות להמחשה בלבד. בגוף השלבים חופפים זה לזה.',init(s){s.size(50);},
tasks:ST.map(([n,t,d],i)=>({say:t,run(s){
 const go=()=>{st.t0=performance.now();st.leak.forEach(o=>o.e.remove());st.leak=[];};go();
 if(n<0)s.draw(`<svg viewBox="360 0 520 540">${ROUTE}</svg>`);else if(!s.$('#ves')){s.draw('<svg id="ves" viewBox="360 0 520 540"></svg>');Object.keys(G).forEach(k=>delete G[k]);st.leak=[];build(s.$('#ves'));}
 s.frame(()=>{const now=performance.now();if(n<0){const e=(now-st.t0)/1000;s.$$('.rt').forEach((g,j)=>g.setAttribute('opacity',red?1:cl(e-j*1.3,0,1)));}else frame(n,now);});
 s.react('info',d);s.row([...(i?[['לשלב הקודם',()=>__sim.go(i-1)]]:[]),['להציג שוב',go]]);
 if(i<ST.length-1)s.foot('לשלב הבא',()=>__sim.go(i+1));else s.done();}}))});
