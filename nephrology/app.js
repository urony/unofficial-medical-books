(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],pg=document.body.dataset.page,KEY='sefer-nephro-1';
let S={};try{S=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild;};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const X='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';

/* גודל טקסט */
const SZ=[16,18,20,23],fs=()=>document.documentElement.style.setProperty('--fs',SZ[S.fs??1]+'px');fs();

/* שכבות: כפתור "חזרה" של הטלפון סוגר את השכבה ולא יוצא מהספר */
let top=null,from=null,y0=0;
function open(node,onclose){close(true);from=document.activeElement;top={node,onclose};if(!node.isConnected)document.body.append(node);document.body.classList.add('lock');history.scrollRestoration='manual';history.pushState({layer:1},'');const f=node.querySelector('input,button');f&&f.focus({preventScroll:true});}
function close(silent){if(!top)return;const t=top;top=null;t.onclose?t.onclose():t.node.remove();document.body.classList.remove('lock');if(from&&from.isConnected)from.focus({preventScroll:true});if(!silent&&history.state&&history.state.layer)history.back();else if(silent&&history.state&&history.state.layer){history.replaceState({},'');history.scrollRestoration='auto';}}
addEventListener('popstate',()=>{setTimeout(()=>{if(!top){history.scrollRestoration='auto';spy();}},60);if(top){const t=top;top=null;t.onclose?t.onclose():t.node.remove();document.body.classList.remove('lock');if(from&&from.isConnected)from.focus({preventScroll:true});}});
addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Tab'&&top){const f=$$('a[href],button,input,iframe',top.node).filter(x=>x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}});
document.addEventListener('pointerdown',e=>{if(top&&(top.node.matches('.sheet,.side'))&&!top.node.contains(e.target)){e.preventDefault();document.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();},{capture:true,once:true});close();}},true);

const layers={
 toc(){const n=$('#toc');n.classList.add('open');open(n,()=>n.classList.remove('open'));},
 size(){const n=el(`<div class="sheet" role="dialog" aria-label="גודל הטקסט"><button class="ib" data-close aria-label="סגירה">${X}</button><h4>גודל הטקסט</h4><div class="sz">${SZ.map((s,i)=>`<button data-fs="${i}" style="font-size:${s}px" class="${(S.fs??1)===i?'on':''}">אבג</button>`).join('')}</div></div>`);
  n.onclick=e=>{const b=e.target.closest('[data-fs]');if(!b)return;const m=anchor();S.fs=+b.dataset.fs;save();fs();$$('.on',n).forEach(x=>x.classList.remove('on'));b.classList.add('on');m&&scrollBy(0,m.n.getBoundingClientRect().top-m.t);};open(n);},
 find(){const n=el(`<div class="full find" role="dialog" aria-label="חיפוש בספר"><div class="top"><input type="search" placeholder="מה מחפשים?" aria-label="חיפוש בספר" enterkeyhint="search"><button class="ib" data-close aria-label="סגירה">${X}</button></div><div class="res" aria-live="polite"></div></div>`),i=$('input',n),r=$('.res',n);
  const norm=s=>s.toLowerCase().replace(/[־‑–]/g,'-').replace(/ריפלוקס/g,'רפלוקס');
  const run=()=>{const q=norm(i.value.trim());if(q.length<2){r.innerHTML='<p class="none">כתבו מילה, למשל: אשלגן, דיאליזה, GFR.</p>';return;}const w=q.split(/\s+/),out=[];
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
 if(b=q('[data-lab]')){const u=b.dataset.lab;open(el(`<div class="full" role="dialog" aria-label="${esc(b.dataset.t)}"><div class="top"><button class="bk" data-close>חזרה לספר</button><b>${esc(b.dataset.t)}</b><a href="${u}" target="_blank" rel="noopener">חלון נפרד</a></div><iframe src="${u}" title="${esc(b.dataset.t)}" allow="autoplay"></iframe></div>`));return;}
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
function jump(h){const n=h&&document.getElementById(decodeURIComponent(h.slice(1)));if(!n)return;n.scrollIntoView();if(/^#(p\d|t\d|mc\d|op\d|c\d)/.test(h)){n.classList.remove('hit');void n.offsetWidth;n.classList.add('hit');}}
const BAR=60,secs=$$('main>section[data-s]'),chips=$$('.chips a');
function anchor(){for(const n of $$('main p,main h2,main h3,main li,main figure')){const r=n.getBoundingClientRect();if(r.height&&r.bottom>BAR)return{n,t:r.top};}}
let cur=null,tm;
function spy(){let c=secs[0];for(const s of secs)if(s.offsetParent!==null&&s.getBoundingClientRect().top<BAR+90)c=s;if(innerHeight+scrollY>document.documentElement.scrollHeight-4&&secs.length)c=c;if(c&&c!==cur){cur=c;chips.forEach(a=>{const o=a.hash==='#'+c.id;a.classList.toggle('on',o);if(o){a.setAttribute('aria-current','true');const p=a.parentNode,r=a.getBoundingClientRect(),q=p.getBoundingClientRect();p.scrollBy({left:(r.left+r.width/2)-(q.left+q.width/2),behavior:'smooth'});}else a.removeAttribute('aria-current');});$$('.side .dc[open] a').forEach(a=>a.classList.toggle('on',a.hash==='#'+c.id&&a.pathname===location.pathname));}
 clearTimeout(tm);tm=setTimeout(()=>{if(top||!$('.hd h1')||pg==='glossary')return;const ids=$$('main [id]').filter(n=>/^(p\d|start|mc\d|op\d|c\dq)/.test(n.id)&&n.offsetParent!==null);let k=null;for(const n of ids){if(n.getBoundingClientRect().top>BAR+60)break;k=n;}if(scrollY>200){S.last={p:pg,id:(k||c||{}).id||'',t:$('.hd h1').textContent,s:c&&c.id!=='start'?c.dataset.s:''};save();}},350);}
addEventListener('scroll',spy,{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('main a[href^="#"],.chips a');if(a&&a.hash){e.preventDefault();history.replaceState({},'',a.hash);jump(a.hash);}});

/* סיימתי */
const marks=()=>$$('[data-done]').forEach(n=>n.classList.toggle('y',!!(S.done||{})[n.dataset.done]));marks();
const dn=$('.done');if(dn){const f=()=>{const y=(S.done||{})[dn.dataset.ch];dn.classList.toggle('y',!!y);dn.setAttribute('aria-pressed',!!y);dn.textContent=y?'✓ סיימתי את הפרק':'סיימתי את הפרק';};f();dn.onclick=()=>{S.done=S.done||{};S.done[dn.dataset.ch]=!S.done[dn.dataset.ch];save();f();marks();};}

/* שער */
const co=$('#cont');if(co&&S.last&&/^(stones|arf|crf|uti|questions)$/.test(S.last.p)){co.href=S.last.p+'.html#'+S.last.id;co.innerHTML=`ממשיכים מהמקום שעצרתם<b>${esc(S.last.t)}${S.last.s?', '+esc(S.last.s):''}</b>`;co.hidden=false;}

/* שאלות */
if(pg==='questions'){S.mc=S.mc||{};S.op=S.op||{};const mcs=$$('.mc');
 const draw=q=>{const st=S.mc[q.id]||{w:[]},a=+q.dataset.a;$$('.ops button',q).forEach((b,i)=>{b.classList.toggle('no',st.w.includes(i));b.classList.toggle('yes',!!st.d&&i===a);b.disabled=!!st.d||st.w.includes(i);});$('.exp',q).hidden=!st.d;$('.show',q).hidden=!!st.d||!st.w.length;$('.say',q).textContent=st.d?(st.d===1?'נכון!':st.d===2?'נכון, בניסיון נוסף.':''):st.w.length?'זו לא התשובה. נסו שוב, או פתחו את ההסבר.':'';};
 const score=()=>{const v=mcs.filter(q=>!q.hidden),d=v.filter(q=>(S.mc[q.id]||{}).d),ok=d.filter(q=>S.mc[q.id].d===1);$('#score').textContent=d.length?`עניתם על ${d.length} מתוך ${v.length}. נכון בניסיון הראשון: ${ok.length}.`:`${v.length} שאלות. בחרו תשובה, וההסבר ייפתח.`;};
 mcs.forEach(q=>{draw(q);q.addEventListener('click',e=>{const st=S.mc[q.id]=S.mc[q.id]||{w:[]},b=e.target.closest('[data-o]');if(b){const o=+b.dataset.o;if(o===+q.dataset.a)st.d=st.w.length?2:1;else st.w.push(o);}else if(e.target.closest('.show'))st.d=3;else return;save();draw(q);score();});});
 $('#reset').onclick=()=>{S.mc={};save();mcs.forEach(draw);score();$('#mc').scrollIntoView();};
 $$('.op').forEach(q=>{const s=$('.show',q),x=$('.exp',q),mk=()=>$$('.self button',q).forEach(b=>{const o=S.op[q.id]===+b.dataset.s;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o);});mk();q.addEventListener('click',e=>{if(e.target===s){x.hidden=!x.hidden;s.textContent=x.hidden?'הצגת התשובה':'הסתרת התשובה';s.setAttribute('aria-expanded',!x.hidden);}const b=e.target.closest('[data-s]');if(b&&b.closest('.self')){S.op[q.id]=+b.dataset.s;save();mk();}});});
 const filt=f=>{$$('[data-tp]').forEach(n=>n.hidden=!!f&&n.dataset.tp!==f&&!(n.id==='case3'&&f==='arf'));$$('.flt button').forEach(b=>{b.classList.toggle('on',b.dataset.f===f);b.setAttribute('aria-pressed',b.dataset.f===f);});score();};
 $$('.flt button').forEach(b=>b.onclick=()=>filt(b.dataset.f));
 const m=location.hash.match(/^#(mc|op)-(\w+)$/);filt(m?m[2]:'');if(m)requestAnimationFrame(()=>document.getElementById(m[1]).scrollIntoView());}

/* מונחים */
if(pg==='glossary'){const T=$$('.terms>div'),q=$('#gq');q.oninput=()=>{const v=q.value.trim().toLowerCase();let n=0;T.forEach(d=>{d.hidden=!d.textContent.toLowerCase().includes(v);n+=!d.hidden;});let e=$('.none');if(!n&&!e)$('.terms').after(el('<p class="none">אין מונח כזה ברשימה.</p>'));else if(n&&e)e.remove();};
 $('#hide').onclick=e=>{const h=document.body.classList.toggle('hid');e.currentTarget.setAttribute('aria-pressed',h);e.currentTarget.textContent=h?'הצגת כל ההגדרות':'בחינה עצמית: הסתרת ההגדרות';$$('.sh').forEach(x=>x.classList.remove('sh'));};
 $('.terms').onclick=e=>{const d=e.target.closest('dd');if(d&&document.body.classList.contains('hid'))d.classList.toggle('sh');};}
if(location.hash)requestAnimationFrame(()=>jump(location.hash));spy();
})();
