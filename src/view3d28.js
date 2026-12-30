/* ================= View 28: Australian landmarks, and the NSW, ACT and Queensland courses =================
   Each course is a spec for the scenery kit (view3d26): its stands, winning post, rail boards and setting. */
const au28At=(c,e,def)=>c.behind((e.side==='stands'?TW+40:c.far+40)+(e.dist??def),e.at||0,e.side||'far');   // metres beyond the far side of the course, or behind the stands
KIT_WX.ground=(g,e)=>{   // red earth and the like, outside the course only: the infield stays grass
  const T=THREE,sh=new T.Shape([new T.Vector2(-3000,-3000),new T.Vector2(3000,-3000),new T.Vector2(3000,3000),new T.Vector2(-3000,3000)]),hole=new T.Path(),N=90,o=TW+(e.off||22);
  for(let i=0;i<=N;i++){const Q=rail(i*CIRC/N),x=Q.x+Q.nx*o,y=-(Q.z+Q.nz*o);i?hole.lineTo(x,y):hole.moveTo(x,y);}sh.holes.push(hole);
  const m=new T.Mesh(new T.ShapeGeometry(sh,1),new T.MeshLambertMaterial({color:e.col||'#6e3a20'}));m.rotation.x=-Math.PI/2;m.position.y=-.035;m.receiveShadow=true;g.add(m);};
KIT_WX.river=(g,e,c)=>{const T=THREE,[x,z]=au28At(c,{...e,dist:(e.dist??40)+(e.w||60)/2},0),m=new T.Mesh(new T.PlaneGeometry(e.len||2400,e.w||60),new T.MeshLambertMaterial({color:e.col||'#4a6a6a',emissive:'#0a1414'}));m.rotation.set(-Math.PI/2,0,c.ang+(e.rot||0));m.position.set(x,.03,z);g.add(m);};
KIT_WX.telecom=(g,e,c)=>{   // a hill with a concrete telecommunications tower on top
  const T=THREE,[x,z]=au28At(c,e,900),G0=new T.Group();G0.position.set(x,0,z);g.add(G0);const hh=e.hh||70,H=e.h||110,m=kitM('#dcdcd6');
  const hill=new T.Mesh(new T.SphereGeometry(1,24,10,0,Math.PI*2,0,Math.PI/2),new T.MeshLambertMaterial({color:e.hillCol||'#4a6440'}));hill.scale.set(260,hh,200);G0.add(hill);
  const sh=new T.Mesh(new T.CylinderGeometry(2.2,3.6,H,10),m);sh.position.y=hh-4+H/2;G0.add(sh);
  for(const [yy,r,h] of [[.56,8,3],[.62,11,7],[.69,9,3],[.74,6,2]]){const d=new T.Mesh(new T.CylinderGeometry(r,r*.92,h,18),m);d.position.y=hh-4+H*yy;G0.add(d);}
  const an=new T.Mesh(new T.CylinderGeometry(.5,1,H*.36,6),kitM('#eeeeec'));an.position.y=hh-4+H*1.18;G0.add(an);};
KIT_WX.silos=(g,e,c)=>{   // a row of concrete grain silos and the elevator beside them
  const T=THREE,[x,z]=au28At(c,e,300),G0=new T.Group();G0.position.set(x,0,z);G0.rotation.y=c.ang+(e.rot||0);g.add(G0);const n=e.n||6,r=e.r||5,h=e.h||28,m=kitM(e.col||'#cfc8b8');
  for(let i=0;i<n;i++){const px=(i-(n-1)/2)*r*2.05,s=new T.Mesh(new T.CylinderGeometry(r,r,h,16),m);s.position.set(px,h/2,0);G0.add(s);const t=new T.Mesh(new T.ConeGeometry(r,r*.6,16),m);t.position.set(px,h+r*.3,0);G0.add(t);}
  const el=new T.Mesh(new T.BoxGeometry(r*2,h*1.35,r*2),m);el.position.set(((n+1)/2)*r*2.05,h*.675,0);G0.add(el);};
KIT_WX.headframe=(g,e,c)=>{   // a mine poppet head: steel legs, back stays and the winding wheel
  const T=THREE,[x,z]=au28At(c,e,400),G0=new T.Group();G0.position.set(x,0,z);G0.rotation.y=c.ang+(e.rot||.6);g.add(G0);const h=e.h||30,m=kitM(e.col||'#6a3a2a');
  for(const sx of [-1,1]){const l=new T.Mesh(new T.BoxGeometry(.9,h,.9),m);l.position.set(sx*3,h/2,0);G0.add(l);const b=new T.Mesh(new T.BoxGeometry(.8,h*1.12,.8),m);b.position.set(sx*3,h*.5,-h*.26);b.rotation.x=.48;G0.add(b);}
  for(let k=1;k<6;k++){const r=new T.Mesh(new T.BoxGeometry(6.8,.5,.5),m);r.position.set(0,h*k/6,0);G0.add(r);}
  const wh=new T.Mesh(new T.TorusGeometry(2.6,.3,6,20),kitM('#3a2a20'));wh.position.set(0,h+1.8,0);G0.add(wh);const sh=new T.Mesh(new T.BoxGeometry(10,6,8),kitM('#9a9a92'));sh.position.set(0,3,8);G0.add(sh);};
KIT_WX.jumps=(g,e,c)=>{   // steeplechase fences on the jumps course inside the flat course
  const T=THREE,bm=kitM('#4a5a2a'),tm=kitM('#6b7a3a'),wm=kitM('#f4f4f0'),n=e.n||8,W0=e.w||9;
  for(let i=0;i<n;i++){const Q=rail(POSTU+(e.from||-1500)+i*((e.span||1400)/n)),f=new T.Group();pAt(f,Q,0,-(e.in||30),0);faceAlong(f,Q);g.add(f);
    const b=new T.Mesh(new T.BoxGeometry(1.4,1.5,W0),bm);b.position.y=.75;f.add(b);const t=new T.Mesh(new T.BoxGeometry(1.1,.45,W0),tm);t.position.y=1.7;f.add(t);
    for(const s of [-1,1]){const w=new T.Mesh(new T.BoxGeometry(.3,2.2,2.4),wm);w.position.set(0,1.1,s*(W0/2+1.2));f.add(w);}}};
KIT_WX.vines=(g,e,c)=>{   // a vineyard block: rows of vines over bare soil
  const T=THREE,[x,z]=au28At(c,e,200),G0=new T.Group();G0.position.set(x,0,z);G0.rotation.y=c.ang+(e.rot||0);g.add(G0);const rows=e.rows||40,L=e.len||180,sp=3.2;
  const soil=new T.Mesh(new T.PlaneGeometry(L+8,rows*sp+6),kitM(e.soil||'#8a6a4a'));soil.rotation.x=-Math.PI/2;soil.position.y=.03;G0.add(soil);
  const m=new T.InstancedMesh(new T.BoxGeometry(L,1.7,1),kitM(e.col||'#4f7a32'),rows),o=new T.Object3D();for(let i=0;i<rows;i++){o.position.set(0,.85,(i-(rows-1)/2)*sp);o.updateMatrix();m.setMatrixAt(i,o.matrix);}G0.add(m);};
KIT_WX.fields=(g,e,c)=>{   // crop paddocks: sugar cane, wheat, canola
  const T=THREE,rr=mulberry(e.seed||5),n=e.n||6,cols=e.cols||['#6a9a3a'],h=e.h||3;
  for(let i=0;i<n;i++){const [x,z]=au28At(c,{...e,dist:(e.dist??60)+rr()*(e.depth||300),at:(e.at||0)+(i-(n-1)/2)*(e.spread||260)+(rr()-.5)*80},60),m=new T.Mesh(new T.BoxGeometry(120+rr()*140,h,80+rr()*120),kitM(cols[i%cols.length]));m.position.set(x,h/2,z);m.rotation.y=c.ang+(rr()-.5)*.3;g.add(m);}};
KIT_WX.turbines=(g,e,c)=>{   // wind turbines along a ridge
  const T=THREE,rr=mulberry(e.seed||9),m=kitM('#f2f2f0'),n=e.n||6,h=e.h||70;
  for(let i=0;i<n;i++){const [x,z]=au28At(c,{...e,dist:(e.dist??350)+rr()*160,at:(e.at||0)+(i-(n-1)/2)*(e.spread||140)},350),G0=new T.Group();G0.position.set(x,(e.y||0),z);G0.rotation.y=c.ang+.4;g.add(G0);
    const tw=new T.Mesh(new T.CylinderGeometry(1.2,2.2,h,8),m);tw.position.y=h/2;G0.add(tw);const nac=new T.Mesh(new T.BoxGeometry(3,3,6),m);nac.position.set(0,h,1);G0.add(nac);
    const a0=rr()*6;for(let k=0;k<3;k++){const a=a0+k*2.094,bl=new T.Mesh(new T.BoxGeometry(1.4,h*.45,.4),m);bl.position.set(Math.sin(a)*h*.22,h+Math.cos(a)*h*.22,4);bl.rotation.z=-a;G0.add(bl);}}};
KIT_WX.lights=(g,e,c)=>{   // floodlight towers for night racing, standing by day too
  const T=THREE,m=kitM('#b8bcc0'),hm=kitM('#eef2f6','#303840'),n=e.n||16,H=e.h||40;
  for(let i=0;i<n;i++){const u=POSTU+i*CIRC/n+40,Q=rail(u),du=((u-POSTU)%CIRC+CIRC)%CIRC,o=i%2?-(e.in||70):TW+(e.off||30);if(du<260||du>CIRC-420)continue;
    const p=new T.Mesh(new T.CylinderGeometry(.5,.8,H,6),m);pAt(p,Q,0,o,H/2);g.add(p);const hd=new T.Mesh(new T.BoxGeometry(5,3,1),hm);pAt(hd,Q,0,o,H+1);faceAlong(hd,Q);g.add(hd);}};
KIT_WX.stadium=(g,e,c)=>{   // a big oval stadium: bronze bowl, white roof ring and fins
  const T=THREE,[x,z]=au28At(c,e,500),G0=new T.Group();G0.position.set(x,0,z);G0.rotation.y=c.ang+(e.rot||0);g.add(G0);
  const bowl=new T.Mesh(new T.CylinderGeometry(1,1.06,1,48,1,true),new T.MeshLambertMaterial({color:e.col||'#b8875a',side:T.DoubleSide}));bowl.scale.set(125,36,98);bowl.position.y=18;G0.add(bowl);
  const roof=new T.Mesh(new T.RingGeometry(.7,1,48),new T.MeshLambertMaterial({color:'#f4f4f2',side:T.DoubleSide}));roof.scale.set(128,100,1);roof.rotation.x=-Math.PI/2;roof.position.y=40;G0.add(roof);
  for(let k=0;k<28;k++){const a=k*Math.PI/14,f=new T.Mesh(new T.BoxGeometry(2.4,12,18),kitM('#fafaf8'));f.position.set(Math.cos(a)*124,41,Math.sin(a)*97);f.rotation.y=-a;G0.add(f);}};
KIT_WX.paddocks=(g,e,c)=>{   // white post-and-rail paddocks of the studs
  const T=THREE,rr=mulberry(e.seed||3),m=kitM('#f6f6f2'),n=e.n||5;
  for(let i=0;i<n;i++){const [x,z]=au28At(c,{...e,dist:(e.dist??60)+rr()*(e.depth||260),at:(e.at||0)+(i-(n-1)/2)*(e.spread||220)},60),G0=new T.Group();G0.position.set(x,0,z);G0.rotation.y=c.ang+(rr()-.5)*.4;g.add(G0);const w=140+rr()*80,d=90+rr()*60;
    for(const [px,pz,L,rot] of [[0,-d/2,w,0],[0,d/2,w,0],[-w/2,0,d,Math.PI/2],[w/2,0,d,Math.PI/2]])for(const y of [.7,1.3]){const r=new T.Mesh(new T.BoxGeometry(L,.25,.35),m);r.position.set(px,y,pz);r.rotation.y=rot;G0.add(r);}}};
KIT_WX.bigrock=(g,e,c)=>{   // a granite dome or outcrop
  const T=THREE,[x,z]=au28At(c,e,600),m=new T.Mesh(new T.SphereGeometry(1,14,8,0,Math.PI*2,0,Math.PI/2),new T.MeshLambertMaterial({color:e.col||'#8a8478',flatShading:true}));m.scale.set(e.r||120,e.h||60,(e.r||120)*.7);m.position.set(x,-2,z);m.rotation.y=c.ang;g.add(m);};

const KIT_AU1={
  // ---- New South Wales and the ACT ----
  // Newcastle (Broadmeadow): the big modern grandstand and members' stand, the city's low skyline and gums around
  Newcastle:{short:'Newcastle',u:-60,stands:[
    {k:'modern',xp:-70,w:96,floors:4,th:9,wall:'#ecebe6',glass:'#3a5466',balc:true,roof:'curve',rise:3,roofCol:'#dfe3e4',trim:'#1d3f6e'},
    {k:'modern',xp:40,w:60,floors:2,wall:'#d8d4c8',roof:'shed',roofCol:'#8a9096',trim:'#1d3f6e'},
    {k:'pavilion',xp:100,w:30,h:5,wall:'#f0ece0',roofCol:'#1d3f6e'}],
    extras:[{k:'tote',xp:-150,w:14,h:6,y:3,z:30},{k:'flags',xp:-70,y:38,n:4,cols:['#1d3f6e','#ffffff']}],
    post:{type:'newcastle',disc:['#1d3f6e','#ffffff','#1d3f6e']},rail:{bg:'#1d3f6e',fg:'#ffffff',text:'NEWCASTLE',side:'in'},
    world:{city:{n:22,h:34,dist:420,spread:1400},trees:[{kind:'gum',n:40}],clumps:24}},
  // Scone (White Park): horse capital of Australia, the Upper Hunter hills, stud paddocks with white rails
  Scone:{short:'Scone',u:-50,stands:[
    {k:'modern',xp:-40,w:70,floors:2,wall:'#f2efe6',glass:'#3c5060',roof:'gable',roofCol:'#2a4a32',trim:'#2a4a32'},
    {k:'heritage',xp:50,w:44,h:9,wall:'#f4f1e8',wallKind:'timber',roofCol:'#9aa0a0',posts:'#2a4a32',valance:'#ffffff'}],
    extras:[{k:'trees',xp:0,w:260,n:12,kind:'gum',z:-16,d:24}],
    post:{type:'scone',disc:['#1f2a6a','#7ac0e0','#1f2a6a']},rail:{bg:'#2a4a32',fg:'#f6e9b8',text:'SCONE',side:'in'},
    world:{hills:[{side:'far',n:8,h:150,r:440,col:'#6a7f48',dist:220,depth:300},{side:'stands',n:5,h:110,r:380,col:'#71864e',dist:300}],extras:[{k:'paddocks',n:6,dist:40}],trees:[{kind:'gum',n:30}]}},
  // Hawkesbury (Clarendon): the Blue Mountains along the western sky, the Richmond air base nearby, flat river flats
  Hawkesbury:{short:'Hawkesbury',u:-60,stands:[
    {k:'modern',xp:-50,w:84,floors:3,wall:'#e6e2d6',glass:'#2f4a5a',roof:'shed',roofCol:'#4a6a8a',trim:'#7a2030',balc:true},
    {k:'bleacher',xp:40,w:46,h:5},{k:'pavilion',xp:90,w:26,h:5,wall:'#ece6d6',roofCol:'#7a2030'}],
    post:{disc:['#7a2030','#ffffff','#7a2030'],pole:'#ffffff'},rail:{bg:'#7a2030',fg:'#ffffff',text:'HAWKESBURY',side:'in'},
    world:{hills:[{side:'far',n:9,h:170,r:500,col:'#4a5f7a',dist:520,depth:200,spread:320}],trees:[{kind:'gum',n:50}],clumps:20}},
  // Gosford: a compact track in the bush of the Central Coast, low wooded hills all round
  Gosford:{short:'Gosford',u:-50,stands:[
    {k:'modern',xp:-30,w:64,floors:2,wall:'#f0ede4',glass:'#3a5a6a',roof:'flat',roofCol:'#2a6a5a',trim:'#2a6a5a'},
    {k:'heritage',xp:52,w:36,h:8,wall:'#e8e2d0',wallKind:'timber',roofCol:'#5a6a6a',posts:'#2a6a5a',valance:'#ffffff'}],
    extras:[{k:'trees',xp:0,w:300,n:18,kind:'gum',z:-14,d:30}],
    post:{disc:['#2a6a5a','#ffffff','#2a6a5a'],pole:'#ffffff'},rail:{bg:'#2a6a5a',fg:'#ffffff',text:'GOSFORD',side:'in'},
    world:{hills:[{side:'far',n:7,h:90,r:300,col:'#3f5a3a',dist:160},{side:'stands',n:6,h:80,r:280,col:'#42603e',dist:180}],trees:[{kind:'gum',n:70}]}},
  // Kembla Grange: the Illawarra escarpment rising steep and green right behind the course
  'Kembla Grange':{short:'Kembla',u:-60,stands:[
    {k:'modern',xp:-50,w:92,floors:3,th:8,wall:'#eceae4',glass:'#33505e',balc:true,roof:'wave',roofCol:'#e2e4e2',trim:'#1f3f7a'},
    {k:'bleacher',xp:46,w:40,h:5}],
    extras:[{k:'tote',xp:-130,w:14,h:6,y:3,z:30}],
    post:{type:'kembla',disc:['#1f3f7a','#f2c230','#1f3f7a']},rail:{bg:'#1f3f7a',fg:'#f2c230',text:'KEMBLA GRANGE',side:'in'},
    world:{hills:[{side:'far',n:10,h:230,r:420,col:'#2f4a2c',dist:140,depth:120,spread:260}],trees:[{kind:'gum',n:30},{kind:'palm',n:6}]}},
  // Wyong: bushland near Tuggerah Lake, a neat stand with a red roof
  Wyong:{short:'Wyong',u:-50,stands:[
    {k:'modern',xp:-34,w:68,floors:2,wall:'#f2efe8',glass:'#3a5464',roof:'hip',roofCol:'#9a3a2a',trim:'#9a3a2a'},
    {k:'pavilion',xp:50,w:30,h:5,wall:'#f2efe8',roofCol:'#9a3a2a'},{k:'tents',xp:92,w:40,cols:['#ffffff','#9a3a2a']}],
    post:{disc:['#9a3a2a','#ffffff','#9a3a2a'],pole:'#ffffff'},rail:{bg:'#ffffff',fg:'#9a3a2a',text:'WYONG',side:'in'},
    world:{lake:{rx:120,rz:40,dn:-60},trees:[{kind:'gum',n:80}],hills:[{side:'far',n:5,h:70,r:280,col:'#43603f',dist:260}]}},
  // Canberra (Thoroughbred Park): Black Mountain and its tower over the course, the Brindabellas beyond
  Canberra:{short:'Canberra',u:-60,stands:[
    {k:'modern',xp:-50,w:88,floors:3,wall:'#e8e6e0',glass:'#2f4658',roof:'butterfly',roofCol:'#c8ccd0',trim:'#1a3a6a',balc:true},
    {k:'modern',xp:40,w:44,floors:1,wall:'#d8d4ca',roof:'flat',roofCol:'#8a9098',trim:'#1a3a6a'}],
    extras:[{k:'flags',xp:-50,y:30,n:3,cols:['#1a3a6a','#f2c230']}],
    post:{type:'canberra',disc:['#1a3a6a','#f2c230','#1a3a6a']},rail:{bg:'#1a3a6a',fg:'#ffffff',text:'CANBERRA',side:'in'},
    world:{extras:[{k:'telecom',dist:280,at:-200}],hills:[{side:'far',n:7,h:150,r:520,col:'#55687a',dist:800,depth:150,spread:360}],trees:[{kind:'gum',n:40}]}},
  // Grafton: the Clarence River Jockey Club, jacarandas and the river red gums, a heritage stand
  Grafton:{short:'Grafton',u:-50,stands:[
    {k:'heritage',xp:-40,w:62,h:11,wall:'#f2ede0',wallKind:'timber',roofCol:'#5a2a6a',posts:'#3a2a5a',valance:'#ffffff',cupola:true,cupolaCol:'#5a2a6a'},
    {k:'modern',xp:40,w:46,floors:2,wall:'#ece8de',roof:'shed',roofCol:'#7a8a90',trim:'#5a2a6a'}],
    extras:[{k:'trees',xp:0,w:300,n:14,kind:'jacaranda',z:-14,d:24}],
    post:{disc:['#5a2a6a','#ffffff','#5a2a6a'],pole:'#ffffff'},rail:{bg:'#5a2a6a',fg:'#ffffff',text:'GRAFTON',side:'in'},
    world:{extras:[{k:'river',dist:40,w:110,col:'#4a6a5a'}],trees:[{kind:'jacaranda',n:30},{kind:'gum',n:30}],hills:[{side:'far',n:5,h:80,r:320,col:'#4a6a42',dist:700}]}},
  // Taree: the Manning valley, a triangle of a track with a small timber stand
  Taree:{short:'Taree',u:-40,stands:[
    {k:'heritage',xp:-20,w:48,h:9,wall:'#f4efe2',wallKind:'timber',roofCol:'#2a5a8a',posts:'#2a5a8a',valance:'#ffffff'},
    {k:'pavilion',xp:42,w:26,h:4.5,wall:'#eee8d8',roofCol:'#2a5a8a'}],
    post:{disc:['#2a5a8a','#ffffff','#2a5a8a'],pole:'#ffffff'},rail:{bg:'#2a5a8a',fg:'#ffffff',text:'TAREE',side:'in'},
    world:{hills:[{side:'far',n:7,h:110,r:340,col:'#46663e',dist:300}],trees:[{kind:'gum',n:60}]}},
  // Wagga Wagga: the Murrumbidgee Turf Club, red gums along the river, a broad modern stand
  'Wagga Wagga':{short:'Wagga',u:-60,stands:[
    {k:'modern',xp:-50,w:90,floors:3,wall:'#ece8dc',glass:'#344c5c',roof:'shed',roofCol:'#b8402a',trim:'#b8402a',balc:true},
    {k:'heritage',xp:48,w:40,h:9,wall:'#f2ecdc',roofCol:'#b8402a',posts:'#3a3a3a',valance:'#ffffff'}],
    post:{disc:['#b8402a','#ffffff','#b8402a'],pole:'#ffffff'},rail:{bg:'#b8402a',fg:'#ffffff',text:'WAGGA',side:'in'},
    world:{extras:[{k:'river',dist:40,w:70,col:'#5a6a50'}],trees:[{kind:'gum',n:70,s:1.3}]}},
  // Bathurst: Mount Panorama rising beyond the course, cold tablelands, poplars
  Bathurst:{short:'Bathurst',u:-50,stands:[
    {k:'heritage',xp:-34,w:56,h:10,wall:'#efe8d8',wallKind:'brick',roofCol:'#3a3a3a',posts:'#1f2f4f',valance:'#ffffff',clock:true},
    {k:'modern',xp:44,w:40,floors:1,wall:'#e6e2d6',roof:'flat',roofCol:'#1f2f4f',trim:'#1f2f4f'}],
    extras:[{k:'trees',xp:0,w:280,n:12,kind:'poplar',z:-14,d:20}],
    post:{disc:['#1f2f4f','#ffffff','#1f2f4f'],pole:'#ffffff'},rail:{bg:'#1f2f4f',fg:'#ffffff',text:'BATHURST',side:'in'},
    world:{hills:[{side:'far',n:1,h:190,r:620,col:'#5a7448',dist:500,at:-150},{side:'far',n:6,h:90,r:380,col:'#6a7f52',dist:800}],trees:[{kind:'poplar',n:30},{kind:'gum',n:20}]}},
  // Goulburn: the southern tablelands, bare rolling hills, a narrow track and a weatherboard stand
  Goulburn:{short:'Goulburn',u:-50,stands:[
    {k:'heritage',xp:-30,w:52,h:9,wall:'#f0ead8',wallKind:'timber',roofCol:'#8a9090',roofKind:'iron',posts:'#7a1f2a',valance:'#ffffff'},
    {k:'bleacher',xp:36,w:30,h:4}],
    post:{disc:['#7a1f2a','#ffffff','#7a1f2a'],pole:'#ffffff'},rail:{bg:'#7a1f2a',fg:'#ffffff',text:'GOULBURN',side:'in'},
    world:{hills:[{side:'far',n:8,h:100,r:440,col:'#8a9a62',dist:260},{side:'stands',n:5,h:90,r:400,col:'#8a9660',dist:300}],trees:[{kind:'poplar',n:16},{kind:'pine',n:16}]}},
  // Tamworth: a round track under the hills of the New England, a big tin-roofed stand
  Tamworth:{short:'Tamworth',u:-50,stands:[
    {k:'modern',xp:-40,w:70,floors:2,wall:'#efe9da',glass:'#3a5060',roof:'gable',roofCol:'#a8acae',roofKind:'iron',trim:'#c89a2a'},
    {k:'pavilion',xp:46,w:30,h:5,wall:'#f2ecdc',roofCol:'#c89a2a'}],
    post:{disc:['#c89a2a','#1a1a1a','#c89a2a'],pole:'#ffffff'},rail:{bg:'#1a1a1a',fg:'#e8c25a',text:'TAMWORTH',side:'in'},
    world:{hills:[{side:'far',n:8,h:180,r:460,col:'#7a8a58',dist:420,depth:200},{side:'stands',n:4,h:120,r:400,col:'#7f8e5a',dist:500}],trees:[{kind:'gum',n:40}]}},
  // Dubbo: the western plains, flat red country and cypress pines, a long low stand
  Dubbo:{short:'Dubbo',u:-50,stands:[
    {k:'modern',xp:-30,w:80,floors:2,wall:'#f0e8d8',glass:'#3a4c58',roof:'shed',roofCol:'#9a5a2a',trim:'#9a5a2a'},
    {k:'pavilion',xp:56,w:28,h:4.5,wall:'#f0e8d8',roofCol:'#9a5a2a'}],
    post:{disc:['#9a5a2a','#ffffff','#9a5a2a'],pole:'#ffffff'},rail:{bg:'#9a5a2a',fg:'#ffffff',text:'DUBBO',side:'in'},
    world:{trees:[{kind:'pine',n:40,s:.8},{kind:'gum',n:30}],extras:[{k:'fields',n:5,cols:['#c8b878','#b8a868'],h:.6,dist:60}]}},
  // Muswellbrook: the Upper Hunter, hills and open grazing country, a modest stand
  Muswellbrook:{short:'Muswellbrook',u:-40,stands:[
    {k:'heritage',xp:-24,w:46,h:9,wall:'#f0ebdc',roofCol:'#2a4a6a',posts:'#2a4a6a',valance:'#ffffff'},
    {k:'bleacher',xp:34,w:30,h:4}],
    post:{disc:['#2a4a6a','#f2c230','#2a4a6a'],pole:'#ffffff'},rail:{bg:'#2a4a6a',fg:'#f2c230',text:'MUSWELLBROOK',side:'in'},
    world:{hills:[{side:'far',n:7,h:130,r:420,col:'#6f8250',dist:340},{side:'stands',n:5,h:110,r:380,col:'#728550',dist:360}],trees:[{kind:'gum',n:40}]}},
  // Albury: the Murray River and its red gums, the hills of Albury-Wodonga
  Albury:{short:'Albury',u:-60,stands:[
    {k:'modern',xp:-46,w:80,floors:3,wall:'#eeeae0',glass:'#34505e',roof:'curve',rise:3,roofCol:'#d8dcdc',trim:'#1f5a3a',balc:true},
    {k:'heritage',xp:44,w:38,h:9,wall:'#f2ecdc',roofCol:'#1f5a3a',posts:'#1f5a3a',valance:'#ffffff'}],
    post:{disc:['#1f5a3a','#ffffff','#1f5a3a'],pole:'#ffffff'},rail:{bg:'#1f5a3a',fg:'#ffffff',text:'ALBURY',side:'in'},
    world:{extras:[{k:'river',dist:60,w:80,col:'#4f6a5a'}],hills:[{side:'far',n:6,h:140,r:420,col:'#5f7a4a',dist:520}],trees:[{kind:'gum',n:70,s:1.3}]}},
  // Mudgee: wine country, vineyards round the course, the hook-shaped track rising to the post
  Mudgee:{short:'Mudgee',u:-50,stands:[
    {k:'modern',xp:-34,w:62,floors:2,wall:'#f2eee4',glass:'#3a5062',roof:'shed',roofCol:'#6a2a4a',trim:'#6a2a4a'},
    {k:'pavilion',xp:44,w:30,h:5,wall:'#efe8d8',roofCol:'#6a2a4a'}],
    post:{disc:['#6a2a4a','#ffffff','#6a2a4a'],pole:'#ffffff'},rail:{bg:'#6a2a4a',fg:'#f4e8d0',text:'MUDGEE',side:'in'},
    world:{extras:[{k:'vines',dist:30,at:-200,rows:34},{k:'vines',dist:40,at:240,rows:30,rot:.3}],hills:[{side:'far',n:7,h:120,r:400,col:'#6a7c4a',dist:480}],trees:[{kind:'gum',n:30}]}},

  // ---- Queensland ----
  // Sunshine Coast (Corbould Park): the big stand, the floodlight towers, the Glass House Mountains on the skyline
  'Sunshine Coast':{short:'Sunshine Coast',u:-60,stands:[
    {k:'modern',xp:-50,w:104,floors:4,th:9,wall:'#f2f0ea',glass:'#2f5266',balc:true,roof:'curve',rise:4,roofCol:'#e8ecee',trim:'#e07a1f'},
    {k:'modern',xp:62,w:40,floors:1,wall:'#e6e2d6',roof:'flat',roofCol:'#e07a1f',trim:'#e07a1f'}],
    extras:[{k:'trees',xp:0,w:320,n:14,kind:'palm',z:-14,d:24}],
    post:{disc:['#e07a1f','#ffffff','#1f4a7a'],pole:'#ffffff'},rail:{bg:'#1f4a7a',fg:'#ffffff',text:'SUNSHINE COAST',side:'in'},
    world:{bands:[[-4.4,-22,'sand']],extras:[{k:'lights',n:20}],peaks:[{dist:520,at:-320,r:90,h:200,col:'#3a523a',seg:8},{dist:600,at:-180,r:70,h:150,col:'#3f573c',seg:7},{dist:560,at:-40,r:110,h:240,col:'#37503a',seg:9},{dist:640,at:120,r:80,h:170,col:'#3e563c',seg:7}],trees:[{kind:'pine',n:40},{kind:'palm',n:16}]}},
  // Ipswich (Bundamba): Ipswich Cup country, a solid brick-based stand and gums
  Ipswich:{short:'Ipswich',u:-50,stands:[
    {k:'members',xp:-60,w:40,brick:'#9a4a32',wall:'#f2ece0',trim:'#1f4a2a',roofCol:'#4a5a4a',lace:true},
    {k:'modern',xp:10,w:74,floors:2,wall:'#ece8dc',glass:'#3a5060',roof:'shed',roofCol:'#1f4a2a',trim:'#1f4a2a'},
    {k:'tents',xp:84,w:44,cols:['#ffffff','#1f4a2a']}],
    post:{disc:['#1f4a2a','#ffffff','#1f4a2a'],pole:'#ffffff'},rail:{bg:'#1f4a2a',fg:'#ffffff',text:'IPSWICH',side:'in'},
    world:{trees:[{kind:'gum',n:60}],hills:[{side:'far',n:6,h:80,r:320,col:'#5a7244',dist:600}]}},
  // Toowoomba (Clifford Park): on the range, lights for night racing, the garden city's jacarandas
  Toowoomba:{short:'Toowoomba',u:-60,stands:[
    {k:'modern',xp:-44,w:86,floors:3,wall:'#eeebe4',glass:'#33505e',roof:'shed',roofCol:'#5a3a7a',trim:'#5a3a7a',balc:true},
    {k:'pavilion',xp:46,w:32,h:5,wall:'#f0ece0',roofCol:'#5a3a7a'}],
    post:{disc:['#5a3a7a','#ffffff','#5a3a7a'],pole:'#ffffff'},rail:{bg:'#5a3a7a',fg:'#ffffff',text:'TOOWOOMBA',side:'in'},
    world:{bands:[[-4.4,-22,'sand']],extras:[{k:'lights',n:18}],trees:[{kind:'jacaranda',n:30},{kind:'gum',n:30}],hills:[{side:'far',n:6,h:90,r:360,col:'#5a7048',dist:600}]}},
  // Rockhampton (Callaghan Park): the Fitzroy River, Mount Archer behind, palms in the heat of the Tropic of Capricorn
  Rockhampton:{short:'Rockhampton',u:-50,stands:[
    {k:'modern',xp:-34,w:72,floors:2,wall:'#f4f0e6',glass:'#3a5464',roof:'hip',roofCol:'#1f6a6a',trim:'#1f6a6a'},
    {k:'heritage',xp:48,w:38,h:9,wall:'#f4efe2',wallKind:'timber',roofCol:'#1f6a6a',posts:'#1f6a6a',valance:'#ffffff'}],
    extras:[{k:'trees',xp:0,w:300,n:14,kind:'palm',z:-14,d:24}],
    post:{disc:['#1f6a6a','#ffffff','#1f6a6a'],pole:'#ffffff'},rail:{bg:'#1f6a6a',fg:'#ffffff',text:'ROCKHAMPTON',side:'in'},
    world:{hills:[{side:'far',n:1,h:230,r:700,col:'#4a6440',dist:420,at:-80},{side:'far',n:5,h:120,r:400,col:'#506a44',dist:640}],extras:[{k:'river',side:'stands',dist:80,w:90,col:'#5a6a50'}],trees:[{kind:'palm',n:24},{kind:'gum',n:30}]}},
  // Townsville (Cluden Park): the heritage grandstand, Mount Stuart looming over the course, tropical palms
  Townsville:{short:'Townsville',u:-50,stands:[
    {k:'heritage',xp:-40,w:66,h:12,wall:'#f6f1e2',wallKind:'timber',roofCol:'#a82a2a',posts:'#1f3a6a',valance:'#ffffff',cupola:true,cupolaCol:'#a82a2a'},
    {k:'modern',xp:44,w:48,floors:2,wall:'#ece8de',roof:'flat',roofCol:'#1f3a6a',trim:'#1f3a6a'}],
    extras:[{k:'trees',xp:0,w:320,n:16,kind:'palm',z:-14,d:26}],
    post:{disc:['#a82a2a','#ffffff','#1f3a6a'],pole:'#ffffff'},rail:{bg:'#1f3a6a',fg:'#ffffff',text:'TOWNSVILLE',side:'in'},
    world:{hills:[{side:'far',n:1,h:300,r:820,col:'#6a6a52',dist:450,at:-60},{side:'far',n:4,h:130,r:460,col:'#707256',dist:700}],trees:[{kind:'palm',n:30},{kind:'gum',n:20}]}},
  // Mackay (Ooralea): sugar cane country right up to the course, a narrow track, palms
  Mackay:{short:'Mackay',u:-40,stands:[
    {k:'modern',xp:-28,w:60,floors:2,wall:'#f4f2ea',glass:'#3a5868',roof:'shed',roofCol:'#2a7a4a',trim:'#2a7a4a'},
    {k:'pavilion',xp:44,w:30,h:5,wall:'#f0ece0',roofCol:'#2a7a4a'}],
    post:{disc:['#2a7a4a','#ffffff','#2a7a4a'],pole:'#ffffff'},rail:{bg:'#2a7a4a',fg:'#ffffff',text:'MACKAY',side:'in'},
    world:{extras:[{k:'fields',n:8,cols:['#6a9a3a','#5f8f36','#78a644'],h:3.2,dist:30,depth:200},{k:'fields',n:4,side:'stands',cols:['#6a9a3a','#5f8f36'],h:3.2,dist:60}],hills:[{side:'far',n:6,h:140,r:420,col:'#48663e',dist:780}],trees:[{kind:'palm',n:24}]}},
  // Gatton: the Lockyer Valley, farmland and the ranges, a small country stand
  Gatton:{short:'Gatton',u:-40,stands:[
    {k:'heritage',xp:-22,w:44,h:8.5,wall:'#f2ede0',wallKind:'timber',roofCol:'#4a6a2a',posts:'#4a6a2a',valance:'#ffffff'},
    {k:'bleacher',xp:32,w:28,h:4}],
    post:{disc:['#4a6a2a','#ffffff','#4a6a2a'],pole:'#ffffff'},rail:{bg:'#4a6a2a',fg:'#ffffff',text:'GATTON',side:'in'},
    world:{extras:[{k:'fields',n:7,cols:['#7aa03a','#5f8a32','#a8b860'],h:.8,dist:40}],hills:[{side:'far',n:7,h:160,r:460,col:'#55704a',dist:600,depth:200}],trees:[{kind:'gum',n:40}]}},
  // Cairns (Cannon Park): rainforest mountains close behind the course, palms everywhere
  Cairns:{short:'Cairns',u:-50,stands:[
    {k:'modern',xp:-36,w:72,floors:2,wall:'#f6f4ec',glass:'#2f5a6a',roof:'wave',roofCol:'#e8ece8',trim:'#1f7a6a'},
    {k:'tents',xp:44,w:50,cols:['#ffffff','#1f7a6a']}],
    extras:[{k:'trees',xp:0,w:320,n:20,kind:'palm',z:-12,d:28}],
    post:{disc:['#1f7a6a','#ffffff','#1f7a6a'],pole:'#ffffff'},rail:{bg:'#1f7a6a',fg:'#ffffff',text:'CAIRNS',side:'in'},
    world:{hills:[{side:'far',n:9,h:260,r:480,col:'#1f4a2a',dist:260,depth:200,spread:280},{side:'stands',n:5,h:200,r:440,col:'#24502c',dist:420}],trees:[{kind:'palm',n:40}]}},
};
for(const [nm,S] of Object.entries(KIT_AU1))kitVenue(nm,{noPines:true,...S});
