/* מיקרוסקופ וירטואלי: זיהוי אנמיה לפי משטח דם. המקור: המעבדה scope מהמצגת של אורי, והציור של המשטחים הוא הקוד המקורי. בלי סיפורי מטופלים */
const rng=seed=>()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
function smear(cv,type,zoom,seed){const c=cv.getContext('2d'),W=cv.width,H=cv.height,R=rng(seed||7);c.clearRect(0,0,W,H);
  c.save();c.beginPath();c.arc(W/2,H/2,H/2-6,0,7);c.clip();c.fillStyle='#f6eef0';c.fillRect(0,0,W,H);c.translate(W/2,H/2);c.scale(zoom,zoom);c.translate(-W/2,-H/2);
  const base=22,cfg={normal:[110,1,.34],iron:[120,.72,.62],mega:[80,1.35,.18],sickle:[100,1,.3],g6pd:[105,1,.3],aplastic:[45,1,.32]}[type];
  const placed=[];const free=(x,y,r)=>placed.every(p=>Math.hypot(p[0]-x,p[1]-y)>p[2]+r-2);
  const rbc=(x,y,r,pal,col,o)=>{o=o||{};c.save();c.translate(x,y);c.rotate(o.rot||0);c.scale(o.sx||1,o.sy||1);
    if(o.sickle){c.beginPath();c.moveTo(-r*1.4,0);c.quadraticCurveTo(0,-r*1.3,r*1.4,0);c.quadraticCurveTo(0,-r*.45,-r*1.4,0);c.fillStyle='#c2344d';c.fill();c.restore();return;}
    const g=c.createRadialGradient(0,0,r*pal*.3,0,0,r);g.addColorStop(0,'#f7dde2');g.addColorStop(Math.min(.95,pal),'#f1b8c2');g.addColorStop(Math.min(.99,pal+.25),col);g.addColorStop(1,col);
    c.beginPath();if(o.bite){c.arc(0,0,r,.6,2*Math.PI-.6);c.arc(r*1.05,0,r*.5,Math.PI+1.1,Math.PI-1.1,true);}else c.arc(0,0,r,0,7);c.fillStyle=pal<.05?col:g;c.fill();
    if(o.target){c.beginPath();c.arc(0,0,r*.3,0,7);c.fillStyle=col;c.fill();}
    c.restore();};
  for(let k=0;k<cfg[0]*4&&placed.length<cfg[0];k++){const x=R()*W,y=R()*H;let r=base*cfg[1]*(type==='iron'?.75+R()*.5:type==='mega'?.9+R()*.3:.92+R()*.16);if(!free(x,y,r))continue;placed.push([x,y,r]);
    let o={},pal=cfg[2],col='#d64a62';const q=R();
    if(type==='iron'&&q<.12)o={sx:1.6,sy:.55,rot:R()*3};
    if(type==='mega')o={sx:1.2,sy:.88,rot:R()*3};
    if(type==='sickle'){if(q<.35)o={sickle:1,rot:R()*6.3};else if(q<.5)o={target:1};}
    if(type==='g6pd'){if(q<.2)o={bite:1,rot:R()*6.3};else if(q<.32){r*=.8;pal=0;col='#b8233f';}else if(q<.4){r*=1.2;col='#a77fa4';}}
    rbc(x,y,r,pal,col,o);}
  const neut=(x,y,lobes)=>{c.beginPath();c.arc(x,y,base*1.5,0,7);c.fillStyle='#e9dcef';c.fill();c.strokeStyle='#c8b5d6';c.lineWidth=2;c.stroke();c.fillStyle='#5b2a86';
    for(let i=0;i<lobes;i++){const a=i/lobes*Math.PI*1.6-.8;c.beginPath();c.arc(x+Math.cos(a)*base*.7,y+Math.sin(a)*base*.6,base*.42,0,7);c.fill();}};
  /* הערה 4: מקום הנויטרופיל משתנה עם השדה (לפי ה-seed), ולא נשאר קבוע */if(type!=='aplastic')neut(W*(.34+R()*.32),H*(.34+R()*.32),type==='mega'?6:3);
  if(type!=='aplastic')for(let i=0;i<9;i++){c.beginPath();c.arc(R()*W,R()*H,3.5,0,7);c.fillStyle='#7c3aed';c.fill();}
  c.restore();c.beginPath();c.arc(W/2,H/2,H/2-6,0,7);c.lineWidth=12;c.strokeStyle='#1e293b';c.stroke();}

const cv=document.createElement('canvas');cv.width=cv.height=720;
const pic=(t,z,seed)=>{smear(cv,t,z,seed);return cv.toDataURL();};
const REF=pic('normal',3.3,7);
const view=(s,t,z,seed,ref=true)=>s.draw(H.V(`<image href="${pic(t,z,seed)}" x="${ref?0:30}" y="0" width="${ref?600:720}" height="${ref?600:720}"/>${ref?`<image href="${REF}" x="508" y="446" width="272" height="272"/>${s.T(664,436,'תקין, אותה הגדלה',27)}`:''}`));
/* סוג, שאלה, תשובות (הראשונה נכונה), הסבר, רמזים */
const Q=[['iron','מה חריג כאן, ואיזו אנמיה זו?',['חוסר ברזל','חוסר B12 או חומצה פולית','אנמיה אפלסטית'],'התאים קטנים וחיוורים: המרכז הבהיר רחב, כי יש מעט המוגלובין. הגדלים שונים זה מזה, וכמה תאים מוארכים.',['','בחוסר B12 התאים גדולים מהרגיל. השוו לגודל במשטח התקין.','באנמיה אפלסטית יש מעט תאים, אבל הם נראים תקינים. כאן הצורה והצבע שונים.']],
 ['mega','ומה רואים כאן?',['חוסר B12 או חומצה פולית','חוסר ברזל','אנמיה חרמשית'],'התאים גדולים ומעט סגלגלים. לגרעין של הנויטרופיל יש שש אונות, ובמצב תקין יש בדרך כלל עד חמש.',['','בחוסר ברזל התאים קטנים וחיוורים. השוו לגודל במשטח התקין.','חפשו תאים בצורת חרמש. האם יש כאן כאלה?']],
 ['sickle','איזו אנמיה זו?',['אנמיה חרמשית','חוסר ברזל','המוליזה בחוסר G6PD'],'חלק מהתאים בצורת חרמש. לידם יש תאי מטרה, שבמרכזם עיגול כהה.',['','הביטו בצורה של התאים ולא רק בצבע.','בחוסר G6PD התאים נראים נגוסים. חפשו תאים מוארכים עם קצוות חדים.']],
 ['g6pd','התאים נראים "נגוסים". מה הסיבה?',['המוליזה בחוסר G6PD','אנמיה חרמשית','חוסר B12 או חומצה פולית'],'מקרופאגים בטחול הסירו חלק מהתא, ונשאר תא נגוס. יש גם תאים קטנים וכהים, ותאים צעירים, גדולים ומעט כחלחלים.',['','בתא חרמשי התא כולו מתעקם. כאן חסרה חתיכה מהצד.','בחוסר B12 התאים גדולים, אבל השוליים שלהם שלמים.']],
 ['aplastic','מה חסר במשטח הזה?',['כל סוגי התאים: אנמיה אפלסטית','רק הברזל: אנמיה מחוסר ברזל','רק הטסיות: מחלה של טסיות'],'יש מעט תאים אדומים, כמעט אין תאים לבנים ואין טסיות. מח העצם אינו מייצר מספיק.',['','בחוסר ברזל התאים קטנים וחיוורים. כאן הם בגודל ובצבע רגילים, אבל מעטים.','הטסיות באמת חסרות, אבל ספרו גם את התאים האדומים והלבנים.']]];
Sim({take:['גודל התא, הצבע שלו והצורה שלו מכוונים לסוג האנמיה.','תאים קטנים וחיוורים מתאימים לחוסר ברזל. תאים גדולים מתאימים לחוסר B12 או חומצה פולית.','צורה חריגה, כמו חרמש או תא נגוס, מתאימה להרס של תאים.','מעט תאים מכל הסוגים מכוונים לבעיה במח העצם.'],note:'המשטחים מצוירים. האבחנה נקבעת יחד עם בדיקות דם נוספות.',init(s){s.size(46);},
tasks:[{say:'כך נראה משטח דם תקין. הגדילו, ומצאו את התא הלבן ואת הטסיות.',run(s){let z=1,seed=7,ok=false;const d=()=>view(s,'normal',z,seed,false);d();s.react('info','רוב התאים הם תאים אדומים בגודל אחיד, עם מרכז בהיר.');s.slider('הגדלה',1,3,.1,z,v=>v<1.7?'קטנה':v<2.4?'בינונית':'גדולה',v=>{z=v;d();if(v>=2&&!ok){ok=true;s.done('התא הגדול עם הגרעין הסגול הוא נויטרופיל. הנקודות הסגולות הקטנות הן טסיות. זכרו את המראה, הוא יעזור בהמשך.');}});s.row([['לעבור לאזור אחר במשטח',()=>{seed=1+Math.random()*9999|0;d();}]],1);}},
 ...Q.map(([t,say,o,why,no],i)=>({say,run(s){view(s,t,1.5,11+i*37);s.ask('',o,0,why,()=>s.done(why),{no});}}))]});
