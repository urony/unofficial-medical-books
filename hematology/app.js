(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],pg=document.body.dataset.page,KEY='sefer-'+(document.body.dataset.book||'nephro')+'-1';
let S={};try{S=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild;};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const X='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';

/* קרדיט קבוע בסרגל העליון, ליד החיפוש. בטלפון הוא יורד לשורה קטנה משלו (app.css) */
{const b=$('.bar [data-open=find]')||$('.bar [data-open=size]');b&&b.before(el('<span class="cred">פיתח ד"ר אורי העליון</span>'));}

/* גודל טקסט */
const SZ=[16,18,20,23],fs=()=>document.documentElement.style.setProperty('--fs',SZ[S.fs??1]+'px');fs();

/* שכבות: כפתור "חזרה" של הטלפון סוגר את השכבה ולא יוצא מהספר */
let top=null,from=null,y0=0;
function open(node,onclose){close(true);from=document.activeElement;top={node,onclose};if(!node.isConnected)document.body.append(node);document.body.classList.add('lock');history.scrollRestoration='manual';history.pushState({layer:1},'');const f=node.querySelector('input,button');f&&f.focus({preventScroll:true});}
function close(silent){if(!top)return;const t=top;top=null;t.onclose?t.onclose():t.node.remove();document.body.classList.remove('lock');if(from&&from.isConnected)from.focus({preventScroll:true});if(!silent&&history.state&&history.state.layer)history.back();else if(silent&&history.state&&history.state.layer){history.replaceState({},'');history.scrollRestoration='auto';}}
addEventListener('popstate',()=>{setTimeout(()=>{if(!top){history.scrollRestoration='auto';spy();}},60);if(top){const t=top;top=null;t.onclose?t.onclose():t.node.remove();document.body.classList.remove('lock');if(from&&from.isConnected)from.focus({preventScroll:true});}});
addEventListener('message',e=>{const f=top&&$('iframe',top.node);if(f&&e.source===f.contentWindow&&e.data==='close-lab')close();});
addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Tab'&&top){const f=$$('a[href],button,input,select,iframe',top.node).filter(x=>x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}});
document.addEventListener('pointerdown',e=>{if(top&&(top.node.matches('.sheet,.side'))&&!top.node.contains(e.target)){e.preventDefault();document.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();},{capture:true,once:true});close();}},true);

const layers={
 toc(){const n=$('#toc');n.classList.add('open');open(n,()=>n.classList.remove('open'));},
 size(){const n=el(`<div class="sheet" role="dialog" aria-label="גודל הטקסט"><button class="ib" data-close aria-label="סגירה">${X}</button><h4>גודל הטקסט</h4><div class="sz">${SZ.map((s,i)=>`<button data-fs="${i}" style="font-size:${s}px" class="${(S.fs??1)===i?'on':''}">אבג</button>`).join('')}</div></div>`);
  n.onclick=e=>{const b=e.target.closest('[data-fs]');if(!b)return;const m=anchor();S.fs=+b.dataset.fs;save();fs();$$('.on',n).forEach(x=>x.classList.remove('on'));b.classList.add('on');m&&scrollBy(0,m.n.getBoundingClientRect().top-m.t);};open(n);},
 find(){const n=el(`<div class="full find" role="dialog" aria-label="חיפוש בספר"><div class="top"><input type="search" placeholder="מה מחפשים?" aria-label="חיפוש בספר" enterkeyhint="search"><button class="ib" data-close aria-label="סגירה">${X}</button></div><div class="res" aria-live="polite"></div></div>`),i=$('input',n),r=$('.res',n);
  const norm=s=>s.toLowerCase().replace(/[־‑–]/g,'-').replace(/ריפלוקס/g,'רפלוקס').replace(/אריתרופו(אטין|יטין)/g,'אריתרופויאטין').replace(/טרומבוקסן/g,'תרומבוקסן').replace(/אוראה/g,'אוריאה').replace(/פלסמ(?=[הת])/g,'פלזמ').replace(/הפצידין/g,'הפסידין').replace(/פרותרומבין/g,'פרוטרומבין');
  const run=()=>{const q=norm(i.value.trim());if(q.length<2){r.innerHTML='<p class="none">כתבו מילה, למשל: פריטין, קרישה, MCV.</p>';return;}const w=q.split(/\s+/),out=[];
   for(const d of window.IDX||[]){const t=norm(d[4]);if(!w.every(x=>t.includes(x)))continue;out.push([d,t.includes(q)?t.indexOf(q):t.indexOf(w[0])]);}
   r.innerHTML=out.length?`<p class="none">${out.length===1?'תוצאה אחת':out.length+' תוצאות'}</p>`+out.slice(0,80).map(([d,k])=>{const a=Math.max(0,d[4].lastIndexOf(' ',Math.max(0,k-40))),s=(a?'…':'')+d[4].slice(a,a+170)+(d[4].length>a+170?'…':'');let h=esc(s);w.forEach(x=>{const m=norm(h).indexOf(esc(x));if(m>=0&&!h.slice(0,m).endsWith('<mark'))h=w.length===1?h.slice(0,m)+'<mark>'+h.slice(m,m+x.length)+'</mark>'+h.slice(m+x.length):h;});return `<a href="${d[0]}.html#${d[1]}"><small>${esc(d[2])}${d[3]?', '+esc(d[3]):''}</small>${h}</a>`;}).join(''):'<p class="none">לא נמצא בספר. נסו מילה קצרה יותר או את השם הלועזי.</p>';};
  i.oninput=run;r.onclick=e=>{const a=e.target.closest('a');if(!a)return;const u=new URL(a.href);if(u.pathname===location.pathname){e.preventDefault();close(true);history.replaceState({},'',u.hash);jump(u.hash);}};
  open(n);if(window.IDX)run();else{const s=document.createElement('script');s.src='search.js?'+window.V;s.onload=run;document.head.append(s);run();}}
};
document.addEventListener('click',e=>{const t=e.target,q=s=>t.closest(s);let b;
 if(b=q('[data-open]'))return layers[b.dataset.open]();
 if(q('[data-close]'))return close();
 if((b=q('.side a'))&&top){const u=new URL(b.href);if(u.pathname===location.pathname&&u.hash){e.preventDefault();close(true);history.replaceState({},'',u.hash);jump(u.hash);}return;}
 if(b=q('.gl')){const g=window.GL[b.dataset.g];if(!g)return;open(el(`<div class="sheet" role="dialog" aria-label="${esc(g[0])}"><button class="ib" data-close aria-label="סגירה">${X}</button><h4>${esc(g[0])}</h4><bdi dir="ltr">${esc(g[1])}</bdi><p>${esc(g[2]).replace(/[A-Za-z][A-Za-z0-9 \-]*[A-Za-z0-9]|[A-Za-z]/g,'<bdi>$&</bdi>')}</p></div>`));return;}
 if(b=q('[data-lab]')){const u=b.dataset.lab;open(el(`<div class="full" role="dialog" aria-label="${esc(b.dataset.t)}"><div class="top"><button class="bk" data-close>חזרה לספר</button><b>${esc(b.dataset.t)}</b>${/^http/.test(u)?`<a href="${u}" target="_blank" rel="noopener">חלון נפרד</a>`:''}</div><iframe src="${u}" title="${esc(b.dataset.t)}" allow="autoplay"></iframe></div>`));return;}
 if(b=q('.zoom'))return view(b);
});

/* הגדלת איור: צביטה, גרירה, הקשה כפולה */
function view(b){const im=$('img',b),n=el(`<div class="full view" role="dialog" aria-label="איור מוגדל"><div class="top"><b>${esc(im.alt)}</b><button class="zb" data-k="1.5" aria-label="הגדלה">+</button><button class="zb" data-k="0.667" aria-label="הקטנה">−</button><button class="ib" data-close aria-label="סגירה">${X}</button></div><div class="pan"><img src="${b.dataset.z}" alt="${esc(im.alt)}" draggable="false"></div></div>`);
 open(n);const p=$('.pan',n),g=$('img',p),w=+im.getAttribute('width'),h=+im.getAttribute('height');g.width=w;g.height=h;let s=1,x=0,y=0,min=1;const pts=new Map();let last=0,moved=0;
 const put=()=>{const W=p.clientWidth,H=p.clientHeight;s=Math.min(Math.max(s,min),Math.max(4*min,2.2));const iw=w*s,ih=h*s;x=iw<=W?(W-iw)/2:Math.min(0,Math.max(W-iw,x));y=ih<=H?(H-ih)/2:Math.min(0,Math.max(H-ih,y));g.style.transform=`translate(${x}px,${y}px) scale(${s})`;};
 const fit=()=>{min=Math.min(p.clientWidth/w,p.clientHeight/h);s=min;put();};
 const zoom=(k,cx,cy)=>{const o=s;s=Math.min(Math.max(s*k,min),Math.max(4*min,2.2));x=cx-(cx-x)*s/o;y=cy-(cy-y)*s/o;put();};
 fit();new ResizeObserver(()=>{const at=s<=min*1.01;min=Math.min(p.clientWidth/w,p.clientHeight/h);at?fit():put();}).observe(p);
 n.addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(k)zoom(+k.dataset.k,p.clientWidth/2,p.clientHeight/2);});
 p.onpointerdown=e=>{p.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);moved=0;};
 p.onpointermove=e=>{const a=pts.get(e.pointerId);if(!a)return;const o=[...pts.entries()].find(([i])=>i!==e.pointerId),r=p.getBoundingClientRect();
  if(o){const q=o[1],d0=Math.hypot(a[0]-q[0],a[1]-q[1]),d1=Math.hypot(e.clientX-q[0],e.clientY-q[1]);x+=(e.clientX-a[0])/2;y+=(e.clientY-a[1])/2;if(d0>5)zoom(d1/d0,(e.clientX+q[0])/2-r.left,(e.clientY+q[1])/2-r.top);moved=99;}
  else{x+=e.clientX-a[0];y+=e.clientY-a[1];moved+=Math.abs(e.clientX-a[0])+Math.abs(e.clientY-a[1]);put();}
  pts.set(e.pointerId,[e.clientX,e.clientY]);};
 p.onpointerup=e=>{pts.delete(e.pointerId);if(moved<8){const r=p.getBoundingClientRect();if(e.timeStamp-last<320){s>min*1.2?fit():zoom(2.6,e.clientX-r.left,e.clientY-r.top);last=0;}else last=e.timeStamp;}};p.onpointercancel=e=>pts.delete(e.pointerId);
 p.addEventListener('wheel',e=>{e.preventDefault();const r=p.getBoundingClientRect();zoom(e.deltaY<0?1.15:.87,e.clientX-r.left,e.clientY-r.top);},{passive:false});}

/* קפיצה, מיקום ושמירה */
function jump(h){const n=h&&document.getElementById(decodeURIComponent(h.slice(1)));if(!n)return;n.scrollIntoView();if(/^#(p\d|t\d|[a-z]?mc\d|[a-z]?op\d|[a-z]?c\d)/.test(h)){n.classList.remove('hit');void n.offsetWidth;n.classList.add('hit');}}
if(pg==='questions'){$('.flt').after(el('<section id="again" data-s="לחזור עליהן"></section>'));const c=$('.chips');c&&c.prepend(el('<a href="#again">לחזור</a>'));}
const BAR=($('.bar')?.offsetHeight||54)+6,secs=$$('main>section[data-s]'),chips=$$('.chips a');
function anchor(){for(const n of $$('main p,main h2,main h3,main li,main figure')){const r=n.getBoundingClientRect();if(r.height&&r.bottom>BAR)return{n,t:r.top};}}
let cur=null,tm;
function spy(){let c=secs[0];for(const s of secs)if(s.offsetParent!==null&&s.getBoundingClientRect().top<BAR+90)c=s;if(innerHeight+scrollY>document.documentElement.scrollHeight-4&&secs.length)c=c;if(c&&c!==cur){cur=c;chips.forEach(a=>{const o=a.hash==='#'+c.id;a.classList.toggle('on',o);if(o){a.setAttribute('aria-current','true');const p=a.parentNode,r=a.getBoundingClientRect(),q=p.getBoundingClientRect();p.scrollBy({left:(r.left+r.width/2)-(q.left+q.width/2),behavior:'smooth'});}else a.removeAttribute('aria-current');});$$('.side .dc[open] a').forEach(a=>a.classList.toggle('on',a.hash==='#'+c.id&&a.pathname===location.pathname));}
 clearTimeout(tm);tm=setTimeout(()=>{if(top||!$('.hd h1')||['glossary','practice','mine','surprise','progress'].includes(pg))return;const ids=$$('main [id]').filter(n=>/^(p\d|start|[a-z]?mc\d|[a-z]?op\d|[a-z]?c\dq)/.test(n.id)&&n.offsetParent!==null);let k=null;for(const n of ids){if(n.getBoundingClientRect().top>BAR+60)break;k=n;}if(scrollY>200){S.last={p:pg,id:(k||c||{}).id||'',t:$('.hd h1').textContent,s:c&&c.id!=='start'?c.dataset.s:''};save();}},350);}
addEventListener('scroll',spy,{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('main a[href^="#"],.chips a');if(a&&a.hash){e.preventDefault();history.replaceState({},'',a.hash);jump(a.hash);}});

/* סיימתי */
const marks=()=>$$('[data-done]').forEach(n=>n.classList.toggle('y',!!(S.done||{})[n.dataset.done]));marks();
const dn=$('.done');if(dn){const f=()=>{const y=(S.done||{})[dn.dataset.ch];dn.classList.toggle('y',!!y);dn.setAttribute('aria-pressed',!!y);dn.textContent=y?'✓ סיימתי את הפרק':'סיימתי את הפרק';};f();dn.onclick=()=>{S.done=S.done||{};S.done[dn.dataset.ch]=!S.done[dn.dataset.ch];save();f();marks();};}

/* שער */
const co=$('#cont');if(co&&S.last&&/^[\w-]+$/.test(S.last.p)){co.href=S.last.p+'.html#'+S.last.id;co.innerHTML=`ממשיכים מהמקום שעצרתם<b>${esc(S.last.t)}${S.last.s?', '+esc(S.last.s):''}</b>`;co.hidden=false;}

/* חזרה מהפרק אל השאלה שממנה הגיעו */
const RK=KEY+'-ret',ret=()=>{try{return JSON.parse(sessionStorage.getItem(RK));}catch(e){return null;}},setRet=v=>{try{v?sessionStorage.setItem(RK,JSON.stringify(v)):sessionStorage.removeItem(RK);}catch(e){}};
if(pg!=='questions'){const r=ret();if(r&&/^[\w-]+$/.test(r.id)){const n=el(`<div class="ret"><a href="questions.html#${r.id}">חזרה ל${esc(r.t)}</a><button class="ib" aria-label="הסתרת הכפתור">${X}</button></div>`);document.body.append(n);document.body.classList.add('hasret');$('button',n).onclick=()=>{setRet(null);n.remove();document.body.classList.remove('hasret');};}}
const rvs=tp=>Object.keys(S.rv||{}).filter(k=>!tp||S.rv[k]===tp),many=(n,a,b)=>n===1?a:n+' '+b;
if(co&&rvs().length)co.after(el(`<a class="cont rv" href="questions.html#rv">${many(rvs().length,'שאלה אחת לחזור עליה','שאלות לחזור עליהן')}<b>לתרגול חוזר</b></a>`));
if($('.end .ex')&&rvs(pg).length)$('.end .ex').append(el(`<a class="rv" href="questions.html#rv-${pg}">${many(rvs(pg).length,'שאלה אחת לחזור עליה','שאלות לחזור עליהן')}</a>`));

/* שאלות */
if(pg==='questions'){S.mc=S.mc||{};S.op=S.op||{};const mcs=$$('.mc'),ops=$$('.op'),all=[...mcs,...ops],byId=Object.fromEntries(all.map(q=>[q.id,q])),tp=q=>q.dataset.tp.split(' ')[0],names=$$('.flt button').filter(b=>b.dataset.f).map(b=>[b.dataset.f,b.textContent]),again=$('#again');
 if(!S.rv){S.rv={};mcs.forEach(q=>{const s=S.mc[q.id];if(s&&((s.w||[]).length||s.d===3))S.rv[q.id]=tp(q);});ops.forEach(q=>{if(S.op[q.id]===0||S.op[q.id]===1)S.rv[q.id]=tp(q);});save();}
 for(const k in S.rv)if(byId[k])S.rv[k]=tp(byId[k]);else delete S.rv[k];
 let F='';const R=()=>S.rd,st=q=>(R()?R().mc:S.mc)[q.id]||{w:[]},self=q=>(R()?R().op:S.op)[q.id],inR=q=>R().ids.includes(q.id),ans=q=>q.matches('.mc')?!!st(q).d:self(q)!==undefined;
 const flag=(q,on)=>{if(on)S.rv[q.id]=tp(q);else delete S.rv[q.id];};
 const draw=q=>{const s=st(q),a=+q.dataset.a;$$('.ops button',q).forEach((b,i)=>{b.classList.toggle('no',s.w.includes(i));b.classList.toggle('yes',!!s.d&&i===a);b.disabled=!!s.d||s.w.includes(i);});$('.exp',q).hidden=!s.d;$('.show',q).hidden=!!s.d||!s.w.length;$('.say',q).textContent=s.d?(s.d===1?(R()?'נכון! השאלה ירדה מרשימת החזרה.':'נכון!'):(s.d===2?'נכון, בניסיון נוסף. ':'')+(S.rv[q.id]?'השאלה נמצאת ב"שאלות לחזור עליהן".':'')):s.w.length?'זו לא התשובה. נסו שוב, או פתחו את ההסבר.':'';};
 const openOp=(q,on)=>{$('.exp',q).hidden=!on;const s=$('.show',q);s.textContent=on?'הסתרת התשובה':'הצגת התשובה';s.setAttribute('aria-expanded',on);};
 const mk=q=>$$('.self button',q).forEach(b=>{const o=self(q)===+b.dataset.s;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o);});
 const bar=el('<div class="rdbar" role="status" hidden><p></p><div></div></div>');$('.flt').after(bar);
 const score=()=>{const v=mcs.filter(q=>!q.hidden),d=v.filter(q=>st(q).d),ok=d.filter(q=>st(q).d===1);$('#score').textContent=d.length?`עניתם על ${d.length} מתוך ${v.length}. נכון בניסיון הראשון: ${ok.length}.`:`${many(v.length,'שאלה אחת','שאלות')}. בחרו תשובה, וההסבר ייפתח.`;
  const n=rvs().length;
  if(R()){const L=R().ids.map(i=>byId[i]),left=L.filter(q=>!ans(q)).length,stay=L.filter(q=>S.rv[q.id]).length;$('p',bar).innerHTML=left?`<b>תרגול חוזר${R().tp?', '+esc((names.find(x=>x[0]===R().tp)||['',''])[1]):''}</b> ${left===L.length?many(left,'שאלה אחת','שאלות'):`נשארו ${left} מתוך ${L.length}`}`:`<b>הסבב הסתיים.</b> ${stay?`${many(L.length-stay,'שאלה אחת ירדה','שאלות ירדו')} מהרשימה, ${many(stay,'אחת נשארה','נשארו')}.`:'כל השאלות ירדו מהרשימה.'}`;$('div',bar).innerHTML=(!left&&stay?'<button data-r="again">סבב נוסף</button>':'')+`<button data-r="out">${left?'יציאה':'לכל השאלות'}</button>`;return;}
  const rows=names.map(([k,t])=>{const Q=all.filter(q=>q.dataset.tp.split(' ').includes(k)),D=Q.filter(ans),f=Q.filter(q=>q.matches('.mc')?st(q).d===1:self(q)===2).length,b=rvs(k).length;return D.length||b?`<li class="${k}"><div><b>${esc(t)}</b>עניתם על ${D.length} מתוך ${Q.length}${D.length?', ידעתם '+f:''}</div>${b?`<button data-rv="${k}">לחזור על ${b}</button>`:'<span>אין מה לחזור</span>'}</li>`:'';}).join('');
  again.innerHTML='<h2><span>שאלות לחזור עליהן</span></h2>'+(n?`<p>${many(n,'שאלה אחת מחכה','שאלות מחכות')} לתרגול נוסף. שאלה יורדת מהרשימה כשעונים עליה נכון בניסיון הראשון, או מסמנים "ידעתי".</p><button class="go" data-rv="">תרגול חוזר${n>1?' של כולן':''}</button>`:'<p>כאן ייאספו שאלות שטעיתם בהן, ושאלות פתוחות שסימנתם "ידעתי חלק" או "צריך לחזור".</p>')+(rows?`<h3>סיכום לפי פרק</h3><ul class="bych" role="list">${rows}</ul>`:'');};
 const show=()=>{const r=R();document.body.classList.toggle('round',!!r);all.forEach(q=>q.hidden=r?!inR(q):!!F&&!q.dataset.tp.split(' ').includes(F));$$('.case').forEach(c=>c.hidden=!$$('.op',c).some(q=>!q.hidden));$$('main>section').forEach(s=>{if(s===again)s.hidden=!!r;else if($('.q',s))s.hidden=!$$('.q',s).some(q=>!q.hidden);else s.hidden=!!r;});$('.flt').hidden=!!r;bar.hidden=!r;$$('.flt button').forEach(b=>{b.classList.toggle('on',b.dataset.f===F);b.setAttribute('aria-pressed',b.dataset.f===F);});$$('.chips a').forEach(a=>{const s=$(a.hash);a.hidden=!!s&&s.hidden;});mcs.forEach(draw);ops.forEach(q=>{openOp(q,false);mk(q);});score();};
 const start=t=>{const ids=all.filter(q=>S.rv[q.id]&&(!t||S.rv[q.id]===t)).map(q=>q.id);if(!ids.length){S.rd=null;save();show();again.scrollIntoView();return;}S.rd={ids,tp:t,mc:{},op:{}};save();show();scrollTo(0,0);bar.scrollIntoView({block:'center'});};
 const out=()=>{S.rd=null;save();show();again.scrollIntoView();};
 mcs.forEach(q=>q.addEventListener('click',e=>{const s=st(q),b=e.target.closest('[data-o]');if(b){const o=+b.dataset.o;if(o===+q.dataset.a)s.d=s.w.length?2:1;else s.w.push(o);}else if(e.target.closest('.show'))s.d=3;else return;(R()?R().mc:S.mc)[q.id]=s;flag(q,s.d!==1);save();draw(q);score();}));
 ops.forEach(q=>q.addEventListener('click',e=>{if(e.target.closest('.show'))return openOp(q,$('.exp',q).hidden);const b=e.target.closest('.self [data-s]');if(b){const v=+b.dataset.s;S.op[q.id]=v;if(R())R().op[q.id]=v;flag(q,v!==2);save();mk(q);score();}}));
 document.addEventListener('sefer-flag',e=>{const q=byId[e.detail.id];if(q){flag(q,e.detail.on);save();score();}});
 $('#reset').onclick=()=>{S.mc={};save();mcs.forEach(draw);score();$('#mc').scrollIntoView();};
 document.addEventListener('click',e=>{let b;if(b=e.target.closest('[data-rv]'))start(b.dataset.rv);else if(b=e.target.closest('[data-r]'))b.dataset.r==='out'?out():start(R().tp);
  else if(b=e.target.closest('.q .back')){const q=b.closest('.q'),c=q.closest('.case');setRet({id:q.id,f:F,o:!!q.matches('.op')&&!$('.exp',q).hidden,t:(c?$('h3',c).textContent+', ':'')+'שאלה '+$('.qn',q).textContent.replace('.','')});history.replaceState({},'','#'+q.id);}});
 $$('.flt button').forEach(b=>b.onclick=()=>{F=b.dataset.f;show();});
 const h=location.hash,m=h.match(/^#(mc|op|fig)-([\w-]+)$/),v=h.match(/^#rv(?:-([\w-]+))?$/),q=byId[h.slice(1)],r=ret();setRet(null);
 if(v)start(v[1]||'');else{if(R()&&(m||(q&&!inR(q))||(!q&&R().ids.every(i=>!byId[i]||ans(byId[i])))))S.rd=null;if(m)F=m[2];else if(r&&q&&r.id===q.id)F=r.f||'';show();if(r&&q&&r.id===q.id){if(r.o)openOp(q,true);history.scrollRestoration='manual';setTimeout(()=>history.scrollRestoration='auto',900);}if(m)requestAnimationFrame(()=>{const s=document.getElementById(m[1]);(s.hidden?$('.flt'):s).scrollIntoView();});}}

/* מונחים: חיפוש ובחינה עצמית */
if(pg==='glossary'){const L=$$('.terms'),T=$$('.terms>div'),q=$('#gq'),go=$('#hide'),ids=T.map(d=>d.id),D=Object.fromEntries(T.map(d=>[d.id,d]));S.gno=S.gno||{};
 q.oninput=()=>{const v=q.value.trim().toLowerCase();let n=0;T.forEach(d=>{d.hidden=!d.textContent.toLowerCase().includes(v);n+=!d.hidden;});$$('.gh').forEach((x,i)=>x.hidden=!!L[i]&&![...L[i].children].some(d=>!d.hidden));let e=$('.none');if(!n&&!e)L[L.length-1].after(el('<p class="none">אין מונח כזה ברשימה.</p>'));else if(n&&e)e.remove();};
 go.removeAttribute('aria-pressed');go.textContent='בחינה עצמית';
 const no=()=>ids.filter(i=>S.gno[i]),again=el('<button id="gagain" hidden></button>');go.after(again);const lab=()=>{again.hidden=!no().length;again.textContent=many(no().length,'מונח אחד שלא ידעתם','מונחים שלא ידעתם');};lab();
 const parts=L.length>1?L.map((l,i)=>[String(i),l.dataset.n||'חלק '+(i+1)]):[],inPart=p=>p===''||p===undefined?ids:[...L[+p].children].map(d=>d.id);
 const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;},order=a=>S.gt.ord==='s'?mix(a):a.slice().sort((x,y)=>ids.indexOf(x)-ids.indexOf(y));
 const begin=(list,keep)=>{S.gt={dir:'t',ord:'n',part:'',...(S.gt||{}),pos:0,no:[],kind:keep||''};S.gt.list=order(list);save();};
 const seg=(k,o)=>`<div class="seg" role="group">${o.map(([v,t])=>`<button data-${k}="${v}" aria-pressed="${S.gt[k]===v}">${t}</button>`).join('')}</div>`;
 const test=()=>{let up=false;const n=el(`<div class="full gt" role="dialog" aria-label="בחינה עצמית במונחים"><div class="top"><b>בחינה עצמית במונחים</b><button class="ib" data-close aria-label="סגירה">${X}</button></div><div class="gset"></div><div class="gcard" aria-live="polite"></div><div class="gact"></div></div>`);
  const term=d=>`<div class="gterm">${$('dt',d).innerHTML}</div>`,def=d=>`<div class="gdef">${$('dd',d).innerHTML}</div>`;
  const put=()=>{const g=S.gt,N=g.list.length;$('.gset',n).innerHTML=(parts.length&&g.kind!=='no'?`<select data-part aria-label="על אילו מונחים נבחנים"><option value="">כל המונחים</option>${parts.map(([v,t])=>`<option value="${v}"${g.part===v?' selected':''}>${esc(t)}</option>`).join('')}</select>`:'')+seg('dir',[['t','רואים מונח'],['d','רואים הגדרה']])+seg('ord',[['n','סדר רגיל'],['s','מעורבב']]);
   if(g.pos>=N){const k=g.no.length;$('.gcard',n).innerHTML=`<p class="gn">הסבב הסתיים</p><h4>ידעתם ${N-k} מתוך ${N}</h4>${k?`<p>לחזור על:</p><ul>${g.no.map(i=>`<li>${$('dt',D[i]).innerHTML}</li>`).join('')}</ul>`:'<p>ידעתם את כולם.</p>'}`;$('.gact',n).innerHTML=(k?`<button class="go" data-g="no">סבב נוסף על ${k===1?'המונח שלא ידעתם':k+' שלא ידעתם'}</button>`:'')+'<button class="show" data-g="new">מתחילים מחדש</button>';return;}
   const d=D[g.list[g.pos]],a=g.dir==='t';$('.gcard',n).innerHTML=`<p class="gn">${g.pos+1} מתוך ${N}<i style="--p:${g.pos/N}"></i></p>${a?term(d):def(d)}${up?'<hr>'+(a?def(d):term(d)):''}`;$('.gcard',n).scrollTop=0;
   $('.gact',n).innerHTML=up?'<button class="show" data-k="0">לא ידעתי</button><button class="go" data-k="1">ידעתי</button>':`<button class="go" data-g="up">${a?'הצגת ההגדרה':'הצגת המונח'}</button>`;};
  n.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const x=b.dataset,g=S.gt;
   if(x.dir){g.dir=x.dir;up=false;}else if(x.ord){g.ord=x.ord;g.list=[...g.list.slice(0,g.pos),...order(g.list.slice(g.pos))];up=false;}
   else if(x.k){const i=g.list[g.pos];if(+x.k)delete S.gno[i];else{S.gno[i]=1;g.no.push(i);}g.pos++;up=false;}
   else if(x.g==='up')up=true;else if(x.g==='no')begin(g.no.slice(),'no');else if(x.g==='new')begin(inPart(g.part));else return;save();put();const f=$('.gact button:last-child',n);f&&f.focus({preventScroll:true});});
  n.addEventListener('change',e=>{if(e.target.matches('[data-part]')){S.gt.part=e.target.value;begin(inPart(S.gt.part));up=false;put();}});
  put();open(n,()=>{n.remove();lab();});};
 go.onclick=()=>{const g=S.gt;if(!g||!g.list||g.pos>=g.list.length||g.kind==='no'||g.list.some(i=>!D[i]))begin(inPart(g&&g.part));test();};
 again.onclick=()=>{begin(no(),'no');test();};}
if(location.hash)requestAnimationFrame(()=>jump(location.hash));spy();
})();

/* תוספות לספר ההמטולוגיה: סינון משנה לפי פרק בעמוד השאלות */
(()=>{if(document.body.dataset.page!=='questions')return;
const F=document.querySelector('.flt'),S=[...F.querySelectorAll('.sub')],f=()=>{const b=F.querySelector('button.on'),o=b&&b.closest('.sub');S.forEach(s=>s.classList.toggle('on',s===o||!!b&&s.dataset.p===b.dataset.f));const p=o&&F.querySelector(`button[data-f="${o.dataset.p}"]`);F.querySelectorAll('.par').forEach(x=>x.classList.remove('par'));p&&p.classList.add('par');};
new MutationObserver(f).observe(F,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});f();
/* כותרת חלק נעלמת כשאין תחתיה שאלות */
const H=[...document.querySelectorAll('.qpart')],g=()=>H.forEach(h=>{const v=![...h.nextElementSibling.children].some(q=>!q.hidden);if(h.hidden!==v)h.hidden=v;});new MutationObserver(g).observe(document.getElementById('main'),{subtree:true,attributes:true,attributeFilter:['hidden']});g();
})();
