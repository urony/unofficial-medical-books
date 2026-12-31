/* מאזן המים: ADH, תעלות מים בצינור המאסף, השתן */
let now,goal,parts;
const mix2=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t)),COL=c=>`rgb(${mix2([250,247,214],[214,140,20],Math.min(1,c/1000))})`,conc=o=>Math.round((80+920*o)/10)*10;
function scene(s,o){now={...o};goal={...o};
 s.draw(E.svg(`<rect width="780" height="700" fill="#fdf3e7"/><rect x="250" y="0" width="120" height="700" fill="#f08a80"/><path d="M250,0 V700 M370,0 V700" stroke="#8d1712" stroke-width="6"/>
 <rect x="8" y="8" width="222" height="236" rx="18" fill="#fff" stroke="#c9d0d8" stroke-width="3"/><svg x="14" y="14" width="210" height="190" viewBox="225 330 420 400"><image href="art/anat_pit.webp" width="900" height="900"/></svg><g id="bad"></g>
 ${s.T(119,234,'היפופיזה',28)}<g id="ad"></g>${s.T(310,690,'דם',34)}
 <rect x="470" y="0" width="150" height="490" fill="#fff"/><rect id="ur" x="470" y="0" width="150" height="490" fill="#f6eeb4"/><path d="M620,0 V490 M470,0 V70 M470,150 V210 M470,290 V350 M470,430 V490" stroke="#8a5a2b" stroke-width="16"/>
 <g id="ch"></g><g id="wt"></g>${s.T(545,40,'צינור מאסף',28)}
 <path d="M470,524 L488,684 H602 L620,524" fill="#eef5fa" stroke="#4a5665" stroke-width="6" stroke-linejoin="round"/><path id="lv" fill="#eee"/><path d="M470,524 L488,684 H602 L620,524" fill="none" stroke="#4a5665" stroke-width="6" stroke-linejoin="round"/>
 ${s.T(700,600,'שתן',32)}<g id="lbl"></g>${s.T(120,300,'ADH בדם',30)}<rect x="24" y="318" width="192" height="26" rx="13" fill="#fff" stroke="#18212c" stroke-width="4"/><rect id="am" x="28" y="322" width="10" height="18" rx="9" fill="#7c3aed"/><g id="q"></g>${s.T(120,420,'ריכוז הדם',30)}<g id="bl"></g>`));
 const w=s.$('#wt'),a=s.$('#ad');parts={f:[...Array(16)].map((_,i)=>({t:i/16,x:[-42,18,-12,44,-30,30,4,-48][i%8],k:i,n:E.el('path',{fill:'#2f86c6'},w)})),
  h:[...Array(6)].map((_,i)=>({t:i/6,n:E.el('circle',{r:11,fill:'#7c3aed',stroke:'#fff','stroke-width':3},a)}))};s.stop();s.frame(d=>tick(s,d));}
const DR=(x,y)=>`M${x},${y-16} C${x+14},${y+3} ${x+10},${y+14} ${x},${y+14} C${x-10},${y+14} ${x-14},${y+3} ${x},${y-16}Z`;
function tick(s,d){for(const k of ['adh','ch','b'])now[k]+=(goal[k]-now[k])*Math.min(1,d*2);const c=now.ch;
 s.$('#am').setAttribute('width',10+174*now.adh);s.$('#am').style.display=goal.hide?'none':'';s.$('#q').innerHTML=goal.hide?s.T(120,342,'?',30):'';
 s.$('#ch').innerHTML=[110,250,390].map(y=>{const g=36*c;return `<path d="M470,${y-40} V${y-g} M470,${y+g} V${y+40}" stroke="#8a5a2b" stroke-width="16"/><path d="M452,${y-g-3} H488 M452,${y+g+3} H488" stroke="#0f6b5c" stroke-width="10" stroke-linecap="round"/>`;}).join('');
 s.$('#ur').setAttribute('fill',COL(conc(c)));const lv=.1+.86*(1-c),y=684-150*lv,q=(684-y)/160*18;s.$('#lv').setAttribute('d',`M${488-q},${y} L488,684 H602 L${602+q},${y}Z`);s.$('#lv').setAttribute('fill',COL(conc(c)));
 s.$('#bl').innerHTML=s.T(120,460,now.b>.62?'מרוכז מדי':now.b<.35?'מהול':'תקין',34,`style="fill:${now.b>.62?'#a3170c':'#18212c'}"`);
 parts.f.forEach(p=>{p.t=(p.t+d*.24)%1;const door=[110,250,390][p.k%3],out=(p.k*7%16)/16<c*.95;let x=545+p.x,y=p.t*500;if(out&&y>door-6){const z=Math.min(1,(y-door+6)/130);x=x+(300+p.k%4*14-x)*z;y=door+z*40+Math.max(0,p.t*500-door-124)*.7;}p.n.setAttribute('d',DR(x,y));p.n.setAttribute('opacity',p.t>.95?.3:1);});
 parts.h.forEach((p,i)=>{p.t=(p.t+d*.3)%1;const on=!goal.hide&&i<Math.round(now.adh*6);p.n.style.display=on?'':'none';const y=60+p.t*600;p.n.setAttribute('cx',p.t<.12?200+p.t*650:278+i%3*14);p.n.setAttribute('cy',p.t<.12?90:y);});}
const M=(s)=>s.meters([{name:'ריכוז השתן',v:conc(goal.ch),max:1000,text:conc(goal.ch)<250?'מהול מאוד':conc(goal.ch)<600?'בינוני':'מרוכז',color:'#b8740e'},{name:'כמות השתן',v:1-goal.ch*.92,max:1,text:goal.ch<.2?'גדולה מאוד':goal.ch<.6?'רגילה':'קטנה',color:'#2f86c6'}]);
const set=(s,o)=>{Object.assign(goal,o);M(s);};
function patient(s,own,resp,right,why){scene(s,{adh:own,ch:resp?own:.05,b:.6,hide:true});M(s);s.react('info','השתן מרובה ומהול, והאדם צמא כל הזמן. רמת ה-ADH עדיין לא ידועה.');
 const [w,a]=s.row([['8 שעות בלי לשתות',()=>{w.disabled=true;a.disabled=false;set(s,{b:.85});s.react('warn','הדם נעשה מרוכז מדי, אבל השתן נשאר מהול ומרובה.');}],['נותנים ADH',()=>{a.disabled=true;set(s,resp?{ch:.92,b:.55}:{});s.react(resp?'ok':'warn',resp?'תעלות המים נפתחו. השתן התמעט והתרכז.':'לא השתנה כמעט דבר. תעלות המים נשארו סגורות.');s.wait(1500,()=>{s.ask('איפה התקלה?',['ההיפופיזה לא מפרישה מספיק ADH','הכליה לא מגיבה ל-ADH'],right,why,()=>{goal.hide=false;if(!resp)now.adh=goal.adh=.95;else{now.adh=.05;goal.adh=.95;}
   s.$('#bad').innerHTML=resp?'<path d="M50,40 L190,180 M190,40 L50,180" stroke="#a3170c" stroke-width="14" stroke-linecap="round"/>':'';s.done();},{keep:true});s.ctl.scrollTop=999;});}]]);a.disabled=true;}
Sim({take:['ADH פותח תעלות מים בצינור המאסף. המים חוזרים לדם, והשתן מתמעט ומתרכז.','בסוכרת תפלה מרכזית חסר ADH. מתן ADH מתקן את המצב.','בסוכרת תפלה כלייתית יש ADH, אבל הכליה לא מגיבה לו.'],note:'מודל להמחשה בלבד. מבחן צמא נעשה רק בהשגחה רפואית.',init(s){s.size(47);},
tasks:[{say:'אדם בריא. נסו את שני הכפתורים, ועקבו אחרי הפתחים בצינור המאסף ואחרי כוס השתן.',run(s){scene(s,{adh:.5,ch:.5,b:.5});M(s);const seen=new Set();s.react('info','הטיפות הכחולות הן מים. הנקודות הסגולות הן ADH.');const e=(k,o,t)=>{seen.add(k);set(s,o);if(seen.size===2)s.done(t,'info');else s.react('info',t);};
  s.row([['לא שותים 8 שעות',()=>e('a',{adh:.95,ch:.93,b:.6},'יש יותר ADH. הפתחים נפתחים, המים חוזרים לדם, והשתן מועט ומרוכז.')],['שותים הרבה מים',()=>e('b',{adh:.08,ch:.1,b:.42},'יש פחות ADH. הפתחים נסגרים, והמים יוצאים בשתן מרובה ומהול.')]]);}},
 {say:'לאדם הזה יש שתן מרובה ומהול. בדקו אותו, וגלו איפה התקלה.',run(s){patient(s,.05,true,0,'הכליה הגיבה מיד כשקיבלה ADH. זו סוכרת תפלה מרכזית.');}},
 {say:'גם לאדם השני יש שתן מרובה ומהול. האם התקלה אותה תקלה?',run(s){patient(s,.95,false,1,'גם כשנתנו ADH התעלות נשארו סגורות. זו סוכרת תפלה כלייתית.');}}]});
