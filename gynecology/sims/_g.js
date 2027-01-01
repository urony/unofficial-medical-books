/* כלים משותפים להדמיות שבציור 780 על 640: חצים, חלקיקים זורמים, מערכת הרבייה, שרשרת תיבות, סדר, כרטיסים וגרף */
(()=>{const NS='http://www.w3.org/2000/svg',calm=matchMedia('(prefers-reduced-motion:reduce)').matches,ph={},INK='#18212c';let stop=null;
const halt=()=>{stop&&stop();stop=null;};
const arrow=(x1,y1,x2,y2,c=INK,w=8)=>{const a=Math.atan2(y2-y1,x2-x1),h=w*2.4,q=d=>`${x2-h*Math.cos(a-d)},${y2-h*Math.sin(a-d)}`;return `<line x1="${x1}" y1="${y1}" x2="${x2-h*.7*Math.cos(a)}" y2="${y2-h*.7*Math.sin(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${q(.5)} ${q(-.5)}" fill="${c}"/>`;};
let low=null;/* אחרי כרטיס נמוך, הציור הבא מחזיר את הגובה הרגיל */
const svg=h=>{if(low){low.s.stage.style.setProperty('--sh',low.v);low.s.stage.style.removeProperty('--shs');low=null;}return `<svg viewBox="0 0 780 640">${h}</svg>`;};
/* חלקיקים לאורך קו. list: {id,d,n,c,r,v,end}. sp=1 מצייר תא זרע. end: נעלמים בקצה */
const run=(s,list)=>{halt();const g=s.$('#fx');if(!g)return;
 const A=list.filter(l=>l.n>0).map(l=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',l.d);const L=p.getTotalLength(),N=[];for(let i=0;i<l.n;i++){const e=document.createElementNS(NS,'g');e.innerHTML=l.sp?`<path d="M-9,0 q-10,-9 -19,0 t-19,0" fill="none" stroke="${l.c}" stroke-width="4"/><ellipse rx="12" ry="8" fill="${l.c}" stroke="#fff" stroke-width="2"/>`:`<circle r="${l.r||10}" fill="${l.c}" stroke="#fff" stroke-width="2.5"/>`;g.append(e);N.push([e,l.j?((i*37)%11-5)*l.j:0]);}return{l,p,L,N};});
 stop=s.frame(dt=>{A.forEach(({l,p,L,N})=>{ph[l.id]=((ph[l.id]||0)+(calm?0:dt*(l.v||.2)))%1;N.forEach(([e,o],i)=>{const t=(i/N.length+ph[l.id])%1,q=p.getPointAtLength(t*L),z=p.getPointAtLength(Math.min(L,t*L+3)),y=p.getPointAtLength(Math.max(0,t*L-3)),a=Math.atan2(z.y-y.y,z.x-y.x);e.setAttribute('transform',`translate(${q.x-Math.sin(a)*o},${q.y+Math.cos(a)*o}) rotate(${l.sp?a*57.3:0})`);e.setAttribute('opacity',Math.min(1,t*12,(1-t)*(l.end||12)));});});});};
/* מערכת הרבייה הנקבית: האיור של הספר ברוחב מלא. y הוא הגובה של ראש האיור. המסלולים נמדדו על האיור */
const Y=70,tr=p=>p.replace(/([\d.]+),([\d.]+)/g,(_,x,y)=>`${x},${+y+Y}`);
const TR={Y,ovL:[151,178+Y],ovR:[627,178+Y],ferL:[92,56+Y],cav:[390,150+Y],cer:[390,300+Y],vag:[390,430+Y],
 tubeL:tr('M60,130 C64,70 90,26 140,22 C205,18 255,70 318,100 L352,118'),tubeR:tr('M720,130 C716,70 690,26 640,22 C575,18 525,70 462,100 L428,118'),
 up:tr('M390,455 L390,300 L390,160'),upL:tr('M390,455 L390,300 L390,175 C385,130 350,112 318,100 C255,70 205,18 140,22 C112,24 96,40 88,58')};
const tract=(s,over='',under='')=>svg(`${under}${s.img('uterus.webp',0,Y,780,469.5)}<g id="fx"></g>${over}`);
/* תיבה עם טקסט */
const box=(s,x,y,w,h,t,o={})=>`<g ${o.i!==undefined?`class="tap" tabindex="0" role="button" data-i="${o.i}" aria-label="${t}"`:''}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx||22}" fill="${o.f||'#fff'}" stroke="${o.c||INK}" stroke-width="${o.w||6}" ${o.dash?'stroke-dasharray="14 10"':''}/>${s.T(x+w/2,y+h/2+(o.z||32)*.34,t,o.z||32)}</g>`;
const tap=(s,f)=>s.$$('[data-i]').forEach(g=>{const k=()=>f(+g.dataset.i);g.onclick=k;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();k();}};});
/* שרשרת תיבות מלמעלה למטה. o: cut (ממנה והלאה נקטע), bad {i:טקסט חלופי}, mark {i:צבע}, tap */
const chain=(s,L,o={})=>{const n=L.length,h=n>5?84:n>4?100:122,g=(640-16-n*h)/(n-1),c=o.c||'#7a2b5e';s.draw(svg(L.map((t,i)=>{const y=8+i*(h+g),off=o.cut!==undefined&&i>=o.cut,tx=(off&&o.bad&&o.bad[i])||t;return box(s,70,y,640,h,tx,{i:o.tap?i:undefined,f:off?'#eceff2':(o.mark&&o.mark[i])||'#fff',c:off?'#8d99a6':c,dash:off,z:tx.length>34?28:tx.length>27?31:35})+(i<n-1?(o.cut===i+1?`<path d="M376,${y+h+g/2-12} l28,24 m0,-24 l-28,24" stroke="#a3170c" stroke-width="8"/>`:arrow(390,y+h+1,390,y+h+g-1,off?'#8d99a6':c,Math.min(9,g*.24))):'');}).join('')));if(o.tap)tap(s,o.tap);};
/* הקשה על התיבה הנכונה בשרשרת */
const tapTask=(s,L,o,right,no,after)=>{let ok=false;const f=i=>{if(ok)return;if(i===right){ok=true;after();}else{chain(s,L,{...o,mark:{[i]:'#ffe08a'},tap:f});s.react('no',no[i]||'לא כאן. נסו שוב.');}};chain(s,L,{...o,tap:f});};
/* סידור לפי הסדר: L בסדר הנכון, k שלבים גלויים מראש. draw(n) מצייר n שלבים */
const order=(s,L,k,draw,say,end)=>{let n=k;draw(n);const o=s.el('div','opts');s.ctl.append(o);s.mix(L.map((_,i)=>i).slice(k)).forEach(i=>{const b=s.btn(o,L[i],()=>{if(i!==n){s.react('no',(say.no&&say.no[i])||'זה קורה, אבל לא עכשיו. מה בא לפני כן?');return;}b.disabled=true;b.classList.add('right');n++;draw(n);if(n===L.length)end();else s.react('ok',(say.ok&&say.ok[i])||'נכון. ומה עכשיו?');});b.dataset.i=i;});};
/* סבב כרטיסים: C=[{draw,a,why,no}], opts משותפות. המעבר בכפתור, כדי שיהיה זמן לקרוא */
const cards=(s,C,opts,end,keep=1)=>{let n=0;const go=()=>{const c=C[n];s.clear();s.react();c.draw(n+1,C.length);s.ask('',opts,c.a,c.why,()=>{s.clear();c.after&&c.after();if(++n<C.length)s.row([['לכרטיס הבא',go]],1);else s.done(c.why+(end?' '+end:''));},{keep,no:c.no||{}});};go();};
/* כרטיס נמוך: שורות טקסט, ותמונה אופציונלית. הגובה לפי התוכן, כדי שהתשובות יהיו מיד מתחתיו */
const card=(s,lines,o={})=>(n,N)=>{const H=o.img?330:Math.max(130,56+lines.length*58),x=o.img?270:390,y0=44+H/2-(lines.length-1)*29+14,st=s.stage.style;if(!low)low={s,v:st.getPropertyValue('--sh')};['--sh','--shs'].forEach(k=>st.setProperty(k,`min(${o.img?'31dvh':'21dvh'},${Math.round((H+60)/7.8)}vw + 10px)`));
 s.draw(`<svg viewBox="0 0 780 ${H+56}"><rect x="14" y="44" width="752" height="${H}" rx="30" fill="${o.f||'#fffaf0'}" stroke="${INK}" stroke-width="5"/>${o.img?`<image href="${o.img}" x="480" y="60" width="260" height="${H-32}" preserveAspectRatio="xMidYMid meet"/>`:''}${lines.map((t,i)=>s.T(x,y0+i*58,t,i||o.same?36:42)).join('')}${N?s.T(690,30,`${n} מתוך ${N}`,28):''}</svg>`);};
/* מד אנכי פשוט וגרף */
const line=(f,a,b,x,y,n=80)=>{let d='';for(let i=0;i<=n;i++){const t=a+(b-a)*i/n;d+=(i?'L':'M')+x(t).toFixed(1)+','+y(f(t)).toFixed(1);}return d;};
const bump=(t,c,w)=>Math.exp(-(((t-c)/w)**2));
window.G={NS,INK,calm,arrow,svg,run,halt,TR,tract,box,tap,chain,tapTask,order,cards,card,line,bump,clamp:(v,a=0,b=1)=>Math.max(a,Math.min(b,v))};})();
