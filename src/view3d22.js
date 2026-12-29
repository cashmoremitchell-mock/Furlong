/* ================= View 22: Goodwood and Sandown Park ================= */
/* ---- Goodwood, West Sussex ---- */
// The main stand under its row of scalloped cream canopies on concrete ribs, tied back by masts and cables, two floors of glazed
// boxes beneath and the crowd stepped down to the rail; the white peaked marquee roof over the stand to the left, white tents
// and yellow umbrellas to the right; the green-and-white winning post with its white ring and red-ringed disc, a yellow board
// and dark green boards along the far rail lettered with the track's name only, and the South Downs rolling away behind.
function gwPost(g){
  const T=THREE,P=rail(POSTU),gm=LM('#2f5a3a'),pw=LM('#dfe8de'),serif='Georgia,"Times New Roman",serif';
  const pg=new T.Group();pAt(pg,P,0,-1.6,0);faceOut(pg,P);g.add(pg);
  const pole=new T.Mesh(new T.BoxGeometry(.22,5.6,.22),pw);pole.position.y=2.8;pole.castShadow=true;pg.add(pole);
  const pnl=new T.Mesh(new T.BoxGeometry(.5,2.2,.12),gm);pnl.position.set(0,1.4,-.17);pg.add(pnl);
  const br=new T.Mesh(new T.BoxGeometry(.12,3.6,.12),pw);br.position.set(0,1.5,-1.2);br.rotation.x=-.6;pg.add(br);
  const ring=new T.Mesh(new T.TorusGeometry(.46,.06,8,32),pw);ring.position.y=5.55;pg.add(ring);
  const dt=texCanvas(128,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#c8202f';c.beginPath();c.arc(w/2,h/2,62,0,7);c.fill();c.fillStyle='#f6f4ef';c.beginPath();c.arc(w/2,h/2,48,0,7);c.fill();});
  const disc=new T.Mesh(new T.CircleGeometry(.55,32),new T.MeshLambertMaterial({map:dt,transparent:true,side:T.DoubleSide}));disc.position.y=4.3;pg.add(disc);
  // the yellow board on its white frame behind the post, lettered with the track's name only
  const bg=new T.Group();pAt(bg,P,-6,-9,0);faceOut(bg,P);g.add(bg);const wm=LM('#f4f4f0');
  for(const sx of [-1,1]){const l=new T.Mesh(new T.BoxGeometry(.35,10.6,.35),wm);l.position.set(sx*4.7,5.3,0);l.castShadow=true;bg.add(l);}
  const yt=faceTex(400,400,(c,w,h)=>{c.fillStyle='#f2c230';c.fillRect(0,0,w,h);c.strokeStyle='#a8322a';c.lineWidth=8;c.strokeRect(18,18,w-36,h-36);c.lineWidth=3;c.strokeRect(32,32,w-64,h-64);
    c.fillStyle='#a8322a';c.textAlign='center';c.textBaseline='middle';c.font=`700 70px ${serif}`;c.fillText('GOODWOOD',w/2,h*.46,w*.8);c.font=`600 34px ${serif}`;c.fillText('RACECOURSE',w/2,h*.62,w*.7);});
  const ym=new T.MeshLambertMaterial({map:yt}),yb=new T.Mesh(new T.BoxGeometry(9,9,.3),[wm,wm,wm,wm,ym,ym]);yb.position.y=6;bg.add(yb);
  // dark green boards along the far rail, lettered in white
  const brd=faceTex(1024,96,(c,w,h)=>{c.fillStyle='#1f3a30';c.fillRect(0,0,w,h);c.fillStyle='#f4f4f0';c.textAlign='center';c.textBaseline='middle';c.font=`600 60px ${serif}`;c.fillText('GOODWOOD',w/2,h/2+3,w*.86);});
  const bm=new T.MeshBasicMaterial({map:brd});for(let du=-140;du<=140;du+=12){if(Math.abs(du+6)<7)continue;const Q=rail(POSTU+du),b=new T.Mesh(new T.PlaneGeometry(11.6,1.3),bm);pAt(b,Q,0,-1.1,.7);faceOut(b,Q);g.add(b);}
  postOf(g,CLASSIC_POST,TW+1.5,4.4,.85);venueScreen(g,100,-62,'GOODWOOD');return true;}
function gwStand(g){
  const T=THREE,u=POSTU-130,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,X=xp=>F*xp,{box,terr}=standKit(st);
  const conc=LM('#c9c2b4','#2a2620'),glass=LM('#34404a','#0a1016'),warm=LM('#e8cf8a','#5a4410'),cream=LM('#eee8da','#3a362e'),rail2=LM('#dfe6ea');
  const fab=new T.MeshLambertMaterial({map:texCanvas(256,256,(c,w,h)=>{c.fillStyle='#e6dcc6';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,104,80,.35)';c.lineWidth=2;for(let k=-h;k<w;k+=22){c.beginPath();c.moveTo(k,0);c.lineTo(k+h,h);c.stroke();c.beginPath();c.moveTo(k+h,0);c.lineTo(k,h);c.stroke();}}),side:T.DoubleSide,emissive:'#4a4232'});
  // the main stand: the crowd stepped down to the rail, two floors of glazed boxes, a lit gallery under the canopies
  const W=250;terr(W,X(-10),.8,9.5,F*34,F*12);box(W-20,20,14,X(-10),14,F*-4,conc);
  box(W-24,4,.3,X(-10),12.6,F*3.2,glass);box(W-18,.7,5,X(-10),10.3,F*5.5,conc);box(W-18,1,.15,X(-10),11.2,F*8,rail2);
  box(W-24,4.4,.3,X(-10),18,F*3.2,warm);box(W-16,.8,6,X(-10),15.6,F*6,conc);box(W-16,1,.15,X(-10),16.5,F*8.9,rail2);for(let xp=-130;xp<=110;xp+=8)box(.3,4.4,.35,X(xp),18,F*3.4,conc);
  box(W-24,3,.3,X(-10),22.4,F*1.2,warm);box(42,2.6,4,X(-5),8.8,F*9.2,conc);
  // ten scalloped canopies on concrete ribs, rising to the front, masts and ties behind
  const NB=10,BW=24.5,x0=-10-NB*BW/2;
  for(let b=0;b<NB;b++){const cx=x0+(b+.5)*BW,NI=12,NJ=8,pos=[],ix=[];
    for(let i=0;i<=NI;i++)for(let j=0;j<=NJ;j++){const t=i/NI,sj=j/NJ,xl=(t-.5)*BW,zz=-8+sj*33,y=24.5+sj*3.2+Math.sin(Math.PI*t)*(1.2+sj*4);pos.push(F*(cx+xl),y,F*zz);}
    for(let i=0;i<NI;i++)for(let j=0;j<NJ;j++){const a=i*(NJ+1)+j,c=a+NJ+1;ix.push(a,c,a+1,a+1,c,c+1);}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));const uv=[];for(let i=0;i<=NI;i++)for(let j=0;j<=NJ;j++)uv.push(i/NI,j/NJ);geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();
    const m=new T.Mesh(geo,fab);m.castShadow=true;st.add(m);}
  for(let b=0;b<=NB;b++){const xb=x0+b*BW,rib=box(1.3,1.5,34,X(xb),26.1,F*8.6,conc);rib.rotation.x=-F*Math.atan2(3.2,33);
    box(.45,7,.45,X(xb),31,F*-6,conc);const ca=new T.Mesh(new T.CylinderGeometry(.05,.05,Math.hypot(31,6.7),4),LM('#6a6e72'));ca.position.set(X(xb),31.15,F*9.5);ca.rotation.x=Math.atan2(F*31,-6.7);st.add(ca);}
  // the stand to the left under the white peaked marquee roof, its red brick parapet and balconies
  terr(110,X(-205),.8,8,F*32,F*14);box(100,12,14,X(-205),6,F*6,cream);box(96,4,.3,X(-205),9.8,F*13.2,glass);box(100,1,.15,X(-205),8,F*14.6,LM('#f4f4f0'));box(44,3,.5,X(-180),2.2,F*15,LM('#9a4a32'));
  const tent=new T.MeshLambertMaterial({color:'#f6f6f2',emissive:'#3a3a38',side:T.DoubleSide});
  for(const xp of [-232,-180]){const c=new T.Mesh(new T.ConeGeometry(30,10,4,1,true),tent);c.rotation.y=Math.PI/4;c.scale.z=.55;c.position.set(X(xp),17,F*8);st.add(c);box(.5,14,.5,X(xp),21,F*8,LM('#d8d8d4'));
    const fl=new T.Mesh(new T.PlaneGeometry(2.2,1.4),new T.MeshLambertMaterial({color:'#f0c400',side:T.DoubleSide}));fl.position.set(X(xp)+F*1.2,27.4,F*8);st.add(fl);}
  // white tents and yellow umbrellas to the right, a big tree among them
  const wt=LM('#f6f6f2','#3a3a38');for(const xp of [150,176,204,230]){box(20,3,14,X(xp),1.5,F*16,wt);const c=new T.Mesh(new T.ConeGeometry(14,4.5,4),wt);c.rotation.y=Math.PI/4;c.scale.z=.7;c.position.set(X(xp),5.25,F*16);st.add(c);}
  const ym=new T.MeshLambertMaterial({color:'#e8c53a',side:T.DoubleSide});for(let xp=146;xp<=236;xp+=9){const c=new T.Mesh(new T.ConeGeometry(2,.8,8,1,true),ym);c.position.set(X(xp),2.8,F*30);st.add(c);box(.1,2.8,.1,X(xp),1.4,F*30,wt);}
  const tk=box(1.2,7,1.2,X(168),3.5,F*-2,LM('#4a3a2a')),cr=new T.Mesh(new T.SphereGeometry(9,14,10),LM('#3e5e2a'));cr.scale.y=.8;cr.position.set(X(168),12,F*-2);st.add(cr);
  lawnCrowd(st,F,X(10),480,40);signOn(st,X(-5),8.8,F*11.25,F,36);
  place(st,u,TW+70,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function gwWorld(g,U0,span){
  const T=THREE;treeClumps(g,130,1802,outside(-420,140,90,300));
  // the South Downs behind the far rail: long rolling hills patched with fields and woods, beyond the whole course
  const pts=[];for(let i=0;i<160;i++){const Q=rail(i*CIRC/160);pts.push([Q.x,Q.z]);}
  const ft=texCanvas(512,512,(c,w,h)=>{const rr=mulberry(31),cols=['#6f9a48','#86a85a','#a9b56a','#c9bd7a','#5e8a3e','#7fa24f','#b8b072'];for(let y=0;y<h;y+=32+rr()*20)for(let x=0;x<w;){const ww=40+rr()*90;c.fillStyle=cols[Math.floor(rr()*cols.length)];c.fillRect(x,y,ww,52);x+=ww;}
    c.strokeStyle='rgba(40,60,30,.55)';c.lineWidth=3;for(let i=0;i<26;i++){c.beginPath();c.moveTo(rr()*w,rr()*h);c.lineTo(rr()*w,rr()*h);c.stroke();}
    c.fillStyle='rgba(38,64,32,.85)';for(let i=0;i<16;i++){c.beginPath();c.ellipse(rr()*w,rr()*h,20+rr()*50,8+rr()*18,rr()*3,0,7);c.fill();}});
  const hm=new T.MeshLambertMaterial({map:ft}),rr=mulberry(1066);
  // hills in a wide band across from the stands, each kept clear of the course
  const Q=rail(POSTU-150),yaw=Math.atan2(-Q.tz,Q.tx);let made=0;
  for(let k=0;k<160&&made<10;k++){const along=-1300+rr()*2600,dist=420+rr()*800,R=220+rr()*260,H=45+rr()*75,zs=.45+rr()*.3,cx=Q.x+Q.tx*along-Q.nx*dist,cz=Q.z+Q.tz*along-Q.nz*dist,rot=yaw+(rr()-.5)*.5;
    const c=Math.cos(rot),sn=Math.sin(rot),hit=pts.some(([x,z])=>{const dx=x-cx,dz=z-cz,lx=dx*c-dz*sn,lz=dx*sn+dz*c;return (lx/(R+60))**2+(lz/(R*zs+60))**2<1;});if(hit)continue;
    const h=new T.Mesh(new T.SphereGeometry(1,28,12,0,Math.PI*2,0,Math.PI/2),hm);h.scale.set(R,H,R*zs);h.position.set(cx,-3,cz);h.rotation.y=rot;g.add(h);made++;}}
VENUE3D.Goodwood={post:gwPost,stand:gwStand,world:gwWorld,front:TW+36,su:[-410,130],judge:[-30,-9],noPines:true};

/* ---- Sandown Park, Surrey ---- */
// One long stand: a deep flat canopy whose underside is all diagonal slats, a concrete edge along the front, three floors of glass
// with balconies beneath, the crowd stepped down to the white rails, a glass stair tower at the end, and big old trees behind;
// on the far side red boards lettered with the track's name round the white Sandown Park sign with its blue diamonds, and
// the green winning post with its orange disc.
function snkPost(g){
  const T=THREE,P=rail(POSTU),sans='"Saira Condensed","Arial Narrow",Arial,sans-serif',gm=LM('#2a5a3a'),wm=LM('#f4f4f0');
  const pg=new T.Group();pAt(pg,P,0,-1.5,0);faceOut(pg,P);g.add(pg);
  const pole=new T.Mesh(new T.BoxGeometry(.24,4.4,.24),gm);pole.position.y=2.2;pole.castShadow=true;pg.add(pole);const tp=new T.Mesh(new T.BoxGeometry(.26,.9,.26),wm);tp.position.y=3.9;pg.add(tp);
  const od=new T.Mesh(new T.CylinderGeometry(.42,.42,.06,28),LM('#f07a1e','#3a1804'));od.rotation.x=Math.PI/2;od.position.y=4.75;pg.add(od);
  for(const al of [-14,-12.6]){const p=new T.Group();pAt(p,P,al,-1.5,0);faceOut(p,P);g.add(p);const bt=texCanvas(16,128,(c,w,h)=>{for(let k=0;k<6;k++){c.fillStyle=k%2?'#f4f4f0':'#2a5a3a';c.fillRect(0,k*h/6,w,h/6+1);}}),m=new T.Mesh(new T.BoxGeometry(.2,3.6,.2),new T.MeshLambertMaterial({map:bt}));m.position.y=1.8;p.add(m);}
  // red boards along the far rail lettered with the track's name, the white sign with blue diamonds in the middle
  const rb=faceTex(1024,180,(c,w,h)=>{c.fillStyle='#c8242c';c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font=`700 104px ${sans}`;c.fillText('SANDOWN PARK',w/2,h/2+6,w*.84);});
  const rm=new T.MeshBasicMaterial({map:rb});for(let du=-130;du<=130;du+=14){if(Math.abs(du-14)<8)continue;const Q=rail(POSTU+du),b=new T.Mesh(new T.PlaneGeometry(14,2.6),rm);pAt(b,Q,0,-5,1.3);faceOut(b,Q);g.add(b);}
  const sg=faceTex(1024,160,(c,w,h)=>{c.fillStyle='#f8f8f6';c.fillRect(0,0,w,h);c.strokeStyle='#5a7a9a';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#2c3e58';c.textAlign='center';c.textBaseline='middle';c.font='500 86px Georgia,"Times New Roman",serif';c.fillText('SANDOWN PARK',w/2,h/2+4,w*.6);
    c.fillStyle='#5a8ab8';for(const x0 of [70,w-190])for(let k=0;k<3;k++){const x=x0+k*40,y=h/2;c.beginPath();c.moveTo(x,y-16);c.lineTo(x+16,y);c.lineTo(x,y+16);c.lineTo(x-16,y);c.closePath();c.fill();}});
  const sQ=rail(POSTU+14),sb=new T.Mesh(new T.BoxGeometry(16,2.6,.25),[wm,wm,wm,wm,new T.MeshBasicMaterial({map:sg}),new T.MeshBasicMaterial({map:sg})]);pAt(sb,sQ,0,-4.6,3.2);faceOut(sb,sQ);g.add(sb);
  postOf(g,CLASSIC_POST,TW+1.5,4.4,.85);venueScreen(g,-50,-50,'SANDOWN PARK');return true;}
function snkStand(g){
  const T=THREE,u=POSTU-100,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,X=xp=>F*xp,{box,terr}=standKit(st),W=270;
  const conc=LM('#c8c1b2','#2a2620'),glass=LM('#3a4854','#0a1016'),rail2=LM('#e4eaee'),white=LM('#f2f3f1','#2e2f2e');
  // the crowd stepped down to the rail with white railings across the terraces
  terr(W,0,.8,6,F*36,F*20);terr(W,0,6.5,11,F*19,F*10);for(const [y,z] of [[2.2,F*31],[4.4,F*25],[8.4,F*15]])box(W,.9,.1,0,y,z,rail2);
  // three floors of glass with balconies, under the deep canopy
  box(W-10,21,14,0,19.5,F*-2,conc);
  for(let i=0;i<3;i++){const y=12.5+i*5.6;box(W-14,4.2,.3,0,y,F*5.2,glass);box(W-6,.7,4.4,0,y-2.2,F*7,conc);box(W-6,1,.12,0,y-1.3,F*9.1,rail2);}
  for(let xp=-W/2+10;xp<W/2-6;xp+=9)box(.6,17,.6,X(xp),18,F*5.4,conc);
  const sl=new T.MeshLambertMaterial({map:texCanvas(512,256,(c,w,h)=>{c.fillStyle='#c7a49a';c.fillRect(0,0,w,h);c.strokeStyle='#5a4a44';c.lineWidth=14;for(let x=-h;x<w+h;x+=64){c.beginPath();c.moveTo(x,h);c.lineTo(x+h*.9,0);c.stroke();}c.fillStyle='rgba(255,255,255,.12)';c.fillRect(0,0,w,h*.15);}),emissive:'#1a1210'});
  sl.map.wrapS=T.RepeatWrapping;sl.map.repeat.set(W/32,1);const cm=conc;
  const roof=new T.Mesh(new T.BoxGeometry(W+4,.8,32),[cm,cm,cm,sl,cm,cm]);roof.position.set(0,30.3,F*9.5);roof.rotation.x=-F*Math.atan2(2,32);st.add(roof);
  box(W+6,2.4,.9,0,31.4,F*25.6,conc);box(W+6,.5,1.2,0,30,F*25.4,LM('#9a948a'));
  // the glass stair tower at the end
  const ex=X(W/2+8);box(16,28,18,ex,14,F*2,white);box(14,22,.3,ex,15,F*11.2,LM('#9fb6c4','#1a2a34'));
  lawnCrowd(st,F,0,W,44);signOn(st,X(-60),10.3,F*9.4,F,44);
  place(st,u,TW+72,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function snkWorld(g,U0,span){treeClumps(g,190,1875,outside(-260,80,60,260));}
VENUE3D['Sandown Park']={post:snkPost,stand:snkStand,world:snkWorld,front:TW+36,su:[-250,60],judge:[-30,-9],noPines:true};
