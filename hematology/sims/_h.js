/* ציורים משותפים להדמיות של ספר ההמטולוגיה. שטח הציור תמיד 780 על 720 */
(()=>{const V=(b,o='')=>`<svg viewBox="0 0 780 720" ${o}>${b}</svg>`;
/* מיקום קבוע לפי מספר: אותו ציור בכל פעם */
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x);};
/* אחרי תשובה נכונה נשארת רק היא, והמסך מתפנה לציור ולהסבר */
const st=document.createElement('style');st.textContent='.opts:has(.right) .b:not(.right){display:none}';document.head.append(st);
window.H={V,rnd,
 arrow:(x1,y1,x2,y2,c='#18212c',w=9)=>{const a=Math.atan2(y2-y1,x2-x1),h=w*2.6,q=d=>`${x2-h*Math.cos(a-d)},${y2-h*Math.sin(a-d)}`;return `<line x1="${x1}" y1="${y1}" x2="${x2-h*.7*Math.cos(a)}" y2="${y2-h*.7*Math.sin(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${q(.5)} ${q(-.5)}" fill="${c}"/>`;},
 cell:(x,y,r,o='')=>`<image href="art/cell.webp" x="${(x-r).toFixed(1)}" y="${(y-r).toFixed(1)}" width="${2*r}" height="${2*r}" ${o}/>`,
 /* תא מצויר, עם מרכז חיוור לפי pale בין 0 ל-1 */
 rbc:(x,y,r,pale=.35,o='')=>`<g ${o}><circle cx="${x}" cy="${y}" r="${r}" fill="#d3342b" stroke="#7d120c" stroke-width="${Math.max(2,r*.08)}"/><circle cx="${x}" cy="${y}" r="${r*(.3+.42*pale)}" fill="#f7c3b8" opacity="${.35+.6*pale}"/></g>`,
 plt:(x,y,r=13,c='#8a63c4')=>{const p=[];for(let i=0;i<14;i++){const a=i/14*6.283,q=r*(i%2?.62:1.15);p.push((x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1));}return `<polygon points="${p.join(' ')}" fill="${c}" stroke="#3f2370" stroke-width="2.5" stroke-linejoin="round"/>`;},
 /* נוגדן בצורת Y, הזרועות למעלה */
 ab:(x,y,k=1,c='#1d5fa8',rot=0)=>`<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})"><path d="M0,26 V2 L-15,-18 M0,2 L15,-18" fill="none" stroke="#10243a" stroke-width="13" stroke-linecap="round"/><path d="M0,26 V2 L-15,-18 M0,2 L15,-18" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/></g>`,
 cross:(x,y,r=34)=>`<path d="M${x-r},${y-r} L${x+r},${y+r} M${x+r},${y-r} L${x-r},${y+r}" stroke="#fff" stroke-width="22" stroke-linecap="round"/><path d="M${x-r},${y-r} L${x+r},${y+r} M${x+r},${y-r} L${x-r},${y+r}" stroke="#b3170d" stroke-width="13" stroke-linecap="round"/>`,
 lock:(x,y,k=1)=>`<g transform="translate(${x},${y}) scale(${k})"><path d="M-22,-8 V-30 A22,22 0 0 1 22,-30 V-8" fill="none" stroke="#18212c" stroke-width="13"/><path d="M-22,-8 V-30 A22,22 0 0 1 22,-30 V-8" fill="none" stroke="#c9ced4" stroke-width="6"/><rect x="-34" y="-10" width="68" height="54" rx="9" fill="#ffc933" stroke="#18212c" stroke-width="5"/><circle cx="0" cy="12" r="8"/><path d="M0,14 V30" stroke="#18212c" stroke-width="6"/></g>`,
 fe:(x,y,r=20)=>`<g><circle cx="${x}" cy="${y}" r="${r}" fill="#aeb8c2" stroke="#27313b" stroke-width="${r*.16}"/><circle cx="${x-r*.35}" cy="${y-r*.4}" r="${r*.22}" fill="#fff"/>${r>=17?`<text x="${x}" y="${y+r*.36}" font-size="${r}" text-anchor="middle">Fe</text>`:''}</g>`,
 tag:(x,y,t,z=30,bg='#fff',w)=>{const W=w||t.length*z*.56+34;return `<rect x="${x-W/2}" y="${y-z*.98}" width="${W}" height="${z*1.42}" rx="${z*.4}" fill="${bg}" stroke="#18212c" stroke-width="3"/><text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" direction="rtl">${t}</text>`;},
 /* עמודת מילוי עם כותרת */
 col:(x,y,w,h,v,c,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#eef1f4" stroke="#18212c" stroke-width="5"/><clipPath id="k${x}"><rect x="${x+4}" y="${y+4}" width="${w-8}" height="${h-8}" rx="10"/></clipPath><rect clip-path="url(#k${x})" x="${x}" y="${y+h*(1-v)}" width="${w}" height="${h*v+2}" fill="${c}" ${o}/>`};
})();
