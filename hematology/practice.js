/* תרגול מילים (שאלות או כרטיסיות) ועמוד "ההתקדמות שלי". בלי בינה מלאכותית ובלי שרת. */
(()=>{'use strict';
const D=window.PRACTICE,BK='sefer-'+document.body.dataset.book,KEY=BK+'-practice',$=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){}
P.ok=P.ok||{};P.box=P.box||{};P.weak=P.weak||{};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P));}catch(e){}};
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const bdi=s=>esc(s).replace(/[A-Za-z][A-Za-z0-9 &'’\/\-]*[A-Za-z0-9]|[A-Za-z]/g,'<bdi dir="ltr">$&</bdi>');
const mine=(()=>{try{return (JSON.parse(localStorage.getItem(BK+'-marks')).c||[]).map(c=>({id:c.id,he:c.q,en:'',f:c.a}));}catch(e){return [];}})();
const drillN=D.sets.length,sets=[...D.sets,{name:'מילים שטעיתי בהן',items:[],weak:true},...(mine.length?[{name:'הכרטיסיות שלי',items:mine,own:true}]:[])],words=D.sets.flatMap(s=>s.items);
const refresh=()=>{sets[drillN].items=words.filter(x=>P.weak[x.id]);};refresh();
/* שמירת מילה כתזכורת: נכנסת ל"הסימונים שלי" ככרטיסייה שאפשר לערוך ולהוסיף לה הערה */
const MK=BK+'-marks',marks=()=>{try{const m=JSON.parse(localStorage.getItem(MK))||{};return{h:m.h||[],b:m.b||[],c:m.c||[]};}catch(e){return{h:[],b:[],c:[]};}};
const saved=x=>marks().c.some(c=>c.id==='w'+x.id);
function toggle(x){const M=marks();if(saved(x))M.c=M.c.filter(c=>c.id!=='w'+x.id);else M.c.push({id:'w'+x.id,q:x.f,a:`${x.he} (${x.en})`,p:'words',t:'מתרגול מילים'});try{localStorage.setItem(MK,JSON.stringify(M));}catch(e){alert('הדפדפן לא מאפשר לשמור.');}}
const DIRS={fn:['מתפקיד או הגדרה אל השם',x=>x.f,x=>x.he],en:['מעברית ללועזית',x=>x.he,x=>x.en],he:['מלועזית לעברית',x=>x.en,x=>x.he]};
let set=P.set<sets.length&&sets[P.set].items.length?P.set:0,dir=DIRS[P.dir]?P.dir:'fn',size=P.size||10;
const box=$('#drill'),map=$('#map');

/* ---- בחירה: אילו מילים, ואיך ---- */
const opt=(k,v,cur,t)=>`<button data-${k}="${v}" aria-pressed="${String(v)===String(cur)}">${esc(t)}</button>`;
const level=x=>P.box[x.id]||0;
let R=null,C=null,optOpen=false;
function home(){R=C=null;if(!box)return;refresh();if(!sets[set].items.length)set=0;const own=!!sets[set].own,it=sets[set].items,n=it.filter(x=>level(x)===3).length;
 box.innerHTML=`<h3>אילו מילים?</h3><div class="seg" role="group" aria-label="אילו מילים">${sets.map((s,i)=>s.items.length?opt('set',i,set,`${s.name} (${s.items.length})`):'').join('')}</div>
 <h3>איך לתרגל?</h3><div class="two">${own?'':'<button class="go" data-start><b>שאלות</b><small>בוחרים את התשובה הנכונה</small></button>'}<button class="go" data-go><b>כרטיסיות</b><small>נזכרים והופכים</small></button></div>
 ${n?`<p class="gn">בכרטיסיות סימנתם "ידעתי" עד הסוף על ${n} מתוך ${it.length}.</p>`:''}
 <details class="opts"${optOpen?' open':''}><summary>אפשרויות</summary>${own?'':`<p>מה רואים בשאלה?</p><div class="seg" role="group">${Object.entries(DIRS).map(([k,v])=>opt('dir',k,dir,v[0])).join('')}</div>`}<p>כמה בכל סבב?</p><div class="seg" role="group">${[5,10,20].map(k=>opt('size',k,size,k)).join('')}</div></details>`;
 const d=$('.opts',box);d.ontoggle=()=>optOpen=d.open;}
function start(list){if(!list){const items=sets[set].items;/* קודם מה שעוד לא ידעו */list=mix(items).sort((a,b)=>(P.ok[a.id+dir]||0)-(P.ok[b.id+dir]||0)).slice(0,size);}R={list:mix(list),i:0,wrong:[]};ask();}
function ask(){if(R.i>=R.list.length){const n=R.list.length,k=R.wrong.length;box.innerHTML=`<h3>ידעתם ${n-k} מתוך ${n}</h3>${k?`<p>לחזרה:</p><ul>${R.wrong.map(x=>`<li>${bdi(x.he)}, <bdi dir="ltr">${esc(x.en)}</bdi></li>`).join('')}</ul><button class="go" data-again>סבב על מה שטעיתם</button>`:'<p>כל הכבוד, בלי טעויות.</p>'}<button class="show" data-home>חזרה לבחירה</button>`;return;}
 const x=R.list[R.i],d=DIRS[dir],pool=mix((sets[set].weak?words:sets[set].items).filter(y=>y.id!==x.id&&d[2](y)!==d[2](x))).slice(0,3);R.o=mix([x,...pool]);
 box.innerHTML=`<p class="gn">${R.i+1} מתוך ${R.list.length}</p><p class="ask">${bdi(d[1](x))}</p><div class="ops">${R.o.map((o,i)=>`<button data-o="${i}"><span>${bdi(d[2](o))}</span></button>`).join('')}</div><p class="say" role="status"></p>`;}
/* ---- כרטיסיות: שלוש קופסאות. ידעתי מקדם קופסה, עוד לא מחזיר לראשונה ---- */
function card(){if(C.i>=C.list.length){box.innerHTML=`<h3>סיימתם ${C.list.length} כרטיסיות</h3><button class="go" data-go>עוד סבב</button><button class="show" data-home>חזרה לבחירה</button>`;return;}const x=C.list[C.i];
 box.innerHTML=`<p class="gn">${C.i+1} מתוך ${C.list.length}</p><button class="card" data-flip>${C.up?`<b>${bdi(x.he)}</b>${x.en?`<bdi dir="ltr">${esc(x.en)}</bdi>`:''}<span>${bdi(x.f)}</span>`:`<b>${bdi(x.he)}</b><small>הקישו להפיכה</small>`}</button>${C.up?'<div class="acts"><button class="go" data-k="1">ידעתי</button><button class="show" data-k="0">עוד לא</button></div>':''}<button class="show" data-home>סיום</button>`;}
if(box)box.onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset;
 if('set'in a){set=+a.set;P.set=set;save();home();}else if(a.dir){dir=a.dir;P.dir=dir;save();home();}else if(a.size){size=+a.size;P.size=size;save();home();}
 else if('start'in a)start();else if('again'in a)start(R.wrong);else if('home'in a)home();else if('next'in a){R.i++;ask();}
 else if('go'in a){const it=sets[set].items,open=it.filter(x=>level(x)<3);R=null;C={list:mix(open.length?open:it).sort((p,q)=>level(p)-level(q)).slice(0,size),i:0,up:false};card();}
 else if('flip'in a){C.up=!C.up;card();}
 else if('keep'in a){const x=R.list[R.i];toggle(x);const on=saved(x);b.setAttribute('aria-pressed',on);b.textContent=on?'★ נשמר בסימונים שלי':'☆ לשמור בסימונים שלי';}
 else if(a.k){const x=C.list[C.i];P.box[x.id]=+a.k?Math.min(3,Math.max(level(x),1)+1):1;if(!sets[set].own){if(+a.k)delete P.weak[x.id];else P.weak[x.id]=1;}save();C.i++;C.up=false;card();}
 else if('o'in a){const x=R.list[R.i],o=R.o[+a.o],good=o.id===x.id,d=DIRS[dir];if(good){P.ok[x.id+dir]=(P.ok[x.id+dir]||0)+1;delete P.weak[x.id];}else{P.ok[x.id+dir]=0;P.weak[x.id]=1;R.wrong.push(x);}save();
  box.querySelectorAll('.ops button').forEach((q,i)=>{q.disabled=true;if(R.o[i].id===x.id)q.classList.add('yes');});if(!good)b.classList.add('no');
  const s=$('.say',box);s.innerHTML=(good?'<b>נכון.</b> ':`<b>לא נכון.</b> התשובה: ${bdi(d[2](x))}. `)+`<span>${bdi(x.he)}, <bdi dir="ltr">${esc(x.en)}</bdi>: ${bdi(x.f)}</span>`+(good?'':'<em>המילה נוספה ל"מילים שטעיתי בהן".</em>');s.insertAdjacentHTML('afterend',`<div class="acts"><button class="go" data-next>הבא</button><button data-keep aria-pressed="${saved(x)}">${saved(x)?'★ נשמר בסימונים שלי':'☆ לשמור בסימונים שלי'}</button></div>`);$('[data-next]',box).focus({preventScroll:true});}};

/* ---- מה למדתי ---- */
function drawMap(){if(!map)return;let S={};try{S=JSON.parse(localStorage.getItem(BK+'-1'))||{};}catch(e){}
 const meter=(k,n)=>`<span class="meter"><i style="width:${n?Math.round(100*k/n):0}%"></i></span><small>${k} מתוך ${n}</small>`;
 const known=x=>level(x)===3||Object.keys(DIRS).some(d=>(P.ok[x.id+d]||0)>0);
 map.innerHTML=`<ul class="map">${D.chapters.map(c=>{const a=c.q.filter(id=>(S.mc&&S.mc[id]&&S.mc[id].d)||(S.op&&S.op[id]!==undefined)).length,done=(S.done||{})[c.id];
   return `<li class="${c.id}${done?' y':''}"><a href="${c.id}.html">${done?'✓ ':''}${esc(c.t)}</a><div><b>${done?'הפרק סומן כגמור':'הפרק עוד לא סומן'}</b></div><div><b>שאלות</b>${meter(a,c.q.length)}</div></li>`;}).join('')}</ul>
 <h3>מילים שידעתם</h3><ul class="map">${D.sets.map(s=>`<li><span>${esc(s.name)}</span><div><b>ידעתם</b>${meter(s.items.filter(known).length,s.items.length)}</div></li>`).join('')}</ul>`;}
home();drawMap();
addEventListener('pageshow',drawMap);
})();
