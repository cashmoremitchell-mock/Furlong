/* ================= View 25: Nakayama ================= */
// The long white stand under a deep roof: three floors of glass galleries over a wall of dark teal glass, and below them
// blocks of green, red, orange and blue seats between concrete stair walls, the taller block with its curved balconies at the
// end, a green hedge along the rail; at the post a green post and the hoop with its two blue paddles, a red board with the
// day's race on it, flower beds and white rail banners; the dirt course inside the turf and the steeplechase course inside that.
function nkPost(g){
  const T=THREE,P=rail(POSTU),gm=LM('#3f7a5a','#0c1a12'),serif='Georgia,"Times New Roman",serif',race=(RV.r&&RV.r.nm)||'NAKAYAMA';
  const pg=new T.Group();pAt(pg,P,0,-1.6,0);faceOut(pg,P);g.add(pg);
  const add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);o.castShadow=true;pg.add(o);return o;};
  add(new T.BoxGeometry(.5,3.6,.5),gm,0,1.8);add(new T.BoxGeometry(.9,1.4,.12),LM('#2f5a42'),0,1.4,.31);
  // the hoop and its two blue paddles beside the post
  add(new T.BoxGeometry(.16,2.6,.16),gm,3.4,1.3,-.4);const hoop=add(new T.TorusGeometry(1.45,.07,8,40),LM('#9aa4ac'),3.4,4,-.4);
  const pt=texCanvas(64,128,(c,w,h)=>{c.fillStyle='#f4f6f8';c.beginPath();c.ellipse(w/2,h/2,w/2-1,h/2-1,0,0,7);c.fill();c.fillStyle='#3a7ad8';c.beginPath();c.ellipse(w/2,h/2,w/2-7,h/2-7,0,0,7);c.fill();});
  for(const sx of [-1,1]){const p=add(new T.PlaneGeometry(.62,1.25),new T.MeshLambertMaterial({map:pt,transparent:true,side:T.DoubleSide}),3.4+sx*.52,3.75,-.36);p.rotation.z=-sx*.28;}
  // the red board with the day's race
  const rb=faceTex(256,512,(c,w,h)=>{c.fillStyle='#c8202f';c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.fillRect(8,8,w-16,h-16);c.fillStyle='#c8202f';c.fillRect(16,16,w-32,h-32);
    c.save();c.translate(w/2,h*.58);c.rotate(-.55);c.fillStyle='#f6f2e6';c.fillRect(-w,-20,w*2,40);c.fillStyle='#b8902a';c.font=`700 22px ${serif}`;c.textAlign='center';c.textBaseline='middle';c.fillText('NAKAYAMA',0,1);c.restore();
    c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font=`700 40px ${serif}`;const words=race.split(' ');let y=h*.14;for(const wd of words.slice(0,3)){c.fillText(wd,w/2,y,w*.82);y+=46;}});
  const bg=new T.Group();pAt(bg,P,-2.6,-2.2,0);faceOut(bg,P);g.add(bg);const rm=LM('#c8202f'),board=new T.Mesh(new T.BoxGeometry(1.7,3.4,.2),[rm,rm,rm,rm,new T.MeshLambertMaterial({map:rb}),new T.MeshLambertMaterial({map:rb})]);board.position.y=2.4;board.castShadow=true;bg.add(board);
  for(const sx of [-.6,.6]){const l=new T.Mesh(new T.BoxGeometry(.12,.8,.12),rm);l.position.set(sx,.4,0);bg.add(l);}
  // flower beds and hedges behind the rail, white banners on the rail, a green camera tower behind
  const fl=new T.MeshLambertMaterial({map:flowerTex('#3a5a2a',['#d01c38','#e03a5a','#b8186a','#8a3ab8','#f0f0f0','#e86a9a'],41)});fl.map.wrapS=T.RepeatWrapping;fl.map.repeat.set(6,1);
  const hm=LM('#2f5a26');for(const du of [-26,-13,13,26,39]){const Q=rail(POSTU+du),f=new T.Mesh(new T.BoxGeometry(12,.5,1.6),fl);pAt(f,Q,0,-2.4,.25);faceAlong(f,Q);g.add(f);const h=new T.Mesh(new T.BoxGeometry(12,1.3,1.2),hm);pAt(h,Q,0,-4.6,.65);faceAlong(h,Q);g.add(h);}
  const bt=faceTex(512,64,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);c.fillStyle='#c8202f';c.fillRect(0,0,w,6);c.fillRect(0,h-6,w,6);c.textAlign='center';c.textBaseline='middle';c.font=`italic 700 34px ${serif}`;c.fillText('NAKAYAMA',w/2,h/2+2);});
  const bm=new T.MeshBasicMaterial({map:bt});for(let du=-60;du<=80;du+=7){if(Math.abs(du)<2)continue;const Q=rail(POSTU+du),b=new T.Mesh(new T.PlaneGeometry(6.4,.6),bm);pAt(b,Q,0,-.12,.78);faceOut(b,Q);g.add(b);}
  const tw=new T.Group();pAt(tw,P,-14,-12,0);faceOut(tw,P);g.add(tw);const tm=LM('#3f8a6a');for(const [x,z] of [[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]]){const l=new T.Mesh(new T.BoxGeometry(.18,7,.18),tm);l.position.set(x,3.5,z);tw.add(l);}
  for(let y=1.5;y<7;y+=1.8){const r=new T.Mesh(new T.BoxGeometry(2.6,.14,2.6),tm);r.position.y=y;tw.add(r);}const cb=new T.Mesh(new T.BoxGeometry(2.8,1.6,2.8),LM('#e8ece8'));cb.position.y=7.6;tw.add(cb);
  postOf(g,POSTS.Nakayama,TW+1.5,4.4,.85);venueScreen(g,-70,-58,'NAKAYAMA');return true;}
function nkStand(g){
  const T=THREE,u=POSTU-40,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,X=xp=>F*xp,{box}=standKit(st),W=260;
  const white=LM('#f1f2ef','#343533'),conc=LM('#c9cbc7','#262726'),glass=LM('#3a4652','#0a1016');
  const teal=new T.MeshLambertMaterial({map:texCanvas(256,64,(c,w,h)=>{c.fillStyle='#16524f';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=8){c.fillStyle=x%16?'#1d6a66':'#0e3a38';c.fillRect(x,0,3,h);}}),emissive:'#04201e'});teal.map.wrapS=T.RepeatWrapping;teal.map.repeat.set(W/16,1);
  const seatTex=(a,b)=>{const m=new T.MeshLambertMaterial({map:texCanvas(64,64,(c,w,h)=>{for(let y=0;y<h;y+=8){c.fillStyle=(y/8)%2?a:b;c.fillRect(0,y,w,6);c.fillStyle='#5a5c5e';c.fillRect(0,y+6,w,2);}})});m.map.wrapS=m.map.wrapT=T.RepeatWrapping;return m;};
  const pal=[['#2f9a4a','#2f9a4a'],['#c8402c','#e07a2a'],['#2f9a4a','#c8402c'],['#3a6ab8','#3a6ab8'],['#e07a2a','#2f9a4a'],['#c8402c','#c8402c']].map(([a,b])=>seatTex(a,b));
  // blocks of coloured seats between stair walls
  const y0=1.4,y1=10.6,z0=34,z1=17,L=Math.hypot(y1-y0,z0-z1),ang=Math.atan2(y1-y0,z0-z1),SW=21,NB=Math.floor((W-6)/(SW+3));
  for(let i=0;i<NB;i++){const xp=-W/2+4+i*(SW+3)+SW/2,m=pal[i%pal.length].clone();m.map=m.map.clone();m.map.needsUpdate=true;m.map.repeat.set(SW/6,L/1.4);
    const b=new T.Mesh(new T.BoxGeometry(SW,.5,L),m);b.position.set(X(xp),(y0+y1)/2,F*(z0+z1)/2);b.rotation.x=F*ang;st.add(b);
    const w=box(3,1.6,L,X(xp+SW/2+1.5),(y0+y1)/2+.5,F*(z0+z1)/2,conc);w.rotation.x=F*ang;}
  box(W,y0+.2,4,0,(y0+.2)/2,F*35,conc);box(W,1.2,.3,0,1.9,F*36.9,LM('#e6e8e6'));
  // the teal glass wall, three floors of galleries with white fascias, the deep roof
  box(W-8,7,3,0,14.2,F*15,teal);box(W,1.6,4,0,11.2,F*17.4,white);
  for(let i=0;i<3;i++){const y=19+i*4.8;box(W-12,3.4,.3,0,y+1.8,F*(13.6-i*.8),glass);box(W-4,1.3,3.4,0,y,F*(15.4-i*.8),white);}
  box(W-6,34,24,0,17,F*1.5,white);
  const rf=box(W+22,1.6,40,0,35.2,F*9,LM('#dfe2e0','#262826'));rf.rotation.x=-F*.04;box(W+24,2.8,.9,0,35.8,F*29,white);box(W+24,.4,.6,0,34.2,F*29.2,LM('#9aa0a4'));
  // the taller block at the end with its curved balconies
  const ex=X(W/2+16);box(34,42,28,ex,21,F*2,white);for(let k=0;k<5;k++)box(32,2.6,.3,ex,12+k*6.4,F*16.2,glass);
  for(let k=0;k<4;k++){const c=new T.Mesh(new T.CylinderGeometry(5,5,.8,24,1,false,0,Math.PI),white);c.position.set(X(W/2+2),14+k*6.4,F*15);c.rotation.y=F>0?0:Math.PI;st.add(c);const gl=new T.Mesh(new T.CylinderGeometry(4.6,4.6,2.6,24,1,true,0,Math.PI),glass);gl.position.set(X(W/2+2),15.8+k*6.4,F*15);gl.rotation.y=F>0?0:Math.PI;st.add(gl);}
  lawnCrowd(st,F,0,W,40);signOn(st,0,11.2,F*19.5,F,48);
  // a green hedge along the outside rail in front of the stand
  const hm=LM('#2f6a2a');for(let du=-170;du<=110;du+=10){const Q=rail(POSTU+du),h=new T.Mesh(new T.BoxGeometry(10,1.1,1),hm);pAt(h,Q,0,TW+1.4,.55);faceAlong(h,Q);g.add(h);}
  place(st,u,TW+72,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function nkWorld(g,U0,span){
  const T=THREE;bandRibbon(g,U0,span,-4.4,-25.4,dirtTex(0));bandRail(g,U0,span,-25.8);   // the dirt course inside the turf
  bandRibbon(g,U0,span,-34,-46,turfTex());   // the steeplechase course, with hedges here and there
  const hm=LM('#2f5a26');for(let k=0;k<9;k++){const Q=rail(U0+span*(k+.5)/9),h=new T.Mesh(new T.BoxGeometry(1.2,1.3,11),hm);pAt(h,Q,0,-40,.65);faceOut(h,Q);g.add(h);}
  treeClumps(g,170,1907,outside(-240,120,100,320));}
VENUE3D.Nakayama={post:nkPost,stand:nkStand,world:nkWorld,front:TW+38,su:[-190,110],judge:[-30,-9]};
POSTS.Nakayama={pole:'#ffffff',disc:['#3f7a5a','#ffffff','#3f7a5a'],rim:'#ffffff'};
