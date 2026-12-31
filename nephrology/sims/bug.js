/* המסלול של החיידק. כל מתג הוא הגנה. התוצאה נקבעת רק לפי ההגנות, בלי אקראיות */
const D0={long:true,flow:true,empty:true,valve:true};let D={...D0},cur=[-1,0];
const K=.6,ox=390-391*K,oy=8-190*K,M=([x,y])=>[ox+x*K,oy+y*K];
const PTH=[[565,620],[391,608+0],...[[391,1090],[391,940],[476,862],[532,650],[478,413],[530,318],[575,300]].map(M)];
const LV=()=>{const mul=!D.flow||!D.empty;if(mul)return D.valve?3:8;return D.long?2:2.9;};
function draw(s,p,mood){const mul=mood==='kid'?3:mood==='bl'?2:0,B=(x,y,n)=>[...Array(n)].map((_,i)=>`<g transform="translate(${x+(i*53%90)-45},${y+(i*31%50)-25}) rotate(${i*47})"><rect x="-11" y="-5.5" width="22" height="11" rx="5.5" fill="#6fae34" stroke="#24470c" stroke-width="3"/></g>`).join('');
 const dw=D.flow?1:0;
 s.draw(`<svg viewBox="0 0 780 640">${N.tract(140,8,K,[-25,190,825,1168],(mul>=2?'<ellipse cx="391" cy="918" rx="118" ry="98" fill="#f3cf62" stroke="#c23327" stroke-width="12"/>':'')+(mul===3?'<ellipse cx="578" cy="318" rx="92" ry="135" fill="#e2543f" opacity=".55"/>':'')+(D.long?'':'<rect x="360" y="1108" width="62" height="70" fill="#fff"/>'))}
 <path d="M0,${D.long?596:560} H780 V640 H0Z" fill="#f0c3a4"/><path d="M0,${D.long?596:560} H780" stroke="#a8683f" stroke-width="5"/>
 <ellipse cx="391" cy="${D.long?598:562}" rx="20" ry="8" fill="#7a3a22"/><ellipse cx="565" cy="${D.long?600:564}" rx="26" ry="11" fill="#5d2a17"/>${s.T(660,632,'פי הטבעת',28)}${s.T(300,632,'פתח השופכה',28)}
 ${s.T(170,90,'כליה',30)}${s.T(600,360,'שופכן',30)}${s.T(210,452,'שלפוחית',30)}
 ${D.flow?`<g stroke="#1b6fae" stroke-width="7" stroke-linecap="round" stroke-dasharray="4 20" fill="none"><path id="fl" d="M391,470 V${D.long?590:556}"/></g>`+N.arrow(330,500,330,570,'#1b6fae',8)+s.T(230,545,'שטיפה',28,'style="fill:#124d7b"'):''}
 <g transform="translate(${M([476,862])})">${D.valve?'<path d="M-24,6 L4,20 M24,-8 L4,20" stroke="#155c33" stroke-width="9" stroke-linecap="round"/>':'<path d="M-24,6 L-30,30 M24,-8 L36,14" stroke="#a3170c" stroke-width="9" stroke-linecap="round"/>'}</g>${s.T(610,430,D.valve?'המסתם סגור':'המסתם פתוח',28,`style="fill:${D.valve?'#155c33':'#a3170c'}"`)}
 ${mul>=2?B(391,445,12):''}${mul===3?B(...M([575,310]),12):''}
 <image id="ec" href="art/guide_ecoli.webp" x="${p[0]-46}" y="${p[1]-52}" width="92" height="92"/></svg>`);cur=p;}
function send(s,done){draw(s,PTH[0]);const L=LV(),st=Math.min(L,8);s.stop();const e=()=>s.$('#ec');s.react('info','החיידק בדרך...');
 const seg=t=>{const i=Math.min(PTH.length-2,Math.floor(t)),f=t-i,a=PTH[i],b=PTH[i+1];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];};
 let q=[];s.move(900+st*520,p=>{const [x,y]=seg(p*st);e().setAttribute('x',x-46);e().setAttribute('y',y-52);q=[x,y];},()=>{
  if(L<3){s.move(900,p=>{e().setAttribute('x',q[0]-46-p*120);e().setAttribute('y',q[1]-52+p*(560-q[1]));e().setAttribute('opacity',1-p*.7);},()=>done(L));}
  else{draw(s,q,L===8?'kid':'bl');done(L);}});}
const TX={long:'שופכה ארוכה',flow:'שתייה מרובה, וזרימת שתן חזקה',empty:'מתרוקנים בזמן, לא מתאפקים',valve:'המסתם בכניסת השופכן סוגר היטב'};
function panel(s,after){for(const k in TX)s.toggle(TX[k],D[k],v=>{D[k]=v;draw(s,PTH[0]);s.react('info',{long:v?'שופכה ארוכה: לחיידק יש דרך ארוכה יותר.':'שופכה קצרה, כמו אצל נשים: הדרך לשלפוחית קצרה.',flow:v?'הרבה שתן שוטף את השופכה.':'מעט שתן: כמעט אין שטיפה.',empty:v?'השלפוחית מתרוקנת לעיתים קרובות.':'שתן עומד בשלפוחית שעות. לחיידק יש זמן להתרבות.',valve:v?'המסתם סגור: שתן לא חוזר למעלה.':'המסתם לא נסגר: שתן חוזר מהשלפוחית אל הכליה.'}[k]);});
 const b=s.foot('שולחים חיידק',()=>{b.disabled=true;s.ctl.querySelectorAll('button').forEach(x=>x.disabled=true);send(s,L=>{s.ctl.querySelectorAll('button').forEach(x=>x.disabled=false);b.disabled=false;after(L);});});}
Sim({take:['זרימת השתן שוטפת חיידקים החוצה. לכן שותים הרבה ולא מתאפקים.','המסתם בכניסת השופכן מונע משתן ומחיידקים לעלות אל הכליה.','כשהשלפוחית מודלקת והמסתם לא סוגר, הזיהום עלול להגיע לכליה.'],note:'מודל פשוט. במציאות יש גם הגנות נוספות, כמו מערכת החיסון ורירית השלפוחית.',init(s){s.size(47);},
tasks:[{say:'חיידק מהמעי מנסה להגיע אל דרכי השתן. כל ההגנות פועלות. שלחו אותו, ועקבו אחריו.',run(s){D={...D0};draw(s,PTH[0]);s.react('info','החיידק E. coli חי במעי, ושם הוא לא מזיק.');const b=s.foot('שולחים חיידק',()=>{b.disabled=true;send(s,()=>s.done('החיידק נכנס לשופכה, וזרם השתן שטף אותו החוצה.'));});}},
 {say:'כבו הגנה אחת, ושלחו שוב. איזה שינוי מאפשר לחיידק להתרבות בשלפוחית?',run(s){D={...D0};draw(s,PTH[0]);panel(s,L=>{if(L===3)s.done('החיידק התרבה בשתן שנשאר בשלפוחית. זו דלקת בשלפוחית: צריבה ותכיפות.');else if(L===8)s.react('warn','כיביתם יותר מהגנה אחת, והזיהום עלה עד הכליה. הדליקו הכול, וכבו רק אחת.');else s.react('info',L<2.5?'החיידק נשטף החוצה עוד בשופכה. נסו הגנה אחרת.':'החיידק הגיע עד השלפוחית, אבל נשטף משם. נסו הגנה אחרת.');});}},
 {say:'הפעם גרמו לחיידק להגיע עד הכליה. אילו הגנות צריך לכבות?',run(s){D={...D0};draw(s,PTH[0]);panel(s,L=>{if(L===8)s.done('שני דברים קרו יחד: החיידק התרבה בשלפוחית, והמסתם הפתוח איפשר לשתן הנגוע לעלות. זו דלקת באגן הכליה.');else s.react('info',L===3?'החיידק התרבה בשלפוחית, אבל המסתם עצר אותו שם.':D.valve?'החיידק נשטף החוצה.':'המסתם פתוח, אבל החיידק נשטף לפני שהתרבה בשלפוחית.');});}},
 {say:'הזיהום הגיע לכליה. אילו סימנים יצטרפו לצריבה ולתכיפות?',run(s){D={...D0,flow:false,valve:false};draw(s,PTH[8],'kid');s.ask('',['חום גבוה וכאב במותן','הרבה שתן דליל, וצמא','ירידה בלחץ הדם לאחר ארוחה'],0,'חום וכאב במותן מכוונים לדלקת באגן הכליה, ולא רק בשלפוחית.',()=>s.done());}}]});
