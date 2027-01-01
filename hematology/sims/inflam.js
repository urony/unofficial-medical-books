/* דלקת בהילוך איטי. המקור: ההנפשה inflam מהמצגת של אורי (anims_b.js). הותאם לטלפון: מבט קרוב, תאים גדולים ומקרא. נוספו רווחים בדופן כלי הדם, עור שמתנפח וחיידקים שנבלעים בתוך הנויטרופילים */
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),seg=(p,a,b)=>cl((p-a)/(b-a),0,1),lp=(a,b,t)=>a+(b-a)*t,F=x=>x.toFixed(1);
const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
const bact=(x,y,r=0,o=1,k=1)=>`<g transform="translate(${F(x)},${F(y)}) rotate(${F(r)}) scale(${k})" opacity="${F(o)}"><rect x="-16" y="-7" width="32" height="14" rx="7" fill="#2f9e4f" stroke="#0c3d1b" stroke-width="3"/></g>`;
const neut=(x,y,o=1)=>`<g transform="translate(${F(x)},${F(y)})" opacity="${F(o)}"><circle r="26" fill="#f4f0fa" stroke="#35195c" stroke-width="3"/><path d="M-11,-9 L0,-14 L11,-7" stroke="#35195c" stroke-width="4" fill="none"/><circle cx="-11" cy="-8" r="7" fill="#6a3fa0"/><circle cx="1" cy="-14" r="7" fill="#6a3fa0"/><circle cx="12" cy="-6" r="7" fill="#6a3fa0"/></g>`;
const dot=(x,y,r,c,o)=>`<circle cx="${F(x)}" cy="${F(y)}" r="${r}" fill="${c}" stroke="#18212c" stroke-width="1" opacity="${o.toFixed(2)}"/>`;
const tx=(x,y,t,z=25,a='middle')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" direction="rtl" class="halo">${t}</text>`;
const rb=(x,y)=>`<ellipse cx="${F(x)}" cy="${F(y)}" rx="18" ry="11" fill="#dc2626" stroke="#7d120c" stroke-width="2.5"/>`;
const GAP=[420,500,580,660];
const LEG=[[['חיידק',(x,y)=>bact(x,y)],['תא דם אדום',rb]],[['היסטמין',(x,y)=>dot(x,y,8,'#a855f7',1)]],[['נוזל שדולף מהפלזמה',(x,y)=>dot(x,y,8,'#38bdf8',1)]],[['נויטרופיל',(x,y)=>`<g transform="translate(${x},${y}) scale(.62)">${neut(0,0)}</g>`],['חיידק',(x,y)=>bact(x,y)]],[['מוגלה',(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="17" ry="11" fill="#fde68a" stroke="#8a5a10" stroke-width="3"/>`]]];
function scene(st,p,t){
 const W=st===0?0:st===1?seg(p,.2,.8):1,heal=st===4?seg(p,.55,1):0,half=lp(36,60,W*(1-heal*.6)),cy=322,sw=(st<2?0:st===2?seg(p,.2,.9):1)*(1-heal*.75),top=cy-half;
 /* העור מתנפח, והרקמה שמתחתיו */
 const up=F(-66*sw),lo=F(100-62*sw);
 let h=`<rect x="200" y="90" width="660" height="400" fill="#fdeedd"/><path d="M200,0 C400,0 410,${up} 530,${up} C650,${up} 660,0 860,0 V140 H200Z" fill="#fdeedd"/><path d="M200,0 C400,0 410,${up} 530,${up} C650,${up} 660,0 860,0 V100 C660,100 650,${lo} 530,${lo} C410,${lo} 400,100 200,100Z" fill="#f0c19c" stroke="#8a4a20" stroke-width="4"/>`;
 h+=`<ellipse cx="530" cy="190" rx="250" ry="150" fill="#ef4444" opacity="${(.24*W*(1-heal*.8)).toFixed(2)}"/>`;
 /* כלי הדם, עם רווחים בדופן */
 h+=`<rect x="200" y="${F(top)}" width="660" height="${F(half*2)}" fill="#fbc9c9"/><path d="M200,${F(cy+half)} H860" stroke="#a3170c" stroke-width="8"/>`;
 const g=(st<2?0:st===2?seg(p,0,.35):1)*(1-heal)*17;let x0=200;h+='<path d="'+[...GAP,870].map(x=>{const s=`M${x0},${F(top)} H${F(x-g)}`;x0=F(x+g);return s;}).join(' ')+'" stroke="#a3170c" stroke-width="8"/>';
 for(let i=0;i<10;i++)h+=rb(((i*67+t*lp(95,60,W))%670)+195,cy+((i*7%3)-1)*half*.5);
 /* עצב */
 const ache=st>=2&&!heal&&Math.sin(t*7)>0,nv='M800,172 C740,150 730,215 672,196';h+=`<path d="${nv}" stroke="#18212c" stroke-width="13" fill="none" stroke-linecap="round"/><path d="${nv}" stroke="${ache?'#ff6a00':'#ffd84a'}" stroke-width="8" fill="none" stroke-linecap="round"/>`+tx(742,146,'עצב',24);
 /* תא פיטום והיסטמין */
 h+=`<circle cx="338" cy="196" r="38" fill="#e9d5ff" stroke="#35195c" stroke-width="4"/>${[0,1,2,3,4,5,6,7,8].map(i=>dot(338+Math.cos(i)*20,196+Math.sin(i*1.7)*20,5.5,'#a855f7',1)).join('')}`+tx(338,146,'תא פיטום',24);
 if(st>0&&st<4)for(let i=0;i<14;i++){const u=(t*.3+i/14)%1,a=i*2.4;h+=dot(338+Math.cos(a)*(42+u*170),200+Math.sin(a)*(34+u*75),6,'#a855f7',(1-u)*.95);}
 if(st>=2&&st<4)for(let i=0;i<16;i++){const u=(t*.25+i*.37)%1;h+=dot(GAP[i%4]+Math.sin(i*5)*26*u,top+14-u*130,7,'#38bdf8',.9*(1-u)*(st===2?seg(p,.2,.5):1));}
 /* קוץ */
 const th=st===0?lp(-190,0,seg(p,0,.4)):st===4?-270*seg(p,0,.35):0;h+=`<path transform="translate(0,${F(th)})" d="M508,-78 L532,158 L552,-78Z" fill="#8a5a2b" stroke="#3d2208" stroke-width="4" stroke-linejoin="round"/>`;
 /* נויטרופילים וחיידקים */
 const N=GAP.map((gx,i)=>{const q=st===3?seg(p,i*.08,.42+i*.08):st>3?1:0,ex=[452,512,572,628][i],ey=[196,232,196,232][i];if(st<3)return [((i*168+t*50)%680)+190,cy+8];if(q<.45){const u=q/.45;return [lp(gx-90,gx,u),lp(cy,top+4,u)];}const u=(q-.45)/.55;return [lp(gx,ex,u),lp(top+4,ey,u)];});
 const pus=st===4?seg(p,.2,.5)*(1-heal):0;if(pus)h+=`<ellipse cx="540" cy="200" rx="${F(110*pus)}" ry="${F(46*pus)}" fill="#fde68a" stroke="#8a5a10" stroke-width="4"/>`;
 const dead=st===4?1-seg(p,.35,.8):1;N.forEach(([x,y])=>h+=neut(x,y,dead));
 for(let i=0;i<8;i++){const bx=474+(i%4)*38+Math.sin(t*2+i)*4,by=168+(i/4|0)*34+Math.cos(t*2+i)*4,e=st===3?seg(p,.5+i*.05,.62+i*.05):st>3?1:0,o=(st===0?seg(p,.38,.55):1)*dead,n=N[i%4];h+=bact(lp(bx,n[0]+(i<4?-8:9),e),lp(by,n[1]+10,e),i*40*(1-e),o,1-.45*e);}
 /* מקרא וכותרת */
 h+='<rect x="200" y="424" width="660" height="80" fill="#fff"/>';let lx=768;LEG[st].forEach(([n,f])=>{h+=f(lx,452)+tx(lx-26,460,n,25,'start');lx-=n.length*13+84;});
 const w=['','אודם וחום','נפיחות וכאב','בליעה',heal>.5?'ריפוי':'מוגלה'][st],ww=w.length*14+36;if(w)h+=`<rect x="284" y="-72" width="${ww}" height="44" rx="12" fill="#fff" stroke="#18212c" stroke-width="3"/>`+tx(284+ww/2,-41,w,27);
 return h;}
const ST=[['קוץ חודר לעור','הקוץ מכניס חיידקים לרקמה. מתחת לעור עובר כלי דם קטן, ולידו תא פיטום, תא של מערכת החיסון.',6],
 ['היסטמין: אודם וחום','תא הפיטום משחרר היסטמין. כלי הדם מתרחב, ויותר דם מגיע לאזור. לכן המקום נעשה אדום וחם.',7],
 ['דליפה: נפיחות וכאב','ההיסטמין פותח רווחים בין תאי הדופן של כלי הדם. נוזל דולף לרקמה, וזו הנפיחות (בצקת). הלחץ על העצבים וחומרים מהרקמה הפגועה גורמים לכאב.',8],
 ['הנויטרופילים יוצאים מהדם','הנויטרופילים נמשכים לאזור הפגוע, נדחקים בין תאי הדופן, יוצאים לרקמה ובולעים את החיידקים.',10],
 ['מוגלה וריפוי','הקוץ הוצא. נויטרופילים מתים, חיידקים ושאריות רקמה מצטברים ויוצרים מוגלה. מקרופאגים מנקים את האזור, והרקמה מחלימה.',10]];
Sim({take:['היסטמין מרחיב את כלי הדם, ולכן יש אודם וחום מקומי.','נוזל דולף מכלי הדם לרקמה, ולכן יש נפיחות וכאב.','נויטרופילים יוצאים מהדם אל הרקמה ובולעים את החיידקים.','גם בדלקת סטרילית, למשל אחרי נקע, כלי הדם מגיבים כך, אבל אין חיידקים. לכן הסימנים דומים.'],note:'הגדלים והמהירויות להמחשה בלבד.',init(s){s.size(50);},
tasks:ST.map(([t,d,D],i)=>({say:t,run(s){let t0=performance.now();const v=s.draw('<svg viewBox="270 -84 520 560"></svg>');
 s.frame((_,now)=>{const e=(performance.now()-t0)/1000;v.innerHTML=scene(i,red?1:cl(e/D,0,1),red?1:now%10000);});
 s.react('info',d);s.row([...(i?[['לשלב הקודם',()=>__sim.go(i-1)]]:[]),['להציג שוב',()=>{t0=performance.now();}]]);
 if(i<ST.length-1)s.foot('לשלב הבא',()=>__sim.go(i+1));else s.done();}}))});
