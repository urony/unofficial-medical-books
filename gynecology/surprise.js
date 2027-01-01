/* "בחנו אותי": בחירה אקראית מהשאלות שבספר, מהכרטיסיות שלכם ומהסימונים. בלי ציון ובלי שעון. */
(()=>{'use strict';
const D=window.SURPRISE,BK='sefer-'+document.body.dataset.book,box=document.querySelector('#surprise');
const $=(s,r=box)=>r.querySelector(s),$$=(s,r=box)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d;}catch(e){return d;}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const O=get(BK+'-surprise',{ch:D.chapters.map(c=>c.id),q:true,cards:true,marks:false,weak:false,n:5});
let R=null;
/* טעויות מרשימת החזרה של הספר, ותשובות לא בטוחות */
const weak=()=>{const S=get(BK+'-1',{}),C=get(BK+'-conf',{});return id=>!!(S.rv&&S.rv[id])||(C[id]&&(!C[id].ok||C[id].c!=='know'));};
function pool(){const M=get(BK+'-marks',{}),w=weak(),out=[];
 if(O.q)D.q.filter(q=>O.ch.includes(q.ch)&&(!O.weak||w(q.id))).forEach(q=>out.push({k:q.a===undefined?'open':'mc',...q}));
 if(O.cards)(M.c||[]).filter(c=>(c.p==='words'||O.ch.includes(c.p))&&(!O.weak||w(c.id))).forEach(c=>out.push({k:'card',...c}));
 if(O.marks)(M.h||[]).filter(h=>!h.lost&&O.ch.includes(h.p)&&(!O.weak||w(h.id))&&h.ctx&&h.ctx.length-h.q.length>=30&&h.q.length>=4).forEach(h=>out.push({k:'mark',...h}));
 return out;}
function home(){R=null;const M=get(BK+'-marks',{}),n=pool().length;
 const check=(k,t,v)=>`<label><input type="checkbox" data-${k}="${v}"${(k==='ch'?O.ch.includes(v):O[v])?' checked':''}> ${esc(t)}</label>`;
 box.innerHTML=`<details class="pick"${O.ch.length<D.chapters.length?' open':''}><summary>פרקים: ${O.ch.length===D.chapters.length?'כולם':O.ch.length+' מתוך '+D.chapters.length}</summary><div class="checks">${D.chapters.map(c=>check('ch',c.t,c.id)).join('')}</div><button class="show" data-all>${O.ch.length===D.chapters.length?'ניקוי הבחירה':'כל הפרקים'}</button></details>
 <div class="checks">${check('src','שאלות מהספר','q')}${check('src',`הכרטיסיות שלי (${(M.c||[]).length})`,'cards')}${check('src',`היזכרות מהסימונים שלי (${(M.h||[]).length})`,'marks')}${check('src','רק מה שטעיתי או היססתי בו','weak')}</div>
 <div class="seg" role="group">${[5,10].map(k=>`<button data-n="${k}" aria-pressed="${O.n===k}">${k} פריטים</button>`).join('')}</div>
 <button class="go big" data-start${n?'':' disabled'}>בחנו אותי</button>${n?'':'<p>אין כרגע מה לשאול לפי הבחירה הזאת.</p>'}`;}
function record(id,ok,c){const C=get(BK+'-conf',{});C[id]={ok,c};put(BK+'-conf',C);}
function step(){if(R.i>=R.list.length){const k=R.weak;box.innerHTML=`<h3>סיימתם ${R.list.length} פריטים</h3><p>${k?`ב-${k} מהם טעיתם או היססתם. אפשר לחזור עליהם עם "רק מה שטעיתי או היססתי בו".`:'בלי טעויות ובלי היסוסים.'}</p><button class="go big" data-start>עוד סבב</button><button class="show" data-home>שינוי הבחירה</button>`;return;}
 const x=R.list[R.i],head=`<p class="gn">${R.i+1} מתוך ${R.list.length}</p>`,foot='<button class="show quit" data-home>סיום</button>';
 if(x.k==='mc')box.innerHTML=head+`<div class="sq"><div class="ask">${x.t}</div><div class="ops">${x.o.map((o,i)=>`<button data-o="${i}">${o}</button>`).join('')}</div><div class="after"></div></div>`+foot;
 else if(x.k==='open')box.innerHTML=head+`<div class="sq"><div class="ask">${x.t}</div><button class="go" data-flip>הצגת התשובה</button><div class="after" hidden>${x.x}<a href="${x.ch}.html">לפרק</a></div></div>`+foot;
 else if(x.k==='card')box.innerHTML=head+`<div class="sq"><p class="src">כרטיסייה שלכם</p><div class="ask">${esc(x.q)}</div><button class="go" data-flip>הצגת התשובה</button><div class="after" hidden><p>${esc(x.a)}</p></div></div>`+foot;
 else{const a=x.ctx.slice(0,x.at),b=x.ctx.slice(x.at+x.q.length),name=D.chapters.find(c=>c.id===x.p);box.innerHTML=head+`<div class="sq"><p class="src">היזכרות מהסימון שלכם, ${esc(name?name.t:'')}. מה הוסתר?</p><p class="recall">…${esc(a)}<span class="hid">▢▢▢▢▢</span>${esc(b)}…</p><button class="go" data-flip>חשיפה</button><div class="after" hidden><p><mark class="hl ${esc(x.c)}">${esc(x.q)}</mark></p><a href="${esc(x.p)}.html#h-${esc(x.id)}">לפרק</a></div></div>`+foot;}}
const kept=x=>(get(BK+'-marks',{}).c||[]).some(c=>c.id==='q'+x.id),label=x=>kept(x)?'★ נשמר בסימונים שלי':'☆ לשמור בסימונים שלי';
const keepBtn=x=>x.k==='mc'||x.k==='open'?`<button class="show" data-keep>${label(x)}</button>`:'';
function toggle(x){const M=get(BK+'-marks',{});M.h=M.h||[];M.b=M.b||[];M.c=M.c||[];const txt=h=>{const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('a,button').forEach(n=>n.remove());return d.textContent.replace(/\s+/g,' ').trim();};
 if(kept(x))M.c=M.c.filter(c=>c.id!=='q'+x.id);else M.c.push({id:'q'+x.id,q:txt(x.t),a:(x.k==='mc'?txt(x.o[x.a])+'. ':'')+txt(x.x),p:'words',t:'משאלות התרגול'});put(BK+'-marks',M);}
const rate=()=>'<div class="confask"><span>איך הלך?</span><button data-r="know">ידעתי</button><button data-r="hes">התלבטתי</button><button data-r="guess">לא ידעתי</button></div>';
box.addEventListener('change',e=>{const t=e.target;if(t.dataset.ch!==undefined){O.ch=t.checked?[...O.ch,t.dataset.ch]:O.ch.filter(c=>c!==t.dataset.ch);}else if(t.dataset.src!==undefined)O[t.dataset.src]=t.checked;else return;put(BK+'-surprise',O);const open=$('.pick')?.open;home();if(open)$('.pick').open=true;});
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,x=R&&R.list[R.i];
 if('n'in d){O.n=+d.n;put(BK+'-surprise',O);home();}
 else if('all'in d){O.ch=O.ch.length===D.chapters.length?[]:D.chapters.map(c=>c.id);put(BK+'-surprise',O);home();$('.pick').open=true;}
 else if('start'in d){const list=mix(pool()).slice(0,O.n);if(!list.length)return home();R={list,i:0,weak:0};step();box.scrollIntoView({block:'start'});}
 else if('home'in d)home();
 else if('next'in d){R.i++;step();box.scrollIntoView({block:'start'});}
 else if('flip'in d){$('.after').hidden=false;b.hidden=true;$('.after').insertAdjacentHTML('beforeend',rate()+keepBtn(x));}
 else if('keep'in d){toggle(x);b.textContent=label(x);}
 else if('r'in d){record(x.id,d.r!=='guess',d.r);if(d.r!=='know')R.weak++;R.i++;step();box.scrollIntoView({block:'start'});}
 else if('o'in d){const ok=+d.o===x.a;$$('.ops button').forEach((q,i)=>{q.disabled=true;if(i===x.a)q.classList.add('yes');});if(!ok)b.classList.add('no');
  const a=$('.after');a.innerHTML=`<p><b>${ok?'נכון.':'לא נכון.'}</b></p>${x.x}`+(ok?'<div class="confask"><span>כמה הייתם בטוחים?</span><button data-s="know">ידעתי</button><button data-s="hes">התלבטתי</button><button data-s="guess">ניחשתי</button></div>':'<button class="go" data-next>הבא</button>')+keepBtn(x);if(!ok){record(x.id,false,'guess');R.weak++;}}
 else if('s'in d){record(x.id,true,d.s);if(d.s!=='know')R.weak++;R.i++;step();box.scrollIntoView({block:'start'});}});
home();
})();
