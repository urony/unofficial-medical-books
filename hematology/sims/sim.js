/* ערכת הדמיות לטלפון. ציור גדול למעלה, משימה אחת בכל פעם, תגובה לכל לחיצה. שימוש: ראו "כללים משותפים.md" */
(()=>{'use strict';
const el=(t,c,h)=>{const n=document.createElement(t);if(c)n.className=c;if(h!==undefined)n.innerHTML=h;return n;};
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const LAT=/<[^>]*>|[A-Za-z][A-Za-z0-9₂⁺]*(?:[ .\-]{1,2}[A-Za-z][A-Za-z0-9]*)*/g,he=s=>String(s).replace(LAT,m=>m[0]==='<'?m:`<bdi>${m}</bdi>`).replace(/(\d) (?=(?:מ"מ|מ"ל|ליטר|שעות|שנים|כוסות)(?![א-ת]))/g,'$1&nbsp;');
window.Sim=cfg=>{
 const root=el('main','sim'),say=el('div','say'),stage=el('div','stage'),mid=el('div','mid'),mts=el('div','meters'),rea=el('div','react'),ctl=el('div','ctl'),foot=el('div','foot');
 rea.setAttribute('role','status');mid.append(mts,rea);root.append(say,stage,mid,ctl,foot);document.body.append(root);
 let k=0,frames=new Set(),stopT=[];
 const s={stage,ctl,mix,el,he,k:()=>k,data:{},
  size(v){stage.style.setProperty('--sh',v+'dvh');},
  draw(h){stage.innerHTML=h;return stage.firstElementChild;},
  $:q=>stage.querySelector(q),$$:q=>[...stage.querySelectorAll(q)],
  say(t){say.innerHTML=`${cfg.tasks.length>1&&k<cfg.tasks.length?`<span class="step">${k+1} מתוך ${cfg.tasks.length}</span>`:''}<p>${he(t)}</p>`;},
  react(tone,t){if(!t){rea.className='react';rea.innerHTML='';return;}const h=`<i aria-hidden="true">${{ok:'✓',no:'✕',warn:'!'}[tone]||'i'}</i><div>${he(t)}</div>`;if(rea.innerHTML===h&&rea.className.includes(tone))return;rea.className='react '+tone;rea.innerHTML=h;void rea.offsetWidth;rea.classList.add('pop');},
  meters(L){L.forEach((m,i)=>{let n=mts.children[i];if(!n){n=el('div','mt','<b></b><u><i></i></u><span></span>');mts.append(n);}n.children[0].innerHTML=he(m.name);const w=Math.max(0,Math.min(100,m.v/m.max*100));n.querySelector('u i').style.cssText=`width:${w}%;background:${m.color||'#2b7a9b'}`;let c=n.querySelector('u s');if(m.mark!==undefined){if(!c){c=el('s');n.querySelector('u').append(c);}c.style.insetInlineStart=m.mark/m.max*100+'%';}else c&&c.remove();n.children[2].innerHTML=he(m.text??m.v);});while(mts.children.length>L.length)mts.lastChild.remove();},
  btn(host,t,fn,cls){const b=el('button','b '+(cls||''),he(t));b.onclick=()=>fn(b);(host||ctl).append(b);return b;},
  row(L,n){const r=el('div','row');r.style.setProperty('--n',n||L.length);ctl.append(r);return L.map(([t,fn,cls])=>s.btn(r,t,fn,cls));},
  pick(L,cur,fn,n){const bs=s.row(L.map((t,i)=>[t,()=>{set(i);fn(i);}]),n),set=i=>bs.forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j);});set(cur);return{set,bs};},
  toggle(t,on,fn){const b=s.btn(ctl,t,()=>{on=!on;f();fn(on);},'sw'),f=()=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);};f();return{b,set(v){on=v;f();}};},
  slider(t,a,z,st,v,fmt,fn){const l=el('label','sl',`<span><em>${he(t)}</em><output></output></span><input type="range" min="${a}" max="${z}" step="${st}" value="${v}">`),i=l.querySelector('input'),o=l.querySelector('output'),f=()=>{o.innerHTML=he(fmt(+i.value));i.setAttribute('aria-valuetext',fmt(+i.value));};i.oninput=()=>{f();fn(+i.value);};f();ctl.append(l);return{i,set(x){i.value=x;f();}};},
  /* שאלה: טעות מאפשרת לנסות שוב, ולא מגלה את התשובה */
  ask(q,opts,right,why,done,o={}){const w=el('div'),box=el('div','opts');if(q)w.append(el('p','q',he(q)));w.append(box);ctl.append(w);const ord=o.keep?opts.map((_,i)=>i):mix(opts.map((_,i)=>i));let ok=false;
   ord.forEach(i=>{const b=s.btn(box,opts[i],()=>{if(ok)return;if(i!==right){b.classList.add('wrong');b.disabled=true;s.react('no',(o.no&&o.no[i])||'לא מדויק. נסו שוב.');o.onwrong&&o.onwrong(i);return;}ok=true;b.classList.add('right');box.querySelectorAll('.b').forEach(x=>x.disabled=true);s.react('ok',why);done&&done(i);});b.dataset.i=i;});return w;},
  clear(){ctl.innerHTML='';foot.innerHTML='';ctl.scrollTop=0;},
  foot(t,fn){foot.innerHTML='';const b=el('button','go beat',he(t));b.onclick=()=>fn(b);foot.append(b);return b;},
  /* סיום משימה: תגובה וכפתור למשימה הבאה */
  done(t,tone){if(t)s.react(tone||'ok',t);s.foot(k<cfg.tasks.length-1?'למשימה הבאה':'סיכום',()=>go(k+1));},
  frame(fn){let on=true,last=performance.now();const f=t=>{if(!on)return;const d=Math.min(.05,(t-last)/1000);last=t;if(fn(d,t/1000)===false){on=false;frames.delete(stop);return;}requestAnimationFrame(f);},stop=()=>{on=false;frames.delete(stop);};frames.add(stop);fn(0,last/1000);requestAnimationFrame(f);return stop;},
  /* תנועה מ-0 ל-1 במשך ms */
  move(ms,fn,done){if(matchMedia('(prefers-reduced-motion:reduce)').matches)ms=60;let t=0;return s.frame(d=>{t+=d*1000;const p=Math.min(1,t/ms),e=p<.5?2*p*p:1-(-2*p+2)**2/2;fn(e);if(p>=1){done&&done();return false;}});},
  wait(ms,fn){const h=setTimeout(fn,ms);stopT.push(h);return h;},
  /* טקסט בתוך svg, ממורכז */
  T:(x,y,t,z=24,o='')=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" direction="rtl" class="halo" ${o}>${t}</text>`,
  img:(f,x,y,w,h,o='')=>`<image href="art/${f}" x="${x}" y="${y}" width="${w}" height="${h}" ${o}/>`,
  stop(){[...frames].forEach(f=>f());stopT.forEach(clearTimeout);stopT=[];}};
 function go(i){s.stop();s.clear();k=i;if(i>=cfg.tasks.length){s.say('מה למדנו?');s.react();s.meters([]);ctl.append(el('div','take',(Array.isArray(cfg.take)?cfg.take:[cfg.take]).map(p=>`<p>${he(p)}</p>`).join('')));if(cfg.note)ctl.append(el('p','note',he(cfg.note)));s.row([['להתחיל מחדש',()=>{s.data={};go(0);}]],1);if(parent!==window)s.foot('חזרה לספר',()=>parent.postMessage('close-lab','*'));return;}
  const t=cfg.tasks[i];s.say(t.say);s.react();if(!t.keepMeters)s.meters([]);t.run(s);}
 cfg.init&&cfg.init(s);go(0);window.__sim={go,s,n:cfg.tasks.length};return s;};
})();
