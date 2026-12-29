/* ================= View 12: The Curragh ================= */
// The plains of Kildare: the long glass stand under its sweeping copper roof, a red board behind the post and red rail boards
// lettered with the track's name (no sponsors), the big screen on its grey block across the course, the photo-finish hoist,
// and open grassland all round: gorse, grazing sheep and a far tree line instead of pines.
function curPost(g){
  const T=THREE,P=rail(POSTU),red='#c8102e',rm=new T.MeshStandardMaterial({color:red,roughness:.55}),sans='"Saira Condensed","Arial Narrow",Arial,sans-serif';
  const race=(RV&&RV.r&&RV.r.tr==='The Curragh'&&RV.r.nm)?RV.r.nm.toUpperCase():'';
  // the backdrop behind the post: a tall red board with its top corners cut away
  const dg=new T.Group();pAt(dg,P,0,-6.4,0);faceOut(dg,P);g.add(dg);
  const W=12,H=8.2,y0=1.1,cut=2.4,sh=new T.Shape();sh.moveTo(-W/2,0);sh.lineTo(W/2,0);sh.lineTo(W/2,H-cut);sh.lineTo(W/2-cut,H);sh.lineTo(-W/2+cut,H);sh.lineTo(-W/2,H-cut);sh.closePath();
  const ex=new T.ExtrudeGeometry(sh,{depth:.36,bevelEnabled:false});ex.translate(0,y0,-.18);const body=new T.Mesh(ex,rm);body.castShadow=true;dg.add(body);
  const fg=new T.ShapeGeometry(sh),uv=fg.attributes.uv,ps=fg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)+W/2)/W,ps.getY(i)/H);fg.translate(0,y0,0);
  const bt=faceTex(600,410,(c,w,h)=>{c.fillStyle=red;c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';
    c.font=`700 ${race?76:96}px ${sans}`;c.fillText('THE CURRAGH',w/2,h*(race?.42:.5),w*.82);
    if(race){c.fillRect(w*.2,h*.56,w*.6,4);c.font=`700 56px ${sans}`;c.fillText(race,w/2,h*.7,w*.8);}});
  twoFaced(dg,fg,new T.MeshStandardMaterial({map:bt,roughness:.6}),.185);
  // wide red boards either side of it on posts
  const wb=faceTex(1024,150,(c,w,h)=>{c.fillStyle=red;c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font=`700 92px ${sans}`;c.fillText('THE CURRAGH',w/2,h/2+4,w*.86);});
  for(const al of [-19,19]){const b=new T.Group();pAt(b,P,al,-6.4,0);faceOut(b,P);g.add(b);const bm=new T.Mesh(new T.BoxGeometry(22,3.2,.3),[rm,rm,rm,rm,new T.MeshStandardMaterial({map:wb,roughness:.6}),new T.MeshStandardMaterial({map:wb,roughness:.6})]);bm.position.y=2.9;b.add(bm);
    for(const sx of [-1,1]){const l=new T.Mesh(new T.BoxGeometry(.3,1.3,.3),LM('#ffffff'));l.position.set(sx*9,.65,0);b.add(l);}}
  // red boards along the inside rail, lettered in white
  const brd=faceTex(1024,96,(c,w,h)=>{c.fillStyle=red;c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font=`700 62px ${sans}`;c.fillText('THE CURRAGH',w/2,h/2+3,w*.9);});
  const bm=new T.MeshBasicMaterial({map:brd});
  for(let du=-120;du<=120;du+=12){if(Math.abs(du)<5)continue;const Q=rail(POSTU+du),b=new T.Mesh(new T.PlaneGeometry(11.6,1.1),bm);pAt(b,Q,0,-.95,.58);faceOut(b,Q);g.add(b);}
  // the big screen on its grey block across the course, just past the post
  const sP=rail(POSTU+34),blk=new T.Mesh(new T.BoxGeometry(40,5.2,9),LM('#8d9094'));pAt(blk,sP,0,-50,2.6);blk.rotation.y=Math.atan2(sP.nx,sP.nz);g.add(blk);
  venueScreen(g,34,-50,'THE CURRAGH');
  // the photo-finish hoist: a white truck with its boom up and the camera at the top
  const hg=new T.Group(),hP=rail(POSTU+24);pAt(hg,hP,0,TW+16,0);faceOut(hg,hP);g.add(hg);const wm=LM('#f2f2ee'),gm=LM('#55595e');
  const trk=new T.Mesh(new T.BoxGeometry(7,2.4,2.5),wm);trk.position.y=1.7;hg.add(trk);const cab=new T.Mesh(new T.BoxGeometry(2,2,2.5),wm);cab.position.set(4.4,1.5,0);hg.add(cab);
  for(const x of [-2.4,2.4,4.4])for(const z of [-1.25,1.25]){const wh=new T.Mesh(new T.CylinderGeometry(.5,.5,.3,12),gm);wh.rotation.x=Math.PI/2;wh.position.set(x,.5,z);hg.add(wh);}
  const boom=new T.Mesh(new T.CylinderGeometry(.32,.42,24,8),wm);boom.position.set(-1,14,-1.5);boom.rotation.z=.32;hg.add(boom);
  const cam=new T.Mesh(new T.BoxGeometry(1.6,1.3,1.3),wm);cam.position.set(-4.8,25.6,-1.5);hg.add(cam);const lens=new T.Mesh(new T.CircleGeometry(.4,16),new T.MeshBasicMaterial({color:'#1d2630'}));lens.position.set(-4.8,25.6,-.84);hg.add(lens);
  postOf(g,POSTS['The Curragh'],-1.9,6.8,1.3);postOf(g,POSTS['The Curragh'],TW+1.5,4.4,.85);return true;}
function curStand(g){
  const T=THREE,u=POSTU-75,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st);
  const cream=LM('#e4ddcd','#2e2b24'),glass=LM('#3b5262','#0a141c'),dark=LM('#2b2e32'),len=236;
  // seats stepping down to the lawn, three glazed floors above them, the building behind
  terr(len,0,.6,7.2,F*34,F*18);
  box(len,16,16,0,8,-F*1,cream);
  for(let i=0;i<3;i++){const y=8.4+i*4.4,inset=i*5;box(len-inset*2,1,18,0,y-1.4,F*9,cream);box(len-inset*2-4,3.2,.3,0,y+.8,F*17.6,glass);}
  for(let x=-len/2+12;x<=len/2-12;x+=28)box(1.1,21,1.1,x,10.5,-F*8.6,dark);   // the slim columns at the back that carry the roof
  // the roof: a huge copper hip, much wider than the stand, its fine front edge far out over the seats
  const L=len+46,R=len*.42,y0=21.5,y1=27.5,zb=-F*16,zf=F*41,zm=F*10;
  const v=[[-L/2,y0,zb],[L/2,y0,zb],[L/2,y0,zf],[-L/2,y0,zf],[-R/2,y1,zm],[R/2,y1,zm]];
  const mk=(ix,mat)=>{const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(ix.flatMap(i=>v[i]),3));geo.computeVertexNormals();const m=new T.Mesh(geo,mat);m.castShadow=true;st.add(m);return m;};
  const cop=new T.MeshStandardMaterial({color:'#b46b36',metalness:.45,roughness:.42,side:T.DoubleSide,emissive:'#1e0d04'}),soff=new T.MeshLambertMaterial({color:'#3a3632',side:T.DoubleSide});
  mk([3,2,5, 3,5,4, 1,0,4, 1,4,5, 0,3,4, 2,1,5],cop);mk([0,1,2, 0,2,3],soff);
  const edge=new T.Mesh(new T.BoxGeometry(L,.5,.5),LM('#8f5228'));edge.position.set(0,y0,zf);st.add(edge);
  lawnCrowd(st,F,0,len,44);signOn(st,0,6,F*16.6,F,60);
  place(st,u,TW+72,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function curWorld(g){
  const T=THREE,rr=mulberry(1867),m=new T.Matrix4(),q=new T.Quaternion(),sc=new T.Vector3(),p=new T.Vector3();
  // the far tree line round the edge of the plains
  const tl=new T.InstancedMesh(new T.SphereGeometry(1,10,6),LM('#2f4a2c'),150);
  for(let i=0;i<150;i++){const P=rail(rr()*CIRC),o=TW+640+rr()*260;sc.set(26+rr()*30,9+rr()*6,18+rr()*14);p.set(P.x+P.nx*o,4,P.z+P.nz*o);q.setFromEuler(new T.Euler(0,rr()*6,0));m.compose(p,q,sc);tl.setMatrixAt(i,m);}g.add(tl);
  // gorse: low dark bushes, yellow on top
  const where=outside(-280,150,90,520),gb=new T.InstancedMesh(new T.SphereGeometry(1,8,6),LM('#3a5528'),80),gy=new T.InstancedMesh(new T.SphereGeometry(1,8,6),LM('#d8b437','#2a2004'),80);let k=0;
  for(let i=0;i<240&&k<80;i++){const at=where(rr);if(!at)continue;const s=2.4+rr()*3;sc.set(s*1.3,s*.6,s);p.set(at[0],s*.35,at[1]);q.identity();m.compose(p,q,sc);gb.setMatrixAt(k,m);sc.set(s*1.1,s*.32,s*.85);p.set(at[0],s*.62,at[1]);m.compose(p,q,sc);gy.setMatrixAt(k,m);k++;}
  gb.count=gy.count=k;g.add(gb,gy);
  // sheep grazing in small flocks out on the plains
  const fl=outside(-300,170,70,420),bd=new T.InstancedMesh(new T.SphereGeometry(1,8,6),LM('#ece8de'),70),hd=new T.InstancedMesh(new T.SphereGeometry(1,6,5),LM('#2a2724'),70);let n=0;
  for(let f=0;f<14&&n<70;f++){const c=fl(rr);if(!c)continue;for(let j=0;j<5&&n<70;j++){const x=c[0]+(rr()-.5)*14,z=c[1]+(rr()-.5)*14,a=rr()*6.28;q.setFromEuler(new T.Euler(0,a,0));
    sc.set(.9,.62,.6);p.set(x,.78,z);m.compose(p,q,sc);bd.setMatrixAt(n,m);sc.set(.26,.24,.22);p.set(x+Math.cos(a)*.95,.62,z-Math.sin(a)*.95);m.compose(p,q,sc);hd.setMatrixAt(n,m);n++;}}
  bd.count=hd.count=n;g.add(bd,hd);}
VENUE3D['The Curragh']={post:curPost,stand:curStand,world:curWorld,front:TW+36,su:[-215,70],noPines:true,openInfield:true};
POSTS['The Curragh']={pole:'#ffffff',disc:['#c8102e','#ffffff','#c8102e'],rim:'#ffffff'};
