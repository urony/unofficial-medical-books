/* ציורים להדמיות שנוספו ב-1.1.2027: תאי דם לבנים, כרומוזומים, כפתורים בתוך הציור */
(()=>{const P='#6a3fa0',PD='#35195c';
const dots=(n,R,r,c,seed,o='')=>Array.from({length:n},(_,i)=>{const a=H.rnd(i+seed)*6.283,q=Math.sqrt(H.rnd(i+seed+50))*R;return `<circle cx="${(q*Math.cos(a)).toFixed(1)}" cy="${(q*Math.sin(a)).toFixed(1)}" r="${r}" fill="${c}" ${o}/>`;}).join('');
const nuc=d=>`<path d="${d}" fill="none" stroke="${PD}" stroke-linecap="round" stroke-linejoin="round" stroke-width="31"/><path d="${d}" fill="none" stroke="${P}" stroke-linecap="round" stroke-linejoin="round" stroke-width="25"/>`;
const lobes=L=>`<path d="M${L.map(p=>p.slice(0,2)).join(' L')}" fill="none" stroke="${PD}" stroke-width="8"/>`+L.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${P}" stroke="${PD}" stroke-width="3"/>`).join('');
const K={
 neut:()=>`<circle r="60" fill="#fbe3ea" stroke="#9a5d72" stroke-width="4"/>${dots(44,54,2.3,'#c77fa6',3)}${lobes([[-27,-14,15],[-8,-29,13],[18,-20,15],[24,12,14]])}`,
 lymph:()=>`<circle r="46" fill="#bcd5f2" stroke="#39618f" stroke-width="4"/><circle r="37" fill="${P}" stroke="${PD}" stroke-width="3"/>`,
 mono:()=>`<circle r="72" fill="#cfd8e3" stroke="#56677c" stroke-width="4"/>${nuc('M-30,-28 C-34,34 34,34 30,-28')}`,
 eos:()=>`<circle r="60" fill="#fdeee6" stroke="#9c4a33" stroke-width="4"/>${dots(70,51,6,'#e8553b',9,'stroke="#9c2a18" stroke-width="1"')}${lobes([[-20,-10,20],[20,-6,20]])}`,
 baso:()=>`<circle r="56" fill="#e9e4f6" stroke="#4a3b86" stroke-width="4"/>${lobes([[-17,-4,20],[18,4,20]])}${dots(40,48,7.5,'#26237a',21,'stroke="#0f0d47" stroke-width="1"')}`};
window.W={NM:{neut:'נויטרופיל',lymph:'לימפוציט',mono:'מונוציט',eos:'אאוזינופיל',baso:'בזופיל'},
 wbc:(t,x,y,k=1)=>`<g transform="translate(${x},${y}) scale(${k})">${K[t]()}</g>`,
 /* אזור לחיץ. f מקבל את המספר */
 tap(s,f){s.$$('.tap').forEach(g=>{const go=()=>f(+g.dataset.i);g.onclick=go;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}};});},
 X:(x,y,bad,k=1)=>`<g transform="translate(${x},${y}) scale(${k})"><path d="M-17,-34 Q0,0 -17,34 M17,-34 Q0,0 17,34" fill="none" stroke="#18212c" stroke-width="22" stroke-linecap="round"/><path d="M-17,-34 Q0,0 -17,34 M17,-34 Q0,0 17,34" fill="none" stroke="#8fb7e6" stroke-width="15" stroke-linecap="round"/>${bad?'<path d="M-15,-29 L-12,-17 M15,-29 L12,-17" stroke="#c4160a" stroke-width="16"/>':''}</g>`,
 Y:(x,y,k=1)=>`<g transform="translate(${x},${y}) scale(${k})"><path d="M-12,-20 Q0,-4 0,6 M12,-20 Q0,-4 0,6 V26" fill="none" stroke="#18212c" stroke-width="22" stroke-linecap="round"/><path d="M-12,-20 Q0,-4 0,6 M12,-20 Q0,-4 0,6 V26" fill="none" stroke="#c9d2db" stroke-width="15" stroke-linecap="round"/></g>`,
 person:(x,y,c,girl,k=1)=>`<g transform="translate(${x},${y}) scale(${k})" stroke="#18212c" stroke-width="5" stroke-linejoin="round">${girl?`<path d="M0,-16 L44,62 H-44Z" fill="${c}"/>`:`<path d="M-34,62 V10 Q-34,-16 0,-16 Q34,-16 34,10 V62Z" fill="${c}"/>`}<circle cx="0" cy="-42" r="27" fill="#f3c9a5"/></g>`};
})();
