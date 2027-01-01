/* כלים משותפים להדמיות של יצירת השתן ושל אי-ספיקה כרונית */
(()=>{const NS='http://www.w3.org/2000/svg',calm=matchMedia('(prefers-reduced-motion:reduce)').matches,ph={};
/* חלקיקים שזורמים לאורך קו. הזרימה נמשכת גם כשמציירים מחדש. list: {id,d,n,c,r,v} */
let stop=null;
const run=(s,list)=>{stop&&stop();const g=s.$('#fx');if(!g)return;
 const A=list.filter(l=>l.n>0).map(l=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',l.d);const L=p.getTotalLength(),N=[];for(let i=0;i<l.n;i++){const e=document.createElementNS(NS,'circle');e.setAttribute('r',l.r||10);e.setAttribute('fill',l.c);e.setAttribute('stroke','#fff');e.setAttribute('stroke-width',2.5);g.append(e);N.push(e);}return{l,p,L,N};});
 stop=s.frame(dt=>{A.forEach(({l,p,L,N})=>{ph[l.id]=((ph[l.id]||0)+(calm?0:dt*(l.v||.4)))%1;N.forEach((e,i)=>{const q=p.getPointAtLength(((i/N.length+ph[l.id])%1)*L);e.setAttribute('cx',q.x);e.setAttribute('cy',q.y);});});});};

/* פקעית עם שני עורקיקים. da,de קוטר יחסי (1 = רגיל), q זרימה, f סינון יחסי */
const TUFT=(()=>{let d='M500,230';for(let i=0;i<=60;i++){const t=i/60,a=t*6.283*3,r=52+26*Math.sin(t*14);d+=` L${(500-t*220+Math.cos(a)*r*.62).toFixed(0)},${(230+Math.sin(a)*r).toFixed(0)}`;}return d+' L280,230';})();
const glom=(s,{da=1,de=1,q=1,f=1,la='רגיל',le='רגיל',extra=''})=>{const a=52*da,e=40*de,red='#d8443c',dk='#7d1914';
 s.draw(`<svg viewBox="0 0 780 640"><ellipse cx="390" cy="230" rx="176" ry="156" fill="#fff6d8" stroke="#c99a3b" stroke-width="14"/><path d="M355,376 V500 M425,376 V500" stroke="#c99a3b" stroke-width="12"/><rect x="361" y="368" width="58" height="140" fill="#fff6d8"/>
 <g fill="none" stroke-linecap="round"><path d="M770,230 H505" stroke="${dk}" stroke-width="${a+10}"/><path d="M275,230 H10" stroke="${dk}" stroke-width="${e+10}"/><path d="${TUFT}" stroke="${dk}" stroke-width="30" stroke-linejoin="round"/><path d="${TUFT}" stroke="${red}" stroke-width="21" stroke-linejoin="round"/><path d="M780,230 H495" stroke="${red}" stroke-width="${a}"/><path d="M285,230 H0" stroke="${red}" stroke-width="${e}"/></g><g id="fx"></g>
 ${s.T(660,100,'עורקיק מביא',34)}${s.T(660,140,la,32,`style="fill:${dk}"`)}${s.T(118,100,'עורקיק מוציא',34)}${s.T(118,140,le,32,`style="fill:${dk}"`)}${s.T(390,44,'הפקעית',34)}${s.T(390,546,'נוזל שסונן',32)}
 ${N.arrow(740,330,630,330)}${N.arrow(150,330,40,330)}${s.T(690,378,'הדם נכנס',28)}${s.T(96,378,'הדם יוצא',28)}${extra}</svg>`);
 run(s,[{id:'b',d:'M780,230 '+TUFT.replace('M','L')+' L0,230',n:22,c:'#8d1712',r:9,v:.13*q},{id:'f',d:'M390,372 V508',n:Math.min(16,Math.round(f*7)),c:'#c98a12',r:9,v:.5*Math.max(.3,f)}]);};
/* מודל פשוט: התנגדות המביא והמוציא, לחץ הדם. מצב בסיס: 55 מ"מ כספית, 125 מ"ל לדקה */
const hemo=(ra,re,pa=100)=>{const Ra=45*ra,Re=35*re,Q=pa/(Ra+Re+20),P=pa-Q*Ra,n=P-45;return{Q,P,n,G:n<=0?0:125*(1+.5*(n-10)/10)};};

/* קרום הסינון: שלוש שכבות וחלקיקים. st: on[3], charge, tear (0/1), leak (0..1) */
const K={w:['#3d93cf',8],g:['#3f9a4a',12],a:['#f3c74a',19],r:['#cf2f27',34]},GY=[196,292,398];
let P=[];
const spawn=(y,first)=>{const t=first||'wwwwwggaaar'[Math.random()*11|0];return{t,x:40+Math.random()*700,y:y??-40-Math.random()*70,vx:(Math.random()-.5)*40,vy:60+Math.random()*55,g:0,b:0};};
const siftReset=()=>{P=[];for(let i=0;i<44;i++)P.push(spawn(Math.random()*150));for(let i=0;i<16;i++){const p=spawn(430+Math.random()*160,i%3?'w':'g');p.g=3;P.push(p);}for(let i=0;i<7;i++){const p=spawn(245+Math.random()*20,'a');p.g=1;P.push(p);}};
const sift=(s,st)=>{if(!P.length)siftReset();const[e,m,f]=st.on,tr=st.tear,hole=x=>tr&&x>320&&x<460,lk=st.leak||0;let L='';
 if(e)for(let i=0;i<8;i++){const x=8+i*97;if(!hole(x+40))L+=`<rect x="${x}" y="196" width="78" height="34" rx="17" fill="#f2998f" stroke="#7d1914" stroke-width="4"/>`;}
 if(m){const seg=tr?[[0,318],[462,318]]:[[0,780]];seg.forEach(([x,w])=>L+=`<rect x="${x}" y="292" width="${w}" height="42" fill="${st.charge?'#c9b3e6':'#e3dfe8'}" stroke="#4b3273" stroke-width="4"/>`);if(st.charge)for(let i=0;i<13;i++){const x=30+i*60;if(!hole(x))L+=`<circle cx="${x}" cy="313" r="13" fill="#fff" stroke="#4b3273" stroke-width="3"/><path d="M${x-6},313 h12" stroke="#4b3273" stroke-width="4"/>`;}}
 if(f)for(let i=0;i<9;i++){const x=6+i*87;if(!hole(x+34))L+=`<path d="M${x},398 h66 v20 q-12,8 -16,38 h-34 q-4,-30 -16,-38Z" fill="#e6b04a" stroke="#6b4a06" stroke-width="4" stroke-linejoin="round" opacity="${1-lk*.5}"/>`;}
 const nm=(t,y,on)=>`<g opacity="${on?1:.999}">${s.T(640,y,on?t:t+': הוסר',28,on?'':'style="fill:#a3170c"')}</g>`;
 s.draw(`<svg viewBox="0 0 780 640"><rect width="780" height="212" fill="#fbd5d0"/><rect y="212" width="780" height="230" fill="#fdf6ee"/><rect y="442" width="780" height="198" fill="#dcecf8"/>${L}<clipPath id="pc"><rect width="780" height="586"/></clipPath><g id="ps" clip-path="url(#pc)"></g>
 ${s.T(700,40,'דם',36)}${s.T(690,560,'תסנין',36)}${nm('1. אנדותל מחורר',e?184:214,e)}${nm('2. ממברנה בסיסית',m?280:318,m)}${nm('3. פודוציטים',f?386:428,f)}
 <rect y="586" width="780" height="54" fill="#fff"/>${[['מים','w',740],['גלוקוז','g',590],['אלבומין','a',395],['תא דם אדום','r',200]].map(([t,k,x])=>`<circle cx="${x}" cy="613" r="${Math.min(19,K[k][1]+2)}" fill="${K[k][0]}" stroke="#18212c" stroke-width="3"/><text x="${x-28}" y="623" font-size="29" direction="rtl" text-anchor="start">${t}</text>`).join('')}</svg>`);
 const g=s.$('#ps'),mk=p=>{const[c,r]=K[p.t],n=document.createElementNS(NS,'circle');n.setAttribute('r',r);n.setAttribute('fill',c);n.setAttribute('stroke',p.t==='a'?'#6b4a06':p.t==='r'?'#7d1914':'#fff');n.setAttribute('stroke-width',p.t==='w'?1.5:4);g.append(n);p.n=n;};P.forEach(mk);
 const pr=(i,t)=>{if(!st.on[i])return 1;if(t==='w'||t==='g')return 1;if(t==='r')return 0;return i===0?.85:i===1?(st.charge?.3+(st.on[2]?0:.25)+lk*.5:.7):(st.charge?(st.on[1]?0:.5)+lk*.6:.6);};
 stop&&stop();stop=s.frame(dt=>{if(calm)dt=0;P.forEach((p,j)=>{const r=K[p.t][1];
  if(tr&&p.g<3&&(p.t==='a'||p.t==='r')&&p.y>40)p.vx+=((390-p.x)*.9-p.vx)*dt*1.4;
  p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x<r){p.x=r;p.vx=Math.abs(p.vx);}if(p.x>780-r){p.x=780-r;p.vx=-Math.abs(p.vx);}
  if(p.g<3&&p.vy>0&&p.y+r>=GY[p.g]){if((hole(p.x-r*.5)&&hole(p.x+r*.5))||Math.random()<pr(p.g,p.t))p.g++;else{p.vy=-(50+Math.random()*50);p.y=GY[p.g]-r;p.b++;}}
  const top=p.g&&p.g<3?GY[p.g-1]+r+34:r+4;if(p.vy<0&&p.y<top+Math.random()*30)p.vy=60+Math.random()*50;
  if(p.y>586||p.b>6){const o=p.n;Object.assign(p,spawn());o.remove();mk(p);}
  p.n.setAttribute('cx',p.x);p.n.setAttribute('cy',p.y);});});};

/* הנפרון מתוך האיור של אורי (הלולאה קוצרה), ומסלול הנוזל בכל מקטע */
const SEG={I:[[0,195],[80,186],[140,198],[190,235],[225,260]],G:[[225,260],[236,320]],P:[[236,320],[258,375],[292,398],[318,378],[330,338],[360,340],[390,366],[420,352],[424,318],[395,285],[362,255],[366,215],[395,206],[425,232],[455,232],[482,192],[512,178],[537,200],[528,238],[485,282],[478,312],[505,325],[560,286],[592,312],[570,358],[530,405],[526,500]],
 D:[[526,500],[527,700],[528,960],[545,1020]],A:[[545,1020],[567,1032],[592,1020],[607,960],[609,700],[609,450]],T:[[609,450],[614,416],[645,390],[672,362],[668,325],[645,290],[654,260],[684,260],[708,295],[740,308],[762,284],[742,240],[742,206],[766,191],[790,216],[822,232],[862,228]],C:[[862,228],[900,244],[912,300],[912,600],[912,1060]]};
const NK=.62,NX=90,NY=-25,map=([x,y])=>[NX+x*NK,NY+y*NK];
const curve=pts=>{let d=`M${pts[0].map(v=>v.toFixed(1))}`;for(let i=0;i<pts.length-1;i++){const a=pts[i-1]||pts[i],b=pts[i],c=pts[i+1],e=pts[i+2]||c;d+=` C${(b[0]+(c[0]-a[0])/6).toFixed(1)},${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)},${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c.map(v=>v.toFixed(1))}`;}return d;};
const seg=k=>curve([...k].flatMap((c,i)=>i?SEG[c].slice(1):SEG[c]).map(map));
const nephron=(s,over='')=>`<svg viewBox="0 0 780 640"><defs><linearGradient id="nb" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#fee1d8"/><stop offset=".62" stop-color="#d9e6f6"/></linearGradient><linearGradient id="nm"><stop offset="0" stop-color="#000"/><stop offset=".05" stop-color="#fff"/><stop offset=".95" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="mk"><rect x="${NX}" y="-60" width="${1000*NK}" height="760" fill="url(#nm)"/></mask></defs><clipPath id="nc"><rect width="780" height="640"/></clipPath><rect width="780" height="640" fill="url(#nb)"/><g clip-path="url(#nc)"><image href="art/nephron.webp" x="${NX}" y="${NY}" width="${1000*NK}" height="${1102*NK}" mask="url(#mk)"/></g>${over}</svg>`;
window.U={run,glom,hemo,sift,siftReset,seg,nephron,curve,map,NS,calm,halt(){stop&&stop();stop=null;}};})();
