/* ================= UI 18: race conditions on screen, and the official programme in What's new ================= */
function condShort(r){   // short form for race lists: "3YO F · SW+P"
  if(!r||r.overseas||!r.feature)return '';
  const age=r.age?`${r.age}YO`:r.minAge?`${r.minAge}YO+`:r.maxAge===3?'2-3YO':'',sex=r.sex==='F'?(r.minAge>=4?'mares':'F'):r.sex==='C'?'C&G':'';
  const wt={WFA:'WFA',SW:'SW',SWP:'SW+P',Q:'Quality',H:'Hcp'}[r.wt]||'';
  return [[age,sex].filter(Boolean).join(' '),wt].filter(Boolean).join(' · ');
}
function raceCondLine(r){const t=condTxt(r);return t&&r.feature?`<div class="mute" style="margin:-2px 0 6px">${esc(t.charAt(0).toUpperCase()+t.slice(1))}</div>`:'';}
WHATS_NEW.unshift(['The official Group and Listed calendar','All 634 Group and Listed races from the 2026/27 calendar, run under their registered names with no sponsors, on their real days, tracks, distances and prize money. Each race has its real conditions: weight-for-age, set weights, set weights plus penalties, quality handicaps and handicaps, and age and sex limits such as mares or colts and geldings. Some races now carry their registered names, like the W.S. Cox Plate and the Golden Slipper Stakes.']);
WHATS_NEW.unshift(['Moonee Valley and the names you know','The King Charles III Stakes, the Champions Stakes, Champions Sprint and Champions Mile, and the Magic Millions and Inglis sale races are back under those names. The Cox Plate is back at Moonee Valley, along with every race the Valley ran in 2024/25: the Manikato night, the Moir, the Moonee Valley Gold Cup, the William Reid and the rest, at their Valley distances.']);
/* the grade of a starred feature race, said plainly: Group 1, Group 2, Group 3 or Listed (other features name their kind) */
const GRADE_CLS={G1:'gr-g1',G2:'gr-g2',G3:'gr-g3',L:'gr-l'};
function gradeTag(r){if(!r||!r.feature)return '';const c=r.cls||r.c;return `<span class="pill gr ${GRADE_CLS[c]||''}">${esc(clsName(c))}</span>`;}
WHATS_NEW.unshift(['Real track shapes, five new tracks and clear grades','28 tracks now have their real size, home straight and layout: Kembla Grange is built like Randwick, Hawkesbury, Gosford, Sale and Wagga are triangles, Kalgoorlie is a diamond and Pinjarra has a straight 1000m. Canberra, Albury, Wagga Wagga, Grafton and Oakbank are now full tracks with everyday meetings, and you can base your stable at them. Every starred race in the calendar now shows its grade: Group 1, Group 2, Group 3 or Listed.']);
WHATS_NEW.unshift(['Well-known owners','The MyRacehorse syndicate, Bob Peters, the Ingham family, Tony Ottobre, Ozzie Kheir, the Messara family, Australian Bloodstock, Gerry Harvey, Star Thoroughbred Syndications and R and C Leigh Racing may now ask you to train one of their horses once your stable is established, and send more if they are happy. Win in New Zealand with a big reputation and Te Akau Racing may offer you one of theirs, win in Hong Kong and Danny Shum may; win at Royal Ascot as a top trainer and His Majesty The King may send you one of his. Their horses race in their own colours, and every MyRacehorse horse has its own crowd of members behind it. Every Ottobre horse has Jenni in its name. In races, every jockey now shows the middle of their colours on their back, where the cameras see it.']);
// well-known owners' patterns: harlequin (touching diamonds) and big spots
SILK_SHAPES.harlequin=(()=>{const a=6.4,b=8,out=[];for(let j=0;j<5;j++)for(let i=0;i<6;i++){const x=i*2*a,y=4+j*2*b;out.push(['p',[x,y-b,x+a,y,x,y+b,x-a,y]]);}return out;})();
SILK_SHAPES.bigspots=[[21,20],[43,20],[32,33],[21,46],[43,46],[32,59],[10,33],[54,33]].map(([x,y])=>['c',x,y,6]);
SILK_SHAPES.horseshoe=[['p',(()=>{const P=[],cx=32,cy=31,f=(R,Ry,a)=>{const t=a*Math.PI/180;P.push(+(cx+R*Math.sin(t)).toFixed(1),+(cy-Ry*Math.cos(t)).toFixed(1));};
  for(let a=-145;a<=145;a+=10)f(14,17,a);for(let a=145;a>=-145;a-=10)f(9.5,12.5,a);return P;})()]];   // a plain horseshoe, open at the bottom
// the King's colours: purple with gold braid
SILK_SHAPES.braid=[['r',31.3,8,1.4,50],...[20,28,36,44].flatMap(y=>[['r',19,y-.7,26,1.4],['c',19,y,1.8],['c',45,y,1.8],['c',24.5,y,1.5],['c',39.5,y,1.5],['c',32,y,1.6]])];
WHATS_NEW.unshift(['Real breeding operations only','The made-up breeding operations are gone. Godolphin, Coolmore and Yulong are the operations that can offer you a private-trainer contract, and any contract or horses you had with the others have moved to one of them.']);
SILK_SHAPES.vtri=[['p',[20,17,44,17,32,41]]];   // a small inverted triangle on the chest
SILK_SHAPES.bolt=[['p',[38,14,26,33,33,33,23,53,42,29,35,29,43,14]]];   // a lightning bolt
function capTex(r){   // striped, diamond and quartered caps for the 3D jockeys (u runs round the cap, v from crown to brim)
  return texCanvas(32,16,(c)=>{c.fillStyle=r.cp||r.c2;c.fillRect(0,0,32,16);c.fillStyle=r.cp2||r.c2;
    if(r.cpp==='quarters'){c.fillRect(0,0,8,16);c.fillRect(16,0,8,16);}
    else if(r.cpp==='diamonds'){for(let j=0;j<3;j++)for(let i=0;i<9;i++){const x=i*4+(j%2?2:0),y=j*6+2;c.beginPath();c.moveTo(x,y-3);c.lineTo(x+2,y);c.lineTo(x,y+3);c.lineTo(x-2,y);c.closePath();c.fill();}}
    else for(let x=0;x<32;x+=4)c.fillRect(x,0,2,16);});}
