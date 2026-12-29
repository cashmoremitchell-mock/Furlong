/* ================= View 21: Monmouth Park and Saratoga ================= */
// Stands are laid out as seen from the track (xp: metres to the right in Mitchell's photos), so either running direction
// comes out the right way round: local x = F*xp.
function stripeTex(a,b,n){return texCanvas(256,32,(c,w,h)=>{const k=n||8;for(let i=0;i<k;i++){c.fillStyle=i%2?b:a;c.fillRect(i*w/k,0,w/k+1,h);}});}
function flowerTex(base,cols,seed){return texCanvas(512,32,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);const rr=mulberry(seed||5);for(let i=0;i<700;i++){c.fillStyle=cols[i%cols.length];c.beginPath();c.arc(rr()*w,rr()*h*.8,1.6+rr()*2.4,0,7);c.fill();}});}
function pyramid(r,h,m){const p=new THREE.Mesh(new THREE.ConeGeometry(r,h,4),m);p.rotation.y=Math.PI/4;p.castShadow=true;return p;}
function roofRidge(st,F,xc,w,pts,mat){ // a roof running along the stand: pts are [depth towards the track, height] round its profile
  const T=THREE,sh=new T.Shape();pts.forEach(([a,b],i)=>i?sh.lineTo(-F*a,b):sh.moveTo(-F*a,b));sh.closePath();
  const geo=new T.ExtrudeGeometry(sh,{depth:w,bevelEnabled:false});geo.translate(0,0,-w/2);const m=new T.Mesh(geo,mat);m.rotation.y=Math.PI/2;m.position.x=F*xc;m.castShadow=true;st.add(m);return m;}

/* ---- Monmouth Park, New Jersey ---- */
// A long white stand: on the left three floors of glass behind balconies hung with red flower boxes; on the right a taller stand
// of seats under a deep cantilevered roof with a green edge, the press box on top with its green trim and a light rig above it;
// green and blue tents on the apron at the far end, green-and-white boards on the outside rail, the turf course inside the dirt.
function mpPost(g){
  const T=THREE,S=POSTS['Monmouth Park'];postOf(g,S,-1.9,6.8,1.3);postOf(g,S,TW+1.5,4.4,.85);
  const brd=faceTex(1024,110,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);c.fillStyle='#24603f';c.fillRect(0,0,w,14);c.fillRect(0,h-14,w,14);c.textAlign='center';c.textBaseline='middle';c.font='700 60px Georgia,serif';c.fillText('MONMOUTH PARK',w/2,h/2+2,w*.86);});
  const bm=new T.MeshBasicMaterial({map:brd});for(let du=-200;du<=110;du+=13){const Q=rail(POSTU+du),b=new T.Mesh(new T.PlaneGeometry(9,1),bm);pAt(b,Q,0,TW+.35,.6);faceOut(b,Q);b.rotation.y+=Math.PI;g.add(b);}   // facing the track from the outside rail
  venueScreen(g,-40,-46,'MONMOUTH PARK');return true;}
function mpStand(g){
  const T=THREE,u=POSTU-60,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,X=xp=>F*xp,{box,terr}=standKit(st);
  const white=LM('#efefeb','#353533'),grey=LM('#cfd1cd','#222'),glass=LM('#3a4a56','#0a1218'),green=LM('#3f6b52','#0c1a12'),steel=LM('#8a9096');
  const fl=new T.MeshLambertMaterial({map:flowerTex('#3a5a2a',['#d0202c','#e8384a','#b81424','#f05a5a'],11)});fl.map.wrapS=T.RepeatWrapping;fl.map.repeat.set(10,1);
  // left: three floors of glass behind balconies with red flower boxes
  box(120,27,16,X(-70),13.5,F*-6,white);box(116,5.4,.3,X(-70),3.4,F*2.2,glass);for(let xp=-128;xp<=-12;xp+=8)box(.8,7,.8,X(xp),3.5,F*2.8,white);
  for(let i=0;i<3;i++){const y=8+i*6.2;box(122,.8,6,X(-70),y,F*5,white);box(118,4.6,.3,X(-70),y+2.7,F*2.2,glass);box(122,1.2,.3,X(-70),y-.9,F*8,white);const f=box(120,1,1,X(-70),y+.9,F*7.6,fl);f.rotation.y=0;}
  box(124,1.2,24,X(-70),27.6,F*-2,white);box(124,.4,.3,X(-70),26.8,F*10,LM('#5a5d60'));
  // right: seats under the deep roof, columns along the front, the press box and light rig on top
  terr(120,X(50),.8,7,F*30,F*16);terr(120,X(50),9,24,F*14,F*-6);box(122,1.4,3,X(50),8.2,F*15,white);box(120,34,8,X(50),17,F*-10,white);
  box(126,1.2,46,X(50),33.4,F*9,LM('#d4dad6','#202422'));box(126,2.6,.5,X(50),33,F*32,green);
  for(let xp=-6;xp<=106;xp+=22)box(1.1,32,1.1,X(xp),16.6,F*24,grey);
  box(70,7,16,X(40),37.4,F*4,white);box(68,3,.3,X(40),38,F*12.2,glass);box(70,.8,.35,X(40),34.6,F*12.3,green);box(74,1.4,20,X(40),41.6,F*4,green);
  box(22,5,12,X(28),44.8,F*2,white);box(25,1,14,X(28),47.8,F*2,green);box(.5,9,.5,X(16),52,F*2,steel);box(7,4,.4,X(16),56,F*2,LM('#cfd3d6'));
  // tents on the apron at the far end
  const tg=LM('#2f6b4a'),tb=LM('#2b5c9a'),wp=LM('#f2f2ee');[-150,-138,-126,-114].forEach((xp,i)=>{const c=new T.Mesh(new T.ConeGeometry(5,2.4,4),i%3===2?tb:tg);c.rotation.y=Math.PI/4;c.position.set(X(xp),3.4,F*34);st.add(c);box(.25,2.4,.25,X(xp),1.2,F*34,wp);});
  lawnCrowd(st,F,0,250,40);signOn(st,X(50),8.2,F*16.6,F,50);
  place(st,u,TW+68,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function mpWorld(g,U0,span){bandRibbon(g,U0,span,-4.4,-24.4,turfTex());bandRail(g,U0,span,-24.8);treeClumps(g,150,1870,outside(-230,120,100,320));}
VENUE3D['Monmouth Park']={post:mpPost,stand:mpStand,world:mpWorld,front:TW+38,su:[-200,110],judge:[-30,-9]};
POSTS['Monmouth Park']={pole:'#ffffff',disc:['#24603f','#ffffff','#24603f'],rim:'#ffffff'};

/* ---- Saratoga, New York ---- */
// The old wooden stand: grey slate roofs broken by big pyramid turrets with gold finials and slim spires along the ridge, the
// clubhouse roof edged in red-and-white stripes with its little red-roofed tower, flower boxes along the balconies, striped
// awnings and red umbrellas on the apron; the red-and-white striped pole with its gold ball on the inside rail, the white rail on
// its leaning brown posts, two turf courses inside the dirt and the infield lake with the canoe in the last Travers winner's colours.
function sarPost(g){
  const T=THREE,P=rail(POSTU),gold=new T.MeshStandardMaterial({color:'#d9a943',metalness:.6,roughness:.28,emissive:'#3a2806'});
  const pg=new T.Group();pAt(pg,P,0,-1.5,0);faceOut(pg,P);g.add(pg);
  const bt=texCanvas(64,256,(c,w,h)=>{const n=5;for(let i=0;i<n;i++){c.fillStyle=i%2?'#f6f4ef':'#c8202f';c.fillRect(0,i*h/n,w,h/n+1);}});
  const pm=new T.MeshLambertMaterial({map:bt}),post=new T.Mesh(new T.BoxGeometry(.75,3.4,.75),[pm,pm,LM('#c8202f'),LM('#f6f4ef'),pm,pm]);post.position.y=1.7;post.castShadow=true;pg.add(post);
  const cap=new T.Mesh(new T.BoxGeometry(.85,.12,.85),LM('#f6f4ef'));cap.position.y=3.46;pg.add(cap);const ball=new T.Mesh(new T.SphereGeometry(.42,22,16),gold);ball.position.y=3.94;ball.castShadow=true;pg.add(ball);
  // the inside rail's leaning brown posts all the way round
  const N=Math.floor(CIRC/2.6),pm2=new T.InstancedMesh(new T.BoxGeometry(.1,1.5,.1),LM('#5a3a26'),N),o=new T.Object3D();
  for(let i=0;i<N;i++){const Q=rail(i*CIRC/N),sg=sideSign(Q);o.position.set(Q.x-Q.nx*.72,.52,Q.z-Q.nz*.72);o.rotation.set(sg*.82,Math.atan2(-Q.tz,Q.tx),0,'YXZ');o.updateMatrix();pm2.setMatrixAt(i,o.matrix);}g.add(pm2);
  postOf(g,POSTS.Saratoga,TW+1.5,4.4,.85);venueScreen(g,-40,-60,'SARATOGA');return true;}
function sarStand(g){
  const T=THREE,u=POSTU-50,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,X=xp=>F*xp,{box,terr}=standKit(st),L=300;
  const wood=LM('#3b3a2e','#0c0c08'),post=LM('#2f3b2c'),white=LM('#efede6','#30302c'),glass=LM('#30404c','#0a1016'),gold=new T.MeshStandardMaterial({color:'#d9a943',metalness:.6,roughness:.3,emissive:'#3a2806'});
  const slate=new T.MeshLambertMaterial({map:texCanvas(256,256,(c,w,h)=>{c.fillStyle='#7b8086';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=12){c.fillStyle='rgba(40,44,50,.45)';c.fillRect(0,y,w,2);for(let x=(y/12%2)*10;x<w;x+=20)c.fillRect(x,y,1.5,12);}}),side:T.DoubleSide});
  slate.map.wrapS=slate.map.wrapT=T.RepeatWrapping;slate.map.repeat.set(.05,.05);
  const stp=new T.MeshLambertMaterial({map:stripeTex('#c8202f','#f6f4ef',2)});stp.map.wrapS=T.RepeatWrapping;
  const fl=new T.MeshLambertMaterial({map:flowerTex('#2f5a28',['#f2f0ea','#e88aa6','#ffffff','#d05a7a'],23)});fl.map.wrapS=T.RepeatWrapping;fl.map.repeat.set(14,1);
  // the stand: seats in two decks behind a line of dark posts, flower boxes along the balcony
  terr(L,0,.8,6,F*22,F*10);terr(L,0,9,20,F*12,F*-12);box(L,.8,4,0,8,F*14,wood);box(L,1.2,.9,0,8.5,F*16.2,fl);box(L,24,2,0,12,F*-13,wood);
  const NP=Math.floor(L/7.5),pi=new T.InstancedMesh(new T.BoxGeometry(.55,22,.55),post,NP),o=new T.Object3D();for(let i=0;i<NP;i++){o.position.set(-L/2+3+i*7.5,11,F*17.2);o.updateMatrix();pi.setMatrixAt(i,o.matrix);}st.add(pi);
  // the grandstand roof: grey slate with big pyramid turrets breaking the eaves and slim spires on the ridge
  roofRidge(st,F,55,190,[[19,22],[1,36],[-15,24],[-15,22]],slate);
  for(const xp of [-12,26,64,102,138]){const p=pyramid(9,16,slate);p.position.set(X(xp),31,F*11);st.add(p);box(12,4,12,X(xp),24.5,F*11,slate);const f=new T.Mesh(new T.ConeGeometry(.45,2.6,8),gold);f.position.set(X(xp),40.3,F*11);st.add(f);const b=new T.Mesh(new T.SphereGeometry(.5,10,8),gold);b.position.set(X(xp),39.2,F*11);st.add(b);}
  for(const xp of [7,45,83,120]){const p=pyramid(2.4,7,slate);p.position.set(X(xp),39,F*1);st.add(p);const f=new T.Mesh(new T.ConeGeometry(.3,1.8,8),gold);f.position.set(X(xp),43.3,F*1);st.add(f);}
  // the clubhouse: a lower slate roof edged in red-and-white stripes, a white press box and the little red-roofed tower
  roofRidge(st,F,-95,110,[[19,21.5],[2,32],[-15,24],[-15,21.5]],slate);
  const sl=Math.hypot(7,4.6),band=new T.Mesh(new T.BoxGeometry(110,.25,sl),stp);band.material.map.repeat.set(110/4,1);band.position.set(X(-95),24.25,F*15.6);band.rotation.x=F*Math.atan2(4.6,7);st.add(band);
  box(34,8,10,X(-52),27,F*8,white);box(32,3,.3,X(-52),27.6,F*13.2,glass);box(36,.8,12,X(-52),31.4,F*8,LM('#7b8086'));
  const tw=new T.Mesh(new T.CylinderGeometry(5,5,7,6),LM('#5a2e24'));tw.position.set(X(-115),33.5,F*2);st.add(tw);const tr=new T.Mesh(new T.CylinderGeometry(5.2,5.2,1.1,6),stp);tr.material=stp.clone();tr.material.map=stripeTex('#c8202f','#f6f4ef',12);tr.position.set(X(-115),31.2,F*2);st.add(tr);
  const tg=new T.Mesh(new T.CylinderGeometry(5.05,5.05,2.2,6,1,true),glass);tg.position.set(X(-115),34.6,F*2);st.add(tg);const tc=new T.Mesh(new T.ConeGeometry(6.6,6,6),LM('#8a3b2a','#1a0804'));tc.position.set(X(-115),40,F*2);tc.castShadow=true;st.add(tc);
  const tf=new T.Mesh(new T.ConeGeometry(.4,2.2,8),gold);tf.position.set(X(-115),44.1,F*2);st.add(tf);
  // striped awnings over the clubhouse boxes, red umbrellas along the apron
  const aw=new T.Mesh(new T.BoxGeometry(100,.2,5),stp.clone());aw.material.map=stripeTex('#c8202f','#f6f4ef',2);aw.material.map.wrapS=T.RepeatWrapping;aw.material.map.repeat.set(25,1);aw.position.set(X(-95),5.6,F*24);aw.rotation.x=F*.32;st.add(aw);
  const um=new T.MeshLambertMaterial({map:stripeTex('#c8202f','#f6f4ef',8),side:T.DoubleSide});for(let xp=-140;xp<=140;xp+=14){const c=new T.Mesh(new T.ConeGeometry(2.2,.9,8,1,true),um);c.position.set(X(xp+(xp*7%5)),3,F*33);st.add(c);box(.12,3,.12,X(xp+(xp*7%5)),1.5,F*33,white);}
  lawnCrowd(st,F,0,L,40);signOn(st,X(40),3.4,F*22.4,F,44);
  place(st,u,TW+72,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function sarWorld(g,U0,span){
  const T=THREE;bandRibbon(g,U0,span,-4.4,-24.4,turfTex());bandRail(g,U0,span,-24.8);bandRibbon(g,U0,span,-25.2,-42,turfTex());bandRail(g,U0,span,-42.4);   // the Mellon turf course and the inner turf
  treeClumps(g,190,1863,outside(-240,140,110,360));
  // the infield lake and its canoe, painted in the colours of the last Travers winner you trained (or red and white)
  let cx=0,cz=0;const n=60;for(let i=0;i<n;i++){const P=rail(i*CIRC/n);cx+=P.x/n;cz+=P.z/n;}const P0=rail(POSTU),ang=Math.atan2(-P0.tz,P0.tx);
  const lake=new T.Mesh(new T.CircleGeometry(1,48),new T.MeshLambertMaterial({color:'#3f6f8c',emissive:'#08141c'}));lake.scale.set(70,32,1);lake.rotation.set(-Math.PI/2,0,ang);lake.position.set(cx,.05,cz);g.add(lake);
  const tw=(typeof G!=='undefined'&&G&&G.trophies||[]).find(t=>t.nm==='Travers Stakes'&&t.silks),c1=tw?tw.silks.c1:'#c8202f',c2=tw?tw.silks.c2:'#f6f4ef';
  const cg=new T.Group();cg.position.set(cx,.3,cz);cg.rotation.y=ang+.4;g.add(cg);const hull=new T.Mesh(new T.SphereGeometry(1,18,10),LM(c1));hull.scale.set(3.2,.42,.62);cg.add(hull);
  const gw=new T.Mesh(new T.BoxGeometry(5.6,.14,.9),LM(c2));gw.position.y=.3;cg.add(gw);}
VENUE3D.Saratoga={post:sarPost,stand:sarStand,world:sarWorld,front:TW+40,su:[-210,110],judge:[-30,-9],openInfield:true};
POSTS.Saratoga={pole:'#ffffff',disc:['#c8202f','#ffffff','#c8202f'],rim:'#c8202f'};
