/* ציורים משותפים להדמיות של ספר הנפרולוגיה */
(()=>{const UR='M530,318 C500,335 478,370 478,413 C480,470 520,560 532,650 C540,730 525,780 475,864';
window.N={UR,
 /* דרכי השתן מתוך האיור של אורי. (x,y) פינה, k קנה מידה, [x0,y0,x1,y1] החלק שרואים. over מצויר בקואורדינטות של האיור */
 tract(x,y,k,[x0,y0,x1,y1],over='',id='t'){return `<clipPath id="c${id}"><rect x="${x}" y="${y}" width="${(x1-x0)*k}" height="${(y1-y0)*k}"/></clipPath><g clip-path="url(#c${id})"><g transform="translate(${x-x0*k},${y-y0*k}) scale(${k})"><image href="art/anat_urinary.webp" width="800" height="1200"/>${over}</g></g>`;},
 stone(x,y,r){const p=[];for(let i=0;i<11;i++){const a=i/11*6.283,q=r*(i%2?.86:1.04);p.push((x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1));}return `<g><polygon points="${p.join(' ')}" fill="#9a8f86" stroke="#3b332d" stroke-width="${Math.max(2,r*.1)}" stroke-linejoin="round"/><polygon points="${x-r*.5},${y-r*.25} ${x-r*.05},${y-r*.62} ${x+r*.2},${y-r*.1}" fill="#cfc6bd"/></g>`;},
 bolt:(x,y,k=1)=>`<g transform="translate(${x},${y}) scale(${k})" class="ping"><path d="M8,-34 L-18,6 L-2,6 L-8,34 L20,-8 L4,-8Z" fill="#ffd23f" stroke="#7a1d10" stroke-width="4" stroke-linejoin="round"/></g>`,
 arrow:(x1,y1,x2,y2,c='#18212c',w=8)=>{const a=Math.atan2(y2-y1,x2-x1),h=w*2.4,q=(d)=>`${x2-h*Math.cos(a-d)},${y2-h*Math.sin(a-d)}`;return `<line x1="${x1}" y1="${y1}" x2="${x2-h*.7*Math.cos(a)}" y2="${y2-h*.7*Math.sin(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${q(.5)} ${q(-.5)}" fill="${c}"/>`;}
};})();
