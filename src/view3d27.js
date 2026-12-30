/* ================= View 27: the courses abroad, described for the kit ================= */
// Researched December 2026: each spec follows the course's real stands, roofs, colours and setting, and its own winning post.
// Boards carry the track's name only (no sponsors, crests or logos).
/* ---- landmarks ---- */
KIT_WX.minster=(g,e,c)=>{   // York Minster, beyond the stands: the long nave, the central tower and the two west towers
  const T=THREE,[x,z]=c.behind(e.dist||950,e.at||-300,'stands'),G0=new T.Group(),st=kitMat('stone','#d6c7a2','rgba(80,60,30,.35)',8,6),rf=kitM('#7a7f86');G0.position.set(x,0,z);G0.rotation.y=c.ang+(e.rot||.3);g.add(G0);
  const b=(w,h,d,px,py,pz,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m||st);o.position.set(px,py,pz);G0.add(o);return o;};
  b(130,34,32,0,17,0);b(36,30,74,10,15,0);b(24,78,24,10,39,0);for(const sz of [-11,11])b(15,66,15,-62,33,sz);
  const pr=new T.Mesh(new T.CylinderGeometry(.01,1,1,3),rf);pr.rotation.z=Math.PI/2;pr.scale.set(14,130,17);pr.position.set(0,40,0);G0.add(pr);
  for(const [px,pz,py] of [[-2,-10,80],[22,-10,80],[-2,10,80],[22,10,80],[-69,-18,68],[-55,-18,68],[-69,-4,68],[-55,-4,68],[-69,4,68],[-55,4,68],[-69,18,68],[-55,18,68]]){const p=new T.Mesh(new T.ConeGeometry(1.4,9,6),st);p.position.set(px,py+4,pz);G0.add(p);}};
KIT_WX.ecuries=(g,e,c)=>{   // the Grandes Écuries at Chantilly: 186 metres of pale stone with a domed centre, by the far turn; the château beyond
  const T=THREE,Q=rail(POSTU+CIRC*(e.frac||.47)),o=TW+(e.off||70),x=Q.x+Q.nx*o,z=Q.z+Q.nz*o,G0=new T.Group(),st=kitMat('stone','#e2d3ad','rgba(90,70,40,.25)',14,3),sl=kitM('#5f6670');G0.position.set(x,0,z);G0.rotation.y=Math.atan2(-Q.tz,Q.tx);g.add(G0);
  const b=(w,h,d,px,py,pz,m)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m||st);q.position.set(px,py,pz);G0.add(q);return q;};
  b(186,15,20,0,7.5,0);b(190,4,22,0,17,0,sl);b(40,24,26,0,12,0);const d=new T.Mesh(new T.SphereGeometry(16,24,12,0,Math.PI*2,0,Math.PI/2),sl);d.position.set(0,24,0);G0.add(d);const l=new T.Mesh(new T.CylinderGeometry(2,3,7,10),st);l.position.set(0,42,0);G0.add(l);
  for(const sx of [-1,1]){b(20,19,24,sx*86,9.5,0);b(22,4,26,sx*86,21,0,sl);}
  const [cx,cz]=[x+Q.nx*260+Q.tx*180,z+Q.nz*260+Q.tz*180],ch=new T.Group();ch.position.set(cx,0,cz);ch.rotation.y=G0.rotation.y+.6;g.add(ch);
  const cb=(w,h,d,px,pz)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),st);q.position.set(px,h/2,pz);ch.add(q);};cb(80,20,40,0,0);cb(30,26,30,-50,10);
  for(const [px,pz] of [[-40,-20],[40,-20],[-40,20],[40,20],[-62,24]]){const t=new T.Mesh(new T.CylinderGeometry(5,5,28,14),st);t.position.set(px,14,pz);ch.add(t);const r=new T.Mesh(new T.ConeGeometry(6,12,14),sl);r.position.set(px,34,pz);ch.add(r);}
  const moat=new T.Mesh(new T.CircleGeometry(1,32),new T.MeshLambertMaterial({color:'#4a7a8a'}));moat.scale.set(120,70,1);moat.rotation.set(-Math.PI/2,0,0);moat.position.set(cx,.06,cz);g.add(moat);};
KIT_WX.downs=(g,e,c)=>{   // Epsom's Hill on Derby Day: open-top buses along the inside rail, a funfair with a big wheel, the crowd on the grass
  const T=THREE,rr=mulberry(1780),cols=['#c8202f','#1f6a3a','#e8dcc0','#1f3f8a','#c8202f','#f2c230'],bodyM=cols.map(cl=>kitM(cl));
  for(let i=0;i<(e.n||26);i++){const du=(e.from||-320)+i*((e.span||380)/(e.n||26)),Q=rail(POSTU+du),bg=new T.Group();pAt(bg,Q,0,-(e.busIn||34)-rr()*3,0);faceAlong(bg,Q);bg.rotation.y+=(rr()-.5)*.2;g.add(bg);const m=bodyM[i%bodyM.length];
    const lo=new T.Mesh(new T.BoxGeometry(10.5,2.6,2.5),m);lo.position.y=1.7;bg.add(lo);const up=new T.Mesh(new T.BoxGeometry(10.5,1.1,2.5),m);up.position.y=3.9;bg.add(up);const cr=new T.Mesh(new T.BoxGeometry(9.5,1.2,2),crowdMat(10,1));cr.position.y=4.8;bg.add(cr);
    const gl=new T.Mesh(new T.BoxGeometry(10.6,1,2.55),kitM('#2a343c'));gl.position.y=2.1;bg.add(gl);}
  const Q=rail(POSTU+(e.wheelAt||-120)),wx=Q.x-Q.nx*(e.wheelIn||110),wz=Q.z-Q.nz*(e.wheelIn||110),wg=new T.Group();wg.position.set(wx,0,wz);wg.rotation.y=Math.atan2(-Q.tz,Q.tx);g.add(wg);
  const ring=new T.Mesh(new T.TorusGeometry(16,.5,8,40),kitM('#e8e8ec'));ring.position.y=19;wg.add(ring);for(let k=0;k<12;k++){const a=k*Math.PI/6,sp=new T.Mesh(new T.BoxGeometry(.3,32,.3),kitM('#d0d0d4'));sp.position.y=19;sp.rotation.z=a;wg.add(sp);const cab=new T.Mesh(new T.BoxGeometry(2,1.8,2),kitM(cols[k%cols.length]));cab.position.set(Math.cos(a)*16,19+Math.sin(a)*16,0);wg.add(cab);}
  for(const sx of [-1,1]){const lg=new T.Mesh(new T.BoxGeometry(.8,21,.8),kitM('#c8c8cc'));lg.position.set(sx*5,9.5,0);lg.rotation.z=sx*.26;wg.add(lg);}
  for(let k=0;k<8;k++){const tq=rail(POSTU+(e.wheelAt||-120)+(k-4)*16),t=new T.Mesh(new T.ConeGeometry(4,4,8),kitM(cols[(k+2)%cols.length]));pAt(t,tq,0,-(e.wheelIn||110)+20+rr()*30,2.4);g.add(t);}
  for(let k=0;k<10;k++){const tq=rail(POSTU-300+k*36),b=new T.Mesh(new T.BoxGeometry(30,1.2,6),crowdMat(30,2));pAt(b,tq,0,-(44+rr()*30),.6);faceAlong(b,tq);g.add(b);}};
KIT_WX.swans=(g,e,c)=>{const T=THREE,rr=mulberry(77),wm=kitM('#f8f8f6'),bk=kitM('#e8a030');for(let i=0;i<(e.n||9);i++){const a=rr()*Math.PI*2,r=rr()*(e.r||40),sx=c.cx+Math.cos(a)*r,sz=c.cz+Math.sin(a)*r*.5,s=new T.Group();s.position.set(sx,.25,sz);s.rotation.y=rr()*6;g.add(s);
  const bd=new T.Mesh(new T.SphereGeometry(1,10,8),wm);bd.scale.set(1.1,.5,.6);s.add(bd);const nk=new T.Mesh(new T.CylinderGeometry(.12,.16,1.2,6),wm);nk.position.set(.8,.7,0);nk.rotation.z=-.3;s.add(nk);const hd=new T.Mesh(new T.ConeGeometry(.12,.4,6),bk);hd.position.set(1.1,1.25,0);hd.rotation.z=-1.3;s.add(hd);}};
KIT_WX.eiffel=(g,e,c)=>{   // Paris from the hill at Saint-Cloud: the tower, far off beyond the far side
  const T=THREE,[x,z]=c.behind(e.dist||1000,e.at||200,'far'),m=kitM('#6a5a4a'),G0=new T.Group();G0.position.set(x,0,z);g.add(G0);const H=e.h||150;
  for(const [sx,sz] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const l=new T.Mesh(new T.CylinderGeometry(2,4,H*.34,4),m);l.position.set(sx*H*.08,H*.15,sz*H*.08);l.rotation.set(-sz*.42,0,sx*.42);G0.add(l);}
  const p1=new T.Mesh(new T.BoxGeometry(H*.2,2,H*.2),m);p1.position.y=H*.29;G0.add(p1);const mid=new T.Mesh(new T.CylinderGeometry(H*.035,H*.1,H*.36,4),m);mid.position.y=H*.47;mid.rotation.y=Math.PI/4;G0.add(mid);
  const top=new T.Mesh(new T.CylinderGeometry(H*.01,H*.035,H*.34,4),m);top.position.y=H*.82;top.rotation.y=Math.PI/4;G0.add(top);};
KIT_WX.pegasus=(g,e,c)=>{   // Gulfstream's giant bronze winged horse on its dome, by the entrance behind the stands
  const T=THREE,[x,z]=c.behind(e.dist||170,e.at||160,'stands'),G0=new T.Group();G0.position.set(x,0,z);G0.rotation.y=c.ang+(e.rot||2.4);g.add(G0);const br=new T.MeshStandardMaterial({color:'#8a6a3a',metalness:.6,roughness:.35});
  const dome=new T.Mesh(new T.SphereGeometry(22,24,12,0,Math.PI*2,0,Math.PI/2),kitM('#d8ccb4'));dome.scale.y=.55;G0.add(dome);
  const h=tHorse(1200,false,br,9);h.position.y=10;h.rotation.z=.32;G0.add(h);
  for(const sz of [-1,1]){const w=new T.Mesh(new T.SphereGeometry(1,12,8),br);w.scale.set(11,3.2,.8);w.position.set(-2,36,sz*7);w.rotation.set(sz*.5,0,.7);G0.add(w);}
  const dr=new T.Mesh(new T.TorusGeometry(10,2.2,8,24,Math.PI*1.4),kitM('#4a5a3a'));dr.position.set(6,12,0);dr.rotation.x=Math.PI/2;G0.add(dr);};
KIT_WX.train=(g,e,c)=>{   // the railway along the far side at Newbury
  const T=THREE,o=-(c.far+(e.gap||40));for(let k=-1;k<=1;k+=2){const r=new T.Mesh(new T.BoxGeometry(1600,.3,.2),kitM('#6a6a6a'));const [x,z]=c.behind(-o+k*.8,e.at||0,'far');r.position.set(x,.2,z);r.rotation.y=c.ang;g.add(r);}
  for(let i=0;i<5;i++){const [x,z]=c.behind(-o,(e.at||0)-60+i*21,'far'),car=new T.Mesh(new T.BoxGeometry(20,3.6,2.8),kitM(i===0?'#2f3a44':'#e8eaec'));car.position.set(x,2.2,z);car.rotation.y=c.ang;g.add(car);const st=new T.Mesh(new T.BoxGeometry(20.2,.5,2.85),kitM('#5a3a8a'));st.position.set(x,2.4,z);st.rotation.y=c.ang;g.add(st);}};
/* ---- the courses ---- */
const KIT_OS={
  // York, the Knavesmire: the old cast-iron County Stand and red-brick Press Stand, the Melrose in red brick, the Gimcrack, the big white
  // Ebor and the Knavesmire stand; the clock tower and indicator board by the post; York Minster over the rooftops
  York:{short:'York',u:-80,stands:[
    {k:'heritage',xp:-205,w:56,h:11,roofCol:'#4a5560',posts:'#2f4a3a',valance:'#2f4a3a',wall:'#e8e2d2',clock:true},
    {k:'members',xp:-158,w:30,brick:'#9a4a32',roofCol:'#4a5560',trim:'#2f4a3a'},
    {k:'modern',xp:-102,w:70,floors:3,th:7,wall:'#9a4a32',wallKind:'brick',wall2:'rgba(240,230,210,.5)',trim:'#e8e2d2',roof:'shed',roofCol:'#5a6068'},
    {k:'modern',xp:-38,w:50,floors:2,wall:'#ddd6c6',roof:'flat',trim:'#2f4a3a'},
    {k:'modern',xp:42,w:104,floors:4,wall:'#efede6',glass:'#2e3a46',balc:true,trim:'#d8d4c8',roof:'curve',rise:5,roofCol:'#e4e6e4'},
    {k:'modern',xp:134,w:70,floors:3,wall:'#e8e4dc',roof:'wave',rise:2.4,roofCol:'#dfe2e0',trim:'#2f4a3a'}],
    extras:[{k:'clocktower',xp:-178,h:15,wd:4,brick:'#9a4a32',roofCol:'#3a4a40',z:37},{k:'tote',xp:-150,w:14,h:6,y:3,z:37}],
    post:{type:'yorktower'},rail:{bg:'#1f3a30',fg:'#e8d9a8',text:'YORK',side:'in'},
    world:{trees:[{kind:'oak',n:50}],extras:[{k:'minster',dist:700,at:-560}],clumps:50},noPines:true},
  // Deauville-La Touques: Anglo-Norman stands of brick and timber framing under steep slate roofs, flowers, the sea beyond
  Deauville:{short:'Deauville',u:-50,stands:[
    {k:'modern',xp:-70,w:80,floors:2,th:6,fh:5,wall:'#efe4cc',wallKind:'half',wall2:'#5a3a26',trim:'#5a3a26',roof:'gable',roofKind:'tile',roofCol:'#4f565f',rise:9},
    {k:'modern',xp:30,w:96,floors:2,th:6,fh:5,wall:'#efe4cc',wallKind:'half',wall2:'#5a3a26',trim:'#5a3a26',roof:'gable',roofKind:'tile',roofCol:'#4f565f',rise:10},
    {k:'pavilion',xp:120,w:44,h:6,wall:'#a8523a',wallKind:'brick',wall2:'rgba(240,230,210,.5)',roof:'gable',roofKind:'tile',roofCol:'#4f565f',rise:5}],
    extras:[{k:'cupola',xp:30,y:26,z:0,col:'#4f565f',trim:'#5a3a26',flag:'#1c2a4e'},{k:'flags',xp:-70,y:21,n:5,cols:['#1c2a4e','#ffffff','#c8202f']},{k:'trees',xp:0,w:300,n:14,kind:'poplar',z:-14,d:20}],
    post:{type:'fr',panel:'#1c2a4e'},rail:{bg:'#ffffff',fg:'#1c2a4e',stripe:'#c8202f',text:'DEAUVILLE',side:'in'},
    world:{sea:{side:'far',dist:200},trees:[{kind:'poplar',n:30}],clumps:40},noPines:true},
  // Epsom Downs: the big glass Queen Elizabeth II Stand, the Duchess's and Prince's stands, and across the course the Hill:
  // open-top buses, a funfair and the crowd on the downs
  Epsom:{short:'Epsom',u:-60,stands:[
    {k:'modern',xp:-110,w:70,floors:3,wall:'#e8e8e4',glass:'#2a3a48',roof:'shed',roofCol:'#c8ccc8',trim:'#1f3a30'},
    {k:'modern',xp:-8,w:124,floors:5,th:8,wall:'#f0efea',glass:'#2a3a48',balc:true,balcCol:'#d8dcdc',roof:'curve',rise:4,roofCol:'#e6e8e6',trim:'#1f3a30'},
    {k:'modern',xp:96,w:52,floors:2,wall:'#d8d2c2',roof:'hip',roofCol:'#5a6068',trim:'#1f3a30'}],
    extras:[{k:'flags',xp:-8,y:36,n:5,cols:['#1f3a30','#e8d9a8']}],
    post:{type:'epsomarch'},rail:{bg:'#1f3a30',fg:'#f4f1e8',text:'EPSOM DOWNS',side:'in'},
    world:{hills:[{side:'far',n:7,h:50,r:280,col:'#6a8f4a',dist:120}],extras:[{k:'downs'}],clumps:30},noPines:true},
  // Trentham: the 1920s stands, cream with red roofs, a members' stand, gums and pines, the Hutt Valley hills all round
  Trentham:{short:'Trentham',u:-60,stands:[
    {k:'heritage',xp:-80,w:80,h:13,wall:'#efe8d6',roofCol:'#9a3a2a',posts:'#2f4a3a',valance:'#f4f1e8',cupola:true,cupolaCol:'#9a3a2a'},
    {k:'heritage',xp:20,w:70,h:12,wall:'#efe8d6',roofCol:'#9a3a2a',posts:'#2f4a3a',valance:'#f4f1e8'},
    {k:'modern',xp:108,w:56,floors:2,wall:'#e8e8e4',roof:'shed',roofCol:'#b8bcb8',trim:'#2f4a3a'}],
    post:{type:'ring',across:1.4,disc:['#2f4a3a','#ffffff','#2f4a3a']},rail:{bg:'#ffffff',fg:'#c8202f',text:'TRENTHAM',side:'in',off:1.4},screenAt:[34,-14],
    world:{hills:[{side:'far',n:6,h:160,r:420,col:'#4f6f42',dist:200},{side:'stands',n:5,h:180,r:450,col:'#4a6a3f',dist:250}],trees:[{kind:'pine',n:30},{kind:'gum',n:20}]}},
  // Chantilly: Daumet's 1879 stands, pale and classical under slate, and across the course the Grandes Écuries and the château
  Chantilly:{short:'Chantilly',u:-40,stands:[
    {k:'heritage',xp:-70,w:60,h:12,wall:'#ece4d0',wallKind:'stone',roofCol:'#5f6670',posts:'#ece4d0',valance:'#ece4d0',d:14},
    {k:'heritage',xp:0,w:66,h:13,wall:'#ece4d0',wallKind:'stone',roofCol:'#5f6670',posts:'#ece4d0',valance:'#ece4d0',d:15,cupola:true,cupolaCol:'#5f6670'},
    {k:'pavilion',xp:76,w:50,h:6,wall:'#ece4d0',roof:'hip',roofCol:'#5f6670',rise:4}],
    post:{type:'fgarch',across:3},rail:{bg:'#1f4a3a',fg:'#ffffff',text:'CHANTILLY',side:'in',len:12},
    world:{extras:[{k:'ecuries',frac:.47,off:70}],trees:[{kind:'oak',n:90,s:1.2}],clumps:70},noPines:true},
  // Kyoto: the new Goal Side stand, 35 metres of strong horizontal lines, the older Station Side stand, the lake with its swans
  Kyoto:{short:'Kyoto',u:-70,stands:[
    {k:'modern',xp:-30,w:150,floors:5,th:9,fh:5,wall:'#f2f2f0',glass:'#2a3846',balc:true,balcCol:'#f8f8f6',roof:'flat',roofCol:'#e8eaea',trim:'#c8ccd0'},
    {k:'modern',xp:110,w:90,floors:4,th:8,wall:'#e2dccf',glass:'#33414c',roof:'curve',rise:6,roofCol:'#d8d4c8',trim:'#8a8a84'}],
    extras:[{k:'flags',xp:-30,y:38,n:7,cols:['#ffffff','#2f7a5a']}],
    post:{type:'kyoto',across:2.4},rail:{bg:'#ffffff',fg:'#1f4fa8',stripe:'#2a5fc0',text:'KYOTO',side:'in',off:1.6},
    world:{bands:[[-4.4,-24,'dirt']],lake:{rx:70,rz:30,island:8},extras:[{k:'swans',n:10,r:50}],hills:[{side:'far',n:6,h:120,r:400,col:'#4f6a4a',dist:400}],trees:[{kind:'pine',n:30}]},openInfield:true},
  // Hanshin: the six-storey glass stand under its huge roof spread like a butterfly's wings, the Rokko mountains behind
  Hanshin:{short:'Hanshin',u:-70,stands:[
    {k:'modern',xp:0,w:180,floors:5,th:8,fh:4.8,wall:'#e8e6e0',glass:'#2a3846',lit:false,roof:'butterfly',roofCol:'#e2e4e2',trim:'#8a9096'},
    {k:'pavilion',xp:130,w:50,h:6,wall:'#e8e6e0',roof:'flat'}],
    post:{type:'jp',panel:'#3a6ab8',ring:['#ffffff','#3a6ab8']},rail:{bg:'#ffffff',fg:'#3a6ab8',text:'HANSHIN',side:'in'},
    world:{bands:[[-4.4,-24,'dirt']],peaks:[{side:'far',at:-200,dist:500,h:260,r:520,col:'#3f5a4a'},{side:'far',at:300,dist:650,h:300,r:600,col:'#3a5444'}],trees:[{kind:'pine',n:30}]}},
  // Riccarton Park: the heritage Grand National Stand, the Tea House, a newer members' stand; the Port Hills and, far off, the Alps
  'Riccarton Park':{short:'Riccarton',u:-60,stands:[
    {k:'heritage',xp:-70,w:76,h:13,wall:'#f4f1e8',roofCol:'#3f6a4a',posts:'#3f6a4a',valance:'#3f6a4a',clock:true},
    {k:'members',xp:-12,w:28,wall:'#f4f1e8',roofCol:'#3f6a4a',trim:'#3f6a4a'},
    {k:'modern',xp:62,w:78,floors:3,wall:'#ecece6',roof:'shed',roofCol:'#c8ccc8',trim:'#3f6a4a'}],
    post:{type:'ccframe',across:1.2,disc:['#1f5a3a','#ffffff','#1f5a3a']},rail:{bg:'#1f5a3a',fg:'#ffffff',text:'RICCARTON PARK',side:'in',off:1.4},
    world:{bands:[[-4.4,-22,'sand']],hills:[{side:'far',n:6,h:150,r:420,col:'#7a7a52',dist:500}],peaks:[{side:'stands',at:-400,dist:1000,h:300,r:500,col:'#6a7a8a',snow:true},{side:'stands',at:200,dist:1050,h:340,r:520,col:'#6a7a8a',snow:true}],trees:[{kind:'poplar',n:30},{kind:'oak',n:20}]},noPines:true},
  // Haydock Park: a row of stands of different ages (Makerfield, Grandstand, Tommy Whittle, Centenary) in parkland
  Haydock:{short:'Haydock Park',u:-70,stands:[
    {k:'modern',xp:-130,w:56,floors:2,wall:'#d8d2c4',roof:'shed',roofCol:'#5a6068',trim:'#2f4a3a'},
    {k:'modern',xp:-66,w:60,floors:2,th:6,wall:'#a84e36',wallKind:'brick',wall2:'rgba(240,230,210,.5)',roof:'hip',roofCol:'#4a5058',trim:'#e8e2d2'},
    {k:'modern',xp:6,w:70,floors:4,wall:'#ecebe4',glass:'#2e3a46',balc:true,roof:'flat',roofCol:'#c8ccc8',trim:'#2f4a3a'},
    {k:'modern',xp:84,w:72,floors:3,wall:'#e2ddd0',roof:'gable',roofCol:'#5a6068',trim:'#2f4a3a'}],
    post:{type:'uk',panel:'#2f4a3a',ring:['#2f4a3a','#f6f4ef']},rail:{bg:'#2f4a3a',fg:'#e8d9a8',text:'HAYDOCK PARK',side:'in'},
    world:{trees:[{kind:'oak',n:80,s:1.2}],clumps:90},noPines:true},
  // Doncaster, Town Moor: the five-storey 2007 grandstand under its steel cantilever, and the older Leger Stand
  Doncaster:{short:'Doncaster',u:-80,stands:[
    {k:'modern',xp:-20,w:176,floors:5,th:8,wall:'#efefea',glass:'#2a3846',balc:true,balcCol:'#dfe3e4',roof:'cable',roofCol:'#d8dcdc',trim:'#1f3a6a'},
    {k:'modern',xp:118,w:64,floors:3,wall:'#d4ccbc',roof:'gable',roofCol:'#5a6068',trim:'#1f3a6a'}],
    post:{type:'donc'},rail:{bg:'#1c3a5a',fg:'#ffffff',text:'doncaster',side:'in',font:'sans'},
    world:{city:{side:'stands',n:16,h:24,dist:260,spread:900},trees:[{kind:'oak',n:30}],clumps:30},noPines:true},
  // Newbury: the Tattersalls grandstand, its long curved roof propped at its tip; the Berkshire Stand and the old Hampshire Stand; the railway
  Newbury:{short:'Newbury',u:-70,stands:[
    {k:'modern',xp:-90,w:100,floors:2,th:7,wall:'#f0f0ec',glass:'#2a3846',roof:'barrel',rise:4,roofCol:'#e8eaea',trim:'#c8ccd0',cover:.9,props:12},
    {k:'modern',xp:22,w:72,floors:4,th:7,wall:'#b25a3a',wallKind:'brick',wall2:'rgba(240,230,210,.5)',roof:'hip',roofCol:'#4a5058',trim:'#f4f1e8'},
    {k:'heritage',xp:104,w:52,h:11,wall:'#f4f1e8',roofCol:'#4a5058',posts:'#2f4a3a',valance:'#2f4a3a'}],
    post:{type:'newbury'},rail:{bg:'#1f4aa8',fg:'#ffffff',text:'NEWBURY',side:'in',font:'sans'},
    world:{extras:[{k:'train',gap:60}],trees:[{kind:'oak',n:50}],clumps:50},noPines:true},
  // Saint-Cloud: the big 1970s stand on the hilltop, and Paris laid out beyond the far side
  'Saint-Cloud':{short:'Saint-Cloud',u:-50,stands:[
    {k:'modern',xp:0,w:150,floors:3,th:8,fh:5,wall:'#dcd8cc',glass:'#30404c',roof:'flat',roofCol:'#c8c4b8',trim:'#6a6a64',depth:22}],
    post:{type:'sctall',across:2.2},rail:{bg:'#1f6a6a',fg:'#ffffff',text:'SAINT-CLOUD',side:'in',font:'sans'},screen:false,
    world:{extras:[{k:'eiffel',dist:900,at:150,h:160},{k:'hillhouse',dist:120,at:60,y:26}],city:{side:'far',n:40,h:30,dist:500,spread:1400},trees:[{kind:'oak',n:50}],clumps:40},noPines:true},
  // Gulfstream Park: the Mediterranean-style stand, palms and tiki bars, the condo towers, and the giant bronze Pegasus
  'Gulfstream Park':{short:'Gulfstream Park',u:-60,stands:[
    {k:'modern',xp:-10,w:66,floors:3,th:7,fh:4.8,wall:'#f2ead8',wallKind:'stucco',glass:'#3a6a5a',roof:'hip',roofKind:'tile',roofCol:'#8a4a34',rise:6,trim:'#1c2a4e',balc:true,balcCol:'#1c2a4e',cover:0},
    {k:'modern',xp:-78,w:70,floors:3,th:7,fh:4.4,wall:'#f4f0e6',glass:'#3a5a6a',roof:'flat',roofCol:'#f4f0e6',trim:'#1c2a4e',balc:true,balcCol:'#26306a'},
    {k:'modern',xp:58,w:70,floors:3,th:7,fh:4.4,wall:'#f4f0e6',glass:'#3a5a6a',roof:'flat',roofCol:'#f4f0e6',trim:'#1c2a4e',balc:true,balcCol:'#26306a'}],
    extras:[{k:'trees',xp:0,w:320,n:22,kind:'palm',z:-12,d:30},{k:'sign',xp:-10,y:26,w:24,h:3,text:'GULFSTREAM PARK',bg:'#1c2a4e',fg:'#f4f0e6'}],
    post:{type:'us',stripes:['#1c2a4e','#f4f4f0'],top:'#d9a943'},rail:{bg:'#26306a',fg:'#d9b45a',text:'GULFSTREAM PARK',side:'in',font:'sans'},screen:false,
    world:{bands:[[-4.4,-24,'turf']],extras:[{k:'pegasus',dist:180,at:170},{k:'gstote',at:12,in:46},{k:'lakeF',rx:160,rz:40,dx:-30,dn:-20,fountains:[]}],city:{side:'stands',n:14,h:90,dist:300,spread:800},sea:{side:'far',dist:300},trees:[{kind:'palm',n:70}]},noPines:true},
  // Del Mar: the Spanish Colonial stand in tan stucco with arcades, tiled roofs and bell towers, palms, the Pacific beyond
  'Del Mar':{short:'Del Mar',u:-50,col:{trim:'#3aa8a0'},stands:[
    {k:'modern',xp:-20,w:150,floors:3,th:7,wall:'#dcc6a0',wallKind:'arch',wall2:'rgba(90,60,30,.35)',glass:'#30485a',roof:'hip',roofKind:'tile',roofCol:'#b8563a',rise:6,trim:'#3aa8a0',seats:'#2aa89a',balc:true,balcCol:'#1f3a8a'},
    {k:'pavilion',xp:100,w:50,h:6,wall:'#dcc6a0',wallKind:'arch',wall2:'rgba(90,60,30,.35)',roof:'hip',roofKind:'tile',roofCol:'#b8563a',rise:4}],
    extras:[{k:'spire',xp:-90,h:32,wd:6,col:'#e4d2ae',roofCol:'#b8563a',sp:7,z:4},{k:'spire',xp:50,h:32,wd:6,col:'#e4d2ae',roofCol:'#b8563a',sp:7,z:4},{k:'trees',xp:0,w:300,n:16,kind:'palm',z:-14,d:24},{k:'flags',xp:-20,y:30,n:5,cols:['#3aa8a0','#e88aa6']}],
    post:{type:'finish',across:1.4},rail:{bg:'#3aa8a0',fg:'#ffffff',text:'DEL MAR',side:'out',font:'sans'},screen:false,
    world:{bands:[[-4.4,-22,'turf']],extras:[{k:'mission',at:6,in:44},{k:'lakeF',rx:150,rz:42,dx:40,dn:-30,fountains:[[-.35,.1],[.25,-.15]]},{k:'hillside',dist:420,r:560,h:60,col:'#6f7a4a',n:150}],sea:{side:'stands',dist:500},trees:[{kind:'palm',n:60}]},noPines:true},
  // Keeneland: grey limestone in rough ashlar, Keeneland green trim, slate roofs, ivy, the clubhouse's steep roof, great trees
  Keeneland:{short:'Keeneland',u:-50,col:{trim:'#1f4a32'},stands:[
    {k:'modern',xp:-30,w:150,floors:2,th:7,fh:4.6,wall:'#3e4743',glass:'#26302e',roof:'flat',roofCol:'#262c2a',trim:'#1f2a26',balc:true,balcCol:'#2a302e',cover:.55},
    {k:'modern',xp:84,w:56,floors:2,th:5,fh:5,wall:'#b8b4a8',wallKind:'stone',wall2:'rgba(60,60,50,.45)',roof:'gable',roofKind:'tile',roofCol:'#4a5058',rise:11,trim:'#1f4a32',td:8}],
    extras:[{k:'block',xp:-20,w:84,h:5,d:11,y:18,z:9,col:'#4a5652'},{k:'block',xp:-20,w:80,h:3.2,d:.4,y:18.8,z:14.6,col:'#2c3836'},{k:'block',xp:36,w:30,h:5,d:9,y:18,z:9,col:'#4a5652'},{k:'block',xp:100,w:4,h:30,d:4,z:-2,col:'#9a968a'},{k:'flags',xp:-30,y:24,z:9,n:4,cols:['#1f4a32','#f4f1e8']}],
    post:{type:'keeneland',across:1.6},rail:{bg:'#1f4a32',fg:'#f4f1e8',text:'KEENELAND',side:'out'},
    world:{bands:[[-4.4,-22,'turf']],trees:[{kind:'oak',n:90,s:1.4}],clumps:90},noPines:true},
  // Baden-Baden (Iffezheim): the white main stand with its tiled roof and gables, a newer glass stand, flowers, the Black Forest behind
  'Baden-Baden':{short:'Baden-Baden',u:-60,stands:[
    {k:'modern',xp:-128,w:24,th:.5,td:14,floors:4,fh:4.2,depth:16,wall:'#f0e2b8',glass:'#4a5864',roof:'hip',roofKind:'tile',roofCol:'#a94a34',rise:6,cover:0,trim:'#f4efe2'},
    {k:'modern',xp:-58,w:116,th:4,td:14,floors:3,fh:4.2,depth:15,wall:'#f0e4c4',glass:'#3f4f5c',balc:true,balcCol:'#f4f4f0',roof:'hip',roofKind:'tile',roofCol:'#a94a34',rise:7,cover:0,trim:'#f4efe2'},
    {k:'modern',xp:30,w:30,th:4,td:10,floors:2,fh:4,depth:12,wall:'#f0e4c4',glass:'#3f4f5c',balc:true,balcCol:'#f4f4f0',roof:'hip',roofKind:'tile',roofCol:'#a94a34',rise:6,cover:0,trim:'#f4efe2'},
    {k:'modern',xp:72,w:22,th:3,td:8,floors:1,fh:4,depth:10,wall:'#f0e4c4',glass:'#3f4f5c',balc:true,balcCol:'#f4f4f0',roof:'hip',roofKind:'tile',roofCol:'#a94a34',rise:5,cover:0,trim:'#f4efe2'}],
    extras:[{k:'colonnade',xp:-58,w:116,h:4,z0:20,z1:32,col:'#a94a34'},{k:'flags',xp:-58,y:24,z:12,n:4,gap:24,cols:['#c8202f','#f4f4f0','#c8202f','#2a6a3a']}],
    post:{type:'uk',panel:'#1a1a1a',ring:['#c8202f','#f6c400','#1a1a1a']},rail:{bg:'#ffffff',fg:'#7a2a2a',text:'BADEN-BADEN',side:'in'},
    world:{hills:[{side:'stands',n:7,h:170,r:460,col:'#2f4a32',dist:350},{side:'far',n:4,h:90,r:360,col:'#3a5a3a',dist:600}],trees:[{kind:'oak',n:60},{kind:'pine',n:30}],clumps:40},noPines:true},
};
for(const [nm,S] of Object.entries(KIT_OS))kitVenue(nm,S);
kitVenue('Gulfstream Park (Turf)',KIT_OS['Gulfstream Park']);
VENUES.Trentham.c=2012;   // a mile and a quarter round
