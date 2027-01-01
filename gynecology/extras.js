/* תוספות ניסיוניות: מרקר, הערות, כרטיסיות, נקודות חזרה, מצבי תצוגה, דירוג ביטחון, גיבוי, הקראה והתקנה.
   הכול נשמר רק בדפדפן של התלמיד. */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const pg=document.body.dataset.page,BK='sefer-'+document.body.dataset.book,MK=BK+'-marks',CF=BK+'-conf',main=$('main');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild;};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d;}catch(e){return d;}};
const load=()=>{const m=get(MK,{});return{h:m.h||[],b:m.b||[],c:m.c||[]};};
let M=load();
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){alert('הדפדפן לא מאפשר לשמור. ייתכן שזו גלישה פרטית.');return false;}};
const save=()=>put(MK,M);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const title=$('.hd h1')?.textContent||'';
const READ=!['index','questions','glossary','practice','mine','surprise','progress'].includes(pg);
const COL={y:'צהוב',g:'ירוק',b:'תכלת'};
const I=d=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={bm:I('<path d="M6 4h12v17l-6-4-6 4z"/>'),say:I('<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6M19 6a8 8 0 010 12"/>'),stop:I('<rect x="6" y="6" width="12" height="12" rx="2"/>')};

/* ---- עיגון: הציטוט ומה שלפניו ואחריו. עובד גם אם נוספה פסקה לפניו ---- */
const blocks=(root=document)=>$$('main p,main h3,main dd,main dt,main li>div',root).filter(n=>!n.closest('.end,.lab,.mybar,.vbar')&&!n.querySelector('p,h3,dd,dt,li'));
const common=(a,b,rev)=>{let i=0;const n=Math.min(a.length,b.length);while(i<n&&(rev?a[a.length-1-i]===b[b.length-1-i]:a[i]===b[i]))i++;return i;};
function locate(B,h){const T=B.map(b=>b.textContent),old=h.pre===undefined;let best=null,count=0;
 T.forEach((t,i)=>{for(let s=t.indexOf(h.q);s>=0;s=t.indexOf(h.q,s+1)){count++;const ctx=old?0:common(t.slice(0,s),h.pre,true)+common(t.slice(s+h.q.length),h.suf),score=ctx*10+(i===h.i?3:0)+(s===h.s?2:0);if(!best||score>best.score)best={i,s,ctx,score};}});
 if(!best)return null;
 const need=old?0:Math.min(8,h.pre.length+h.suf.length);
 if(best.ctx<need&&(count>1||h.q.length<20))return null;
 if(old&&count>1&&!(best.i===h.i&&best.s===h.s))return null;
 return best;}
const texts=n=>{const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),a=[];while(w.nextNode())a.push(w.currentNode);return a;};
function wrap(block,s,e,h){let pos=0;for(const t of texts(block)){const len=t.length,a=Math.max(s-pos,0),b=Math.min(e-pos,len);pos+=len;if(a>=b)continue;let n=t;if(a)n=n.splitText(a);if(b-a<n.length)n.splitText(b-a);const m=document.createElement('mark');m.className='hl '+h.c+(h.n?' noted':'');m.dataset.h=h.id;n.replaceWith(m);m.append(n);}}
function place(h){const B=blocks(),at=locate(B,h);if(!!h.lost!==!at){h.lost=!at;save();}if(at)wrap(B[at.i],at.s,at.s+h.q.length,h);}
function unwrap(id){$$(`mark[data-h="${id}"]`).forEach(m=>{const p=m.parentNode;m.replaceWith(...m.childNodes);p.normalize();});}

function sheet(html){$('.mysheet')?.remove();const n=el(`<div class="mysheet" role="dialog"><button class="x" aria-label="סגירה">✕</button>${html}</div>`);document.body.append(n);$('.x',n).onclick=()=>n.remove();return n;}
const toast=t=>{$('.toast')?.remove();const n=el(`<div class="toast" role="status">${esc(t)}</div>`);document.body.append(n);setTimeout(()=>n.remove(),2600);};
function cardSheet(card,done){const n=sheet(`<h4>${card.id?'עריכת כרטיסייה':'כרטיסייה חדשה'}</h4><label>השאלה שלכם<textarea class="cq" rows="2" placeholder="כתבו שאלה שהטקסט הזה עונה עליה">${esc(card.q||'')}</textarea></label><label>התשובה<textarea class="ca" rows="3">${esc(card.a||'')}</textarea></label><div class="acts"><button class="go">שמירה</button></div>`);
 $('.go',n).onclick=()=>{const q=$('.cq',n).value.trim(),a=$('.ca',n).value.trim();if(!q||!a){toast('צריך גם שאלה וגם תשובה');return;}M=load();if(card.id){const c=M.c.find(x=>x.id===card.id);if(c){c.q=q;c.a=a;}}else M.c.push({id:'u'+uid(),q,a,p:card.p,t:card.t});if(save()){n.remove();toast('הכרטיסייה נשמרה');done&&done();}};$('.cq',n).focus();}

if(READ&&main){
 /* מצבי תצוגה: ספר מלא, סיכומים, איורים וטבלאות */
 const VK=BK+'-view',vbar=el('<div class="vbar" role="group" aria-label="תצוגה"><button data-v="">הכול</button><button data-v="sum">סיכום</button><button data-v="fig">איורים וטבלאות</button><button data-v="sumfig">סיכום ואיורים</button></div>');
 $('.hd')?.after(vbar);
 const KEEP='figure.fig,.cmp,dl.causes';
 const sumSec=$('main>section.sum'),home_=document.createComment('sum');sumSec?.before(home_);
 const view=v=>{if(sumSec)home_.after(sumSec);$$('.v-off').forEach(n=>n.classList.remove('v-off'));$$('.tofull').forEach(n=>n.remove());
  if(v){$$('main>section[data-s]:not(.end)').forEach(sec=>{const sum=sec.classList.contains('sum');if(v!=='fig'&&sum)return;if(v==='sum'){sec.classList.add('v-off');return;}
    const keep=$$(KEEP,sec);if(!keep.length){sec.classList.add('v-off');return;}
    const walk=n=>{for(const c of [...n.children]){if(c.matches(KEEP)||c.tagName==='H2')continue;if(keep.some(k=>c.contains(k)))walk(c);else c.classList.add('v-off');}};walk(sec);
    keep.forEach(k=>{const b=el('<button class="tofull">לטקסט שליד</button>');b.onclick=()=>{view('');k.scrollIntoView({block:'center'});};k.after(b);});});}
  if(v==='sumfig'&&sumSec)$('main>section[data-s]').before(sumSec);
  $$('.chips a').forEach(a=>{const s=$(a.hash);a.hidden=!!s&&s.classList.contains('v-off');});
  $$('button',vbar).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
  try{sessionStorage.setItem(VK,v);}catch(e){}};
 vbar.onclick=e=>{const b=e.target.closest('[data-v]');if(b){view(b.dataset.v);vbar.scrollIntoView({block:'nearest'});}};

 let fix=location.hash.startsWith('#fix-')?location.hash.slice(5):null;
 M.h.filter(h=>h.p===pg).forEach(place);
 let v0='';try{v0=sessionStorage.getItem(VK)||'';}catch(e){}
 view(location.hash?'':v0);
 addEventListener('hashchange',()=>view(''));

 /* סרגל סימון: מופיע כשמסמנים טקסט */
 const bar=el(`<div class="selbar" hidden>${Object.entries(COL).map(([c,n])=>`<button class="dot ${c}" data-c="${c}" aria-label="מרקר ${n}"></button>`).join('')}<button data-note>הערה</button><button data-card>כרטיסייה</button></div>`);
 document.body.append(bar);let pick=null;
 const selection=()=>{const S=getSelection();if(!S.rangeCount||S.isCollapsed)return null;const r=S.getRangeAt(0),out=[];blocks().forEach((b,i)=>{if(!r.intersectsNode(b))return;let pos=0,s=null,e=null;for(const t of texts(b)){if(r.intersectsNode(t)){const a=t===r.startContainer?r.startOffset:0,z=t===r.endContainer?r.endOffset:t.length;if(z>a){if(s===null)s=pos+a;e=pos+z;}}pos+=t.length;}if(s===null)return;const all=b.textContent,q=all.slice(s,e);if(q.trim())out.push({i,s,q,pre:all.slice(Math.max(0,s-40),s),suf:all.slice(e,e+40),ctx:all.slice(Math.max(0,s-200),e+200),at:Math.min(s,200)});});return out.length?out:null;};
 document.addEventListener('selectionchange',()=>{const p=selection();if(p){pick=p;bar.hidden=false;}else setTimeout(()=>{if(!selection())bar.hidden=true;},200);});
 bar.addEventListener('pointerdown',e=>e.preventDefault());
 const done=()=>{getSelection().removeAllRanges();bar.hidden=true;pick=null;};
 bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!pick)return;M=load();
  if(b.hasAttribute('data-card')){const a=pick.map(x=>x.q.trim()).join(' ');done();cardSheet({a,p:pg,t:title});return;}
  if(fix){const old=M.h.find(x=>x.id===fix);if(old){const made=pick.map((x,k)=>({id:k?uid():old.id,g:old.g,p:pg,t:title,c:old.c,n:k?'':old.n,...x}));M.h=M.h.filter(x=>x.g!==old.g).concat(made);if(save()){made.forEach(place);toast('הסימון שויך מחדש');}fix=null;$('.fixbar')?.remove();done();return;}}
  const g=uid(),made=pick.map(x=>({id:uid(),g,p:pg,t:title,c:b.dataset.c||'y',n:'',...x}));M.h.push(...made);if(!save())return;made.forEach(place);done();if(b.hasAttribute('data-note'))edit(made[0].id);});
 if(fix){const h=M.h.find(x=>x.id===fix);if(h)document.body.append(el(`<div class="fixbar" role="status">סמנו את הטקסט המתאים לסימון: "${esc(h.q.slice(0,60))}" ולחצו על צבע.</div>`));}
 function edit(id){M=load();const h=M.h.find(x=>x.id===id);if(!h)return;let col=h.c;const n=sheet(`<h4>הסימון שלכם</h4><blockquote>${esc(h.q)}</blockquote><div class="cols">${Object.entries(COL).map(([c,t])=>`<button class="dot ${c}" data-c="${c}" aria-label="${t}" aria-pressed="${c===col}"></button>`).join('')}</div><label>הערה<textarea rows="3" placeholder="מה חשוב לזכור כאן?">${esc(h.n)}</textarea></label><div class="acts"><button class="go">שמירה</button><button class="del">מחיקת הסימון</button></div>`);
  $('.cols',n).onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;col=b.dataset.c;$$('.cols button',n).forEach(x=>x.setAttribute('aria-pressed',x===b));};
  $('.go',n).onclick=()=>{h.n=$('textarea',n).value.trim();M.h.filter(x=>x.g===h.g).forEach(x=>{x.c=col;$$(`mark[data-h="${x.id}"]`).forEach(m=>m.className='hl '+col+(x.n?' noted':''));});save();n.remove();toast('נשמר');};
  $('.del',n).onclick=()=>{const gone=M.h.filter(x=>x.g===h.g);M.h=M.h.filter(x=>x.g!==h.g);save();gone.forEach(x=>unwrap(x.id));n.remove();};}
 main.addEventListener('click',e=>{const m=e.target.closest('mark.hl');if(m&&!e.target.closest('.gl')&&getSelection().isCollapsed)edit(m.dataset.h);});

 /* שני סמלים קטנים בשורת הכותרת: נקודת חזרה והקראה */
 const synth=window.speechSynthesis;let speaking=null;
 const stop=()=>{if(!speaking)return;synth.cancel();speaking.innerHTML=IC.say;speaking.classList.remove('on');speaking=null;};
 addEventListener('pagehide',stop);
 $$('main>section[data-s]:not(.end)').forEach(sec=>{const h=$('h2',sec);if(!h)return;const row=el(`<span class="mybar"><button class="bm" title="לחזור לכאן">${IC.bm}</button>${synth?`<button class="say-b" title="הקראה" aria-label="הקראה">${IC.say}</button>`:''}</span>`);h.append(row);
  const key=pg+'#'+sec.id,bm=$('.bm',row),draw=()=>{const on=M.b.some(x=>x.k===key);bm.classList.toggle('on',on);bm.setAttribute('aria-pressed',on);bm.setAttribute('aria-label',on?'ביטול נקודת החזרה':'לחזור לכאן');};draw();
  bm.onclick=()=>{M=load();const was=M.b.some(x=>x.k===key);if(was)M.b=M.b.filter(x=>x.k!==key);else M.b.push({k:key,t:title,s:sec.dataset.s});if(save()){draw();toast(was?'נקודת החזרה הוסרה':'נשמר ב"הסימונים שלי"');}};
  const s=$('.say-b',row);if(s)s.onclick=()=>{if(speaking===s)return stop();stop();const voices=synth.getVoices(),he=voices.find(v=>/^(he|iw)/i.test(v.lang));if(voices.length&&!he){toast('לא נמצא במכשיר קול בעברית');return;}
    const parts=blocks().filter(b=>sec.contains(b)&&!b.closest('.v-off')).flatMap(b=>b.textContent.match(/[^.!?;:]+[.!?;:]*/g)||[]).map(x=>x.trim()).filter(Boolean);if(!parts.length)return;
    speaking=s;s.innerHTML=IC.stop;s.classList.add('on');let k=0;const next=()=>{if(speaking!==s)return;if(k>=parts.length)return stop();const u=new SpeechSynthesisUtterance(parts[k++]);u.lang='he-IL';if(he)u.voice=he;u.rate=.95;u.onend=next;u.onerror=()=>{if(speaking===s){stop();toast('ההקראה לא זמינה במכשיר הזה');}};synth.speak(u);};next();};});
 if(location.hash.startsWith('#h-')||fix){const m=$(`mark[data-h="${fix||location.hash.slice(3)}"]`);if(m)setTimeout(()=>m.scrollIntoView({block:'center'}),100);}
}

/* ---- בעמוד השאלות, אחרי התשובה: "איך הלך?" וכוכבית לשמירה ---- */
if(pg==='questions'){const strip=n=>{if(!n)return'';const d=n.cloneNode(true);$$('.back,.self,.qn,.show,.exp',d).forEach(x=>x.remove());return d.textContent.replace(/\s+/g,' ').trim();};
 const saved=q=>load().c.some(c=>c.id==='q'+q.id);
 const star=(q,b)=>{const on=saved(q);b.textContent=on?'★ נשמר בסימונים שלי':'☆ לשמור בסימונים שלי';b.setAttribute('aria-pressed',on);};
 const toggle=q=>{M=load();if(saved(q))M.c=M.c.filter(c=>c.id!=='q'+q.id);else{const right=q.matches('.mc')?$(`[data-o="${q.dataset.a}"] span`,q).textContent+'. ':'';
   M.c.push({id:'q'+q.id,q:strip($('.qt',q)||q),a:right+strip($('.exp',q).firstElementChild?.parentElement),p:'words',t:'משאלות התרגול'});
   const c=M.c[M.c.length-1];if(!c.a)c.a=$('.exp',q).textContent.replace(/\s+/g,' ').trim();}save();};
 const add=q=>{const exp=$('.exp',q),mc=q.matches('.mc');if($('.after-q',q))return;
  const row=el(`<div class="after-q">${mc?'<div class="confask"><span>איך הלך?</span><button data-l="know">ידעתי</button><button data-l="hes">התלבטתי</button><button data-l="guess">לא ידעתי</button></div>':''}<button class="keep"></button></div>`);exp.after(row);
  const draw=()=>{const c=get(CF,{})[q.id];$$('[data-l]',row).forEach(b=>b.setAttribute('aria-pressed',!!c&&c.c===b.dataset.l));star(q,$('.keep',row));};draw();
  row.onclick=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();
   if(b.dataset.l){const C=get(CF,{}),right=!$('.ops .no',q);C[q.id]={c:b.dataset.l,ok:right&&b.dataset.l!=='guess'};put(CF,C);
     if(b.dataset.l!=='know'||!right)document.dispatchEvent(new CustomEvent('sefer-flag',{detail:{id:q.id,on:true}}));
     toast(b.dataset.l==='know'?'נרשם':'נוסף ל"שאלות לחזור עליהן"');}
   else toggle(q);draw();};};
 const scan=()=>$$('.q').forEach(q=>{const exp=$('.exp',q);if(!exp)return;if(exp.hidden)$('.after-q',q)?.remove();else add(q);});
 new MutationObserver(scan).observe(main,{subtree:true,attributes:true,attributeFilter:['hidden']});scan();}

/* ---- "הסימונים שלי": לפי פרקים, עם סינון ---- */
if(pg==='mine'){const box=$('#mine'),ORDER=(window.CHAPTER_ORDER||[]);let type='',color='';
 const draw=()=>{M=load();const H=M.h.filter((h,i)=>M.h.findIndex(x=>x.g===h.g)===i);
  const items=[...M.b.map(b=>{const p=b.k.split('#')[0];return{type:'b',p,t:b.t,html:`<a href="${esc(b.k.replace('#','.html#'))}">${IC.bm} נקודת חזרה: ${esc(b.s)}</a><button data-delb="${esc(b.k)}">הסרה</button>`};}),
   ...H.map(h=>{const G=M.h.filter(x=>x.g===h.g),lost=G.some(x=>x.lost);return{type:h.n?'n':'h',p:h.p,t:h.t,color:h.c,html:`<a href="${esc(h.p)}.html#${lost?'fix-':'h-'}${esc(h.id)}"><mark class="hl ${esc(h.c)}">${esc(G.map(x=>x.q).join(' … '))}</mark>${h.n?`<em>${esc(h.n)}</em>`:''}${lost?'<strong>הטקסט בספר השתנה. הקישו כדי לשייך מחדש.</strong>':''}</a><button data-delh="${esc(h.g)}">מחיקה</button>`};}),
   ...M.c.map(c=>({type:'c',p:c.p,t:c.t,html:`<div><b>${esc(c.q)}</b><em>${esc(c.a)}</em></div><span><button data-edc="${esc(c.id)}">עריכה</button><button data-delc="${esc(c.id)}">מחיקה</button></span>`}))];
  const shown=items.filter(x=>(!type||x.type===type)&&(!color||x.color===color)),pages=[...new Set(shown.map(x=>x.p))].sort((a,b)=>ORDER.indexOf(a)-ORDER.indexOf(b));
  const seg=(k,cur,o)=>`<div class="seg" role="group">${o.map(([v,t])=>`<button data-${k}="${v}" aria-pressed="${cur===v}">${t}</button>`).join('')}</div>`;
  box.innerHTML=seg('type',type,[['','הכול'],['h','סימונים'],['n','הערות'],['c','כרטיסיות'],['b','נקודות חזרה']])+((type===''||type==='h'||type==='n')&&H.length?seg('color',color,[['','כל הצבעים'],...Object.entries(COL)]):'')+
   (pages.length?pages.map(p=>{const L=shown.filter(x=>x.p===p);return `<h2><span>${esc(L[0].t||p)}</span></h2><ul class="mylist">${L.map(x=>`<li>${x.html}</li>`).join('')}</ul>`;}).join(''):`<p>${items.length?'אין פריטים מהסוג הזה.':'עוד אין כאן כלום. בפרק, סמנו טקסט ויופיעו מרקר, הערה וכרטיסייה. הסמל ליד כותרת שומר נקודת חזרה.'}</p>`);};
 /* בדיקה אם הסימונים עדיין נמצאים בטקסט (עובד באתר; בקובץ מקומי מתעדכן בביקור בפרק) */
 const check=async()=>{if(!location.protocol.startsWith('http'))return;M=load();for(const p of new Set(M.h.map(h=>h.p))){try{const d=new DOMParser().parseFromString(await(await fetch(p+'.html')).text(),'text/html'),B=blocks(d);M.h.filter(h=>h.p===p).forEach(h=>h.lost=!locate(B,h));}catch(e){}}save();draw();};
 draw();check();
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;M=load();
  if('type'in d){type=d.type;color='';return draw();}if('color'in d){color=d.color;return draw();}
  if(d.edc)return cardSheet(M.c.find(x=>x.id===d.edc),draw);
  if(d.delb)M.b=M.b.filter(x=>x.k!==d.delb);else{if(!confirm('למחוק?'))return;if(d.delh)M.h=M.h.filter(x=>x.g!==d.delh);if(d.delc)M.c=M.c.filter(x=>x.id!==d.delc);}save();draw();});
 /* גיבוי ושחזור */
 const keys=()=>Object.keys(localStorage).filter(k=>k.startsWith(BK+'-'));
 $('#backup').onclick=()=>{const data={book:BK,version:2,when:new Date().toISOString(),items:Object.fromEntries(keys().map(k=>[k,localStorage.getItem(k)]))};const a=el('<a></a>');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download=`גיבוי הספר ${$('.dh')?.textContent||''}.json`;document.body.append(a);a.click();a.remove();toast('קובץ הגיבוי ירד למכשיר');};
 const okMarks=m=>m&&typeof m==='object'&&(m.h||[]).every(h=>h&&typeof h.id==='string'&&typeof h.q==='string'&&typeof h.p==='string'&&/^[\w-]+$/.test(h.p)&&h.c in COL)&&(m.b||[]).every(b=>b&&/^[\w-]+#[\w-]+$/.test(b.k))&&(m.c||[]).every(c=>c&&typeof c.q==='string'&&typeof c.a==='string'&&typeof c.id==='string');
 $('#restore').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(d.book!==BK||!d.items||!(d.version<=2||d.version===undefined))throw 0;
   const items=Object.entries(d.items).filter(([k,v])=>k.startsWith(BK+'-')&&typeof v==='string');let inc={};for(const[k,v]of items)if(k===MK){inc=JSON.parse(v);if(!okMarks(inc))throw 0;}
   if(!confirm('לשחזר מהגיבוי? סימונים וכרטיסיות יתווספו למה שיש. ההתקדמות בשאלות ובתרגול תוחלף במה שבגיבוי.'))return;
   const cur=load(),join=(a,b,id)=>[...new Map([...a,...(b||[])].map(x=>[x[id],x])).values()];
   for(const[k,v]of items)if(k!==MK)localStorage.setItem(k,v);
   put(MK,{h:join(cur.h,inc.h,'id'),b:join(cur.b,inc.b,'k'),c:join(cur.c,inc.c,'id')});location.reload();}catch(x){alert('זה לא קובץ גיבוי תקין של הספר הזה.');}e.target.value='';};}

/* ---- חזרה לפרק: מי שעבר מפרק לתרגול חוזר לאותה נקודה ---- */
{const LAST=BK+'-last';
 try{if(READ){const keep=()=>sessionStorage.setItem(LAST,JSON.stringify({p:pg,t:title,y:Math.round(scrollY)}));addEventListener('pagehide',keep);
   if(sessionStorage.getItem(BK+'-go')===pg){sessionStorage.removeItem(BK+'-go');const L=JSON.parse(sessionStorage.getItem(LAST));if(L&&L.p===pg){history.scrollRestoration='manual';addEventListener('load',()=>setTimeout(()=>{scrollTo({top:L.y,behavior:'instant'});history.scrollRestoration='auto';},200));}}}
  else if(pg!=='index'){const L=JSON.parse(sessionStorage.getItem(LAST));if(L&&/^[\w-]+$/.test(L.p)){const a=el(`<a class="tochap" href="${L.p}.html">→ חזרה לפרק: ${esc(L.t)}</a>`);a.onclick=()=>sessionStorage.setItem(BK+'-go',L.p);document.body.append(a);document.body.classList.add('has-tochap');}}
  else sessionStorage.removeItem(LAST);}catch(e){}}

/* ---- התקנה כאפליקציה ועבודה בלי אינטרנט ---- */
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
let ask=null;const btn=$('#install');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;});
if(btn)btn.onclick=async()=>{if(ask){ask.prompt();await ask.userChoice;ask=null;return;}sheet('<h4>התקנה כאפליקציה</h4><p><b>אייפון:</b> פותחים את הספר ב-Safari, לוחצים על כפתור השיתוף ובוחרים "הוספה למסך הבית".</p><p><b>אנדרואיד:</b> בתפריט של הדפדפן (שלוש נקודות) בוחרים "התקנת אפליקציה" או "הוספה למסך הבית".</p><p><b>מחשב:</b> ב-Chrome או ב-Edge מופיע סמל התקנה בשורת הכתובת.</p>');};
})();
