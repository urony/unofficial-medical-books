/* ציור הציר ההורמונלי, משותף לשתי הדמיות. האיורים מהספר, הנקודות הן ההורמונים */
window.Axis=s=>{
 const P={gnrh:'M126 58 L250 58',fl:'M302 128 L306 190',ep:'M250 262 L168 262',fb:'M252 214 C200 196 120 190 84 138'};
 const C={gnrh:'#7a4fb5',fsh:'#d9822b',est:'#c2377a',pro:'#1d7f7a',fb:'#b3261e'};
 s.draw(`<svg viewBox="0 0 390 342"><defs>${Object.entries({gnrh:C.gnrh,fl:C.fsh,ep:C.est,fb:C.fb}).map(([k,c])=>`<marker id="m${k}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`).join('')}</defs>
 ${s.img('head.webp',8,2,112,108)}${s.img('pit.webp',262,2,80,100)}<g id="ov">${s.img('ovary.webp',254,194,122,118)}</g>${s.img('uterus.webp',10,206,152,96)}
 ${s.T(66,128,'היפותלמוס',17)}${s.T(302,120,'היפופיזה',17)}${s.T(316,332,'שחלה',17)}${s.T(86,322,'רחם',17)}
 ${Object.entries(P).map(([k,d])=>`<path id="${k}" d="${d}" fill="none" stroke="${{gnrh:C.gnrh,fl:C.fsh,ep:C.est,fb:C.fb}[k]}" stroke-width="3" ${k==='fb'?'stroke-dasharray="7 6"':''} marker-end="url(#m${k})"/>`).join('')}
 ${s.T(188,46,'GnRH',16)}${s.T(342,154,'FSH',16)}${s.T(342,174,'LH',16)}${s.T(208,250,'אסטרוגן',15)}${s.T(208,288,'פרוגסטרון',15)}
 <g id="fbl"><circle cx="160" cy="184" r="11" fill="#fff" stroke="${C.fb}" stroke-width="3"/><path d="M154 184h12" stroke="${C.fb}" stroke-width="3"/>${s.T(196,170,'משוב שלילי',15)}</g>
 <g id="dots"></g><g id="tags"></g></svg>`);
 const v={gnrh:.5,fsh:.5,ep:.5,fb:.5},pt=k=>s.$('#'+k),dots=s.$('#dots'),pool=[];let from,to;
 const kinds=[['gnrh','gnrh',C.gnrh],['fl','fsh',C.fsh],['ep','ep',C.est],['ep','ep',C.pro]];
 kinds.forEach(([p,k,c],j)=>{for(let i=0;i<7;i++){const n=document.createElementNS('http://www.w3.org/2000/svg','circle');n.setAttribute('r',4.5);n.setAttribute('fill',c);n.setAttribute('stroke','#fff');dots.append(n);pool.push({n,p,k,i,off:(j===3?.5:0),dy:j===2?-5:j===3?5:0});}});
 const len={};['gnrh','fl','ep'].forEach(k=>len[k]=pt(k).getTotalLength());
 s.frame((d,t)=>{for(const o of pool){const on=o.i<Math.round(v[o.k]*7),q=((t*.35)+(o.i+o.off)/7)%1,a=pt(o.p).getPointAtLength(q*len[o.p]);o.n.setAttribute('cx',a.x);o.n.setAttribute('cy',a.y+o.dy);o.n.setAttribute('opacity',on?1:0);}});
 const paint=()=>{pt('gnrh').setAttribute('stroke-width',1.5+6*v.gnrh);pt('fl').setAttribute('stroke-width',1.5+6*v.fsh);pt('ep').setAttribute('stroke-width',1.5+6*v.ep);pt('fb').setAttribute('stroke-width',1.5+4*v.fb);s.$('#fbl').setAttribute('opacity',v.fb<.12?.25:1);pt('fb').setAttribute('opacity',v.fb<.12?.25:1);};paint();
 const w=x=>x<.15?'נמוך מאוד':x<.38?'נמוך':x<.65?'תקין':x<.85?'גבוה':'גבוה מאוד';
 const A={v,w,C,
  set(n,ms=900,done){from={...v};to={...v,...n};s.move(ms,e=>{for(const k in to)v[k]=from[k]+(to[k]-from[k])*e;paint();A.bars&&A.bars();},done);},
  now(n){Object.assign(v,n);paint();A.bars&&A.bars();},
  bars(){s.meters([{name:'FSH ו-LH',v:v.fsh,max:1,text:w(v.fsh),color:C.fsh},{name:'אסטרוגן ופרוגסטרון',v:v.ep,max:1,text:w(v.ep),color:C.est}]);},
  hide(){v.gnrh=v.fsh=v.ep=v.fb=0;paint();},
  tag(id,x,y,t,tone){const g=s.$('#tags');let n=s.$('#tag-'+id);n&&n.remove();const W=Math.max(70,t.length*8.4+16),f={ok:'#d8f0dd',no:'#fde4df',warn:'#fff0c2'}[tone]||'#fff';g.insertAdjacentHTML('beforeend',`<g id="tag-${id}"><rect x="${x-W/2}" y="${y-17}" width="${W}" height="25" rx="8" fill="${f}" stroke="#18212c" stroke-width="1.5"/><text x="${x}" y="${y+1}" font-size="15" text-anchor="middle" direction="rtl">${t}</text></g>`);},
  untag(){s.$('#tags').innerHTML='';},
  cross(x,y){s.$('#tags').insertAdjacentHTML('beforeend',`<g stroke="#b3261e" stroke-width="9" stroke-linecap="round"><path d="M${x-20} ${y-20}l40 40M${x+20} ${y-20}l-40 40"/></g>`);}};
 return A;
};
