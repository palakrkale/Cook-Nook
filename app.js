/* Cook Nook — shared scripts for every page. Each part only runs when its element is on the page. */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- shared svg defs ---------- */
let perf='';for(let i=0;i<12;i++){const x=12.5+25*i;perf+=`<circle cx="${x}" cy="0" r="8"/><circle cx="${x}" cy="370" r="8"/>`}
for(let i=0;i<15;i++){const y=(12.33+24.67*i).toFixed(1);perf+=`<circle cx="0" cy="${y}" r="8"/><circle cx="300" cy="${y}" r="8"/>`}
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<mask id="perf" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="370"><rect width="300" height="370" fill="#fff"/><g fill="#000">${perf}</g></mask>
<linearGradient id="steel" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#7f878d"/><stop offset=".38" stop-color="#e2e6e9"/><stop offset=".5" stop-color="#f7f9fa"/><stop offset=".8" stop-color="#a9b0b5"/><stop offset="1" stop-color="#858c91"/></linearGradient>
<filter id="grain" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4" result="t"/><feColorMatrix in="t" type="saturate" values="0" result="g"/><feComponentTransfer in="g" result="g2"><feFuncR type="linear" slope=".4" intercept=".7"/><feFuncG type="linear" slope=".4" intercept=".7"/><feFuncB type="linear" slope=".4" intercept=".7"/><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer><feComposite in="g2" in2="SourceGraphic" operator="in" result="gi"/><feBlend in="SourceGraphic" in2="gi" mode="multiply"/></filter>
</defs></svg>`);

/* ---------- drawing helpers (art box 200 x 180) ---------- */
const R=s=>()=>(s=(s*9301+49297)%233280)/233280;
const spk=(cx,cy,rx,ry,col,n,seed,sz)=>{const r=R(seed);let o='';for(let i=0;i<n;i++){const a=r()*6.283,d=Math.sqrt(r());o+=`<circle cx="${(cx+Math.cos(a)*d*rx).toFixed(1)}" cy="${(cy+Math.sin(a)*d*ry).toFixed(1)}" r="${(sz*(.6+r()*.7)).toFixed(1)}" fill="${col}"/>`}return o};
const sh=(cx,cy,rx,ry,o=.22)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity="${o}"/>`;
const flower=(x,y,r,c)=>{let o='';for(let i=0;i<5;i++)o+=`<ellipse cx="${x}" cy="${y-r*.55}" rx="${r*.32}" ry="${r*.55}" fill="${c}" transform="rotate(${i*72} ${x} ${y})"/>`;return o+`<circle cx="${x}" cy="${y}" r="${r*.25}" fill="#fff"/>`};
const chilli=(x,y,r,s=1,c='#a52a1a')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0Q26 -10 54 5Q28 6 0 10Z" fill="${c}"/><path d="M8 2Q26 -5 46 3" stroke="#fff" stroke-width="2" fill="none" opacity=".25"/><path d="M2 5L-10 1" stroke="#4d7a35" stroke-width="5" stroke-linecap="round"/></g>`;
const leaf=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-20 0Q0 -11 20 0Q0 11 -20 0Z" fill="#4f8a3a"/><path d="M-18 0H18" stroke="#2f5e22" stroke-width="1.5"/><path d="M-20 0Q0 -11 20 0" fill="none" stroke="#7cb85f" stroke-width="1.5" opacity=".7"/></g>`;
const band=(x1,x2,y0,amp,c,r)=>{const m=(x1+x2)/2,h=(x2-x1)/2;let o='';for(let x=x1;x<=x2;x+=9){const u=(x-m)/h;o+=`<circle cx="${x}" cy="${(y0+amp*(1-u*u)).toFixed(1)}" r="${r}" fill="${c}"/>`}return o};
const BOWL={blue:['#2d52a0','#1b3470','#7096d8',1],maroon:['#8b2e22','#5b1a12','#c66a54',1],green:['#2f6b4a','#1c4430','#64a07c',1],terra:['#c0622f','#86401b','#e59a66',1],steel:['url(#steel)','#7d858b','#ffffff',0]};
const sideBowl=(b,f,seed,surface)=>sh(100,166,70,9)+`<path d="M78 150H122L119 166H81Z" fill="${b[1]}"/><path d="M24 82Q26 148 100 158Q174 148 176 82Z" fill="${b[0]}"/><path d="M128 84H176Q174 148 100 158Q156 138 152 92Z" fill="${b[1]}" opacity=".5"/><path d="M36 96Q42 130 78 148" stroke="${b[2]}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".55"/>`
 +(b[3]?band(30,170,95,12,'#f3d77a',2.4)+band(64,136,140,4,'#f3d77a',2)+flower(62,118,11,'#f3d77a')+flower(100,125,11,'#f3d77a')+flower(138,118,11,'#f3d77a'):'')
 +`<ellipse cx="100" cy="82" rx="77" ry="16" fill="${b[1]}"/><ellipse cx="100" cy="82" rx="71" ry="12" fill="${f[0]}"/>`
 +(surface||`<path d="M34 84Q58 50 100 48Q142 50 166 84Q100 96 34 84Z" fill="${f[0]}"/><path d="M104 48Q142 50 166 84Q130 92 112 90Q128 70 104 48Z" fill="${f[1]}" opacity=".45"/>${spk(100,72,52,14,f[1],50,seed,1.8)}${spk(100,72,50,14,f[2],30,seed+5,1.3)}`);
const plateTop=(cx,cy,r)=>sh(cx+4,cy+7,r,r)+`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#c3c8cc"/><circle cx="${cx}" cy="${cy}" r="${r-6}" fill="#e4e7e9"/><circle cx="${cx}" cy="${cy}" r="${r-15}" fill="#d9dde0"/><path d="M${cx-r+9} ${cy}A${r-9} ${r-9} 0 0 1 ${cx} ${cy-r+9}" stroke="#fff" stroke-width="3" fill="none" opacity=".75"/>`;
/* banana leaf: long leaf with a pale midrib and slanted veins */
const LEAF='M-104 2C-78 -50 40 -64 104 -5C108 -1 108 3 104 6C40 64 -78 52 -104 2Z';
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><clipPath id="leafclip"><path d="${LEAF}"/></clipPath></defs></svg>`);
const bLeaf=(rot=-16)=>{let v='';for(let x=-96;x<=98;x+=8)v+=`M${x} 0L${x+14} -64M${x} 0L${x+14} 64`;
 return `<g transform="translate(100 92) rotate(${rot})"><path d="${LEAF}" fill="#000" opacity=".2" transform="translate(4 7)"/><path d="${LEAF}" fill="#3d8a3a"/><path d="${v}" stroke="#58a24e" stroke-width="1.8" clip-path="url(#leafclip)"/><path d="M-102 2Q0 -4 104 0" stroke="#a9d37f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="${LEAF}" fill="none" stroke="#2c6b2b" stroke-width="2.5"/></g>`};
/* butter cube in true isometric: light top, two shaded sides */
const cube=(x,y,s)=>{const a=s*.87,b=s*.5,P=(...p)=>'M'+p.map(q=>q.map(n=>n.toFixed(1)).join(' ')).join('L')+'Z';
 return sh(x+5,y+s+b+1,a+8,b*.8,.2)
 +`<path d="${P([x-a,y],[x,y+b],[x,y+b+s],[x-a,y+s])}" fill="#f4dc86"/><path d="${P([x,y+b],[x+a,y],[x+a,y+s],[x,y+b+s])}" fill="#e0bd55"/><path d="${P([x,y-b],[x+a,y],[x,y+b],[x-a,y])}" fill="#fff5c9"/>`
 +`<path d="M${x-a} ${y}L${x} ${y+b}L${x+a} ${y}M${x} ${y+b}V${y+b+s}" stroke="#fffbe8" stroke-width="1.3" fill="none" opacity=".9"/>`
 +`<path d="${P([x,y-b],[x+a,y],[x+a,y+s],[x,y+b+s],[x-a,y+s],[x-a,y])}" fill="none" stroke="#c39a2e" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="${x-a*.2}" cy="${y-b*.15}" rx="${a*.32}" ry="${b*.22}" fill="#fff" opacity=".6"/>`};
const spiral=(cx,cy,R0,col,dk)=>{let d='';for(let i=0;i<=80;i++){const t=i/80,a=t*3.2*6.283,r=4+R0*t;d+=(i?'L':'M')+(cx+Math.cos(a)*r).toFixed(1)+' '+(cy+Math.sin(a)*r).toFixed(1)}
 return `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="10" stroke-linecap="round" transform="translate(2 4)"/><path d="${d}" fill="none" stroke="${dk}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${dk}" stroke-width="1.8" stroke-dasharray="2 4" opacity=".75"/>`};
const garlic=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -30Q4 -20 2 -14Q26 -6 22 14Q14 30 0 30Q-14 30 -22 14Q-26 -6 -2 -14Q-4 -20 0 -30Z" fill="#f4eddd" stroke="#c9b897" stroke-width="2"/><path d="M-1 -12Q-10 8 -2 28M2 -12Q12 8 7 28" stroke="#d3c4a5" fill="none" stroke-width="2"/></g>`;
const holige=(cx,cy,r,seed)=>sh(cx+3,cy+5,r,r)+`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#cf9238"/><circle cx="${cx}" cy="${cy}" r="${r-6}" fill="#e2b35a"/><circle cx="${cx-r*.25}" cy="${cy-r*.25}" r="${r*.4}" fill="#fff" opacity=".1"/>`+spk(cx,cy,r-7,r-7,'#9c5d22',16,seed,3.4);
const katori=(x,y,r,c,c2,seed)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#aeb4b9" stroke="#3b2f28" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="${r-5}" fill="${c}" stroke="#3b2f28" stroke-width="1"/>`+spk(x,y,r-8,r-8,c2,12,seed,1.8);
const wedge=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-16 -10Q0 -20 16 -10L13 9Q0 15 -13 9Z" fill="#e3c449" stroke="#b58c1e" stroke-width="2"/><path d="M-10 -5Q0 -11 10 -5" stroke="#f6e7a0" stroke-width="2.5" fill="none"/></g>`;
const chunk=(x,y,r)=>`<rect x="${x}" y="${y}" width="22" height="16" rx="5" fill="#e8a83c" stroke="#c27a1c" stroke-width="2" transform="rotate(${r} ${x+11} ${y+8})"/>`;
const amla=(x,y,r=13)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#a87a3e"/><circle cx="${x-r*.3}" cy="${y-r*.35}" r="${r*.35}" fill="#d6ad6c"/><path d="M${x} ${y-r}Q${x+r*.5} ${y} ${x} ${y+r}" stroke="#7d5526" stroke-width="1.4" fill="none"/>`;
const clove=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="5" fill="#ead9a4" stroke="#b89a5a" stroke-width="1.5" transform="rotate(${r} ${x} ${y})"/>`;

const ART={
 rasam:()=>sideBowl(BOWL.blue,['#bf532c','#8e3417','#e07a4a'],11)+chilli(2,152,-12)+chilli(146,160,-35,.9)+leaf(172,140,30)+leaf(182,124,-20,.8)+spk(32,170,14,5,'#2b211b',8,3,3),
 sambar:()=>sideBowl(BOWL.maroon,['#b8702e','#86481a','#d9964e'],23)+spk(26,168,16,6,'#e2b33c',14,5,3)+chilli(148,160,-30)+leaf(22,138,-30),
 gun:()=>sideBowl(BOWL.green,['#7c3a20','#4d200f','#efe3c6'],37)+chilli(0,156,-8)+chilli(144,162,-40,.9)+spk(176,166,12,5,'#f3ead4',10,9,2),
 podi:()=>sideBowl(BOWL.terra,['#946339','#6a4220','#f1e6cc'],41)+leaf(20,150,-20)+leaf(40,166,15,.8)+leaf(178,148,30)+spk(160,168,14,5,'#f7f2e6',9,4,3),
 batter:()=>`<path d="M-6 118Q90 36 206 104Q112 172 -6 118Z" fill="#4a8f3f"/><path d="M6 116Q100 88 196 104" stroke="#2f6b2b" stroke-width="2" fill="none"/>`
   +sideBowl(BOWL.steel,['#fbf6e8'],7,`<ellipse cx="100" cy="82" rx="71" ry="12" fill="#fbf6e8"/>${spk(100,82,60,8,'#e4dccb',16,5,2)}<path d="M50 80Q100 72 150 80" stroke="#fff" stroke-width="3" fill="none"/>`)
   +`<ellipse cx="34" cy="164" rx="28" ry="12" fill="#000" opacity=".15"/><ellipse cx="32" cy="156" rx="28" ry="13" fill="#fbf8f0"/><ellipse cx="28" cy="152" rx="16" ry="6" fill="#fff"/><ellipse cx="172" cy="164" rx="28" ry="12" fill="#000" opacity=".15"/><ellipse cx="170" cy="156" rx="28" ry="13" fill="#fbf8f0"/><ellipse cx="166" cy="152" rx="16" ry="6" fill="#fff"/>`,
 butter:()=>bLeaf()+spiral(56,66,27,'#ecc77d','#b98a3e')+spiral(118,54,27,'#ecc77d','#b98a3e')+spiral(84,122,27,'#ecc77d','#b98a3e')+cube(150,112,26),
 garlic:()=>plateTop(92,90,84)+spiral(62,70,28,'#d29a4a','#8a5620')+spiral(122,62,28,'#d29a4a','#8a5620')+spiral(98,124,28,'#d29a4a','#8a5620')+garlic(174,146,.85)+garlic(180,30,.6),
 coconut:()=>bLeaf(10)+holige(78,74,44,4)+holige(108,108,44,8)+sh(164,146,32,32,.2)+`<circle cx="160" cy="140" r="32" fill="#6b4428"/><circle cx="160" cy="140" r="25" fill="#f7f2e6"/><circle cx="160" cy="140" r="25" fill="none" stroke="#e6dcc6" stroke-width="3"/>`+spk(40,150,18,10,'#f7f2e6',12,21,3),
 dal:()=>plateTop(96,90,84)+holige(78,72,42,6)+sh(116,128,46,10,.15)+`<path d="M70 124A44 44 0 0 1 158 124Z" fill="#cf9238"/><path d="M77 124A37 37 0 0 1 151 124Z" fill="#e2b35a"/><rect x="70" y="120" width="88" height="9" rx="4" fill="#e9c23a"/>`+spk(114,104,26,12,'#9c5d22',8,2,3)+`<circle cx="172" cy="154" r="18" fill="#aeb4b9"/><circle cx="172" cy="154" r="13" fill="#f0c84a"/><circle cx="168" cy="150" r="4" fill="#fff" opacity=".5"/>`,
 chapati:()=>{const disc=(x,y,r,k)=>sh(x+3,y+6,r,r*.95,.18)+`<circle cx="${x}" cy="${y}" r="${r}" fill="#eedcb4" stroke="#6b4a2e" stroke-width="1.6"/><circle cx="${x-r*.2}" cy="${y-r*.25}" r="${r*.45}" fill="#fff" opacity=".12"/>`+spk(x,y,r-7,r-7,'#a8692e',18,k,2.4)+spk(x,y,r-9,r-9,'#7a4a20',7,k+3,1.6);
   return disc(66,68,56,3)+disc(134,76,56,7)+sh(104,146,62,10,.15)+`<path d="M40 142A60 60 0 0 1 160 142Z" fill="#e9d3a4" stroke="#6b4a2e" stroke-width="1.8"/><path d="M52 142A48 48 0 0 1 148 142" fill="none" stroke="#d9bf8a" stroke-width="2"/>`+spk(100,118,42,16,'#a8692e',14,11,2.4)},
 mango:()=>sh(100,168,56,8)+`<rect x="52" y="44" width="96" height="122" rx="20" fill="#b3381c"/>`+chunk(64,60,-15)+chunk(104,70,20)+chunk(70,96,10)+chunk(110,104,-25)+chunk(80,130,30)+chunk(114,138,-5)+spk(100,104,40,52,'#e9c04a',30,3,1.6)+spk(100,104,40,52,'#5a1e0c',16,8,1.6)
   +`<rect x="60" y="52" width="10" height="104" rx="5" fill="#fff" opacity=".3"/><rect x="52" y="44" width="96" height="122" rx="20" fill="none" stroke="#7d2410" stroke-width="2.5"/><rect x="54" y="40" width="92" height="7" rx="3" fill="#d9662a"/><rect x="56" y="22" width="88" height="20" rx="8" fill="#efe9da" stroke="#b9b2a2" stroke-width="1.5"/><path d="M144 32Q162 34 160 58Q158 78 146 84" stroke="#9aa1a6" stroke-width="3" fill="none"/>`
   +`<g transform="rotate(-25 168 152)"><ellipse cx="168" cy="152" rx="24" ry="16" fill="#e5b03a"/><ellipse cx="160" cy="146" rx="9" ry="5" fill="#f3d27a"/><path d="M190 150l10 -6" stroke="#4d7a35" stroke-width="4" stroke-linecap="round"/></g>`+leaf(28,160,-25),
 lemon:()=>sh(100,102,74,62)+`<ellipse cx="96" cy="94" rx="74" ry="62" fill="#f4efe6" stroke="#d8d0c0" stroke-width="2"/><ellipse cx="96" cy="94" rx="62" ry="50" fill="#8e4a1d"/>`+spk(96,94,58,46,'#6b3412',30,4,2)+spk(96,94,58,46,'#c2472a',20,9,1.6)
   +wedge(70,74,-20)+wedge(104,66,15)+wedge(62,108,30)+wedge(96,100,-5)+wedge(126,94,40)+wedge(92,130,10)
   +`<g transform="translate(130 112) rotate(-18)"><ellipse rx="20" ry="12" fill="#a7adb2"/><ellipse rx="15" ry="8" fill="#c9cdd0"/><rect x="18" y="-4" width="74" height="8" rx="4" fill="#a7adb2"/></g>`+wedge(176,40,25),
 amla:()=>sh(100,166,60,9)+`<path d="M44 78H156L150 158Q100 170 50 158Z" fill="#f6f2ea"/>`+Array.from({length:12},(_,i)=>{const x=52+i*8.6;return `<path d="M${x} 84L${(100+(x-100)*.92).toFixed(1)} 158" stroke="#ddd5c6" stroke-width="3"/>`}).join('')
   +`<ellipse cx="100" cy="78" rx="56" ry="14" fill="#ece5d6"/><ellipse cx="100" cy="78" rx="50" ry="11" fill="#6b3a1c"/>`+amla(72,72)+amla(98,66,14)+amla(124,72)+amla(86,80,11)+amla(112,80,11)+spk(100,76,44,8,'#c2472a',14,5,1.5)
   +`<circle cx="26" cy="152" r="15" fill="#a9c25a"/><path d="M26 137V167M18 140Q14 152 18 164M34 140Q38 152 34 164" stroke="#839b3c" stroke-width="1.4" fill="none"/><circle cx="21" cy="146" r="4" fill="#fff" opacity=".35"/>`+amla(172,158,12),
 gongura:()=>sh(100,98,80,80)+`<circle cx="96" cy="90" r="80" fill="#e1702c"/><circle cx="96" cy="90" r="72" fill="#f4efe6"/><circle cx="96" cy="90" r="62" fill="#2c231a"/>`+spk(96,90,58,58,'#4a3b27',70,3,3)+spk(96,90,58,58,'#16110c',40,7,3)+spk(96,90,58,58,'#5d6b2c',22,11,2.5)
   +clove(70,64,20)+clove(112,56,-30)+clove(64,110,60)+clove(124,118,10)+clove(98,92,-60)+clove(132,84,40)+clove(84,130,-15)+chilli(66,82,-25,1.2,'#8a1d12')+leaf(176,16,30)+leaf(192,36,-10,.85)
};

/* ---------- couple making chapatis ---------- */
const quad=(a,b,c,t)=>[(1-t)**2*a[0]+2*(1-t)*t*b[0]+t*t*c[0],(1-t)**2*a[1]+2*(1-t)*t*b[1]+t*t*c[1]];
const marigold=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e8892e"/><circle cx="${x}" cy="${y}" r="${r*.62}" fill="#f2a548"/><path d="M${x-r*.5} ${y}H${x+r*.5}M${x} ${y-r*.5}V${y+r*.5}M${x-r*.35} ${y-r*.35}L${x+r*.35} ${y+r*.35}M${x+r*.35} ${y-r*.35}L${x-r*.35} ${y+r*.35}" stroke="#cf5a1c" stroke-width="1.6"/>`;
const garland=(x0,x1,y,sag,n,r)=>{const a=[x0,y],b=[(x0+x1)/2,y+2*sag],c=[x1,y];let o=`<path d="M${x0} ${y}Q${b[0]} ${b[1]} ${x1} ${y}" stroke="#4d7a35" stroke-width="2" fill="none"/>`;for(let i=0;i<=n;i++){const p=quad(a,b,c,i/n);o+=marigold(+p[0].toFixed(1),+p[1].toFixed(1),r)}return o};
const jars=(list,y)=>list.map(([x,c])=>`<rect x="${x}" y="${y}" width="30" height="38" rx="6" fill="#f3ead6"/><rect x="${x+4}" y="${y+10}" width="22" height="24" rx="4" fill="${c}"/><rect x="${x-2}" y="${y-6}" width="34" height="10" rx="3" fill="#8b2e22"/>`).join('');
const chap=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#e8c98e" stroke="#c4914f" stroke-width="2"/>`;
const WS='#9a6244',MS='#8a5638',HR='#1f1612';
const motifs=[[190,280],[214,250],[204,302],[300,262],[287,300],[312,286],[240,292],[262,244],[226,276]].map(([x,y])=>`<path d="M${x-4} ${y-4}L${x+4} ${y+4}M${x+4} ${y-4}L${x-4} ${y+4}" stroke="#e8b83a" stroke-width="1.8"/>`).join('');
if($('#couple'))$('#couple').innerHTML=`<svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A woman rolling chapatis and a man cooking them on a tawa">
<rect width="800" height="420" fill="#e9bfa8"/><rect y="196" width="800" height="100" fill="#e2ae95"/>
<g stroke="#d49a80" stroke-width="2">${Array.from({length:17},(_,i)=>`<path d="M${i*50} 196V296"/>`).join('')}<path d="M0 246H800"/></g>
${garland(0,400,20,26,12,11)}${garland(400,800,20,26,12,11)}
<rect x="20" y="128" width="170" height="9" rx="2" fill="#8a5130"/><rect x="610" y="128" width="170" height="9" rx="2" fill="#8a5130"/>
${jars([[30,'#b04b2a'],[72,'#a6612a'],[114,'#7e3a22'],[152,'#e5bf3e'],[620,'#567a3c'],[662,'#b04b2a'],[704,'#d6a453'],[744,'#7e3a22']],90)}
<path d="M170 312Q176 214 214 204H286Q324 214 330 312Z" fill="#3f6b3a"/>${motifs}
<path d="M222 205Q250 232 278 205Z" fill="#e8b83a"/>
<path d="M206 207L238 205L330 298L316 312Z" fill="#335a30"/><path d="M238 205L330 298" stroke="#e8b83a" stroke-width="4"/>
<rect x="240" y="180" width="20" height="28" fill="${WS}"/>
<ellipse cx="250" cy="146" rx="42" ry="36" fill="${HR}"/><circle cx="288" cy="120" r="16" fill="${HR}"/>
${[[274,112],[280,105],[289,102],[298,106],[303,115]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#fbf6ea"/>`).join('')}
<ellipse cx="250" cy="164" rx="34" ry="36" fill="${WS}"/>
<path d="M216 150Q232 122 250 128Q268 122 284 150Q270 134 250 136Q230 134 216 150Z" fill="${HR}"/>
<path d="M232 162Q238 168 244 162M256 162Q262 168 268 162" stroke="${HR}" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="232" cy="175" r="6" fill="#d9786a" opacity=".4"/><circle cx="268" cy="175" r="6" fill="#d9786a" opacity=".4"/>
<circle cx="250" cy="148" r="3.5" fill="#c2302a"/><path d="M242 182Q250 188 258 182" stroke="#5a2a1a" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="216" cy="175" r="4.5" fill="#e8b83a"/><circle cx="284" cy="175" r="4.5" fill="#e8b83a"/>
<path d="M498 312Q503 210 540 200H580Q617 210 622 312Z" fill="#bf6633"/><path d="M560 204V262" stroke="#8b2e22" stroke-width="3"/><circle cx="560" cy="224" r="2.6" fill="#f3d77a"/><circle cx="560" cy="244" r="2.6" fill="#f3d77a"/>
<rect x="550" y="176" width="20" height="28" fill="${MS}"/><circle cx="560" cy="152" r="38" fill="${MS}"/>
<path d="M522 150Q520 110 560 108Q600 110 598 150Q590 126 560 124Q530 126 522 150Z" fill="${HR}"/>
<path d="M544 172Q560 164 576 172Q560 179 544 172Z" fill="${HR}"/>
<circle cx="547" cy="154" r="3" fill="${HR}"/><circle cx="573" cy="154" r="3" fill="${HR}"/>
<path d="M551 183Q560 188 569 183" stroke="#5e321d" stroke-width="3" fill="none" stroke-linecap="round"/>
<rect x="0" y="300" width="800" height="120" fill="#9a5b34"/><rect x="0" y="292" width="800" height="16" fill="#b8743f"/>
<path d="M58 290Q100 336 142 290Z" fill="#c99a3c"/><ellipse cx="100" cy="290" rx="42" ry="8" fill="#b5862f"/><ellipse cx="100" cy="286" rx="32" ry="12" fill="#f0dfb8"/>
<ellipse cx="250" cy="314" rx="72" ry="16" fill="#c98e55" stroke="#9a6236" stroke-width="2"/>${chap(250,309,46,10)}
<ellipse cx="405" cy="302" rx="56" ry="11" fill="#c9c9c4"/><ellipse cx="405" cy="300" rx="46" ry="8" fill="#b4b4ae"/>
${[296,289,282,275].map(y=>chap(405,y,42,8)).join('')}${spk(405,275,22,4,'#a8692e',8,3,2)}
<!-- his hands sit behind the tawa; the right forearm flicks up to flip the chapati by hand -->
<path d="M520 230Q498 258 524 272" stroke="${MS}" stroke-width="18" fill="none" stroke-linecap="round"/><circle cx="526" cy="272" r="10" fill="${MS}"/>
<path d="M600 230Q624 244 618 262" stroke="${MS}" stroke-width="18" fill="none" stroke-linecap="round"/>
<g class="flick"><path d="M618 262L598 272" stroke="${MS}" stroke-width="18" fill="none" stroke-linecap="round"/><circle cx="596" cy="272" r="10" fill="${MS}"/></g>
<rect x="455" y="290" width="210" height="18" rx="4" fill="#3d3a36"/><circle cx="480" cy="299" r="4" fill="#bbb"/><circle cx="640" cy="299" r="4" fill="#bbb"/>
<ellipse cx="560" cy="286" rx="72" ry="12" fill="#2a2724"/><path d="M630 284H690" stroke="#2a2724" stroke-width="8" stroke-linecap="round"/>
<g class="roll">
 <path d="M200 232Q186 272 214 300M300 232Q316 272 286 300" stroke="${WS}" stroke-width="18" fill="none" stroke-linecap="round"/>
 <path d="M212.9 282.9L196.1 293.7" stroke="#e8b83a" stroke-width="3.5" stroke-linecap="round"/><path d="M304.4 294.0L287.9 282.7" stroke="#e8b83a" stroke-width="3.5" stroke-linecap="round"/>
 <rect x="176" y="292" width="148" height="12" rx="6" fill="#d8a465"/><rect x="166" y="294" width="16" height="8" rx="4" fill="#9a6236"/><rect x="318" y="294" width="16" height="8" rx="4" fill="#9a6236"/>
 <circle cx="214" cy="298" r="10" fill="${WS}"/><circle cx="286" cy="298" r="10" fill="${WS}"/>
</g>
<circle cx="200" cy="222" r="16" fill="#e8b83a"/><circle cx="300" cy="222" r="16" fill="#e8b83a"/>
<circle cx="520" cy="222" r="16" fill="#bf6633"/><circle cx="600" cy="222" r="16" fill="#bf6633"/>
<g class="flipC">${chap(560,279,48,7)}${spk(560,279,26,3,'#a8692e',7,9,2)}</g>
</svg>`;

/* ---------- stamp ---------- */
const TH={g:['#647355','#f6eedd','#f6eedd'],o:['#883015','#f6e6cc','#f6e6cc'],b:['#CB9C5C','#5a1f0d','#fff4e2'],m:['#DACEB7','#883015','#883015']};
const stamp=(name,inner,t)=>{const c=TH[t],up=name.toUpperCase(),fs=Math.min(28,224/(up.length*.68)).toFixed(1);
 return `<svg viewBox="0 0 300 370" role="img" aria-label="${name}"><rect width="300" height="370" fill="${c[0]}" mask="url(#perf)"/><rect x="20" y="20" width="260" height="330" fill="none" stroke="${c[2]}" stroke-width="1.5" opacity=".6"/><text x="150" y="74" text-anchor="middle" class="sn" font-size="${fs}" fill="${c[1]}">${up}</text><g transform="translate(30 104) scale(1.2)" filter="url(#grain)">${inner}</g></svg>`};

const CATS=[
 {id:'masalas',name:'South Indian Masalas',short:'Masalas',t:'g',hero:'sambar',items:[['Rasam Podi','rasam'],['Sambar Podi','sambar'],['Gunpowder','gun'],['Chutney Podi','podi'],['Idli Dosa Batter','batter']]},
 {id:'snacks',name:'South Indian Snacks',short:'Snacks',t:'o',hero:'butter',items:[['Butter Murukku','butter'],['Garlic Murukku','garlic'],['Coconut Holige','coconut'],['Dal Holige','dal']]},
 {id:'chapatis',name:'Chapatis',short:'Chapatis',t:'b',hero:'chapati',items:[['Chapatis','chapati']]},
 {id:'pickles',name:'Indian Pickles',short:'Pickles',t:'m',hero:'mango',items:[['Amla Pickle','amla'],['Mango Pickle','mango'],['Lemon Pickle','lemon'],['Gongura Pickle','gongura']]}];

/* ---------- line icons (menu + browse) ---------- */
const IC={
 home:'<path d="M4 10.2 12 4l8 6.2V20H4z"/><path d="M9.5 14.5q2.5 2 5 0"/>',
 about:'<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/>',
 products:'<path d="M3.5 4.5h17v4h-17z"/><path d="M5 8.5h14V20H5z"/><path d="M10 12.5h4"/>',
 contact:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
 all:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
 masalas:'<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0z"/><path d="M9 7.5q-1.5-2 0-4M14 7.5q-1.5-2 0-4"/>',
 snacks:'<path d="M12 12m-1.5 0a1.5 1.5 0 1 1 3 0a3.5 3.5 0 1 1-7 0a5.5 5.5 0 1 1 11 0a7.5 7.5 0 1 1-15 0"/>',
 chapatis:'<circle cx="12" cy="12" r="8.5"/><circle cx="9" cy="10" r=".8"/><circle cx="14.5" cy="9" r=".8"/><circle cx="13" cy="14.5" r=".8"/><circle cx="8.5" cy="14" r=".8"/>',
 pickles:'<path d="M7 7.5h10v11.5a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 19z"/><path d="M6.5 3.5h11v4h-11z"/><path d="M10 12.5h4"/>',
 spark:'<path d="M12 2.5c.6 5.4 4.1 8.9 9.5 9.5-5.4.6-8.9 4.1-9.5 9.5-.6-5.4-4.1-8.9-9.5-9.5 5.4-.6 8.9-4.1 9.5-9.5z" fill="currentColor" stroke="none"/>'};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
$$('.nav a').forEach(a=>a.insertAdjacentHTML('afterbegin',icon(a.dataset.p)));

/* ---------- logo (bowl, steam, leaves) + hand-lettered wordmark ---------- */
const anise8=(x,y,r,c)=>Array.from({length:8},(_,i)=>`<ellipse cx="${x}" cy="${y-r*.55}" rx="${r*.22}" ry="${r*.5}" fill="${c}" transform="rotate(${i*45} ${x} ${y})"/>`).join('')+`<circle cx="${x}" cy="${y}" r="${r*.2}" fill="#b9874a"/>`;
const LOGO=`<svg viewBox="0 0 140 104" aria-hidden="true">
<ellipse cx="70" cy="97" rx="46" ry="4.5" fill="#000" opacity=".13"/>
<path d="M52 80H88L84 94H56Z" fill="#6e3a1f"/>
<ellipse cx="70" cy="73" rx="48" ry="17" fill="#6e3a1f"/><ellipse cx="70" cy="68" rx="48" ry="17" fill="#a8673a"/>
<ellipse cx="70" cy="68" rx="40" ry="13" fill="none" stroke="#8f5530" stroke-width="1.5"/><path d="M30 64Q42 55 60 53" stroke="#c98a55" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<ellipse cx="66" cy="70" rx="23" ry="8" fill="#f1dcae" stroke="#cfa767" stroke-width="1.5"/><ellipse cx="60" cy="68" rx="8" ry="2.5" fill="#fff" opacity=".35"/>
<g transform="rotate(-16 72 56)">
 <rect x="12" y="52.5" width="20" height="7" rx="3.5" fill="#7a4424"/><rect x="112" y="52.5" width="20" height="7" rx="3.5" fill="#7a4424"/>
 <rect x="28" y="49" width="88" height="14" rx="7" fill="#e3b97a"/><path d="M35 53H109" stroke="#fff" stroke-width="2" opacity=".55" stroke-linecap="round"/><path d="M32 60.5H112" stroke="#b9874a" stroke-width="1.6" opacity=".7"/>
</g>
<g transform="translate(10 26) rotate(-22)"><path d="M0 0Q17 -7 34 3Q17 4 0 7Z" fill="#b3381c"/><path d="M5 1Q17 -3 29 2" stroke="#fff" stroke-width="1.2" fill="none" opacity=".3"/><path d="M1 3L-7 0" stroke="#4d7a35" stroke-width="3.5" stroke-linecap="round"/></g>
<g transform="translate(108 20) rotate(28)"><path d="M-12 0Q0 -7 12 0Q0 7 -12 0Z" fill="#4f8a3a"/><path d="M-11 0H11" stroke="#2f5e22" stroke-width="1"/></g>
<g transform="translate(126 34) rotate(-24) scale(.8)"><path d="M-12 0Q0 -7 12 0Q0 7 -12 0Z" fill="#4f8a3a"/><path d="M-11 0H11" stroke="#2f5e22" stroke-width="1"/></g>
${anise8(124,84,11,'#6b3a1c')}
<ellipse cx="15" cy="80" rx="6.5" ry="3.6" fill="#8aa05a" transform="rotate(30 15 80)"/><ellipse cx="24" cy="89" rx="6" ry="3.3" fill="#7d9450" transform="rotate(-15 24 89)"/>
<circle cx="100" cy="97" r="2.3" fill="#3b2a22"/><circle cx="106" cy="94" r="2.1" fill="#3b2a22"/><circle cx="36" cy="97" r="2.2" fill="#3b2a22"/>
<circle cx="56" cy="22" r="2.6" fill="#e0a83c"/><circle cx="66" cy="15" r="1.9" fill="#c0622f"/><circle cx="46" cy="14" r="1.8" fill="#e0a83c"/><circle cx="88" cy="12" r="2.2" fill="#c0622f"/>
</svg>`;
$$('[data-logo]').forEach(e=>e.innerHTML=LOGO);
/* wordmark: plain typed text */
$$('[data-wm]').forEach(e=>{e.textContent='Cook Nook'});

/* ---------- products page + home stamps ---------- */
if($('#cats'))$('#cats').innerHTML=CATS.map(c=>`<div class="cat" id="c-${c.id}"><h2 class="hw still" data-hw="${c.id}"></h2><div class="sgrid">${c.items.map(([n,k])=>`<div class="stamp">${stamp(n,ART[k](),c.t)}</div>`).join('')}</div></div>`).join('');
if($('#side')){$('.side-h').insertAdjacentHTML('afterbegin',icon('spark'));
 $('#side').innerHTML=`<button data-f="all" class="on">${icon('all')}<span>All Products</span><span class="ct">${CATS.reduce((a,c)=>a+c.items.length,0)}</span></button><hr>`+CATS.map(c=>`<button data-f="${c.id}">${icon(c.id)}<span>${c.name}</span><span class="ct">${c.items.length}</span></button>`).join('')}
if($('#homecats'))$('#homecats').innerHTML=CATS.map(c=>`<a class="stamp" href="products.html#${c.id}">${stamp(c.short,ART[c.hero](),c.t)}</a>`).join('');

/* ---------- floating food in every mustard band; pushed around like bubbles by the cursor ---------- */
const fl=(vb,inner,st,cl='')=>`<div class="fl ${cl}" style="${st}"><svg viewBox="${vb}" aria-hidden="true"><g filter="url(#grain)">${inner}</g></svg></div>`;
const BIG='0 0 200 180',SPI=()=>spiral(40,40,34,'#ecc77d','#b98a3e'),CHI=()=>chilli(0,0,0),GAR=()=>garlic(0,0,1),LEA=()=>leaf(0,0,0);
const FLOATS={
 home:[[BIG,ART.sambar(),'left:1%;top:6%;width:17%;--t:7s;--r:-4deg'],[BIG,ART.chapati(),'left:5%;top:56%;width:15%;--d:-2s;--t:6s;--r:-6deg'],
  ['-8 -8 96 96',SPI(),'left:19%;top:32%;width:6%;--d:-1s;--t:5.5s','sm'],['-14 -16 74 36',CHI(),'left:18%;top:84%;width:8%;--d:-3s;--t:6.5s;--r:-14deg','sm'],
  [BIG,ART.mango(),'right:3%;top:4%;width:13%;--d:-1.5s;--t:6.8s;--r:5deg'],[BIG,ART.gongura(),'right:4%;top:54%;width:15%;--d:-4s;--t:7.2s'],
  ['-30 -34 60 68',GAR(),'right:20%;top:20%;width:4.5%;--d:-.5s;--t:6.2s;--r:10deg','sm'],['-24 -14 48 28',LEA(),'right:19%;top:80%;width:7%;--d:-2.5s;--t:5.8s;--r:20deg','sm']],
 about:[[BIG,ART.sambar(),'left:3%;top:10%;width:11%;--t:7s;--r:-5deg'],['-8 -8 96 96',SPI(),'left:18%;top:56%;width:4.5%;--d:-1s;--t:5.5s','sm'],
  ['-14 -16 74 36',CHI(),'left:8%;top:70%;width:6%;--d:-3s;--t:6.5s;--r:-14deg','sm'],[BIG,ART.butter(),'right:3%;top:8%;width:12%;--d:-2s;--t:6.6s;--r:4deg'],
  ['-30 -34 60 68',GAR(),'right:19%;top:16%;width:3.2%;--d:-.5s;--t:6.2s;--r:10deg','sm'],['-24 -14 48 28',LEA(),'right:15%;top:72%;width:5%;--d:-2.5s;--t:5.8s;--r:20deg','sm']],
 products:[[BIG,ART.mango(),'left:4%;top:8%;width:9.5%;--t:6.8s;--r:-5deg'],['-14 -16 74 36',CHI(),'left:17%;top:64%;width:6%;--d:-3s;--t:6.5s;--r:12deg','sm'],
  ['-30 -34 60 68',GAR(),'left:19%;top:14%;width:3.2%;--d:-1.2s;--t:6s','sm'],[BIG,ART.rasam(),'right:2%;top:12%;width:12%;--d:-2s;--t:7.2s;--r:4deg'],
  ['-8 -8 96 96',SPI(),'right:18%;top:14%;width:4.5%;--d:-1s;--t:5.5s','sm'],['-24 -14 48 28',LEA(),'right:17%;top:68%;width:5%;--d:-2.5s;--t:5.8s;--r:-20deg','sm']],
 contact:[[BIG,ART.chapati(),'left:3%;top:12%;width:12%;--t:6.4s;--r:-6deg'],['-30 -34 60 68',GAR(),'left:19%;top:18%;width:3.2%;--d:-.5s;--t:6.2s','sm'],
  ['-8 -8 96 96',SPI(),'left:16%;top:64%;width:4.5%;--d:-1s;--t:5.5s','sm'],[BIG,ART.gongura(),'right:3%;top:10%;width:11%;--d:-2s;--t:7s;--r:4deg'],
  ['-14 -16 74 36',CHI(),'right:16%;top:70%;width:6%;--d:-3s;--t:6.5s;--r:-12deg','sm'],['-24 -14 48 28',LEA(),'right:19%;top:16%;width:5%;--d:-2.5s;--t:5.8s;--r:20deg','sm']]};
const bubbles=area=>{const its=[...area.querySelectorAll('.fl')].map(el=>({el,x:0,y:0,vx:0,vy:0}));let mx=null,my=null,raf=0;
 const step=()=>{let busy=mx!==null;
  for(const it of its){const r=it.el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
   if(mx!==null){const dx=cx-mx,dy=cy-my,d=Math.hypot(dx,dy)||1,R=Math.max(150,r.width*.95);if(d<R){const f=(1-d/R)*1.5;it.vx+=dx/d*f;it.vy+=dy/d*f}}
   it.vx=(it.vx-it.x*.014)*.93;it.vy=(it.vy-it.y*.014)*.93;it.x=Math.max(-160,Math.min(160,it.x+it.vx));it.y=Math.max(-110,Math.min(110,it.y+it.vy));
   it.el.style.translate=`${it.x.toFixed(1)}px ${it.y.toFixed(1)}px`;
   if(Math.abs(it.x)+Math.abs(it.y)+Math.abs(it.vx)+Math.abs(it.vy)>.15)busy=true}
  raf=busy?requestAnimationFrame(step):0};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(step)};
 area.addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;kick()});
 area.addEventListener('pointerleave',()=>{mx=my=null;kick()})};
$$('[data-floats]').forEach(area=>{const set=FLOATS[area.dataset.floats];if(!set)return;
 area.querySelector('.floats').innerHTML=set.map(a=>fl(...a)).join('');if(!RM)bubbles(area)});

/* ---------- handwriting: pen follows each letter's centre-line, clipped to the letter ---------- */
const SPEED=1000;let hwN=0;
const hwBuild=el=>{const h=window.HW&&HW[el.dataset.hw];if(!h)return;const still=el.classList.contains('still');const p='hw'+(hwN++)+'_';let defs='',ink='',pens='',t=.2;
 h.g.forEach((g,i)=>{defs+=`<path id="${p}${i}" d="${g.d}"/><clipPath id="${p}c${i}"><use href="#${p}${i}"/></clipPath>`;ink+=`<use href="#${p}${i}"/>`;
  if(!still)g.s.forEach((d,j)=>{const L=Math.ceil(g.l[j]+2),dur=Math.max(.14,L/SPEED);
   pens+=`<path class="pen" d="${d}" clip-path="url(#${p}c${i})" style="stroke-width:${g.w};stroke-dasharray:${L} ${L};stroke-dashoffset:${L};--dur:${dur.toFixed(2)}s;--del:${t.toFixed(2)}s"/>`;t+=dur+.04})});
 el.style.setProperty('--w',h.vb[2]);el.style.setProperty('--inkdel',t.toFixed(2)+'s');
 el.innerHTML=`<svg viewBox="${h.vb.join(' ')}" aria-hidden="true"><defs>${defs}</defs><g class="pens">${pens}</g><g class="ink">${ink}</g></svg><span class="vh">${h.t}</span>`};
const hwPlay=el=>{el.classList.remove('go');void el.getBoundingClientRect();el.classList.add('go')};
const hwIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){hwPlay(e.target);hwIO.unobserve(e.target)}}),{threshold:.4}):null;
$$('.hw').forEach(el=>{hwBuild(el);if(RM||el.classList.contains('still'))return;hwIO?hwIO.observe(el):hwPlay(el)});

/* ---------- people (shared by About and Contact scenes) ---------- */
const HAIR='#1f1612';
const eyesOpen=(y,dx,look=0)=>[-dx,dx].map(x=>`<circle cx="${x+look*.6}" cy="${y}" r="3.8" fill="${HAIR}"/>`).join('');
const MOT=[[-60,30],[-36,0],[-46,52],[50,12],[37,50],[62,36],[-10,42],[12,-6],[-24,26]];
const woman=o=>{const s=o.skin,b=o.blouse,g=o.gold||'#e8b83a';
 return `<g transform="translate(${o.x} 0)">
<path d="M-80 312Q-74 214 -36 204H36Q74 214 80 312Z" fill="${o.saree}"/>${MOT.map(([x,y])=>`<path d="M${x-4} ${y+246}L${x+4} ${y+254}M${x+4} ${y+246}L${x-4} ${y+254}" stroke="${g}" stroke-width="1.8"/>`).join('')}
<path d="M-28 205Q0 232 28 205Z" fill="${b}"/>
<path d="M-44 207L-12 205L80 298L66 312Z" fill="${o.pallu}"/><path d="M-12 205L80 298" stroke="${g}" stroke-width="4"/>
<rect x="-10" y="180" width="20" height="28" fill="${s}"/>
<ellipse cx="0" cy="146" rx="42" ry="36" fill="${HAIR}"/>
${o.hair==='braid'?`<path d="M30 160Q50 200 36 250" stroke="${HAIR}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M30 160Q50 200 36 250" stroke="#3a2a22" stroke-width="13" fill="none" stroke-dasharray="2 9"/><circle cx="36" cy="254" r="5" fill="${o.flower||'#e8892e'}"/>`
 :`<circle cx="38" cy="120" r="16" fill="${HAIR}"/>${(o.hair==='jasmine'?[[24,112],[30,105],[39,102],[48,106],[53,115]]:[[28,108],[44,104]]).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${o.hair==='jasmine'?3.4:5}" fill="${o.hair==='jasmine'?'#fbf6ea':(o.flower||'#e8892e')}"/>`).join('')}`}
<ellipse cx="0" cy="164" rx="34" ry="36" fill="${s}"/>
<path d="M-34 150Q-18 122 0 128Q18 122 34 150Q20 134 0 136Q-20 134 -34 150Z" fill="${HAIR}"/>
${eyesOpen(164,12,o.look)}
<circle cx="-19" cy="178" r="6" fill="#d9786a" opacity=".35"/><circle cx="19" cy="178" r="6" fill="#d9786a" opacity=".35"/>
<circle cx="0" cy="148" r="3.5" fill="#c2302a"/><path d="M-9 184Q0 191 9 184" stroke="#5a2a1a" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="-34" cy="175" r="4.5" fill="${g}"/><circle cx="34" cy="175" r="4.5" fill="${g}"/></g>`};
const man=o=>`<g transform="translate(${o.x} 0)">
<path d="M-62 312Q-57 210 -20 200H20Q57 210 62 312Z" fill="${o.kurta}"/><path d="M0 204V262" stroke="#8b2e22" stroke-width="3"/><circle cx="0" cy="224" r="2.6" fill="#f3d77a"/><circle cx="0" cy="244" r="2.6" fill="#f3d77a"/>
<rect x="-10" y="176" width="20" height="28" fill="${o.skin}"/><circle cx="-37" cy="158" r="7" fill="${o.skin}"/><circle cx="37" cy="158" r="7" fill="${o.skin}"/><circle cx="0" cy="152" r="38" fill="${o.skin}"/>
<path d="M-38 150Q-40 110 0 108Q40 110 38 150Q30 126 0 124Q-30 126 -38 150Z" fill="${HAIR}"/>
${eyesOpen(152,13,o.look)}
<path d="M-16 172Q0 164 16 172Q0 179 -16 172Z" fill="${HAIR}"/><path d="M-9 183Q0 189 9 183" stroke="#5e321d" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
const bangle=(p0,c,p1,t=.8,col='#e8b83a')=>{const u=1-t,px=u*u*p0[0]+2*u*t*c[0]+t*t*p1[0],py=u*u*p0[1]+2*u*t*c[1]+t*t*p1[1],tx=2*u*(c[0]-p0[0])+2*t*(p1[0]-c[0]),ty=2*u*(c[1]-p0[1])+2*t*(p1[1]-c[1]),n=Math.hypot(tx,ty)||1,nx=-ty/n*10,ny=tx/n*10;
 return `<path d="M${(px-nx).toFixed(1)} ${(py-ny).toFixed(1)}L${(px+nx).toFixed(1)} ${(py+ny).toFixed(1)}" stroke="${col}" stroke-width="3.5" stroke-linecap="round"/>`};
const armsRest=(x,skin,sleeve,sh=50,bg=true)=>`<path d="M${x-sh} 232Q${x-sh-14} 266 ${x-sh+10} 292M${x+sh} 232Q${x+sh+14} 266 ${x+sh-10} 292" stroke="${skin}" stroke-width="18" fill="none" stroke-linecap="round"/>
<circle cx="${x-sh+10}" cy="292" r="10" fill="${skin}"/><circle cx="${x+sh-10}" cy="292" r="10" fill="${skin}"/>
${bg?bangle([x-sh,232],[x-sh-14,266],[x-sh+10,292])+bangle([x+sh,232],[x+sh+14,266],[x+sh-10,292]):''}
<circle cx="${x-sh}" cy="222" r="16" fill="${sleeve}"/><circle cx="${x+sh}" cy="222" r="16" fill="${sleeve}"/>`;
const sambarBowl=(x,y)=>`<g class="steam"><path d="M${x-10} ${y-12}q-6-9 0-18q6-9 0-18" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></g><g class="steam s2"><path d="M${x+10} ${y-12}q-6-9 0-18q6-9 0-18" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
<path d="M${x-40} ${y}H${x+40}Q${x+37} ${y+34} ${x} ${y+37}Q${x-37} ${y+34} ${x-40} ${y}Z" fill="#8b2e22"/>${band(x-36,x+36,y+6,9,'#f3d77a',1.8)}
<ellipse cx="${x}" cy="${y}" rx="40" ry="8" fill="#5b1a12"/><ellipse cx="${x}" cy="${y}" rx="36" ry="6" fill="#b8702e"/>${spk(x,y,28,4,'#86481a',14,7,1.6)}${spk(x,y,26,3,'#e2b33c',6,3,1.4)}<circle cx="${x+14}" cy="${y-1}" r="3" fill="#4f8a3a"/>`;
const armsHold=(x,skin,sleeve)=>`<path d="M${x-50} 232Q${x-70} 262 ${x-34} 272M${x+50} 232Q${x+70} 262 ${x+34} 272" stroke="${skin}" stroke-width="18" fill="none" stroke-linecap="round"/>
${sambarBowl(x,262)}<circle cx="${x-36}" cy="270" r="10" fill="${skin}"/><circle cx="${x+36}" cy="270" r="10" fill="${skin}"/>${bangle([x-50,232],[x-70,262],[x-34,272],.76)}${bangle([x+50,232],[x+70,262],[x+34,272],.76)}
<circle cx="${x-50}" cy="222" r="16" fill="${sleeve}"/><circle cx="${x+50}" cy="222" r="16" fill="${sleeve}"/>`;
const counter=(w,y=292,h=150)=>`<rect y="${y+8}" width="${w}" height="${h}" fill="#9a5b34"/><rect y="${y}" width="${w}" height="16" fill="#b8743f"/>`;
const wall=(w,h)=>`<rect width="${w}" height="${h}" fill="#e9bfa8"/><rect y="196" width="${w}" height="100" fill="#e2ae95"/>
<g stroke="#d49a80" stroke-width="2">${Array.from({length:Math.ceil(w/50)+1},(_,i)=>`<path d="M${i*50} 196V296"/>`).join('')}<path d="M0 246H${w}"/></g>${garland(0,w/2,20,26,Math.round(w/66),11)}${garland(w/2,w,20,26,Math.round(w/66),11)}`;
/* food on the counter (bases sit on y≈298) */
const FOOD={
 murukku:x=>`<ellipse cx="${x}" cy="300" rx="42" ry="9" fill="#8f969b"/><ellipse cx="${x}" cy="297" rx="38" ry="7.5" fill="#d9dde0"/>`+[[-14,0],[14,1],[0,-7]].map(([dx,dy])=>`<ellipse cx="${x+dx}" cy="${290+dy}" rx="15" ry="6.5" fill="none" stroke="#b98a3e" stroke-width="7"/><ellipse cx="${x+dx}" cy="${290+dy}" rx="15" ry="6.5" fill="none" stroke="#ecc77d" stroke-width="4.5" stroke-dasharray="3 1.6"/><ellipse cx="${x+dx}" cy="${290+dy}" rx="6" ry="2.4" fill="none" stroke="#ecc77d" stroke-width="3.5"/>`).join(''),
 chapatis:x=>`<ellipse cx="${x}" cy="300" rx="46" ry="9" fill="#a9aeb2"/><ellipse cx="${x}" cy="298" rx="40" ry="7" fill="#c9c9c4"/>${[296,290,284,278].map(y=>chap(x,y,36,7)).join('')}${spk(x,278,18,3,'#a8692e',7,4,1.8)}`,
 katoris:x=>[[-34,'#bf532c'],[0,'#d9964e'],[34,'#7c3a20']].map(([dx,c])=>`<path d="M${x+dx-16} 282H${x+dx+16}Q${x+dx+15} 299 ${x+dx} 300Q${x+dx-15} 299 ${x+dx-16} 282Z" fill="url(#steel)"/><path d="M${x+dx-14} 283Q${x+dx} 268 ${x+dx+14} 283Z" fill="${c}"/><ellipse cx="${x+dx}" cy="282" rx="16" ry="3.5" fill="none" stroke="#7d858b" stroke-width="1.5"/>`).join(''),
 jar:x=>`<rect x="${x-18}" y="252" width="36" height="46" rx="9" fill="#b3381c" stroke="#7d2410" stroke-width="2"/>${chunk(x-12,262,-12).replace(/width="22" height="16"/,'width="12" height="9"')}${chunk(x,276,20).replace(/width="22" height="16"/,'width="12" height="9"')}${chunk(x-10,284,8).replace(/width="22" height="16"/,'width="12" height="9"')}<rect x="${x-13}" y="258" width="5" height="34" rx="2.5" fill="#fff" opacity=".3"/><rect x="${x-20}" y="244" width="40" height="11" rx="4" fill="#efe9da" stroke="#b9b2a2" stroke-width="1.5"/>`,
 pot:x=>`<path d="M${x-26} 262H${x+26}L${x+22} 298H${x-22}Z" fill="url(#steel)"/><ellipse cx="${x}" cy="262" rx="27" ry="6" fill="#c3c8cc" stroke="#8f969b" stroke-width="1.5"/><rect x="${x-5}" y="252" width="10" height="8" rx="3" fill="#8f969b"/>`};

/* ---------- about: the team (couple from Home in the middle, one holds sambar) ---------- */

if($('#team')){const P=[
 {x:95,skin:'#a86e4c',saree:'#b04b2a',pallu:'#8b2e22',blouse:'#647355',hair:'braid',flower:'#f2a548',look:1},
 {x:255,skin:'#7f4e33',saree:'#d6a453',pallu:'#b5862f',blouse:'#8b2e22',hair:'bun',flower:'#e8892e',look:1},
 {x:415,skin:WS,saree:'#3f6b3a',pallu:'#335a30',blouse:'#e8b83a',hair:'jasmine',look:1.5},
 {x:585,skin:MS,kurta:'#bf6633',man:1,look:-1.5},
 {x:745,skin:'#94603f',saree:'#3d6585',pallu:'#2c4c66',blouse:'#d6a453',hair:'jasmine',look:-1},
 {x:905,skin:'#b07a55',saree:'#8b2e22',pallu:'#6e2018',blouse:'#3f6b3a',hair:'braid',flower:'#fbf6ea',look:-1}];
 $('#team').innerHTML=`<svg viewBox="0 0 1000 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Our team of homemakers in the kitchen, smiling, with masalas and snacks on the counter; one of them holds a bowl of sambar">
${wall(1000,420)}${P.map(p=>p.man?man(p):woman(p)).join('')}${counter(1000)}
${P.map(p=>p.man?armsRest(p.x,p.skin,p.kurta,40,false):p.x===415?armsHold(p.x,p.skin,p.blouse):armsRest(p.x,p.skin,p.blouse)).join('')}
${FOOD.chapatis(335)}${FOOD.katoris(500)}${FOOD.jar(665)}
</svg>`}

/* ---------- contact: the couple with a ringing telephone (10 s loop) ---------- */
if($('#call')){const MX=470,PX=592,PY=296,KT='0;.2;.26;.32;.82;.88;.94;1',SPL=Array(7).fill('.42 0 .58 1').join(';');
 const anim=(attr,vals)=>`<animate attributeName="${attr}" dur="10s" repeatCount="indefinite" calcMode="spline" keyTimes="${KT}" keySplines="${SPL}" values="${vals.join(';')}"/>`;
 const seq=(r,a,e)=>[r,r,a,e,e,a,r,r];
 const kt=[0],sh=[`0 ${PX} ${PY}`],op=[0];
 for(let i=1;i<=20;i++){const t=i/100,on=t<=.075||(t>=.1&&t<=.175);kt.push(t);sh.push(`${on?(i%2?-6:6):0} ${PX} ${PY}`);op.push(on?1:0)}
 kt.push(1);sh.push(`0 ${PX} ${PY}`);op.push(0);
 const ring=`<animateTransform attributeName="transform" type="rotate" dur="10s" repeatCount="indefinite" keyTimes="${kt.join(';')}" values="${sh.join(';')}"/>`;
 $('#call').innerHTML=`<svg viewBox="0 0 800 345" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The telephone rings; the man picks it up, talks for a few seconds and puts it back, with the woman standing beside him">
${wall(800,420)}
<rect x="20" y="128" width="170" height="9" rx="2" fill="#8a5130"/><rect x="610" y="128" width="170" height="9" rx="2" fill="#8a5130"/>
${jars([[30,'#b04b2a'],[72,'#a6612a'],[114,'#7e3a22'],[152,'#e5bf3e'],[620,'#567a3c'],[662,'#b04b2a'],[704,'#d6a453'],[744,'#7e3a22']],90)}
${woman({x:300,skin:WS,saree:'#3f6b3a',pallu:'#335a30',blouse:'#e8b83a',hair:'jasmine',look:2})}${man({x:MX,skin:MS,kurta:'#bf6633',look:0})}
${counter(800)}${FOOD.chapatis(130)}${FOOD.jar(712)}
${armsRest(300,WS,'#e8b83a')}
<path d="M${MX-40} 232Q${MX-54} 266 ${MX-30} 292" stroke="${MS}" stroke-width="18" fill="none" stroke-linecap="round"/><circle cx="${MX-30}" cy="292" r="10" fill="${MS}"/><circle cx="${MX-40}" cy="222" r="16" fill="#bf6633"/>
<g>${ring}
 <path fill="none" stroke="#3b1a12" stroke-width="3.5" stroke-linecap="round" d="M558 288C536 300 548 266 565 259">${anim('d',seq('M558 288C536 300 548 266 565 259','M558 288C536 300 548 266 565 259','M558 288C540 304 476 262 491.5 204.6'))}</path>
 <path d="M${PX-36} ${PY}L${PX-27} ${PY-30}H${PX+27}L${PX+36} ${PY}Z" fill="#8b2e22"/><rect x="${PX-36}" y="${PY-6}" width="72" height="6" rx="2" fill="#5b1a12"/>
 <circle cx="${PX}" cy="${PY-15}" r="11" fill="#f3ead6"/>${Array.from({length:8},(_,i)=>{const a=i/8*6.283-1.2;return `<circle cx="${(PX+Math.cos(a)*7).toFixed(1)}" cy="${(PY-15+Math.sin(a)*7).toFixed(1)}" r="1.8" fill="#8b2e22"/>`}).join('')}<circle cx="${PX}" cy="${PY-15}" r="2.4" fill="#5b1a12"/>
 <rect x="${PX-25}" y="${PY-37}" width="5" height="8" rx="1.5" fill="#5b1a12"/><rect x="${PX+20}" y="${PY-37}" width="5" height="8" rx="1.5" fill="#5b1a12"/>
 <g><animateTransform attributeName="transform" type="translate" dur="10s" repeatCount="indefinite" calcMode="spline" keyTimes="${KT}" keySplines="${SPL}" values="${seq(`${PX} ${PY-40}`,`${PX} ${PY-40}`,`${MX+27} 178`).join(';')}"/>
  <g><animateTransform attributeName="transform" type="rotate" dur="10s" repeatCount="indefinite" calcMode="spline" keyTimes="${KT}" keySplines="${SPL}" values="${seq('0','0','-72').join(';')}"/>
   <ellipse cx="-27" cy="3" rx="10" ry="7" fill="#6e2018"/><ellipse cx="27" cy="3" rx="10" ry="7" fill="#6e2018"/><rect x="-29" y="-5" width="58" height="9" rx="4.5" fill="#8b2e22"/><rect x="-22" y="-3.5" width="30" height="2" rx="1" fill="#fff" opacity=".25"/>
  </g></g>
</g>
<g stroke="#883015" stroke-width="3" fill="none" stroke-linecap="round" opacity="0"><animate attributeName="opacity" dur="10s" repeatCount="indefinite" keyTimes="${kt.join(';')}" values="${op.join(';')}"/>
 <path d="M548 250q-8 12 0 24M537 243q-13 19 0 38M636 250q8 12 0 24M647 243q13 19 0 38M${PX} 228v-12M${PX-20} 232l-7-9M${PX+20} 232l7-9"/></g>
<g stroke="#883015" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0"><animate attributeName="opacity" dur="10s" repeatCount="indefinite" keyTimes="0;.34;.38;.46;.54;.62;.7;.78;.82;1" values="0;0;1;.25;1;.25;1;.25;0;0"/>
 <path d="M526 140q6 6 0 12M535 134q10 12 0 24"/></g>
<path stroke="${MS}" stroke-width="18" fill="none" stroke-linecap="round" d="M${MX+40} 232Q${MX+56} 266 ${MX+44} 292">${anim('d',seq(`M${MX+40} 232Q${MX+56} 266 ${MX+44} 292`,`M${MX+40} 232Q556 222 590 254`,`M${MX+40} 232Q556 226 506 188`))}</path>
<circle r="10" fill="${MS}" cx="${MX+44}" cy="292">${anim('cx',seq(MX+44,590,506))}${anim('cy',seq(292,254,188))}</circle>
<circle cx="${MX+40}" cy="222" r="16" fill="#bf6633"/>
</svg>`;
 if(RM)$('#call svg').pauseAnimations()}

/* ---------- frozen header ---------- */
const hd=$('header');let scrolled=false;
const setH=()=>document.documentElement.style.setProperty('--hh',hd.offsetHeight+'px');
/* header keeps its size; only a shadow is toggled, at most once per frame */
let tick=false;const onScroll=()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;const s=scrollY>10;if(s!==scrolled){scrolled=s;hd.classList.toggle('scrolled',s)}})};
addEventListener('scroll',onScroll,{passive:true});onScroll();
if('ResizeObserver' in window)new ResizeObserver(setH).observe(hd);else setH();

/* ---------- menu highlight, product filter, reveal ---------- */
const page=document.body.dataset.page;
$$('.nav a').forEach(a=>{const on=a.dataset.p===page;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page')});
const filt=(f,replay)=>{$$('.side-box button').forEach(b=>{b.classList.toggle('on',b.dataset.f===f);b.setAttribute('aria-pressed',b.dataset.f===f)});
 CATS.forEach(c=>{const el=document.getElementById('c-'+c.id),show=f==='all'||f===c.id;el.style.display=show?'':'none';if(show&&replay&&!RM)hwPlay(el.querySelector('.hw'))})};
if($('#side')){
 const fromHash=r=>{const f=location.hash.slice(1);filt(CATS.some(c=>c.id===f)?f:'all',r);window.scrollTo(0,0)};
 $('#side').addEventListener('click',e=>{const b=e.target.closest('button');if(b){filt(b.dataset.f,true);history.replaceState(null,'',b.dataset.f==='all'?location.pathname:'#'+b.dataset.f)}});
 window.addEventListener('hashchange',()=>fromHash(true));fromHash(false)}
const io='IntersectionObserver' in window&&!RM?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -30px 0px'}):null;
if(io){document.documentElement.classList.add('js');
 $$('.stamp,.scene,.strip,.sub,.lead,.about p,.about .acts,.note,.info .card,.side').forEach(el=>{el.classList.add('reveal');io.observe(el)})}
}
