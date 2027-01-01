/* מחזור החיים של HIV בתא, והשלב שכל תרופה חוסמת. מותאם לטלפון מההנפשה "כך נגיף ה-HIV מתרבה" שבמעבדות הנגיפים של אורי */
const L=['הנגיף נקשר ל-CD4','ה-RNA נכנס לתא','RNA הופך ל-DNA','DNA נכנס לגנום של התא','נוצרים חלבונים של הנגיף','נגיפים חדשים יוצאים'];
const C={rt:'#eab308',int:'#16a34a',pro:'#9333ea',rna:'#2563eb',dna:'#dc2626'},PR=['#0ea5e9','#f97316','#22c55e','#a855f7','#ef4444','#14b8a6'],I='#18212c';
const u=(p,a,b)=>{const x=Math.max(0,Math.min(1,(p-a)/(b-a)));return x*x*(3-2*x);},mx=(a,b,q)=>a+(b-a)*q;
const wav=(x,y,n,a,w=6,o=1)=>{let d=`M${x} ${y}`;for(let i=0;i<n;i++)d+=` q5 ${-a} 10 0 t10 0`;return `<path d="${d}" fill="none" stroke="${C.rna}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;};
const dot=(k,x,y,r=13)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${C[k]}" stroke="${I}" stroke-width="3"/>`;
/* הנגיף של המקור: זיזים, מעטפת וקפסיד עם שני עותקי RNA ושלושה אנזימים. ev: כמה מהמעטפת נשאר, cv: כמה מהקפסיד */
const vir=(x,y,z=1,ev=1,cv=1,cy=0)=>{let s='';for(let i=0;i<12;i++){const a=i*Math.PI/6,c=Math.cos(a),n=Math.sin(a);s+=`<line x1="${34*c}" y1="${34*n}" x2="${46*c}" y2="${46*n}" stroke="#0f766e" stroke-width="4"/><circle cx="${48*c}" cy="${48*n}" r="5.5" fill="#0f766e"/>`;}
 return `<g transform="translate(${x},${y}) scale(${z})"><g opacity="${ev}">${s}<circle r="34" fill="#fff8ec" stroke="#c08a2b" stroke-width="5"/></g><g opacity="${cv}" transform="translate(0,${cy})"><path d="M-11,-24 H11 L19,22 H-19Z" fill="#fff" stroke="#ea580c" stroke-width="4" stroke-linejoin="round"/>${[-5,5].map(a=>`<path d="M${a},-17 q5,5 0,10 t0,10 t0,10" fill="none" stroke="${C.rna}" stroke-width="3"/>`).join('')}${[['rt',-9,15],['int',0,17],['pro',9,15]].map(([k,a,b])=>`<circle cx="${a}" cy="${b}" r="4" fill="${C[k]}"/>`).join('')}</g></g>`;};
const X=(x,y)=>`<path d="M${x-24},${y-24} l48,48 m0,-48 l-48,48" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M${x-24},${y-24} l48,48 m0,-48 l-48,48" stroke="#a3170c" stroke-width="11" stroke-linecap="round"/>`;
/* n שלבים, והאחרון שבהם במקום p (0 עד 1). all: כל השלבים יחד. cut: השלב שנחסם */
function scene(s,n,p,o={}){const P=i=>o.all?1:i<n-1?1:i===n-1?p:0,[a,b,c,d,e,f]=[0,1,2,3,4,5].map(P),all=o.all;let h='';
 h+=`<path d="M14,650 V256 Q14,212 58,212 H722 Q766,212 766,256 V650" fill="#e6f1f7" stroke="#c08a2b" stroke-width="8"/><ellipse cx="390" cy="530" rx="290" ry="92" fill="#cfd8dc" stroke="#64748b" stroke-width="5"/>
 <path d="M640,212 V192 M629,177 A11,11 0 0 0 651,177" stroke="#c026d3" stroke-width="7" fill="none" stroke-linecap="round"/>${s.T(722,196,'CD4',30)}${s.T(140,258,'תא T מסייע',30)}${s.T(390,604,'גרעין',30)}
 ${[['rt','מתעתק הפוך'],['int','אינטגראז'],['pro','פרוטאז']].map(([k,t],i)=>dot(k,34,34+i*44)+`<text x="58" y="${44+i*44}" font-size="28" direction="rtl" text-anchor="end">${t}</text>`).join('')}
 <path d="M140,532 C220,500 300,552 390,530 S550,506 640,532" fill="none" stroke="#7c3aed" stroke-width="13" stroke-linecap="round"/>`;
 /* א, ב: היצמדות וחדירה */
 const ev=all?1:1-u(b,0,.3),q=u(b,.25,.75),cv=all?1:1-u(b,.75,.9);if(ev>0||cv>0)h+=vir(640,mx(56,126,u(a,0,1)),1,ev,cv,all?0:150*q);
 const r=all?1:u(b,.82,1);
 if(r>0){const ro=all?1:r*(1-.8*u(c,.5,.62))*(1-u(d,0,.15));if(ro>.02)h+=wav(500,274,8,9,6,ro)+wav(500,302,8,9,6,ro);
 /* ג: המתעתק ההפוך בונה DNA לפי ה-RNA */
 const g1=u(c,.05,.5),g2=u(c,.58,1),mv=all?0:u(d,.1,.8),ds=`<path d="M500,334 H${500+160*g1}" stroke="${C.dna}" stroke-width="8" stroke-linecap="round"/>`+(g2?`<path d="M${660-160*g2},350 H660" stroke="#f87171" stroke-width="8" stroke-linecap="round"/>`:'');
 const k=mx(1,.4,mv),cx=mx(580,390,mv),cy=mx(342,530,mv),op=all?1:1-u(d,.82,1);
 if(g1>0&&op>0)h+=`<g opacity="${op}" transform="translate(${cx-k*580},${cy-k*342}) scale(${k})">${ds}${mv>0&&d>0?dot('int',580,342,20):''}</g>`;
 if(!(mv>0))h+=dot('int',700,o.cut===4?342:330);else if(d>=1)h+=dot('int',452,500);
 const rx=c<=0?478:g2?660-160*g2:500+160*g1;h+=dot('rt',rx,c<=0?318:g2?370:322);if(!e||all)h+=dot('pro',700,374);}
 /* ד: ה-DNA בכרומוזום */
 const ins=all?1:u(d,.8,1);if(ins)h+=`<path d="M358,533 C372,529 404,527 424,523" fill="none" stroke="${C.dna}" stroke-width="15" stroke-linecap="round" opacity="${ins}"/>`;
 /* ה: RNA יוצא, ריבוזום בונה חלבון ארוך, והפרוטאז חותך */
 if(e>0){const m=u(e,0,.35),go=all?0:u(f,0,.35),cut=i=>all?1:u((e-.72)/.28*6-i,0,1);h+=`<g opacity="${1-go}">${wav(mx(360,250,m),mx(505,368,m),3,8,6)}${m>=1?`<ellipse cx="280" cy="374" rx="34" ry="24" fill="#fbbf24" stroke="#92400e" stroke-width="4"/>${s.T(286,338,'ריבוזום',28)}`:''}${PR.map((w,i)=>{if(!all&&e<.38+i*.05)return'';const t=cut(i);return `<rect x="${mx(46+i*30+i*4*t,250,go)}" y="${mx(362+(i%2?13:-13)*t,300,go)}" width="30" height="25" rx="6" fill="${w}" stroke="${I}" stroke-width="3"/>`;}).join('')}</g>`;
  if(!all&&!go){const t=u(e,.72,1);h+=dot('pro',e<.72?mx(700,40,u(e,.45,.7)):mx(40,240,t),e<.72?mx(374,412,u(e,.45,.7)):412);}}
 /* ו: נגיפים חדשים יוצאים מהתא */
 if(f>0)h+=[[300,300,300,148],[330,310,420,86]].map(([x,y,x2,y2],i)=>{const t=all?1:u(f,.35+i*.12,.85+i*.15);return vir(mx(x,x2,t),mx(y,y2,t),.8,all?1:u(f,.25,.45),all?1:u(f,.25,.45));}).join('');
 if(o.cut&&p>=1)h+=X(...(o.cut===3?[580,318]:[486,440]));
 if(all)[[728,118],[722,262],[440,342],[270,532],[146,424],[338,62]].forEach(([x,y],i)=>h+=`<g class="tap" tabindex="0" role="button" data-i="${i}" aria-label="${L[i]}"><circle cx="${x}" cy="${y}" r="30" fill="${o.mark===i?'#ffe08a':'#fff'}" stroke="${I}" stroke-width="5"/><text x="${x}" y="${y+12}" font-size="36" text-anchor="middle">${i+1}</text></g>`);
 s.draw(G.svg(h));if(all&&o.tap)G.tap(s,o.tap);}
/* מריץ שלבים מ-a עד b. לחיצה מהירה מדלגת לסוף השלב הקודם */
let halt=null;const TM=[900,1900,2600,2000,3400,2200];
const play=(s,a,b,o,end)=>{halt&&halt();let k=a;const next=()=>{halt=s.move(TM[k-1],p=>scene(s,k,p,k===b?o:{}),()=>{if(k<b){k++;next();}else end&&end();});};next();};
const block=(right,no,msg)=>s=>{let ok=0;const f=i=>{if(ok)return;if(i!==right){scene(s,6,1,{all:1,tap:f,mark:i});s.react('no',no[i]||'התרופה הזאת לא פועלת כאן. מה עושה האנזים שבשם שלה?');return;}ok=1;s.react('ok','נכון, שלב '+(right+1)+'. צפו מה קורה בתא כשהתרופה פועלת.');play(s,1,right,{cut:right+1},()=>s.done(msg));};scene(s,6,1,{all:1,tap:f});s.react('info',L.map((t,i)=>`<b>${i+1}</b> ${t}`).join('. ')+'.');};
Sim({init(s){s.size(46);},take:['HIV נכנס לתאים שיש עליהם קולטן CD4, ומשתמש בהם כדי לייצר נגיפים חדשים.','מתעתק הפוך הופך RNA ל-DNA, אינטגראז מכניס אותו לגנום, ופרוטאז נחוץ לבניית נגיפים בשלים.','משלבים תרופות שפועלות בשלבים שונים. כך קשה לנגיף לפתח עמידות.'],note:'הציור סכמטי, והגדלים אינם בקנה מידה.',
tasks:[{say:'סדרו את מחזור החיים של הנגיף בתא.',run(s){halt=null;G.order(s,L,1,n=>play(s,n,n,{}),{no:{5:'קודם צריך לייצר את החלקים שלהם.',3:'מה צריך לקרות ל-RNA לפני שהוא נכנס לגנום?'},ok:['','נכנסו שני עותקי RNA ושלושה אנזימים. מי מהם יפעל ראשון?','המתעתק ההפוך בנה DNA לפי ה-RNA. לאן ה-DNA צריך להגיע?','האינטגראז שילב את ה-DNA בכרומוזום. מה התא ייצר לפיו?','נוצר חלבון ארוך, והפרוטאז חותך אותו לחלבונים פעילים. ומה עכשיו?']},()=>s.done('הנגיפים החדשים יוצאים ומדביקים תאים נוספים. עם הזמן תאי ה-CD4 נהרסים.'));}},
 {say:'מעכב מתעתק הפוך: הקישו על השלב שהתרופה חוסמת.',run:block(2,{3:'לכאן כבר הגיע DNA. מי יצר אותו?',1:'ה-RNA כבר בפנים. מה האנזים עושה לו?'},'ה-RNA נשאר RNA, ואין DNA שייכנס לגנום.')},
 {say:'מעכב אינטגראז: הקישו על השלב שהתרופה חוסמת.',run:block(3,{2:'זו עבודה של המתעתק ההפוך.'},'ה-DNA של הנגיף קיים, אבל לא משתלב בגנום של התא.')},
 {say:'למה נותנים כמה תרופות יחד, ובכל יום?',run(s){scene(s,6,1);s.ask('',['נגיף שעמיד לתרופה אחת עדיין ייעצר על ידי האחרות','כל תרופה מטפלת באיבר אחר בגוף','כדי לסלק את הנגיף מכל התאים'],0,'הנגיף משתנה מהר. שילוב ונטילה קבועה לא משאירים לו דרך להתרבות, ולכן העמידות נדירה.',()=>s.done(),{no:['','כל התרופות פועלות בתוך אותם תאים. מה שונה ביניהן?','התרופות מדכאות את הנגיף, אבל הוא נשאר בגנום של חלק מהתאים.']});}}]});
