/* ================= View 30: winning posts and stands from Mitchell's photos =================
   Nakayama's silver horseshoe and blue frame with the red horse, Kyoto's green horseshoe arch, Del Mar's finish pole and its
   mission-style screen across the course, Leopardstown's purple board post, King Abdulaziz's horseshoes and blue stand,
   Trentham's black ring, Riccarton Park's green frame, Gulfstream Park's tote building, Keeneland's domed post, and
   Baden-Baden's red-roofed stands. Sponsor boards in the photos carry track and club names instead; no crests or logos. */
function hShoe(o){   // an upright horseshoe, open at the bottom, its legs to the ground: R outer radius, t band width, y arc centre height
  const T=THREE,R=o.R||3,t=o.t||.7,ri=R-t,a=o.a??.35,yc=o.y||R+1,ca=Math.cos(a),sa=Math.sin(a),sh=new T.Shape();
  sh.moveTo(R*ca,0);sh.lineTo(R*ca,yc-R*sa);sh.absarc(0,yc,R,-a,Math.PI+a,false);sh.lineTo(-R*ca,0);
  sh.lineTo(-ri*ca,0);sh.lineTo(-ri*ca,yc-ri*sa);sh.absarc(0,yc,ri,Math.PI+a,-a,true);sh.lineTo(ri*ca,0);sh.closePath();
  const d=o.d||.5,geo=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,curveSegments:28});geo.translate(0,0,-d/2);
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:o.col||'#d0d4d8',roughness:o.rough??.5,metalness:o.metal||0}));m.castShadow=true;return m;}
function ringArch(o){   // a full ring standing on edge, its bottom sunk into the ground
  const T=THREE,R=o.R||5,t=o.t||1.2,sh=new T.Shape();sh.absarc(0,0,R,0,Math.PI*2,false);const h=new T.Path();h.absarc(0,0,R-t,0,Math.PI*2,true);sh.holes.push(h);
  const d=o.d||.6,geo=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,curveSegments:48});geo.translate(0,o.y??R-.6,-d/2);const m=new T.Mesh(geo,LM(o.col||'#151515'));m.castShadow=true;return m;}
function arcText30(par,text,o){   // letters round an arc, reading left to right over the top: r radius, yc centre height, from/to angles
  const T=THREE,n=text.length,a0=o.from??2.6,a1=o.to??.54;
  for(let i=0;i<n;i++){const ch=text[i];if(ch===' ')continue;const a=n>1?a0+(a1-a0)*i/(n-1):Math.PI/2;
    const tx=texCanvas(64,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle=o.col;c.font=`700 56px ${o.font||'"Saira Condensed","Arial Narrow",Arial,sans-serif'}`;c.textAlign='center';c.textBaseline='middle';c.fillText(ch,w/2,h/2+3);});
    const m=new T.Mesh(new T.PlaneGeometry(o.size,o.size),new T.MeshBasicMaterial({map:tx,transparent:true,side:T.DoubleSide,depthWrite:false}));
    m.position.set(Math.cos(a)*o.r,o.yc+Math.sin(a)*o.r,o.z);m.rotation.z=a-Math.PI/2;par.add(m);}}
function legText(par,text,x,y,z,h,col,up){   // a word running down a post, top to bottom (or up it, bottom to top)
  const T=THREE,tx=texCanvas(64,64*text.length,(c,w,hh)=>{c.clearRect(0,0,w,hh);c.fillStyle=col;c.font='700 54px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.translate(w/2,hh/2);c.rotate(up?-Math.PI/2:Math.PI/2);c.fillText(text,0,3);});
  const m=new T.Mesh(new T.PlaneGeometry(h/text.length,h),new T.MeshBasicMaterial({map:tx,transparent:true,side:T.DoubleSide,depthWrite:false}));m.position.set(x,y,z);par.add(m);return m;}
function latTower(col,h,w){   // a slim lattice tower with a camera box on top
  const T=THREE,g=new T.Group(),m=LM(col);
  for(const [x,z] of [[-w/2,-w/2],[w/2,-w/2],[-w/2,w/2],[w/2,w/2]]){const l=new T.Mesh(new T.BoxGeometry(.12,h,.12),m);l.position.set(x,h/2,z);g.add(l);}
  for(let y=.8;y<h;y+=1.1){for(const z of [-w/2,w/2]){const b=new T.Mesh(new T.BoxGeometry(w,.08,.08),m);b.position.set(0,y,z);g.add(b);}for(const x of [-w/2,w/2]){const b=new T.Mesh(new T.BoxGeometry(.08,.08,w),m);b.position.set(x,y,0);g.add(b);}}
  const cb=new T.Mesh(new T.BoxGeometry(w+.3,.9,w+.3),m);cb.position.y=h+.45;g.add(cb);return g;}
function flagTex(kind){return texCanvas(96,64,(c,w,h)=>{
  if(kind==='us'){for(let i=0;i<13;i++){c.fillStyle=i%2?'#ffffff':'#b22234';c.fillRect(0,i*h/13,w,h/13+1);}c.fillStyle='#3c3b6e';c.fillRect(0,0,w*.4,h*7/13);c.fillStyle='#ffffff';for(let x=4;x<w*.4;x+=7)for(let y=4;y<h*7/13;y+=6)c.fillRect(x,y,2,2);}
  else if(kind==='fl'){c.fillStyle='#ffffff';c.fillRect(0,0,w,h);c.strokeStyle='#c8202f';c.lineWidth=10;c.beginPath();c.moveTo(0,0);c.lineTo(w,h);c.moveTo(w,0);c.lineTo(0,h);c.stroke();c.fillStyle='#d8b45a';c.beginPath();c.arc(w/2,h/2,7,0,7);c.fill();}
  else if(kind==='jp'){c.fillStyle='#ffffff';c.fillRect(0,0,w,h);c.fillStyle='#bc002d';c.beginPath();c.arc(w/2,h/2,h*.3,0,7);c.fill();}
  else{c.fillStyle=kind;c.fillRect(0,0,w,h);}});}
function flagPole(g,Q,off,h,kind,along){const T=THREE,p=new T.Mesh(new T.CylinderGeometry(.08,.1,h,6),LM('#e8e8e4'));pAt(p,Q,along||0,off,h/2);g.add(p);
  const f=new T.Mesh(new T.PlaneGeometry(2.4,1.6),new T.MeshLambertMaterial({map:flagTex(kind),side:T.DoubleSide}));pAt(f,Q,(along||0)+1.25,off,h-1);faceOut(f,Q);g.add(f);}
function boardTex30(w,h,bg,fg,lines,font){return faceTex(w,h,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';const n=lines.length;
  lines.forEach((ln,i)=>{c.font=`700 ${Math.round(H/(n+.8)*(ln.small?.55:.8))}px ${font||'"Saira Condensed","Arial Narrow",Arial,sans-serif'}`;c.fillText(ln.t||ln,W/2,H*(i+.5+.4/n)/(n+.4),W*.9);});});}

/* ---- Nakayama: the silver horseshoe lettered NAKAYAMA, the blue frame with the red horse and jockey on top ---- */
function redHorseTex(col,noJockey,wings){return texCanvas(256,200,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle=c.strokeStyle=col||'#d42a2a';
  if(wings){c.beginPath();c.moveTo(118,92);c.quadraticCurveTo(90,30,40,8);c.quadraticCurveTo(70,40,64,52);c.quadraticCurveTo(84,56,92,70);c.quadraticCurveTo(110,70,130,96);c.fill();}c.lineCap='round';c.lineJoin='round';
  c.beginPath();c.ellipse(118,112,58,24,-.08,0,7);c.fill();                                        // body
  c.beginPath();c.moveTo(150,104);c.lineTo(196,62);c.lineTo(212,64);c.lineTo(180,118);c.fill();       // neck
  c.beginPath();c.moveTo(196,56);c.lineTo(240,72);c.lineTo(236,84);c.lineTo(202,76);c.fill();         // head
  c.beginPath();c.moveTo(203,58);c.lineTo(207,44);c.lineTo(213,58);c.fill();                          // ear
  c.lineWidth=9;for(const L of [[[166,124],[208,148],[232,138]],[[156,128],[186,164],[204,170]],[[82,120],[46,140],[20,150]],[[72,122],[62,160],[44,174]]]){c.beginPath();c.moveTo(...L[0]);c.lineTo(...L[1]);c.lineTo(...L[2]);c.stroke();}
  c.lineWidth=10;c.beginPath();c.moveTo(64,100);c.quadraticCurveTo(34,90,18,112);c.stroke();          // tail
  if(noJockey)return;c.beginPath();c.moveTo(110,88);c.lineTo(146,62);c.lineTo(164,70);c.lineTo(128,94);c.fill();          // jockey crouched
  c.beginPath();c.arc(164,56,10,0,7);c.fill();c.lineWidth=7;c.beginPath();c.moveTo(150,70);c.lineTo(190,80);c.stroke();c.beginPath();c.moveTo(130,92);c.lineTo(140,108);c.stroke();});}
function nakPostParts(g,P){
  const T=THREE,blue=LM('#2a4aa0','#060c1c');
  // the blue frame over the line, the red horse and jockey on its top bar
  const fg=new T.Group();pAt(fg,P,0,-2.2,0);faceOut(fg,P);g.add(fg);const W=3.6,H=10.4,bx=(w,h,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;fg.add(o);return o;};
  for(const sx of [-1,1])bx(.4,H,.4,sx*W/2,H/2,0,blue);bx(W+.4,.34,.34,0,H-.17,0,blue);bx(W+.4,.3,.3,0,H-2.6,0,blue);
  for(const sx of [-1,1]){const d=bx(.18,2.9,.18,sx*W/4,H-1.4,0,blue);d.rotation.z=sx*.9;}
  const hz=new T.Mesh(new T.PlaneGeometry(4.4,3.4),new T.MeshBasicMaterial({map:redHorseTex(),transparent:true,side:T.DoubleSide,alphaTest:.3}));hz.position.set(0,H+1.5,0);fg.add(hz);
  bx(.9,3.4,.9,.5,1.7,-.4,LM('#3aa06a'));bx(1,.25,1,.5,3.5,-.4,LM('#e8ece8'));bx(.5,5.2,.5,-.6,2.6,-.9,LM('#2f8a5a'));
  // the silver horseshoe beside it, NAKAYAMA in red round the top
  const sg=new T.Group();pAt(sg,P,-6.4,-3.4,0);faceOut(sg,P);g.add(sg);
  sg.add(hShoe({R:3.3,t:.95,y:3.6,d:.45,col:'#9ea4aa',metal:.4,rough:.35}));const inner=hShoe({R:3.15,t:.65,y:3.6,d:.2,col:'#dde0e2',metal:.3,rough:.3});inner.position.z=.28;sg.add(inner);
  arcText30(sg,'NAKAYAMA',{r:2.82,yc:3.6,z:.42,size:.62,col:'#d0202c',from:2.75,to:.39});
  // floodlight towers behind
  for(const al of [-30,12]){const tw=latTower('#a8acb0',20,1.4);pAt(tw,P,al,-16,0);faceOut(tw,P);g.add(tw);const hd=new T.Mesh(new T.BoxGeometry(3.4,1.6,.8),LM('#dfe4e8','#3a3a3a'));pAt(hd,P,al,-16,21.6);faceOut(hd,P);g.add(hd);}}

/* ---- Kyoto: the big green horseshoe arch at the turf post, a red and blue one at the dirt post, flower beds and potted shrubs ---- */
KIT_POST.kyoto=(g,pg,p,S,P)=>{
  const T=THREE,add=(m,x,y,z)=>{m.position.set(x,y,z);pg.add(m);return m;};
  add(hShoe({R:4.4,t:.8,y:2.9,d:.5,col:'#2c6a48'}),0,0,-.3);add(hShoe({R:3.6,t:.42,y:2.9,d:.4,col:'#eef1ec'}),0,0,0);add(hShoe({R:3,t:.55,y:2.5,d:.4,col:'#3f8a5a'}),-.4,0,-1.7);
  legText(pg,'KYOTO',3.18,2.1,.22,2.3,'#2c6a48');
  add(new T.Mesh(new T.BoxGeometry(.22,5.2,.22),LM('#1a1c1e')),.7,2.6,-.8);add(new T.Mesh(new T.BoxGeometry(.5,.6,.9),LM('#1a1c1e')),.7,3.8,-.6);add(new T.Mesh(new T.BoxGeometry(1.4,.5,1.2),LM('#8a8c8e')),.4,.25,-.8);
  const fl=new T.MeshLambertMaterial({map:flowerTex('#4a3a1a',['#f0a020','#f6c830','#e86a1a','#6a3a9a','#f6d64a'],17)});fl.map.wrapS=T.RepeatWrapping;fl.map.repeat.set(5,1);
  for(const du of [-30,-18,-6,6,18,30]){const Q=rail(POSTU+du),f=new T.Mesh(new T.BoxGeometry(12,.45,3),fl);pAt(f,Q,0,-4.6,.22);faceAlong(f,Q);g.add(f);}
  const pot=LM('#a8a8a4'),bush=LM('#3f6a32');for(let du=-28;du<=28;du+=2.6){if(Math.abs(du)<4)continue;const Q=rail(POSTU+du),a=new T.Mesh(new T.CylinderGeometry(.3,.24,.55,10),pot);pAt(a,Q,0,-2.7,.27);g.add(a);const b=new T.Mesh(new T.SphereGeometry(.42,10,8),bush);pAt(b,Q,0,-2.7,.88);g.add(b);}
  const dg=new T.Group(),dP=rail(POSTU-12);pAt(dg,dP,0,-24.8,0);faceOut(dg,dP);g.add(dg);dg.add(hShoe({R:2.5,t:.45,y:1.9,d:.4,col:'#c8452a'}));const bi=hShoe({R:1.9,t:.35,y:1.9,d:.3,col:'#2a4aa8'});bi.position.z=-.5;dg.add(bi);legText(dg,'KYOTO',2.14,1.5,.22,1.6,'#ffffff');
  for(const al of [-34,-28,-22,-16])flagPole(g,P,-13,9,'jp',al);};

/* ---- Del Mar: a slim white finish pole; across the course the mission-style screen building, the blue tote board, the lake ---- */
KIT_POST.finish=(g,pg,p)=>{const T=THREE,m=LM(p.pole||'#f6f6f2'),a=(geo,x,y)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,0);o.castShadow=true;pg.add(o);};a(new T.BoxGeometry(.18,4.8,.18),0,2.4);a(new T.BoxGeometry(.5,.8,.45),0,5);a(new T.BoxGeometry(.1,3.6,.1),.9,1.8);};
KIT_WX.mission=(g,e)=>{
  const T=THREE,Q=rail(POSTU+(e.at||8)),dg=new T.Group();pAt(dg,Q,0,-(e.in||46),0);faceOut(dg,Q);g.add(dg);
  const sh=new T.Shape();sh.moveTo(-14,0);sh.lineTo(14,0);sh.lineTo(14,8.5);sh.quadraticCurveTo(13.6,10,10.5,10);sh.lineTo(8,10);sh.quadraticCurveTo(7,12.6,0,13);sh.quadraticCurveTo(-7,12.6,-8,10);sh.lineTo(-10.5,10);sh.quadraticCurveTo(-13.6,10,-14,8.5);sh.closePath();
  const geo=new T.ExtrudeGeometry(sh,{depth:5,bevelEnabled:false,curveSegments:12});geo.translate(0,0,-5);const b=new T.Mesh(geo,LM('#f1e7d2','#2a2620'));b.castShadow=true;dg.add(b);
  const scr=texCanvas(256,140,(c,w,h)=>{c.fillStyle='#86a8c4';c.fillRect(0,0,w,h*.35);c.fillStyle='#4f8a3a';c.fillRect(0,h*.35,w,h*.65);c.fillStyle='#c8b48a';c.fillRect(0,h*.6,w,h*.18);c.fillStyle='#3a2a1a';for(let i=0;i<6;i++){c.beginPath();c.ellipse(40+i*32,h*.66,12,6,0,0,7);c.fill();}});
  const fr=new T.Mesh(new T.BoxGeometry(15.8,9,.2),LM('#2a2e32'));fr.position.set(0,5.4,.06);dg.add(fr);const s=new T.Mesh(new T.PlaneGeometry(15,8.2),new T.MeshBasicMaterial({map:scr}));s.position.set(0,5.4,.18);dg.add(s);
  const tt=texCanvas(512,64,(c,w,h)=>{c.fillStyle='#1f2f6a';c.fillRect(0,0,w,h);c.fillStyle='#e8eef6';for(let x=10;x<w-10;x+=22)for(let y=10;y<h-14;y+=16)if((x*7+y)%5)c.fillRect(x,y,12,8);});
  const bl=LM('#1f2f6a'),tm=new T.MeshBasicMaterial({map:tt}),tb=new T.Mesh(new T.BoxGeometry(40,4.4,1),[bl,bl,bl,bl,tm,tm]);tb.position.set(-36,3.8,-1.5);dg.add(tb);
  const wl=new T.Mesh(new T.BoxGeometry(41,1.6,1.6),LM('#a85a3a'));wl.position.set(-36,.8,-1.5);dg.add(wl);const cap=new T.Mesh(new T.BoxGeometry(41,.5,2),LM('#b8643a'));cap.position.set(-36,6.2,-1.5);dg.add(cap);};
KIT_WX.lakeF=(g,e,c)=>{   // a lake with fountains, placed from the middle of the infield
  const T=THREE,m=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshLambertMaterial({color:e.col||'#3f7a9c',emissive:'#08141c'}));m.scale.set(e.rx||120,e.rz||40,1);m.rotation.set(-Math.PI/2,0,c.ang);
  const x=c.cx+(e.dx||0)*c.P0.tx-(e.dn||0)*c.P0.nx,z=c.cz+(e.dx||0)*c.P0.tz-(e.dn||0)*c.P0.nz;m.position.set(x,.06,z);g.add(m);
  const fm=new T.MeshLambertMaterial({color:'#f4f8fa',transparent:true,opacity:.75});for(const [a,b] of e.fountains||[[-.4,0],[.3,.2]]){const f=new T.Mesh(new T.ConeGeometry(1.2,6,10,1,true),fm);f.position.set(x+a*(e.rx||120)*c.P0.tx+b*(e.rz||40)*c.P0.nx,3,z+a*(e.rx||120)*c.P0.tz+b*(e.rz||40)*c.P0.nz);g.add(f);}};
KIT_WX.hillside=(g,e,c)=>{   // a hill beyond the course with houses up its face
  const T=THREE,rr=mulberry(e.seed||7),[x,z]=au28At(c,e,500),R=e.r||500,H=e.h||70,Rz=R*.6,ang=c.ang,ca=Math.cos(ang),sa=Math.sin(ang);
  const hill=new T.Mesh(new T.SphereGeometry(1,28,12,0,Math.PI*2,0,Math.PI/2),new T.MeshLambertMaterial({color:e.col||'#8a8a5a'}));hill.scale.set(R,H,Rz);hill.position.set(x,0,z);hill.rotation.y=ang;g.add(hill);
  const n=e.n||140,wm=new T.InstancedMesh(new T.BoxGeometry(1,1,1),LM('#f4f1ea','#1c1c1a'),n),rm=new T.InstancedMesh(new T.BoxGeometry(1,1,1),LM(e.roof||'#b8603a'),n),o=new T.Object3D();
  for(let i=0;i<n;i++){let lx,lz,q;do{lx=rr()*2-1;lz=rr()*2-1;q=lx*lx+lz*lz;}while(q>.8);const y=H*Math.sqrt(1-q)-1.5,px=lx*R,pz=lz*Rz,wx=x+px*ca+pz*sa,wz=z-px*sa+pz*ca,w=9+rr()*10,h=5+rr()*4;
    o.rotation.set(0,ang+(rr()-.5)*.5,0);o.position.set(wx,y+h/2,wz);o.scale.set(w,h,w*.7);o.updateMatrix();wm.setMatrixAt(i,o.matrix);o.position.set(wx,y+h+.6,wz);o.scale.set(w*1.05,1.2,w*.75);o.updateMatrix();rm.setMatrixAt(i,o.matrix);}
  g.add(wm);g.add(rm);};

/* ---- Leopardstown: built like the Curragh's post, in purple: the board with its cut corners behind the post, wide boards either side, purple rail boards ---- */
function boardPost(g,o){
  const T=THREE,P=rail(POSTU),col=o.col,rm=new T.MeshStandardMaterial({color:col,roughness:.55}),sans='"Saira Condensed","Arial Narrow",Arial,sans-serif',name=o.name;
  const race=(RV&&RV.r&&RV.r.tr===o.track&&RV.r.nm)?RV.r.nm.toUpperCase():'';
  const dg=new T.Group();pAt(dg,P,0,-6.4,0);faceOut(dg,P);g.add(dg);
  const W=12,H=8.2,y0=1.1,cut=2.4,sh=new T.Shape();sh.moveTo(-W/2,0);sh.lineTo(W/2,0);sh.lineTo(W/2,H-cut);sh.lineTo(W/2-cut,H);sh.lineTo(-W/2+cut,H);sh.lineTo(-W/2,H-cut);sh.closePath();
  const ex=new T.ExtrudeGeometry(sh,{depth:.36,bevelEnabled:false});ex.translate(0,y0,-.18);const body=new T.Mesh(ex,rm);body.castShadow=true;dg.add(body);
  const fg=new T.ShapeGeometry(sh),uv=fg.attributes.uv,ps=fg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)+W/2)/W,ps.getY(i)/H);fg.translate(0,y0,0);
  const bt=faceTex(600,410,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';
    c.font=`700 ${race?70:84}px ${sans}`;c.fillText(name,w/2,h*(race?.42:.5),w*.84);if(race){c.fillRect(w*.2,h*.56,w*.6,4);c.font=`700 56px ${sans}`;c.fillText(race,w/2,h*.7,w*.8);}});
  twoFaced(dg,fg,new T.MeshStandardMaterial({map:bt,roughness:.6}),.185);
  const wb=faceTex(1024,150,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font=`700 88px ${sans}`;c.fillText(name,w/2,h/2+4,w*.88);});
  for(const al of [-19,19]){const b=new T.Group();pAt(b,P,al,-6.4,0);faceOut(b,P);g.add(b);const wm=new T.MeshStandardMaterial({map:wb,roughness:.6}),bm=new T.Mesh(new T.BoxGeometry(22,3.2,.3),[rm,rm,rm,rm,wm,wm]);bm.position.y=2.9;b.add(bm);
    for(const sx of [-1,1]){const l=new T.Mesh(new T.BoxGeometry(.3,1.3,.3),LM('#ffffff'));l.position.set(sx*9,.65,0);b.add(l);}}
  const brd=faceTex(1024,96,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font=`700 60px ${sans}`;c.fillText(name,w/2,h/2+3,w*.9);});
  const bm=new T.MeshBasicMaterial({map:brd});for(let du=-120;du<=120;du+=12){if(Math.abs(du)<5)continue;const Q=rail(POSTU+du),b=new T.Mesh(new T.PlaneGeometry(11.6,1.1),bm);pAt(b,Q,0,-.95,.58);faceOut(b,Q);g.add(b);}
  postOf(g,POSTS[o.track],-1.9,6.8,1.3);postOf(g,POSTS[o.track],TW+1.5,4.4,.85);return true;}
VENUE3D.Leopardstown.post=g=>boardPost(g,{track:'Leopardstown',name:'LEOPARDSTOWN',col:'#5b2a86'});
POSTS.Leopardstown={pole:'#ffffff',disc:['#5b2a86','#ffffff','#5b2a86'],rim:'#ffffff'};

/* ---- King Abdulaziz: the gold horseshoe and green lattice tower on the dirt's inside rail with the blue clock board beside it;
        on the turf course a white horseshoe and white tower between the turf and the dirt ---- */
function kaPost(g){
  const T=THREE,P=rail(POSTU),turf=TNAME==='King Abdulaziz (Turf)',off=turf?TW+1.6:-2.4;
  const sg=new T.Group();pAt(sg,P,0,off,0);faceOut(sg,P);g.add(sg);
  sg.add(hShoe({R:2.6,t:.5,y:2.7,d:.4,col:turf?'#f4f4f0':'#e8c05a',metal:turf?0:.15,rough:.45}));
  const tw=latTower(turf?'#f4f4f0':'#2f8a4a',5.6,.9);tw.position.set(0,0,-.3);sg.add(tw);
  if(!turf){
    const ct=faceTex(512,256,(c,w,h)=>{c.fillStyle='#1f3aa8';c.fillRect(0,0,w,h);c.strokeStyle='#e8eef6';c.lineWidth=6;c.strokeRect(10,10,w-20,h-20);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';
      c.font='700 46px "Saira Condensed",Arial,sans-serif';c.fillText('RIYADH',w/2,h*.24);c.font='700 120px "Saira Condensed",Arial,sans-serif';c.fillText('1:36.42',w/2,h*.64);});
    const cg=new T.Group();pAt(cg,P,12,-3.4,0);faceOut(cg,P);g.add(cg);const bl=LM('#1f3aa8'),cm=new T.MeshBasicMaterial({map:ct}),b=new T.Mesh(new T.BoxGeometry(8,4,.5),[bl,bl,bl,bl,cm,cm]);b.position.y=2.4;cg.add(b);
    const ck=new T.Group();pAt(ck,P,6.5,-3.2,0);faceOut(ck,P);g.add(ck);const pd=new T.Mesh(new T.BoxGeometry(1.4,1.2,1.2),LM('#1f3aa8'));pd.position.y=.6;ck.add(pd);const st=new T.Mesh(new T.CylinderGeometry(.1,.14,1.6,8),LM('#e8e8e4'));st.position.y=2;ck.add(st);
    const face=texCanvas(64,64,(c,w,h)=>{c.fillStyle='#f6f6f2';c.beginPath();c.arc(32,32,30,0,7);c.fill();c.strokeStyle='#222';c.lineWidth=3;c.beginPath();c.moveTo(32,32);c.lineTo(32,12);c.moveTo(32,32);c.lineTo(46,36);c.stroke();});
    const fc=new T.Mesh(new T.CircleGeometry(.7,24),new T.MeshBasicMaterial({map:face,side:T.DoubleSide}));fc.position.y=3.4;ck.add(fc);}
  if(turf)postOf(g,POSTS['King Abdulaziz'],-1.9,4.4,.85);else postOf(g,POSTS['King Abdulaziz'],TW+1.5,4.4,.85);return true;}
VENUE3D['King Abdulaziz'].post=kaPost;VENUE3D['King Abdulaziz (Turf)'].post=kaPost;

/* ---- Trentham: a big black ring standing over the line, the white square post inside it, white boards, a hedge, the screen ---- */
KIT_POST.ring=(g,pg,p,S,P)=>{
  const T=THREE;const rg=new T.Group();pAt(rg,P,0,-3.6,0);faceOut(rg,P);g.add(rg);rg.add(ringArch({R:5.4,t:1.25,d:.7,col:'#141414',y:4.7}));
  arcText30(rg,p.ringText||'TRENTHAM · WELLINGTON RACING CLUB',{r:4.78,yc:4.7,z:.38,size:.72,col:'#ffffff',from:3.5,to:-.36});
  for(const x of [-2.6,2.6]){const b=new T.Mesh(new T.BoxGeometry(2.6,2.2,.2),[LM('#f4f4f0'),LM('#f4f4f0'),LM('#f4f4f0'),LM('#f4f4f0'),new T.MeshBasicMaterial({map:boardTex30(256,216,'#f4f4f0','#1a1a1a',['TRENTHAM'])}),LM('#f4f4f0')]);b.position.set(x,3.6,-.5);rg.add(b);}
  const add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;pg.add(o);return o;};
  add(new T.BoxGeometry(.9,5.6,.9),LM('#f6f6f2','#202020'),0,2.8,0);add(new T.BoxGeometry(.5,.4,.3),LM('#5a3a8a'),0,5.4,.5);
  const lb=new T.Group();pAt(lb,P,-6,-2.6,0);faceOut(lb,P);g.add(lb);const lbm=new T.Mesh(new T.BoxGeometry(3,1.5,.2),[LM('#141414'),LM('#141414'),LM('#141414'),LM('#141414'),new T.MeshBasicMaterial({map:boardTex30(256,128,'#141414','#ffffff',['WELLINGTON',{t:'RACING CLUB',small:1}])}),LM('#141414')]);lbm.position.y=1.1;lb.add(lbm);
  const hm=LM('#3f6a32');for(const du of [-36,-24,-12,12,24,36]){const Q=rail(POSTU+du),h=new T.Mesh(new T.BoxGeometry(11.6,1.2,1.4),hm);pAt(h,Q,0,-2.2,.6);faceAlong(h,Q);g.add(h);}};

/* ---- Riccarton Park: the green framed board on the inside: club name along the top, two panels, the diamond with EST 1854,
        and the tall green centre post with its pointed top and the finish mirror ---- */
KIT_POST.ccframe=(g,pg,p,S,P)=>{
  const T=THREE,gr=LM('#1f5a3a'),wh=LM('#f4f4f0'),fg=new T.Group();pAt(fg,P,0,-3.2,0);faceOut(fg,P);g.add(fg);
  const bx=(w,h,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;fg.add(o);return o;};
  for(const sx of [-1,1]){bx(.6,4.4,.6,sx*8.2,2.2,0,gr);const c=new T.Mesh(new T.ConeGeometry(.5,.6,4),gr);c.position.set(sx*8.2,4.7,0);c.rotation.y=Math.PI/4;fg.add(c);}
  const top=new T.Mesh(new T.BoxGeometry(16.6,1.2,.35),[gr,gr,gr,gr,new T.MeshBasicMaterial({map:boardTex30(1024,80,'#f4f4f0','#1f5a3a',['RICCARTON PARK',{t:'CANTERBURY JOCKEY CLUB',small:1}])}),gr]);top.position.set(0,4.3,0);fg.add(top);
  const pnl=(x,bg,fgc,txt)=>{const m=new T.Mesh(new T.BoxGeometry(7.6,1.9,.25),[gr,gr,gr,gr,new T.MeshBasicMaterial({map:boardTex30(512,128,bg,fgc,[txt])}),gr]);m.position.set(x,2.65,0);fg.add(m);};
  pnl(-4.1,'#26306a','#ffffff','RICCARTON PARK');pnl(4.1,'#f4f4f0','#8a1f2a','CANTERBURY JOCKEY CLUB');
  bx(16,.22,.22,0,.9,.2,LM('#9aa0a6'));bx(.9,1.6,.9,0,.8,0,gr);
  // the tall centre post behind, its pointed top lettered with the track's name, the mirror in it
  bx(.7,7.6,.5,-1.05,3.8,-.6,gr);bx(.7,7.6,.5,1.05,3.8,-.6,gr);bx(1.6,3.2,.15,0,5.6,-.6,LM('#2a3a44','#0a1418'));
  const gs=new T.Shape();gs.moveTo(-1.4,0);gs.lineTo(1.4,0);gs.lineTo(1.4,.9);gs.lineTo(0,2);gs.lineTo(-1.4,.9);gs.closePath();const gm=new T.Mesh(new T.ShapeGeometry(gs),new T.MeshLambertMaterial({color:'#1f5a3a',side:T.DoubleSide}));gm.position.set(0,7.6,-.6);fg.add(gm);
  const nm=new T.Mesh(new T.PlaneGeometry(2.4,.5),new T.MeshBasicMaterial({map:boardTex30(256,52,'#1f5a3a','#ffffff',['RICCARTON PARK'])}));nm.position.set(0,8.1,-.5);fg.add(nm);
  // the diamond in front: white with a green edge, EST 1854
  const dm=new T.Mesh(new T.PlaneGeometry(2.6,2.6),new T.MeshBasicMaterial({map:texCanvas(128,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.translate(w/2,h/2);c.rotate(Math.PI/4);c.fillStyle='#1f5a3a';c.fillRect(-44,-44,88,88);c.fillStyle='#f4f4f0';c.fillRect(-38,-38,76,76);c.rotate(-Math.PI/4);c.fillStyle='#1f5a3a';c.font='700 20px "Saira Condensed",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('EST',0,-10);c.fillText('1854',0,12);}),transparent:true,side:T.DoubleSide}));dm.position.set(0,4.7,.3);fg.add(dm);};

/* ---- Gulfstream Park: the cream tote building across the course with its stepped top, the name, the big screen, flags on top ---- */
KIT_WX.gstote=(g,e)=>{
  const T=THREE,Q=rail(POSTU+(e.at||10)),dg=new T.Group();pAt(dg,Q,0,-(e.in||40),0);faceOut(dg,Q);g.add(dg);const cream=LM('#e8dcc0','#2a2618'),bx=(w,h,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;dg.add(o);return o;};
  bx(46,6,4,0,3,-2,cream);bx(30,13,4,0,6.5,-2.2,cream);bx(22,2.4,4.2,0,14.2,-2.2,cream);bx(14,1.6,4.2,0,16.2,-2.2,cream);
  const nm=new T.Mesh(new T.PlaneGeometry(18,1.8),new T.MeshBasicMaterial({map:boardTex30(512,52,'#e8dcc0','#2a2a28',['GULFSTREAM PARK'],'Georgia,"Times New Roman",serif')}));nm.position.set(0,14.2,.02);dg.add(nm);
  const scr=texCanvas(256,140,(c,w,h)=>{c.fillStyle='#4f8a3a';c.fillRect(0,0,w,h);c.fillStyle='#86a8c4';c.fillRect(0,0,w,h*.2);c.fillStyle='#3a2a1a';for(let i=0;i<5;i++){c.beginPath();c.ellipse(50+i*36,h*.6,14,7,0,0,7);c.fill();}});
  const s=new T.Mesh(new T.PlaneGeometry(18,9.6),new T.MeshBasicMaterial({map:scr}));s.position.set(0,7.6,.02);dg.add(s);
  for(const x of [-18,18]){const b=new T.Mesh(new T.PlaneGeometry(7,3.6),new T.MeshBasicMaterial({map:boardTex30(256,132,'#f4f4f0','#1c2a4e',['GULFSTREAM',{t:'PARK',small:1}])}));b.position.set(x,4.4,.02);dg.add(b);}
  const tt=texCanvas(512,48,(c,w,h)=>{c.fillStyle='#1f3a2a';c.fillRect(0,0,w,h);c.fillStyle='#e8f0e8';for(let x=10;x<w-10;x+=20)for(let y=8;y<h-10;y+=14)if((x+y)%3)c.fillRect(x,y,11,7);});
  const t=new T.Mesh(new T.PlaneGeometry(30,2.2),new T.MeshBasicMaterial({map:tt}));t.position.set(0,1.3,.04);dg.add(t);
  for(const [x,k,h] of [[-6,'us',10],[-2,'#f4f4f0',8],[2,'#3a2a6a',8],[6,'fl',10]]){const p=new T.Mesh(new T.CylinderGeometry(.08,.1,h,6),LM('#e8e8e4'));p.position.set(x,17+h/2,-2.2);dg.add(p);const f=new T.Mesh(new T.PlaneGeometry(2.6,1.7),new T.MeshLambertMaterial({map:flagTex(k),side:T.DoubleSide}));f.position.set(x+1.35,17+h-1,-2.2);dg.add(f);}};

/* ---- Keeneland: the cream post with its dark domed cap and finial, a smaller post beside it, the round hedge in the infield ---- */
KIT_POST.keeneland=(g,pg,p,S,P)=>{
  const T=THREE,cr=LM('#ece4cf','#202018'),dk=LM('#1f2a26'),add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);o.castShadow=true;pg.add(o);return o;};
  add(new T.BoxGeometry(.7,5.4,.7),cr,0,2.7);add(new T.BoxGeometry(.74,1.1,.74),dk,0,4.6);
  const md=new T.Mesh(new T.CircleGeometry(.24,20),new T.MeshBasicMaterial({map:texCanvas(32,32,(c,w,h)=>{c.fillStyle='#f4f0e4';c.beginPath();c.arc(16,16,15,0,7);c.fill();c.strokeStyle='#1f2a26';c.lineWidth=2;c.beginPath();c.arc(16,16,10,0,7);c.stroke();}),side:T.DoubleSide}));md.position.set(0,4.6,.38);pg.add(md);
  add(new T.BoxGeometry(.86,.2,.86),cr,0,5.5);const dome=add(new T.SphereGeometry(.46,16,10,0,Math.PI*2,0,Math.PI/2),dk,0,5.6);add(new T.ConeGeometry(.08,.9,8),dk,0,6.4);add(new T.SphereGeometry(.08,8,6),dk,0,6.9);
  add(new T.BoxGeometry(.5,3.8,.5),cr,1.8,1.9);add(new T.BoxGeometry(.56,.5,.56),dk,1.8,3.95);
  const hd=new T.Mesh(new T.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),LM('#3f6a2e'));hd.scale.set(7,4.6,4.4);pAt(hd,rail(POSTU-14),0,-16,0);g.add(hd);};

/* ---- Baden-Baden: the long cream stand with its red tiled roofs and colonnade, the old wing at the end, two square pavilions ---- */
KIT_EX.colonnade=(st,F,X,K,e,C)=>{const T=THREE,{box}=K,w=e.w,h=e.h||4,z0=e.z0,z1=e.z1,pm=kitM(e.posts||'#f4efe2'),n=Math.max(2,Math.round(w/5));
  for(let i=0;i<=n;i++)box(.4,h,.4,X(e.xp-w/2+i*w/n),h/2,F*(z1-.3),pm);kitRoof(st,F,X,K,{type:'shed',xp:e.xp,w,y:h+.3,z0,z1,col:e.col,mat:kitMat('tile',e.col,'rgba(0,0,0,.25)',w/8,3),trim:e.trim||'#f4efe2'},C);};

/* ---- Chantilly: the dark green horseshoe arch on the inside with the slim white pole in it ---- */
KIT_POST.fgarch=(g,pg,p,S,P)=>{
  const T=THREE,ag=new T.Group();pAt(ag,P,0,-3,0);faceOut(ag,P);g.add(ag);ag.add(hShoe({R:2.8,t:.62,y:3.1,d:.45,col:'#1f4a3a'}));
  arcText30(ag,p.text||'CHANTILLY',{r:2.49,yc:3.1,z:.26,size:.5,col:'#ffffff',from:2.45,to:.69});
  const add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;pg.add(o);return o;};
  add(new T.CylinderGeometry(.07,.09,5.4,8),LM('#f6f6f2'),0,2.7,0);add(new T.BoxGeometry(.6,1.1,.5),LM('#2f5a46'),0,.55,-.5);
  const hm=LM('#3f5a32');for(const du of [-36,-24,-12,0,12,24,36]){const Q=rail(POSTU+du),h=new T.Mesh(new T.BoxGeometry(11.6,1.8,1.6),hm);pAt(h,Q,0,-9,.9);faceAlong(h,Q);g.add(h);}};
/* ---- Saint-Cloud: a tall thin white pole on a green base, the big dark screen beside it, the teal SAINT-CLOUD board ---- */
KIT_POST.sctall=(g,pg,p,S,P)=>{
  const T=THREE,add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;pg.add(o);return o;};
  add(new T.BoxGeometry(.9,1.8,.9),LM('#1f5a4a'),0,.9,0);add(new T.CylinderGeometry(.06,.09,7.4,8),LM('#f6f6f2'),0,5.5,0);
  const sg=new T.Group();pAt(sg,P,-8,-5.4,0);faceOut(sg,P);g.add(sg);const sb=new T.Mesh(new T.BoxGeometry(11,4.6,.4),LM('#1a1d20','#050608'));sb.position.y=4.2;sg.add(sb);for(const x of [-3.6,3.6]){const l=new T.Mesh(new T.BoxGeometry(.3,2,.3),LM('#2a2e32'));l.position.set(x,1,0);sg.add(l);}
  const tg=new T.Group();pAt(tg,P,10,-4.6,0);faceOut(tg,P);g.add(tg);const tl=LM('#1f6a6a'),tb=new T.Mesh(new T.BoxGeometry(14,2.4,.25),[tl,tl,tl,tl,new T.MeshBasicMaterial({map:boardTex30(1024,176,'#1f6a6a','#ffffff',['SAINT-CLOUD'])}),tl]);tb.position.y=2.2;tg.add(tb);for(const x of [-5,5]){const l=new T.Mesh(new T.BoxGeometry(.2,1.2,.2),tl);l.position.set(x,.6,0);tg.add(l);}};
KIT_WX.hillhouse=(g,e,c)=>{   // a white pavilion with brown roofs and a glazed lantern, up on a wooded slope
  const T=THREE,[x,z]=au28At(c,e,200),G0=new T.Group();G0.position.set(x,e.y||24,z);G0.rotation.y=c.ang;g.add(G0);const w=LM('#f2efe6','#202020'),r=LM('#7a4a34'),gl=LM('#3a4a54','#0a1014');
  const hill=new T.Mesh(new T.SphereGeometry(1,20,10,0,Math.PI*2,0,Math.PI/2),LM('#5a6a34'));hill.scale.set(160,e.y||24,90);hill.position.set(0,-(e.y||24),0);G0.add(hill);
  const bx=(W,H,D,px,py,pz,m)=>{const o=new T.Mesh(new T.BoxGeometry(W,H,D),m);o.position.set(px,py,pz);G0.add(o);return o;};
  bx(30,6,16,0,3,0,w);const rf=pyramid(17,5,r);rf.scale.set(1.9,1,1);rf.position.set(0,8.5,0);G0.add(rf);bx(10,6,10,0,11,0,w);for(let i=0;i<3;i++)bx(2.2,3,.2,-3+i*3,11,5.1,gl);const lr=pyramid(7.6,4,r);lr.position.set(0,16,0);G0.add(lr);};

/* ---- shared: a board on two legs, facing the stands ---- */
function standBoard(g,P,along,across,w,h,bg,fg,lines,y,font){const T=THREE,b=new T.Group();pAt(b,P,along,across,0);faceOut(b,P);g.add(b);const bm=LM(bg),fm=new T.MeshBasicMaterial({map:boardTex30(512,Math.max(32,Math.round(512*h/w)),bg,fg,lines,font)}),m=new T.Mesh(new T.BoxGeometry(w,h,.25),[bm,bm,bm,bm,fm,fm]);m.position.y=(y||1)+h/2;m.castShadow=true;b.add(m);
  for(const sx of [-1,1]){const l=new T.Mesh(new T.BoxGeometry(.16,y||1,.16),bm);l.position.set(sx*w*.38,(y||1)/2,0);b.add(l);}return b;}
function legBetween(par,a,b,r,m){const T=THREE,d=new T.Vector3().subVectors(b,a),L=d.length(),c=new T.Mesh(new T.CylinderGeometry(r,r,L,6),m);c.position.copy(a).addScaledVector(d,.5);c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());par.add(c);return c;}
function auFlagTex(){return texCanvas(96,48,(c,w,h)=>{c.fillStyle='#00247d';c.fillRect(0,0,w,h);const cw=w/2,ch=h/2;c.strokeStyle='#ffffff';c.lineWidth=5;c.beginPath();c.moveTo(0,0);c.lineTo(cw,ch);c.moveTo(cw,0);c.lineTo(0,ch);c.stroke();c.strokeStyle='#cf142b';c.lineWidth=2;c.stroke();
  c.fillStyle='#ffffff';c.fillRect(cw/2-4,0,8,ch);c.fillRect(0,ch/2-4,cw,8);c.fillStyle='#cf142b';c.fillRect(cw/2-2,0,4,ch);c.fillRect(0,ch/2-2,cw,4);c.fillStyle='#ffffff';for(const [x,y,r] of [[24,36,4],[70,10,2.5],[60,24,2.5],[80,22,2.5],[72,38,2.5],[76,30,1.5]]){c.beginPath();c.arc(x,y,r,0,7);c.fill();}});}

/* ---- York: the red disc post; across the course the judge's tower with its screens, slate roof and clock lantern ---- */
KIT_POST.yorktower=(g,pg,p,S,P)=>{
  const T=THREE,add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);o.castShadow=true;pg.add(o);return o;};
  add(new T.BoxGeometry(.2,4.4,.2),LM('#f4f4f0'),0,2.2);
  const dt=texCanvas(64,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#ffffff';c.beginPath();c.arc(32,32,31,0,7);c.fill();c.fillStyle='#d0202a';c.beginPath();c.arc(32,32,27,0,7);c.fill();c.fillStyle='#ffffff';c.beginPath();c.arc(32,32,13,0,7);c.fill();});
  const d=new T.Mesh(new T.CircleGeometry(.62,28),new T.MeshBasicMaterial({map:dt,transparent:true,side:T.DoubleSide}));d.position.set(0,4.8,0);pg.add(d);
  const tg=new T.Group();pAt(tg,P,p.towerAt??10,-(p.towerIn??18),0);faceOut(tg,P);g.add(tg);const wh=LM('#f2f0ea','#222222'),sl=LM('#4a4e54');
  const bx=(w,h,dd,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,dd),m);o.position.set(x,y,z);o.castShadow=true;tg.add(o);return o;};
  bx(13,8,13,0,4,0,wh);bx(13.4,.5,13.4,0,8.2,0,wh);bx(13.2,1,13.2,0,.5,0,LM('#3a3e42'));
  const scr=texCanvas(128,128,(c,w,h)=>{c.fillStyle='#2f7a3a';c.fillRect(0,0,w,h);c.fillStyle='#4f9a3a';c.fillRect(8,8,w-16,h-16);c.fillStyle='#86a8c4';c.fillRect(8,8,w-16,(h-16)*.3);c.fillStyle='#3a2a1a';for(let i=0;i<4;i++){c.beginPath();c.ellipse(26+i*26,h*.62,9,5,0,0,7);c.fill();}});
  for(const x of [-3.2,3.2]){const sc=new T.Mesh(new T.PlaneGeometry(6,6),new T.MeshBasicMaterial({map:scr}));sc.position.set(x,4.8,6.56);tg.add(sc);}
  const rf=pyramid(10.2,5,sl);rf.position.set(0,10.9,0);tg.add(rf);bx(3.4,3.4,3.4,0,14.6,0,wh);
  const cf=texCanvas(64,64,(c,w,h)=>{c.fillStyle='#f6f4ee';c.beginPath();c.arc(32,32,30,0,7);c.fill();c.strokeStyle='#1a1a1a';c.lineWidth=3;c.beginPath();c.arc(32,32,28,0,7);c.stroke();c.beginPath();c.moveTo(32,32);c.lineTo(32,12);c.moveTo(32,32);c.lineTo(46,38);c.stroke();});
  for(let k=0;k<4;k++){const a=k*Math.PI/2,f=new T.Mesh(new T.CircleGeometry(1.25,24),new T.MeshBasicMaterial({map:cf}));f.position.set(Math.sin(a)*1.72,14.8,Math.cos(a)*1.72);f.rotation.y=a;tg.add(f);}
  const dm=new T.Mesh(new T.SphereGeometry(1.75,16,10,0,Math.PI*2,0,Math.PI/2),LM('#2a2e32'));dm.position.set(0,16.3,0);tg.add(dm);bx(.12,1.8,.12,0,18.8,0,LM('#2a2e32'));};

/* ---- Doncaster: a slim white pole in front of a navy board, a white board along the rail ---- */
KIT_POST.donc=(g,pg,p,S,P)=>{const T=THREE,m=LM('#f6f6f2'),add=(geo,x,y)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,0);o.castShadow=true;pg.add(o);};
  add(new T.BoxGeometry(.12,5.4,.12),0,2.7);add(new T.BoxGeometry(.9,.08,.08),.45,1.3);add(new T.BoxGeometry(.08,1,.08),.9,.8);
  standBoard(g,P,-2,-7,6.4,4.6,'#1c2a5a','#ffffff',['doncaster'],1.4);standBoard(g,P,-18,-10,15,1.7,'#f4f4f0','#1c2a5a',['DONCASTER'],1);};

/* ---- Epsom: the navy arch with its gold edges and the gold winged horse on top, flowers on its pillars ---- */
KIT_POST.epsomarch=(g,pg,p,S,P)=>{
  const T=THREE,nv=LM('#1c2a5a'),gd=new T.MeshStandardMaterial({color:'#d0a84a',metalness:.4,roughness:.4}),serif='Georgia,"Times New Roman",serif';
  const add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);o.castShadow=true;pg.add(o);return o;};add(new T.BoxGeometry(.2,4.6,.2),LM('#f4f4f0'),0,2.3);
  const race=(RV&&RV.r&&RV.r.tr==='Epsom'&&RV.r.nm)?RV.r.nm.toUpperCase():'EPSOM DOWNS',ag=new T.Group();pAt(ag,P,-6,-3,0);faceOut(ag,P);g.add(ag);
  const bx=(w,h,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;ag.add(o);return o;};
  const fl=new T.MeshLambertMaterial({map:flowerTex('#3a5a2a',['#f06a9a','#e83a6a','#f6a8c8','#ffffff'],23)});
  for(const sx of [-1,1]){bx(2.1,5.9,.5,sx*3.3,2.95,-.1,gd);const pm=new T.Mesh(new T.BoxGeometry(1.8,5.6,.6),[nv,nv,nv,nv,new T.MeshBasicMaterial({map:boardTex30(128,400,'#1c2a5a','#d8b45a',['THE','EPSOM','DOWNS'],serif)}),nv]);pm.position.set(sx*3.3,2.95,0);ag.add(pm);
    for(const y of [1.4,4.1])bx(1.9,.5,.7,sx*3.3,y,.6,fl);}
  const hs=new T.Shape();hs.moveTo(-4.4,4.6);hs.lineTo(4.4,4.6);hs.lineTo(4.4,6.2);hs.quadraticCurveTo(0,8.4,-4.4,6.2);hs.closePath();
  const hg=new T.ExtrudeGeometry(hs,{depth:.5,bevelEnabled:false});hg.translate(0,0,-.25);ag.add(new T.Mesh(hg,nv));const gg=new T.ExtrudeGeometry(hs,{depth:.3,bevelEnabled:false});const gm=new T.Mesh(gg,gd);gm.scale.set(1.05,1.03,1);gm.position.set(0,-.12,-.42);ag.add(gm);
  const ht=new T.Mesh(new T.PlaneGeometry(7,1.6),new T.MeshBasicMaterial({map:boardTex30(512,116,'#1c2a5a','#d8b45a',[race],serif)}));ht.position.set(0,5.7,.27);ag.add(ht);
  const pg2=new T.Mesh(new T.PlaneGeometry(2.8,2.2),new T.MeshStandardMaterial({map:redHorseTex('#d0a84a',true,true),transparent:true,alphaTest:.3,side:T.DoubleSide,metalness:.3,roughness:.4}));pg2.position.set(0,8.6,0);ag.add(pg2);};

/* ---- Newbury: the blue arch over the post, NEWBURY round it, two small white frames ---- */
KIT_POST.newbury=(g,pg,p,S,P)=>{
  const T=THREE,ag=new T.Group();pAt(ag,P,0,-2.8,0);faceOut(ag,P);g.add(ag);ag.add(hShoe({R:3.3,t:.95,a:0,y:3,d:.4,col:'#1f4aa8'}));
  arcText30(ag,'NEWBURY · NEWBURY',{r:2.82,yc:3,z:.23,size:.62,col:'#ffffff',from:3.0,to:.14});
  const wm=LM('#f6f6f2'),add=(geo,x,y,z,par)=>{const o=new T.Mesh(geo,wm);o.position.set(x,y,z);(par||pg).add(o);};add(new T.BoxGeometry(.12,5.4,.12),0,2.7,0);
  for(const sx of [-1,1]){add(new T.BoxGeometry(.08,1.4,.08),sx*1.2,.7,.4,ag);add(new T.BoxGeometry(.08,1.4,.08),sx*2.6,.7,.4,ag);add(new T.BoxGeometry(1.5,.08,.08),sx*1.9,1.4,.4,ag);add(new T.BoxGeometry(1.5,.08,.08),sx*1.9,.8,.4,ag);}};

/* ---- Kembla Grange: the white stepped monument lettered KEMBLA GRANGE, a yellow marker at its foot ---- */
KIT_POST.kembla=(g,pg,p,S,P)=>{
  const T=THREE,mg=new T.Group();pAt(mg,P,0,-2.8,0);faceOut(mg,P);g.add(mg);const sh=new T.Shape();sh.moveTo(-1.9,0);sh.lineTo(1.9,0);sh.lineTo(1.9,1.6);sh.lineTo(1.3,2.1);sh.lineTo(1.3,5.8);sh.lineTo(-1.3,5.8);sh.lineTo(-1.3,2.1);sh.lineTo(-1.9,1.6);sh.closePath();
  const geo=new T.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false});geo.translate(0,0,-.5);const m=new T.Mesh(geo,LM('#f6f6f2','#2a2a28'));m.castShadow=true;mg.add(m);
  legText(mg,'KEMBLA',-.62,3.9,.52,3.2,'#2a3a5a');legText(mg,'GRANGE',.62,3.9,.52,3.2,'#2a3a5a');const sl=new T.Mesh(new T.BoxGeometry(.18,3.6,.05),LM('#3a4048'));sl.position.set(0,3.9,.52);mg.add(sl);
  const y=new T.Mesh(new T.BoxGeometry(.22,1.6,.22),LM('#f2c230'));y.position.set(0,.8,.9);mg.add(y);
  standBoard(g,P,16,-8,18,2.6,'#ffffff','#1f3f7a',['KEMBLA GRANGE'],1);};

/* ---- Canberra: the white colonnade across the course with the four-legged flag mast and the flag above it ---- */
KIT_POST.canberra=(g,pg,p,S,P)=>{
  const T=THREE;const add=(geo,m,x,y)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,0);o.castShadow=true;pg.add(o);};add(new T.BoxGeometry(.14,5.2,.14),LM('#f6f6f2'),0,2.6);
  const cg=new T.Group();pAt(cg,P,p.colAt??14,-(p.colIn??14),0);faceOut(cg,P);g.add(cg);const wh=LM('#f2f2ee','#2a2a28'),dk=LM('#5a6a64','#0a1210');
  const bx=(w,h,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;cg.add(o);return o;};
  bx(46,8,5,-2,4,-3.4,dk);bx(48,1.2,9,-2,8.6,-1,wh);for(let x=-24;x<=20;x+=3.4)bx(1.3,8,1.3,x,4,1.6,wh);
  const sg=bx(9,9.4,7,25,4.7,-.4,wh);const nm=new T.Mesh(new T.PlaneGeometry(7,1.1),new T.MeshBasicMaterial({map:boardTex30(256,40,'#f2f2ee','#2a2a2a',['CANBERRA'])}));nm.position.set(25,7.9,3.12);cg.add(nm);bx(3,9.4,7,31,4.7,-.4,LM('#7ac84a'));
  const st=LM('#c8ccd0'),top=new T.Vector3(-10,30,-1);for(const [x,z] of [[-18,-4],[-2,-4],[-18,3],[-2,3]])legBetween(cg,new T.Vector3(x,9.2,z),top,.22,st);
  bx(.16,8,.16,-10,34,-1,st);const fl=new T.Mesh(new T.PlaneGeometry(3.6,1.8),new T.MeshLambertMaterial({map:auFlagTex(),side:T.DoubleSide}));fl.position.set(-8.1,36.8,-1);cg.add(fl);};

/* ---- Newcastle: navy boards either side, two green posts, the white camera tower behind, a brick planter on the rail ---- */
KIT_POST.newcastle=(g,pg,p,S,P)=>{
  const T=THREE,gr=LM('#1f5a3a'),add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);o.castShadow=true;pg.add(o);};
  add(new T.BoxGeometry(.3,6,.3),gr,-.6,3);add(new T.BoxGeometry(.3,6,.3),gr,.6,3);add(new T.BoxGeometry(1.5,.3,.3),gr,0,5.9);add(new T.BoxGeometry(1.2,2.2,1.2),gr,1.6,1.1,-.8);
  const tw=latTower('#f4f4f0',9,1.1);pAt(tw,P,1,-5.5,0);faceOut(tw,P);g.add(tw);
  for(const al of [-9,9])standBoard(g,P,al,-4.2,12,4,'#1c2a4a','#ffffff',[{t:'NEWCASTLE RACECOURSE',small:1},'NEWCASTLE',{t:'EST 1907',small:1}],1.3);
  const pl=LM('#9a4a32'),sb=LM('#3f6a2e');for(const du of [-20,-6,6,20]){const Q=rail(POSTU+du),b=new T.Mesh(new T.BoxGeometry(12,.5,1.3),pl);pAt(b,Q,0,-2,.25);faceAlong(b,Q);g.add(b);for(let k=-5;k<=5;k+=1.6){const Q2=rail(POSTU+du+k),s2=new T.Mesh(new T.SphereGeometry(.4,8,6),sb);pAt(s2,Q2,0,-2,.75);g.add(s2);}}};

/* ---- Scone: two navy house-shaped boards edged in light blue, SCONE RACE CLUB up the gables, EST 1867, a light blue post between ---- */
function sconeBoard(){const T=THREE,W=6,Hw=3.4,Hp=6.4,sh=new T.Shape();sh.moveTo(-W/2,0);sh.lineTo(W/2,0);sh.lineTo(W/2,Hw);sh.lineTo(0,Hp);sh.lineTo(-W/2,Hw);sh.closePath();
  const g=new T.Group(),edge=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.4,bevelEnabled:false}),LM('#7ac0e0'));edge.position.z=-.25;edge.scale.set(1.08,1.06,1);edge.position.y=-.15;g.add(edge);
  const fg=new T.ShapeGeometry(sh),uv=fg.attributes.uv,ps=fg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)+W/2)/W,ps.getY(i)/Hp);
  const tx=texCanvas(512,544,(c,w,h)=>{c.fillStyle='#1f2a6a';c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font='700 44px Georgia,"Times New Roman",serif';
    const ang=Math.atan2((Hp-Hw)/Hp*h,w/2);for(const sx of [-1,1]){c.save();c.translate(w/2+sx*w/4,h*(1-(Hw+(Hp-Hw)/2)/Hp)+30);c.rotate(sx*ang);c.fillText('SCONE RACE CLUB',0,0,w*.5);c.restore();}
    c.font='700 40px Georgia,"Times New Roman",serif';c.fillText('EST 1867',w/2,h*.86);c.strokeStyle='#ffffff';c.lineWidth=4;c.strokeRect(w*.25,h*.5,w*.5,h*.22);c.font='700 46px Georgia,serif';c.fillText('SCONE',w/2,h*.61);});
  const f=new T.Mesh(fg,new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}));f.position.z=.17;g.add(f);const bs=new T.Mesh(new T.BoxGeometry(6.6,1.1,1),LM('#7ac0e0'));bs.position.y=-.55;g.add(bs);g.position.y=1.1;return g;}
KIT_POST.scone=(g,pg,p,S,P)=>{const T=THREE,o=new T.Mesh(new T.BoxGeometry(.8,7,.8),LM('#7ac0e0'));o.position.y=3.5;o.castShadow=true;pg.add(o);
  for(const al of [-3.8,3.8]){const b=new T.Group();pAt(b,P,al,-2.6,0);faceOut(b,P);g.add(b);b.add(sconeBoard());}};

/* ---- the country tracks: a horseshoe over the line in each track's colour, its name round the top, the white judge's post under it ---- */
KIT_POST.shoe=(g,pg,p,S,P)=>{
  const T=THREE,col=p.col||'#c8202f',fg=p.fg||'#ffffff',add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);o.castShadow=true;pg.add(o);};
  add(new T.BoxGeometry(.9,4.8,.9),LM('#f4f4f0','#1a1a1a'),0,2.4);add(new T.BoxGeometry(.5,1.4,.08),LM('#2a3238'),0,3.6,.47);add(new T.BoxGeometry(1.1,.3,1.1),LM('#e0e0dc'),0,4.95);
  const sg=new T.Group();pAt(sg,P,0,-3.2,0);faceOut(sg,P);g.add(sg);const a=.5,R=3.3,t=1.15,yc=R*Math.sin(a)+.35,sh=hShoe({R,t,a,y:yc,d:.4,col});sh.position.y=2.8;sg.add(sh);
  for(const sx of [-1,1]){const l=new T.Mesh(new T.BoxGeometry(.24,2.9,.24),LM('#2a3238'));l.position.set(sx*(R-t/2)*Math.cos(a),1.45,-.3);sg.add(l);}
  arcText30(sg,(p.text||S.short||TNAME).toUpperCase(),{r:R-t/2,yc:2.8+yc,z:.22,size:.72,col:fg,from:Math.PI+a-.32,to:-a+.32});};
/* ---- NSW country (Goulburn's style): the striped cream A-frame with the framed mirror box at its peak, long boards with the name
        in gold, cream pillars with caps, pink flowers along the rail ---- */
function shapeFace(sh,W,H,x0,tex){const T=THREE,fg=new T.ShapeGeometry(sh),uv=fg.attributes.uv,ps=fg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)-x0)/W,ps.getY(i)/H);return new T.Mesh(fg,new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}));}
KIT_POST.nswc=(g,pg,p,S,P)=>{
  const T=THREE,col=p.col,name=(S.short||TNAME).toUpperCase(),serif='Georgia,"Times New Roman",serif',ag=new T.Group();pAt(ag,P,-2,-6,0);faceOut(ag,P);g.add(ag);
  const tri=new T.Shape();tri.moveTo(-8,0);tri.lineTo(8,0);tri.lineTo(0,7.4);tri.closePath();const st=texCanvas(256,64,(c,w,h)=>{c.fillStyle='#e8dcb8';c.fillRect(0,0,w,h);c.fillStyle='#d2c49a';for(let x=0;x<w;x+=10)c.fillRect(x,0,4,h);});st.wrapS=st.wrapT=T.RepeatWrapping;st.repeat.set(.1,.1);
  const tg=new T.ExtrudeGeometry(tri,{depth:3,bevelEnabled:false});tg.translate(0,0,-3);ag.add(new T.Mesh(tg,new T.MeshLambertMaterial({map:st})));
  const bx=(par,w,h,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;par.add(o);return o;};
  bx(ag,2.2,5.4,.6,0,5.3,.2,LM(col));bx(ag,1.5,4.2,.1,0,5.3,.55,LM('#c8d4dc','#1a2228'));
  const cream=LM('#e8dcb8','#2a2618'),cap=LM(col),gold='#e0bc5a';
  for(const sx of [-1,1]){const b=new T.Group();pAt(b,P,sx*8.3,-3,0);faceOut(b,P);g.add(b);const bm=LM(col),fm=new T.MeshBasicMaterial({map:boardTex30(1024,104,col,gold,[name],serif)}),m=new T.Mesh(new T.BoxGeometry(12.4,1.3,.3),[bm,bm,bm,bm,fm,fm]);m.position.y=1.1;b.add(m);
    for(const x of [-6.6,6.6]){bx(b,.9,2.4,.9,x,1.2,0,cream);bx(b,1.1,.3,1.1,x,2.55,0,cap);}}
  const fl=new T.MeshLambertMaterial({map:flowerTex('#3a5a2a',['#e8508a','#f07aa8','#d83a7a','#ffffff'],29)});fl.map.wrapS=T.RepeatWrapping;fl.map.repeat.set(4,1);
  for(const du of [-15,-5,5,15]){const Q=rail(POSTU+du),f=new T.Mesh(new T.BoxGeometry(9.6,.45,1.1),fl);pAt(f,Q,0,-2.1,.22);faceAlong(f,Q);g.add(f);}
  const o=new T.Mesh(new T.BoxGeometry(.16,4.6,.16),LM('#f6f6f2'));o.position.y=2.3;pg.add(o);};
/* ---- SA (Gawler's style): a wide board with a gabled top in the track's colour, the name along it, a grey pole with a small horseshoe on top ---- */
KIT_POST.sa=(g,pg,p,S,P)=>{
  const T=THREE,col=p.col,name=S.short||TNAME,bg=new T.Group();pAt(bg,P,0,-3,0);faceOut(bg,P);g.add(bg);
  const sh=new T.Shape();sh.moveTo(-7.4,0);sh.lineTo(7.4,0);sh.lineTo(7.4,1.6);sh.lineTo(6.6,2.2);sh.lineTo(0,2.7);sh.lineTo(-6.6,2.2);sh.lineTo(-7.4,1.6);sh.closePath();
  const body=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false}),LM(col));body.position.set(0,.9,-.32);bg.add(body);
  const tx=texCanvas(1024,192,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.strokeStyle='#ffffff';c.lineWidth=5;c.beginPath();c.moveTo(0,h*(1-1.6/2.7));c.lineTo(w*.055,h*(1-2.2/2.7));c.lineTo(w/2,4);c.lineTo(w*.945,h*(1-2.2/2.7));c.lineTo(w,h*(1-1.6/2.7));c.stroke();
    c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font='italic 700 62px Georgia,"Times New Roman",serif';for(let i=0;i<4;i++)c.fillText(name,w*(i+.5)/4+(i<2?-14:14),h*.66,w*.22);});
  const f=shapeFace(sh,14.8,2.7,-7.4,tx);f.position.set(0,.9,.0);bg.add(f);for(const x of [-5,5]){const l=new T.Mesh(new T.BoxGeometry(.2,.9,.2),LM(col));l.position.set(x,.45,-.2);bg.add(l);}
  const pl=new T.Mesh(new T.BoxGeometry(.38,6.2,.38),LM('#b8bcc0'));pl.position.set(0,3.1,.3);pl.castShadow=true;bg.add(pl);
  const hs=hShoe({R:.95,t:.3,a:.35,y:.9,d:.12,col:'#1f2a7a'});hs.position.set(0,6.1,.3);bg.add(hs);const wr=hShoe({R:1.02,t:.07,a:.35,y:.9,d:.1,col:'#ffffff'});wr.position.set(0,6.1,.28);bg.add(wr);
  arcText30(bg,name.toUpperCase(),{r:.8,yc:7,z:.38,size:.22,col:'#ffffff',from:3.3,to:-.16});};
/* ---- WA (Pinjarra's style): the big dark board with cut top corners, the name in gold, panels in the track's colour, the mirror box, a flower mural ---- */
KIT_POST.wa=(g,pg,p,S,P)=>{
  const T=THREE,col=p.col,name=(S.short||TNAME).toUpperCase(),bg=new T.Group();pAt(bg,P,0,-4.6,0);faceOut(bg,P);g.add(bg);
  const sh=new T.Shape();sh.moveTo(-10,0);sh.lineTo(10,0);sh.lineTo(10,5);sh.lineTo(8,7);sh.lineTo(-8,7);sh.lineTo(-10,5);sh.closePath();
  const body=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.4,bevelEnabled:false}),LM('#1c1e20'));body.position.set(0,.4,-.42);body.castShadow=true;bg.add(body);
  const tx=texCanvas(1024,358,(c,w,h)=>{const X=x=>(x+10)/20*w,Y=y=>h-y/7*h;c.fillStyle='#1c1e20';c.fillRect(0,0,w,h);c.strokeStyle='#d8b45a';c.lineWidth=5;c.beginPath();c.moveTo(X(-9.7),Y(.3));c.lineTo(X(-9.7),Y(4.9));c.lineTo(X(-7.9),Y(6.7));c.lineTo(X(7.9),Y(6.7));c.lineTo(X(9.7),Y(4.9));c.lineTo(X(9.7),Y(.3));c.stroke();
    c.fillStyle='#d8b45a';c.textAlign='center';c.textBaseline='middle';c.font='600 46px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.fillText(name.split('').join(String.fromCharCode(8202)),w/2,Y(6.05),w*.6);
    for(const sx of [-1,1]){const x0=X(sx*6.6)-w*.11,y0=Y(4.2);c.fillStyle=col;c.fillRect(x0,y0,w*.22,h*.2);c.strokeStyle='#ffffff';c.lineWidth=3;c.strokeRect(x0+6,y0+6,w*.22-12,h*.2-12);c.fillStyle='#ffffff';c.font='700 34px "Saira Condensed",Arial,sans-serif';c.fillText(name,x0+w*.11,y0+h*.1,w*.2);}});
  const f=shapeFace(sh,20,7,-10,tx);f.position.set(0,.4,.0);bg.add(f);
  const mb=new T.Mesh(new T.BoxGeometry(1.3,4.2,.5),LM('#2a2e32'));mb.position.set(0,3.2,.2);bg.add(mb);const gl=new T.Mesh(new T.PlaneGeometry(.9,3.7),LM('#c8d4dc','#1a2228'));gl.position.set(0,3.2,.46);bg.add(gl);
  const ft=flowerTex('#f2ead8',['#e84a6a','#f6a040','#f6d23a','#6ab04a','#e86ab0','#d82a3a','#ffffff'],31);ft.wrapS=T.RepeatWrapping;ft.repeat.set(6,1);
  for(const du of [-14,-4.6,4.6,14]){const Q=rail(POSTU+du),m=new T.Mesh(new T.BoxGeometry(9.2,1.2,.3),new T.MeshLambertMaterial({map:ft}));pAt(m,Q,0,-2.3,.6);faceOut(m,Q);g.add(m);}
  const o=new T.Mesh(new T.BoxGeometry(.16,4.6,.16),LM('#f6f6f2'));o.position.y=2.3;pg.add(o);};
/* ---- Queensland (Rockhampton's style): a round-topped arch in the track's colour, the name over the top and down the legs, a slim pole, a stone-edged flower bed ---- */
KIT_POST.qld=(g,pg,p,S,P)=>{
  const T=THREE,col=p.col,name=S.short||TNAME,ag=new T.Group();pAt(ag,P,0,-3.2,0);faceOut(ag,P);g.add(ag);ag.add(hShoe({R:3.6,t:1.05,a:0,y:3.4,d:.45,col}));
  arcText30(ag,name.toUpperCase(),{r:3.07,yc:3.4,z:.24,size:.56,col:'#ffffff',from:2.45,to:.69});
  for(const sx of [-1,1])legText(ag,name.toLowerCase(),sx*3.07,1.75,.24,Math.min(3.2,name.length*.3),'#ffffff');
  const add=(geo,m,x,y)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,0);o.castShadow=true;pg.add(o);};add(new T.BoxGeometry(.16,5.6,.16),LM('#f6f6f2'),0,2.8);add(new T.BoxGeometry(.4,1.4,.3),LM('#c8d4dc'),0,4.4);
  const fl=new T.MeshLambertMaterial({map:flowerTex('#3a5a2a',['#e8508a','#f6d23a','#ffffff','#d83a3a','#f6a040'],37)}),stn=LM('#d2c4a6');
  for(const du of [-9,-4,4,9]){const Q=rail(POSTU+du),w=new T.Mesh(new T.BoxGeometry(4.6,.5,1.6),stn);pAt(w,Q,0,-1.9,.25);faceAlong(w,Q);g.add(w);const f=new T.Mesh(new T.BoxGeometry(4.2,.12,1.2),fl);pAt(f,Q,0,-1.9,.56);faceAlong(f,Q);g.add(f);}};
const AU_STYLE={
  shoe:['Kilmore','Seymour','Warrnambool','Echuca','Sale','Stawell','Longford','King Island'],
  nswc:['Grafton','Wagga Wagga','Goulburn','Tamworth','Dubbo','Albury','Mudgee','Taree','Bathurst','Muswellbrook'],
  sa:['Murray Bridge','Gawler','Balaklava','Port Lincoln','Mount Gambier','Strathalbyn','Oakbank','Bordertown','Naracoorte','Penola'],
  wa:['Pinjarra'],
  qld:['Sunshine Coast','Ipswich','Toowoomba','Rockhampton','Townsville','Mackay','Gatton','Cairns']};
for(const [ty,list] of Object.entries(AU_STYLE))for(const nm of list){const S=KIT_AU1[nm]||KIT_AU2[nm];if(!S)continue;const light=c=>/^#[ef]/i.test(c||'');const col=light(S.rail.bg)?((S.post.disc||[])[0]||'#c8202f'):S.rail.bg;
  kitVenue(nm,{noPines:true,...S,post:{...S.post,type:ty,col,fg:light(S.rail.bg)?'#ffffff':S.rail.fg}});}

/* ---- Bunbury: the long black-framed board on the inside, two panels in the track's colour and two white ones, the tall black post above it ---- */
KIT_POST.bunbury=(g,pg,p,S,P)=>{
  const T=THREE,col=(S.rail&&S.rail.bg)||'#1f6a8a',bg=new T.Group();pAt(bg,P,0,-3.4,0);faceOut(bg,P);g.add(bg);const blk=LM('#141618');
  const bx=(w,h,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;bg.add(o);return o;};
  bx(15.4,2.1,.3,0,1.95,-.05,blk);for(const x of [-6.6,6.6])bx(.24,.9,.24,x,.45,0,blk);
  const pan=(x,bgc,fgc,stripe)=>{const tx=faceTex(512,128,(c,w,h)=>{c.fillStyle=bgc;c.fillRect(0,0,w,h);if(stripe){c.fillStyle=stripe;c.fillRect(0,h*.78,w,h*.22);}c.fillStyle=fgc;c.textAlign='center';c.textBaseline='middle';c.font='700 64px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.fillText('BUNBURY',w/2,h*(stripe?.42:.5),w*.86);});
    const m=new T.Mesh(new T.PlaneGeometry(3.5,1.7),new T.MeshBasicMaterial({map:tx}));m.position.set(x,1.95,.12);bg.add(m);};
  pan(-5.6,col,'#ffffff');pan(-1.9,'#f4f4f0','#1a1a1a','#c8202f');pan(1.9,'#f4f4f0','#1a1a1a','#c8202f');pan(5.6,col,'#ffffff');
  bx(.6,5.8,.5,.2,2.9,-.35,blk);bx(.26,4.2,.06,.2,3.4,-.08,LM('#9aa4aa','#1a2024'));};
/* ---- Belmont Park: the split arch, BELMONT PARK RACECOURSE on one side and PERTH RACING on the other, the white camera post at its peak,
        the BELMONT PARK board below and the hedges along the rail ---- */
KIT_POST.belmontwa=(g,pg,p,S,P)=>{
  const T=THREE,ag=new T.Group();pAt(ag,P,0,-4.6,0);faceOut(ag,P);g.add(ag);const nv=LM('#26303c'),wh=LM('#f2f0e8','#202020'),serif='Georgia,"Times New Roman",serif';
  const bx=(w,h,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;ag.add(o);return o;};
  const ar=new T.Group();ar.position.set(.6,-2.6,0);ag.add(ar);const sector=(a0,a1)=>{const sh=new T.Shape();sh.absarc(0,0,10.2,a0,a1,false);sh.absarc(0,0,9,a1,a0,true);sh.closePath();const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.22,bevelEnabled:false,curveSegments:24}),nv);m.position.z=-.11;m.castShadow=true;ar.add(m);};
  sector(94*Math.PI/180,150*Math.PI/180);sector(35*Math.PI/180,86*Math.PI/180);
  arcText30(ar,'BELMONT PARK RACECOURSE',{r:9.6,yc:0,z:.14,size:.5,col:'#f2f0e8',from:148*Math.PI/180,to:97*Math.PI/180,font:serif});
  arcText30(ar,'PERTH',{r:9.6,yc:0,z:.14,size:.85,col:'#f2f0e8',from:83*Math.PI/180,to:70*Math.PI/180});arcText30(ar,'RACING',{r:9.6,yc:0,z:.14,size:.9,col:'#e0a83a',from:65*Math.PI/180,to:41*Math.PI/180});
  bx(.36,7.6,.36,0,3.8,0,wh);const br=bx(.18,3.4,.18,.7,2.2,0,wh);br.rotation.z=-.32;bx(1.3,.7,.8,-.1,7.75,.2,LM('#e8e2cc','#202018'));bx(1.5,.12,1,-.1,8.15,.25,LM('#e8e2cc'));
  for(const x of [-6.2,7.8])bx(.2,4.6,.2,x,2.3,-.2,nv);
  const brd=(x,w,lines)=>{const m=new T.Mesh(new T.BoxGeometry(w,1.9,.25),[nv,nv,nv,nv,new T.MeshBasicMaterial({map:boardTex30(512,Math.round(512*1.9/w),'#26303c','#f2f0e8',lines,serif)}),nv]);m.position.set(x,3.3,-.1);ag.add(m);};
  brd(4.6,7.6,['BELMONT PARK']);brd(-3.8,4.4,['PERTH RACING']);
  const hm=LM('#2f4a28');for(const [x,w] of [[-4.2,6.4],[4.8,7.2]]){bx(w,1.9,2,x,1.25,1.6,hm);bx(w+.2,.3,2.2,x,.15,1.6,LM('#c8bc9e'));}};
kitVenue('Bunbury',{noPines:true,...KIT_AU2.Bunbury,post:{...KIT_AU2.Bunbury.post,type:'bunbury'},world:{...KIT_AU2.Bunbury.world,bands:[[-4.4,-18,'sand']]}});
kitVenue('Belmont Park',{noPines:true,...KIT_AU2['Belmont Park'],post:{...KIT_AU2['Belmont Park'].post,type:'belmontwa'}});

/* ---- Kalgoorlie: the yellow horseshoe with blue legs lettered KALGOORLIE BOULDER RACING CLUB, the white post inside, yellow flags ---- */
KIT_POST.kalg=(g,pg,p,S,P)=>{
  const T=THREE,ag=new T.Group();pAt(ag,P,0,-3.2,0);faceOut(ag,P);g.add(ag);const R=3.6,t=1,a=.3,yc=3.5,ca=Math.cos(a);ag.add(hShoe({R,t,a,y:yc,d:.45,col:'#ffd84a',rough:.7}));
  const bl=LM('#1f4aa0');for(const sx of [-1,1]){const l=new T.Mesh(new T.BoxGeometry(t*ca+.02,2.7,.1),bl);l.position.set(sx*(R-t/2)*ca,1.35,.25);ag.add(l);}
  arcText30(ag,'KALGOORLIE BOULDER',{r:R-t/2,yc,z:.25,size:.62,col:'#1f4aa0',from:2.95,to:.19});legText(ag,'RACING',-(R-t/2)*ca,1.4,.32,2.2,'#ffffff',true);legText(ag,'CLUB',(R-t/2)*ca,1.4,.32,1.6,'#ffffff');
  const add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);o.castShadow=true;pg.add(o);};add(new T.BoxGeometry(1.1,6,.8),LM('#f4f4f0','#202020'),0,3);add(new T.BoxGeometry(.5,4,.06),LM('#9aa8b0','#1a2024'),0,3.4,.42);
  for(const x of [-1.6,1.6]){const pn=new T.Mesh(new T.PlaneGeometry(1.9,2.2),new T.MeshBasicMaterial({map:boardTex30(256,296,'#f8f8f6','#1f4aa0',[{t:'KALGOORLIE',small:1}])}));pn.position.set(x,4.3,-.3);ag.add(pn);}
  for(const al of [-9,9])standBoard(g,P,al,-3,5.2,1.3,'#1c2a5a','#f2c230',['KALGOORLIE-BOULDER',{t:'WESTERN AUSTRALIA',small:1}],1);
  for(const al of [-7,7,13])flagPole(g,P,-8,9,'#f2c230',al);};
/* ---- Northam: the maroon ring lettered NORTHAM RACE CLUB, the tall glass mirror column, the sandstone brick wall behind ---- */
KIT_POST.northam=(g,pg,p,S,P)=>{
  const T=THREE,ag=new T.Group();pAt(ag,P,0,-3,0);faceOut(ag,P);g.add(ag);const mr='#7a2a3a';ag.add(ringArch({R:4.5,t:.85,d:.4,col:mr,y:4.5}));
  arcText30(ag,'NORTHAM RACE CLUB',{r:4.07,yc:4.5,z:.22,size:.7,col:'#f2e8d4',from:3.55,to:-.41});
  const bx=(w,h,d,x,y,z,m)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;ag.add(o);return o;};
  bx(1.5,7.2,.6,0,3.6,-.2,LM(mr));bx(1,6.2,.1,0,3.8,.12,LM('#c8d4dc','#1a2228'));
  const bt=texCanvas(256,128,(c,w,h)=>{c.fillStyle='#b8a078';c.fillRect(0,0,w,h);c.fillStyle='#d8c49a';for(let r=0;r<16;r++)for(let k=-1;k<9;k++)c.fillRect(k*32+(r%2)*16+1,r*8+1,30,6);c.fillStyle='#9a4a32';c.fillRect(0,h-10,w,6);});bt.wrapS=bt.wrapT=T.RepeatWrapping;bt.repeat.set(.12,.12);
  const ws=new T.Shape();ws.moveTo(-11,0);ws.lineTo(11,0);ws.lineTo(11,4.4);ws.lineTo(0,6.8);ws.lineTo(-11,4.4);ws.closePath();const wg=new T.ExtrudeGeometry(ws,{depth:.8,bevelEnabled:false});const wl=new T.Mesh(wg,new T.MeshLambertMaterial({map:bt}));wl.position.set(0,0,-4.2);ag.add(wl);
  const cap=LM('#9a4a32');for(const sx of [-1,1]){const r=new T.Mesh(new T.BoxGeometry(12.1,.3,1),cap);r.position.set(sx*5.5,5.6,-3.8);r.rotation.z=-sx*Math.atan2(2.4,11);ag.add(r);}
  const o=new T.Mesh(new T.BoxGeometry(.14,4.6,.14),LM('#f6f6f2'));o.position.y=2.3;pg.add(o);};
/* ---- Albany: the tall navy arch lettered ALBANY RACING CLUB, the limestone tower behind it ---- */
KIT_POST.albany=(g,pg,p,S,P)=>{
  const T=THREE,ag=new T.Group();pAt(ag,P,0,-3,0);faceOut(ag,P);g.add(ag);const wr=hShoe({R:2.72,t:.92,a:0,y:5.2,d:.3,col:'#f4f4f0'});wr.position.z=-.08;ag.add(wr);ag.add(hShoe({R:2.62,t:.72,a:0,y:5.2,d:.4,col:'#1f2a7a'}));
  arcText30(ag,'RACING',{r:2.26,yc:5.2,z:.23,size:.6,col:'#ffffff',from:2.5,to:.64});legText(ag,'ALBANY',-2.26,3.2,.23,3.2,'#ffffff',true);legText(ag,'CLUB',2.26,3.6,.23,2.2,'#ffffff');
  const st=texCanvas(128,256,(c,w,h)=>{c.fillStyle='#d8c89a';c.fillRect(0,0,w,h);c.strokeStyle='#b8a878';c.lineWidth=2;for(let y=0;y<h;y+=20){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();for(let x=(y/20%2)*32;x<w;x+=64){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+20);c.stroke();}}});
  const tw=new T.Mesh(new T.BoxGeometry(1.9,6.6,1.9),new T.MeshLambertMaterial({map:st}));tw.position.set(.3,3.3,-1.4);tw.castShadow=true;ag.add(tw);const sl=new T.Mesh(new T.BoxGeometry(.5,3.4,.05),LM('#3a3e40'));sl.position.set(-.2,4.2,-.43);ag.add(sl);
  const o=new T.Mesh(new T.BoxGeometry(.14,4.6,.14),LM('#f6f6f2'));o.position.y=2.3;pg.add(o);};
/* ---- Geraldton: the tall white board with its wavy top, Geraldton across it, panels in the track's colour, the slot in the middle ---- */
KIT_POST.gerald=(g,pg,p,S,P)=>{
  const T=THREE,col=(S.rail&&S.rail.bg)||'#1f5a6a',bg=new T.Group();pAt(bg,P,0,-3.4,0);faceOut(bg,P);g.add(bg);
  const sh=new T.Shape();sh.moveTo(-3,0);sh.lineTo(3,0);sh.lineTo(3,6.6);sh.bezierCurveTo(2.6,7.4,1.8,7.4,1.5,6.7);sh.bezierCurveTo(1.1,7.5,.3,7.5,0,6.8);sh.bezierCurveTo(-.4,7.6,-1.2,7.6,-1.5,6.8);sh.bezierCurveTo(-1.9,7.5,-2.6,7.4,-3,6.6);sh.closePath();
  const body=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.35,bevelEnabled:false,curveSegments:10}),LM('#f6f6f2','#222222'));body.position.z=-.37;body.castShadow=true;bg.add(body);
  const tx=texCanvas(256,320,(c,w,h)=>{const Y=y=>h-y/7.6*h,X=x=>(x+3)/6*w;c.fillStyle='#f6f6f2';c.fillRect(0,0,w,h);c.strokeStyle='#1f2a6a';c.lineWidth=5;c.beginPath();c.moveTo(X(-3),Y(6.45));c.bezierCurveTo(X(-2.5),Y(7.1),X(-1.9),Y(7.1),X(-1.5),Y(6.55));c.bezierCurveTo(X(-1.1),Y(7.2),X(-.4),Y(7.2),X(0),Y(6.6));c.bezierCurveTo(X(.4),Y(7.2),X(1.1),Y(7.2),X(1.5),Y(6.55));c.bezierCurveTo(X(1.9),Y(7.1),X(2.5),Y(7.1),X(3),Y(6.45));c.stroke();
    c.fillStyle='#1f2a6a';c.textAlign='center';c.textBaseline='middle';c.font='600 34px Georgia,"Times New Roman",serif';c.fillText('Geraldton',w/2,Y(5.8));
    for(const sx of [-1,1]){c.fillStyle=col;c.fillRect(X(sx<0?-2.9:.45),Y(4.9),X(-.45)-X(-2.9),Y(2.9)-Y(4.9));c.fillStyle='#ffffff';c.font='700 20px "Saira Condensed",Arial,sans-serif';c.fillText('GERALDTON',X(sx*1.67),Y(3.9),w*.36);}
    c.fillStyle='#2a3034';c.fillRect(X(-.28),Y(5.2),X(.28)-X(-.28),Y(1.2)-Y(5.2));});
  const f=shapeFace(sh,6,7.6,-3,tx);bg.add(f);
  const o=new T.Mesh(new T.BoxGeometry(.14,4.6,.14),LM('#f6f6f2'));o.position.y=2.3;pg.add(o);};
for(const [nm,ty] of [['Kalgoorlie','kalg'],['Northam','northam'],['Albany','albany'],['Geraldton','gerald']]){const S=KIT_AU2[nm];kitVenue(nm,{noPines:true,...S,post:{...S.post,type:ty}});}
