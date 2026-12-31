/* שאלות: שורת הפרקים נפתחת לפי החלק שנבחר, וכותרת של קבוצה ריקה מוסתרת */
(()=>{if(document.body.dataset.page!=='questions')return;const $$=s=>[...document.querySelectorAll(s)];
const up=()=>{const on=document.querySelector('.flt .on'),f=on?on.dataset.f:'',s=on&&on.closest('.sub'),of=s?s.dataset.of:f;
 $$('.fr.sub').forEach(d=>d.hidden=d.dataset.of!==of);$$('.fr:not(.sub) button').forEach(b=>{if(s)b.classList.toggle('on',b.dataset.f===of);});
 $$('h3.set').forEach(h=>{let n=h.nextElementSibling,any=false,has=false;while(n&&!n.matches('h3.set')){for(const q of n.matches('.q')?[n]:n.querySelectorAll('.q')){has=true;any=any||!(q.hidden||q.closest('.case[hidden]'));}n=n.nextElementSibling;}h.hidden=has&&!any;});};
document.addEventListener('click',()=>setTimeout(up));up();})();
