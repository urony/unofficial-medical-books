/* מעגל לחץ הדם. עדכון השנה מהמעבדה המקורית */
let bp,ne,yr,ace,salt,R={};const reset=()=>{bp=150;ne=70;yr=0;};
const step=()=>{const t=150+(70-ne)*.9-(ace?18:0)-(salt?8:0);bp+=(t-bp)*.6;ne=Math.max(5,ne-Math.max(0,(bp-125)*.12));yr++;};
const ND=[['נפרונים נפגעים',390,82],['הכליה אוגרת מלח ומים',626,318],['לחץ הדם עולה',390,556],['הלחץ פוגע בפקעיות',154,318]];
function draw(s,ang=0,run=false){const C='#0f4761',slow=(ace?1:0)+(salt?1:0),rr=232;
 const x=390+Math.sin(ang)*250,y=318-Math.cos(ang)*rr;
 s.draw(`<svg viewBox="0 0 780 640"><ellipse cx="390" cy="318" rx="250" ry="${rr}" fill="none" stroke="#d98a80" stroke-width="${26-slow*8}"/>
 ${[45,135,225,315].map(d=>{const t=d*Math.PI/180,px=390+Math.sin(t)*250,py=318-Math.cos(t)*rr,q=Math.atan2(Math.sin(t)*rr,Math.cos(t)*250);return `<g transform="translate(${px},${py}) rotate(${q*180/Math.PI})"><path d="M-22,-28 L26,0 L-22,28Z" fill="#a3170c"/></g>`;}).join('')}
 ${ND.map(([t,X,Y],i)=>{const L=t.length>14?[t.slice(0,t.lastIndexOf(' ',12)),t.slice(t.lastIndexOf(' ',12)+1)]:[t];return `<rect x="${X-140}" y="${Y-48}" width="280" height="96" rx="18" fill="#fff" stroke="#18212c" stroke-width="5"/>`+L.map((l,j)=>s.T(X,Y+11+(j-(L.length-1)/2)*36,l,33)).join('');}).join('')}
 ${ace?`<g transform="translate(590,206)"><rect x="-96" y="-28" width="192" height="56" rx="28" fill="#d8f0dd" stroke="#1f7a45" stroke-width="5"/>${s.T(0,11,'מעכב ACE',30)}</g>`:''}${salt?`<g transform="translate(596,436)"><rect x="-92" y="-28" width="184" height="56" rx="28" fill="#d8f0dd" stroke="#1f7a45" stroke-width="5"/>${s.T(0,11,'פחות מלח',30)}</g>`:''}
 ${s.T(390,286,'שנה '+yr,44)}${s.T(390,340,'לחץ דם '+Math.round(bp),34,`style="fill:${bp>140?'#a3170c':'#155c33'}"`)}${s.T(390,386,'נפרונים '+Math.round(ne)+'%',34)}
 ${run?`<circle cx="${x}" cy="${y}" r="23" fill="#ffd23f" stroke="#18212c" stroke-width="6"/>`:''}</svg>`);
 s.meters([{name:'לחץ דם סיסטולי',v:bp-90,max:90,mark:40,color:bp>140?'#c23327':'#1f7a45',text:Math.round(bp)},{name:'נפרונים שנשארו',v:ne,max:100,color:'#7a4fc0',text:Math.round(ne)+'%'}]);}
function run(s,key,done){let n=0;const lap=()=>s.move(620,p=>draw(s,p*6.283,true),()=>{step();n++;draw(s);s.react(ne<60?'warn':'info',`שנה ${yr}: לחץ הדם ${Math.round(bp)}, נשארו ${Math.round(ne)}% מהנפרונים.`);if(n<10)lap();else{R[key]=[Math.round(bp),Math.round(ne)];done();}});lap();}
const table=s=>s.ctl.insertAdjacentHTML('beforeend',`<table class="cmp"><tr><th>אחרי 10 שנים</th><th>לחץ דם</th><th>נפרונים</th></tr>${[['none','בלי טיפול'],['ace','מעכב ACE'],['both','מעכב ACE ופחות מלח']].filter(([k])=>R[k]).map(([k,t])=>`<tr><td>${s.he(t)}</td><td>${R[k][0]}</td><td>${R[k][1]}%</td></tr>`).join('')}</table>`);
const T=(say,A,B,key,txt)=>({say,run(s){ace=A;salt=B;reset();draw(s);s.react('info','לחצו על הכפתור, ועקבו אחרי המספרים שבמרכז.');table(s);const b=s.foot('מריצים 10 שנים',()=>{b.disabled=true;s.ctl.innerHTML='';run(s,key,()=>{table(s);s.done(txt());});});}});
Sim({take:['לחץ דם גבוה הוא גם סיבה למחלת כליות וגם תוצאה שלה. כל סיבוב במעגל פוגע בעוד נפרונים.','מעכב ACE והפחתת מלח מורידים את לחץ הדם, ומאטים את המעגל.','הטיפול לא מחזיר נפרונים שאבדו. לכן חשוב להתחיל מוקדם.'],note:'מודל איכותי להמחשה.',init(s){s.size(44);},
tasks:[T('זה מעגל שמחזק את עצמו. הריצו 10 שנים בלי טיפול, וראו מה קורה ללחץ הדם ולנפרונים.',false,false,'none',()=>`לחץ הדם עלה ל-${R.none[0]}, ונשארו ${R.none[1]}% מהנפרונים. כל פגיעה מעלה את הלחץ, והלחץ פוגע שוב.`),
 T('עכשיו המטופל מקבל מעכב ACE מהיום הראשון. הריצו שוב, והשוו.',true,false,'ace',()=>`נשארו ${R.ace[1]}% מהנפרונים, במקום ${R.none?R.none[1]:'פחות'}% בלי טיפול. המעגל הואט.`),
 T('הוסיפו גם הפחתה של מלח במזון. האם זה משנה?',true,true,'both',()=>`נשארו ${R.both[1]}% מהנפרונים. פחות מלח פירושו פחות מים שנאגרים, ולחץ דם נמוך יותר.`),
 {say:'באיזה חלק של המעגל פועל מעכב ACE?',run(s){ace=salt=false;reset();draw(s);s.ask('',ND.map(x=>x[0]),1,'',()=>{ace=true;draw(s);s.done('הוא מונע יצירה של אנגיוטנסין II. כך מופרש פחות אלדוסטרון, הכליה אוגרת פחות מלח ומים, וכלי הדם מתרחבים.');});table(s);}}]});
