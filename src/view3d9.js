/* ================= View 9: ParisLongchamp, Leopardstown and Churchill Downs (dirt, and the turf course inside it) ================= */
// No sponsor names or logos anywhere: boards carry the track's name, the race's name or FURLONG.
const faceOut=(o,P)=>{o.rotation.y=Math.atan2(P.nx,P.nz);return o;};   // local +z towards the stands side, on either running direction
function bandRibbon(g,U0,span,o0,o1,tex){ // a strip of surface running round the course between two offsets from the inside rail
  const T=THREE,N=STRAIGHT?160:520,pos=[],uv=[],ix=[];
  for(let i=0;i<=N;i++){const u=U0+i/N*span,P=rail(u);for(const o of [o0,o1])pos.push(P.x+P.nx*o,.025,P.z+P.nz*o);uv.push(u/18,0,u/18,1);}
  for(let i=0;i<N;i++){const a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3);}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();
  const m=new T.Mesh(geo,new T.MeshLambertMaterial({map:tex,side:T.DoubleSide}));m.receiveShadow=true;g.add(m);}
function bandRail(g,U0,span,o){ // a plain white running rail
  const T=THREE,white=LM('#ffffff'),n=STRAIGHT?80:240,pts=[];for(let i=0;i<n;i++){const P=rail(U0+i/(STRAIGHT?n-1:n)*span);pts.push(new T.Vector3(P.x+P.nx*o,1.05,P.z+P.nz*o));}
  g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,!STRAIGHT),STRAIGHT?200:720,.08,5,!STRAIGHT),white));
  const cnt=Math.floor(span/7),im=new T.InstancedMesh(new T.BoxGeometry(.1,1.05,.1),white,cnt),m=new T.Matrix4();
  for(let i=0;i<cnt;i++){const P=rail(U0+i*7);m.makeTranslation(P.x+P.nx*o,.52,P.z+P.nz*o);im.setMatrixAt(i,m);}g.add(im);}
function dirtTex(wet){ // a harrowed dirt surface: fine lines running with the course; darker and glossier the wetter it is
  const base=[['#7a5a3d','#6e5137'],['#64492f','#5a422b'],['#4c3726','#443122']][wet||0];
  const t=texCanvas(8,64,(c,w,h)=>{const rr=mulberry(31);for(let y=0;y<h;y++){c.fillStyle=base[rr()<.5?0:1];c.fillRect(0,y,w,1);if(rr()<.18){c.fillStyle=wet?'rgba(255,255,255,.08)':'rgba(70,46,26,.22)';c.fillRect(0,y,w,1);}}});
  t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;}
function turfTex(){const t=texCanvas(4,1,(c)=>{c.fillStyle='#47913a';c.fillRect(0,0,2,1);c.fillStyle='#3e8433';c.fillRect(2,0,2,1);});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.NearestFilter;return t;}
function treeClumps(g,n,seed,where){ // round-headed trees (oaks, chestnuts) in clumps: where(rr) returns [x,z] or null
  const T=THREE,rr=mulberry(seed),crowns=new T.InstancedMesh(new T.SphereGeometry(1,9,7),LM('#ffffff'),n),trunks=new T.InstancedMesh(new T.CylinderGeometry(.35,.5,1,6),LM('#4a3626'),n),m=new T.Matrix4(),q=new T.Quaternion(),s=new T.Vector3(),p=new T.Vector3();
  const cols=['#3b6b2e','#355f29','#46773a','#2f5826'].map(c=>new T.Color(c));let k=0;
  for(let i=0;i<n*3&&k<n;i++){const at=where(rr);if(!at)continue;const sc=6+rr()*5;
    s.set(sc,sc*(.8+rr()*.35),sc);p.set(at[0],sc*1.35+3,at[1]);m.compose(p,q,s);crowns.setMatrixAt(k,m);crowns.setColorAt(k,cols[k%4]);
    s.set(1,sc*.9,1);p.set(at[0],sc*.45,at[1]);m.compose(p,q,s);trunks.setMatrixAt(k,m);k++;}
  crowns.count=trunks.count=k;if(crowns.instanceColor)crowns.instanceColor.needsUpdate=true;g.add(crowns,trunks);}
const outside=(du0,du1,off0,off1)=>rr=>{const u=rr()*CIRC,du=((u-POSTU)%CIRC+CIRC)%CIRC,d=du>CIRC/2?du-CIRC:du;if(d>du0&&d<du1)return null;const P=rail(u),o=TW+off0+rr()*(off1-off0);return [P.x+P.nx*o,P.z+P.nz*o];};

/* ---- ParisLongchamp: the red backdrop at the post, the stacked gold stand, the windmill and the Bois de Boulogne ---- */
function archIcon(c,x,y,s,col){c.fillStyle=col;c.beginPath();c.moveTo(x-s,y+s*.9);c.lineTo(x-s,y-s*.55);c.lineTo(x+s,y-s*.55);c.lineTo(x+s,y+s*.9);c.lineTo(x+s*.42,y+s*.9);c.lineTo(x+s*.42,y+s*.15);
  c.arc(x,y+s*.15,s*.42,0,Math.PI,true);c.lineTo(x-s*.42,y+s*.9);c.closePath();c.fill();c.fillRect(x-s*1.12,y-s*.78,s*2.24,s*.18);}   // a triumphal arch, plain
function lcPost(g){
  const T=THREE,P=rail(POSTU),red='#c8102e',rm=new T.MeshStandardMaterial({color:red,roughness:.55});
  const dg=new T.Group();pAt(dg,P,0,-6.2,0);faceOut(dg,P);g.add(dg);
  const W=16,H=7.4,y0=1.2,sans='"Saira Condensed","Arial Narrow",Arial,sans-serif';
  const bt=faceTex(1024,480,(c,w,h)=>{c.fillStyle=red;c.fillRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';
    [[.42,0],[.62,1],[.82,0]].forEach(([y,o])=>{for(let i=0;i<3;i++){const x=w*(.18+i*.32),k=(i+o)%3;
      if(k===1)archIcon(c,x,h*y,26,'#ffffff');else{c.fillStyle='#ffffff';c.font=`700 ${k?44:34}px ${sans}`;c.fillText(k?'FURLONG':'PARISLONGCHAMP',x,h*y);}}});});
  const fm=new T.MeshStandardMaterial({map:bt,roughness:.6}),board=new T.Mesh(new T.BoxGeometry(W,H,.4),[rm,rm,rm,rm,fm,fm]);board.position.y=y0+H/2;board.castShadow=true;dg.add(board);
  for(const sx of [-1,1]){const leg=new T.Mesh(new T.BoxGeometry(.4,y0,.4),LM('#8a1022'));leg.position.set(sx*(W/2-1),y0/2,0);dg.add(leg);}
  // the round badge across the top edge: white ring lettered in red, a white arch in the middle
  const R=2.7,cy=y0+H+.5,bdg=faceTex(512,512,(c,w,h)=>{const cx=w/2,cc=h/2;c.fillStyle='#ffffff';c.beginPath();c.arc(cx,cc,254,0,7);c.fill();c.fillStyle=red;c.beginPath();c.arc(cx,cc,176,0,7);c.fill();
    c.strokeStyle=red;c.lineWidth=6;c.beginPath();c.arc(cx,cc,246,0,7);c.stroke();
    arcText(c,'PARISLONGCHAMP',cx,cc,214,152,28,`700 54px ${sans}`,red);arcText(c,"PRIX DE L'ARC DE TRIOMPHE",cx,cc,214,204,336,`700 40px ${sans}`,red);archIcon(c,cx,cc+6,82,'#ffffff');});
  const rim=new T.Mesh(new T.CylinderGeometry(R,R,.3,48,1,true),LM('#ffffff'));rim.rotation.x=Math.PI/2;rim.position.set(0,cy,.12);dg.add(rim);
  const bg=new T.Group();bg.position.set(0,cy,.12);dg.add(bg);twoFaced(bg,new T.CircleGeometry(R,48),new T.MeshStandardMaterial({map:bdg,roughness:.5}),.15);
  // the post: a slim white column with the camera head, just inside the rail on the line
  const pm=new T.MeshStandardMaterial({color:'#f6f6f4',roughness:.35}),post=new T.Group();pAt(post,P,0,-1.1,0);faceOut(post,P);g.add(post);
  const col=new T.Mesh(new T.BoxGeometry(.34,7.4,.34),pm);col.position.y=3.7;col.castShadow=true;post.add(col);
  const head=new T.Mesh(new T.BoxGeometry(.8,1,.66),pm);head.position.y=6.9;post.add(head);const win=new T.Mesh(new T.PlaneGeometry(.56,.42),new T.MeshBasicMaterial({color:'#1d2630'}));win.position.set(0,6.95,.34);post.add(win);
  const line=new T.Mesh(new T.PlaneGeometry(.05,6.2),new T.MeshBasicMaterial({color:'#111111'}));line.position.set(0,3.2,.175);post.add(line);
  // red boards along the inside rail either side of the post, lettered in white
  const brd=faceTex(1024,96,(c,w,h)=>{c.fillStyle=red;c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font='700 54px Georgia,"Times New Roman",serif';c.fillText("PRIX DE L'ARC DE TRIOMPHE",w/2,h/2+3,w*.92);});
  const bm=new T.MeshBasicMaterial({map:brd});
  for(let du=-96;du<=96;du+=12){if(Math.abs(du)<5)continue;const Q=rail(POSTU+du),b=new T.Mesh(new T.PlaneGeometry(11.6,1.1),bm);pAt(b,Q,0,-.95,.58);faceOut(b,Q);g.add(b);}
  postOf(g,POSTS.ParisLongchamp,TW+1.5,4.4,.85);return true;}
function lcStand(g){
  const T=THREE,u=POSTU-60,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st);
  const champ=LM('#d9c391','#2a2208'),slab=LM('#e9e1cd','#3a362c'),glass=LM('#5d7c92','#0c1822'),yel=LM('#dcb53c','#2c2204'),dark=LM('#4a4640'),len=200;
  const lv=faceTex(512,32,(c,w,h)=>{c.fillStyle='#b8933f';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=8){c.fillStyle='#e2c475';c.fillRect(x,0,4,h);}});lv.wrapS=THREE.RepeatWrapping;
  terr(len*.86,-len*.05,.6,5.4,F*25,F*12);box(len,7,26,0,3.5,-F*1,champ);
  const deck=(y,L,x,zf,zb)=>{const t=lv.clone();t.needsUpdate=true;t.repeat.set(L/8,1);
    box(L,.8,zf-zb,x,y,F*(zf+zb)/2,slab);box(L,1.5,.3,x,y+1.15,F*(zf-.15),new T.MeshLambertMaterial({map:t,emissive:'#2a1e06'}));
    box(L-6,1.2,2,x,y+1,F*(zf-2.4),crowdMat(L-6,1.2));box(L-4,3.6,.3,x,y+2.6,F*(zf-5),glass);box(L-4,3.6,zf-zb-6,x,y+2.6,F*((zf-5+zb)/2),champ);};
  deck(7.4,len,0,27,-15);deck(12.4,len-22,10,29,-13);deck(17.4,len-52,24,31,-11);
  box(64,4.6,30,52,20.6,F*12,glass);box(len-72,.7,44,34,23.3,F*11,slab);box(len-72,.5,.3,34,23.1,F*33,LM('#cfc6ad'));   // the glass top floor and the long thin roof
  box(14,15,12,-58,7.5,-F*6,yel);box(14,15,12,46,7.5,-F*6,yel);box(10,9,10,-90,4.5,-F*6,dark);
  for(let i=0;i<4;i++){const m=new T.Mesh(new T.BoxGeometry(.6,22,.6),LM('#2a2a2a'));m.position.set(len/2+16+i*9,11,-F*(i%2?4:10));st.add(m);const top=new T.Mesh(new T.BoxGeometry(5,.4,5),LM('#2a2a2a'));top.position.set(len/2+16+i*9,22,-F*(i%2?4:10));st.add(top);}
  // the big cedar at the end of the stand
  const cedar=new T.Group();cedar.position.set(len/2+44,0,F*14);st.add(cedar);const tk=new T.Mesh(new T.CylinderGeometry(.7,1,12,7),LM('#4a3626'));tk.position.y=6;cedar.add(tk);
  for(let i=0;i<5;i++){const cn=new T.Mesh(new T.ConeGeometry(9-i*1.5,5,9),LM('#243f22'));cn.position.y=8+i*4.2;cn.scale.y=.8;cedar.add(cn);}
  lawnCrowd(st,F,-10,len*.8,34);signOn(st,0,8.6,F*27.3,F,46);
  place(st,u,TW+72,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function lcWorld(g){
  const T=THREE;treeClumps(g,170,61,outside(-200,60,95,300));
  treeClumps(g,40,62,rr=>{const u=rr()*CIRC,P=rail(u),o=-(70+rr()*60);return [P.x+P.nx*o,P.z+P.nz*o];});
  // the windmill out by the far turn: a round stone tower, a dark cap and four sails
  const u=POSTU+CIRC*.52,P=rail(u),mill=new T.Group();pAt(mill,P,0,TW+55,0);faceOut(mill,P);mill.rotation.y+=Math.PI;g.add(mill);
  const tw=new T.Mesh(new T.CylinderGeometry(3,3.8,13,16),LM('#ddd3bf'));tw.position.y=6.5;tw.castShadow=true;mill.add(tw);
  const cap=new T.Mesh(new T.ConeGeometry(3.6,4.2,16),LM('#3e3a36'));cap.position.y=15.1;mill.add(cap);
  const hub=new T.Group();hub.position.set(0,12.2,3.4);hub.rotation.z=.4;mill.add(hub);
  for(let i=0;i<4;i++){const sl=new T.Mesh(new T.BoxGeometry(1.5,10.5,.15),LM('#efe8da'));sl.position.y=5.4;const arm=new T.Group();arm.rotation.z=i*Math.PI/2;arm.add(sl);hub.add(arm);}
  for(let i=0;i<3;i++){const d=new T.Mesh(new T.PlaneGeometry(1,1.6),new T.MeshBasicMaterial({color:'#3a3026'}));d.position.set(0,1.6+i*4.2,3.62+i*-.25);mill.add(d);}}

/* ---- Leopardstown: the big stand under its deep flat roof, a lighting gantry on top, the Dublin mountains behind ---- */
function leoStand(g){
  const T=THREE,u=POSTU-80,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st);
  const conc=LM('#cfccc3','#2a2924'),glass=LM('#34495a','#0a1218'),roofM=LM('#3b4045'),white=LM('#efefea','#3a3a38'),len=210;
  const fas=faceTex(512,32,(c,w,h)=>{c.fillStyle='#2f3438';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=6){c.fillStyle='#4a5157';c.fillRect(x,0,2,h);}});fas.wrapS=THREE.RepeatWrapping;fas.repeat.set(len/6,1);
  terr(len,0,.6,6,F*31,F*17);box(len,6,20,0,3,F*7,conc);box(len-8,2.4,.3,0,3.6,F*17.2,glass);
  terr(len-30,-6,9,15.5,F*24,F*10);box(len-24,1,18,-6,8.6,F*16,conc);
  for(let x=-len/2+8;x<=len/2-8;x+=16)box(1,9,1,x,4.5,F*17.4,white);   // the pillars along the front
  box(len-16,6,.4,-4,19,F*12,glass);box(len-16,10,18,-4,15,F*2,conc);
  box(len+10,1.3,42,0,24.4,F*12,roofM);box(len+10,2.6,.5,0,24.6,F*33.2,new T.MeshLambertMaterial({map:fas}));
  for(let x=-len/2;x<=len/2;x+=21)box(1.2,10,1.2,x,19.5,-F*7,conc);
  // the lighting gantry: a steel truss along the roof at one end
  const steel=LM('#9aa1a8');for(let i=0;i<=8;i++){const x=-len/2+4+i*8;box(.35,8,.35,x,29,F*4,steel);if(i<8){const d=new T.Mesh(new T.BoxGeometry(.25,11.3,.25),steel);d.position.set(x+4,29,F*4);d.rotation.z=i%2?.78:-.78;st.add(d);}}
  box(66,.4,.4,-len/2+36,33,F*4,steel);box(66,.4,.4,-len/2+36,25.4,F*4,steel);
  // the lower modern building at the far end with its white canopy
  box(72,9,26,len/2+46,4.5,F*2,white);box(70,4,.3,len/2+46,6,F*15.2,glass);box(78,.7,34,len/2+46,9.4,F*6,white);
  lawnCrowd(st,F,0,len,40);signOn(st,0,24.6,F*33.5,F,50);
  place(st,u,TW+70,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function leoWorld(g){
  const T=THREE;treeClumps(g,140,71,outside(-230,130,90,260));
  // the Dublin mountains: long low hills in the haze beyond the back straight
  const hm=new T.MeshLambertMaterial({color:'#4f6d5c'}),u0=POSTU+CIRC*.5,rr=mulberry(72);
  for(let i=0;i<11;i++){const P=rail(u0+(i-5)*CIRC*.05),o=TW+1000+rr()*300,h=new T.Mesh(new T.SphereGeometry(1,18,8,0,Math.PI*2,0,Math.PI/2),hm);h.scale.set(420+rr()*300,38+rr()*46,160+rr()*80);h.position.set(P.x+P.nx*o,-2,P.z+P.nz*o);h.rotation.y=Math.atan2(P.tx,P.tz);g.add(h);}}

/* ---- Churchill Downs: the finish pillar with its gold ball, the lamp, the infield board; the twin spires on the stand ---- */
function cdPost(g){
  const T=THREE,P=rail(POSTU),turf=TNAME==='Churchill Downs (Turf)',white=new T.MeshStandardMaterial({color:'#f4f3ef',roughness:.4}),gold=new T.MeshStandardMaterial({color:'#c9a24a',metalness:.85,roughness:.28});
  const pillar=(along,across,h,word)=>{const pg=new T.Group();pAt(pg,P,along,across,0);faceOut(pg,P);g.add(pg);
    const tx=word?faceTex(128,640,(c,w,hh)=>{c.fillStyle='#f4f3ef';c.fillRect(0,0,w,hh);c.fillStyle='#141414';c.textAlign='center';c.textBaseline='middle';c.font='italic 700 92px Georgia,"Times New Roman",serif';[...word].forEach((ch,i)=>c.fillText(ch,w/2,hh*(.12+i*.155)));}):null;
    const fm=tx?new T.MeshStandardMaterial({map:tx,roughness:.4}):white,b=new T.Mesh(new T.BoxGeometry(.9,h,.9),[white,white,white,white,fm,fm]);b.position.y=h/2+.5;b.castShadow=true;pg.add(b);
    const base=new T.Mesh(new T.BoxGeometry(1.2,.5,1.2),white);base.position.y=.25;pg.add(base);const cap=new T.Mesh(new T.BoxGeometry(1.15,.3,1.15),white);cap.position.y=h+.65;pg.add(cap);
    const ball=new T.Mesh(new T.SphereGeometry(.48,20,14),gold);ball.position.y=h+1.3;ball.castShadow=true;pg.add(ball);return pg;};
  pillar(0,-1.6,5.6,'FINISH');pillar(-44,turf?TW+4:-16,4.2,null);
  // the lamp: a black post with a cluster of globes
  const lp=new T.Group();pAt(lp,P,4.5,-2.2,0);g.add(lp);const blk=LM('#1a1a1a'),glow=new T.MeshStandardMaterial({color:'#fff3cf',emissive:'#ffcf7a',emissiveIntensity:.8,roughness:.3});
  const pole=new T.Mesh(new T.CylinderGeometry(.13,.18,7,10),blk);pole.position.y=3.5;lp.add(pole);
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2,arm=new T.Mesh(new T.BoxGeometry(.9,.07,.07),blk);arm.position.set(Math.cos(a)*.45,6.6,Math.sin(a)*.45);arm.rotation.y=-a;lp.add(arm);const gl=new T.Mesh(new T.SphereGeometry(.3,12,10),glow);gl.position.set(Math.cos(a)*.9,6.85,Math.sin(a)*.9);lp.add(gl);}
  const top=new T.Mesh(new T.SphereGeometry(.3,12,10),glow);top.position.y=7.35;lp.add(top);
  // the infield board: amber figures and the track's name, nothing else
  const bd=new T.Group();pAt(bd,P,-20,turf?-62:-70,0);faceOut(bd,P);g.add(bd);
  const bt=faceTex(1024,256,(c,w,h)=>{c.fillStyle='#111214';c.fillRect(0,0,w,h);c.fillStyle='#f2f2f2';c.textAlign='center';c.textBaseline='middle';c.font='700 54px "Saira Condensed",Arial,sans-serif';c.fillText('CHURCHILL DOWNS',w/2,40);
    c.font='700 40px "Courier New",monospace';const rr=mulberry(5);for(let r=0;r<4;r++)for(let k=0;k<6;k++){c.fillStyle=k%2?'#ff9a2a':'#ffd34d';c.fillText(String(100000+Math.floor(rr()*899999)).slice(0,6),90+k*168,104+r*38);}});
  const bm=new T.MeshBasicMaterial({map:bt}),board=new T.Mesh(new T.BoxGeometry(44,11,.8),[LM('#111214'),LM('#111214'),LM('#111214'),LM('#111214'),bm,bm]);board.position.y=9.5;bd.add(board);
  for(const sx of [-1,1]){const lg=new T.Mesh(new T.BoxGeometry(1,4,1),LM('#2a2b2e'));lg.position.set(sx*16,2,0);bd.add(lg);}
  postOf(g,POSTS['Churchill Downs'],turf?TW+1.5:TW+1.5,4.4,.85);return true;}
function cdStand(g){
  const T=THREE,turf=TNAME==='Churchill Downs (Turf)',u=POSTU-60,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st);
  const white=LM('#f2f1ec','#3a3a38'),roofM=LM('#4a4f56'),green=LM('#1f6b3e','#06180c'),len=190;
  terr(len,0,.6,5.2,F*30,F*18);
  const aw=new T.Mesh(new T.BoxGeometry(len,.3,6),green);aw.position.set(0,5.6,F*18);aw.rotation.x=F*.25;st.add(aw);   // the green awning along the lower level
  box(len,6,.4,0,8.6,F*16.6,crowdMat(len,6));box(len,.6,14,0,5.9,F*10,white);terr(len-10,0,6.4,14,F*16,F*4);
  for(let x=-len/2+6;x<=len/2-6;x+=12)box(.6,12,.6,x,12,F*15.2,white);
  // flags along the front of the roof
  const fl=faceTex(512,32,(c,w,h)=>{const cols=['#c62828','#ffffff','#1565c0','#2e7d32','#f9a825','#6a1b9a','#e65100','#00838f'];for(let i=0;i<32;i++){c.fillStyle=cols[i%cols.length];c.fillRect(i*16+1,2,14,h-4);}});fl.wrapS=THREE.RepeatWrapping;fl.repeat.set(len/40,1);
  box(len,1.4,.2,0,17.4,F*15,new T.MeshLambertMaterial({map:fl}));
  // the roof: deep, dark grey, sloping back to a ridge
  const sh=new T.Shape();sh.moveTo(F*17,18);sh.lineTo(F*15,18);sh.lineTo(F*-4,25);sh.lineTo(F*-12,25);sh.lineTo(F*-12,18.4);sh.lineTo(F*17,18.4);
  const rg=new T.ExtrudeGeometry(sh,{depth:len,bevelEnabled:false});rg.translate(0,0,-len/2);const roof=new T.Mesh(rg,roofM);roof.rotation.y=-Math.PI/2;st.add(roof);
  box(len,1.2,.4,0,18.2,F*17,white);
  // two white gables on the roof front, and the twin spires behind them
  for(const gx of [-34,34]){const gs=new T.Shape();gs.moveTo(-13,0);gs.lineTo(13,0);gs.lineTo(0,8.5);gs.closePath();const ge=new T.ExtrudeGeometry(gs,{depth:1.2,bevelEnabled:false});ge.translate(0,0,-.6);
    const gm=new T.Mesh(ge,white);gm.position.set(gx,18.4,F*14.6);st.add(gm);const inner=new T.Mesh(new T.ShapeGeometry(gs),roofM);inner.scale.set(.82,.78,1);inner.position.set(gx,19.2,F*(15.25));if(F<0)inner.rotation.y=Math.PI;st.add(inner);
    const sp=new T.Group();sp.position.set(gx*.86,24,F*4);st.add(sp);
    const tw=new T.Mesh(new T.CylinderGeometry(2.4,2.6,7,8),white);tw.position.y=3.5;sp.add(tw);
    for(let k=0;k<8;k++){const a=k/8*Math.PI*2+Math.PI/8,o=new T.Mesh(new T.PlaneGeometry(.9,2.6),new T.MeshBasicMaterial({color:'#2b2f36'}));o.position.set(Math.sin(a)*2.42,3.9,Math.cos(a)*2.42);o.rotation.y=a;sp.add(o);}
    const ring=new T.Mesh(new T.CylinderGeometry(2.9,2.9,.5,8),white);ring.position.y=7.2;sp.add(ring);
    const cone=new T.Mesh(new T.ConeGeometry(2.7,13,8),roofM);cone.position.y=13.9;sp.add(cone);const fin=new T.Mesh(new T.SphereGeometry(.3,8,6),white);fin.position.y=20.6;sp.add(fin);}
  // the newer white stand beside it, with glass boxes up top
  box(70,30,30,len/2+40,15,-F*1,white);for(let i=0;i<4;i++)box(66,2.6,.3,len/2+40,9+i*6,F*14.2,LM('#2f3f50','#0a1018'));
  for(let i=0;i<5;i++){const m=new T.Mesh(new T.CylinderGeometry(.3,.4,34,6),LM('#7d838a'));m.position.set(-len/2+i*len/4,17,-F*14);st.add(m);const lt=new T.Mesh(new T.BoxGeometry(4,1.6,1),LM('#e8eef2','#888888'));lt.position.set(-len/2+i*len/4,34,-F*14);st.add(lt);}
  lawnCrowd(st,F,0,len,36);
  place(st,u,TW+(turf?96:70),0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function cdWorld(g,U0,span){
  const turf=TNAME==='Churchill Downs (Turf)';
  if(turf){bandRibbon(g,U0,span,TW+3,TW+25,dirtTex(0));bandRail(g,U0,span,TW+25.4);}   // the dirt track round the outside of the turf course
  else{bandRibbon(g,U0,span,-4.4,-20,turfTex());bandRail(g,U0,span,-20.4);}           // the turf course inside the dirt
  treeClumps(g,90,81,outside(-200,60,turf?120:95,turf?280:250));}

VENUE3D.ParisLongchamp={post:lcPost,stand:lcStand,world:lcWorld,front:TW+39,su:[-165,45],judge:[-30,-12]};
VENUE3D.Leopardstown={stand:leoStand,world:leoWorld,front:TW+36,su:[-195,120]};
VENUE3D['Churchill Downs']={post:cdPost,stand:cdStand,world:cdWorld,front:TW+38,su:[-155,105],judge:[-34,-9]};
VENUE3D['Churchill Downs (Turf)']={post:cdPost,stand:cdStand,world:cdWorld,front:TW+64,su:[-155,105],judge:[-34,-9]};
POSTS.ParisLongchamp={pole:'#ffffff',disc:['#c8102e','#ffffff','#c8102e'],rim:'#ffffff'};
POSTS.Leopardstown={pole:'#ffffff',disc:['#1b5e20','#ffffff','#1b5e20'],rim:'#ffffff'};
POSTS['Churchill Downs']={pole:'#ffffff',disc:['#1f6b3e','#ffffff','#c9a24a'],rim:'#c9a24a'};
POSTS['Churchill Downs (Turf)']=POSTS['Churchill Downs'];

/* ---- Japanese courses: the dirt course inside the turf, flower beds and a floodlight mast at the post ---- */
function flowerStripes(g,P,along,across,len,cols){ // a low bank of flowers in diagonal stripes, just inside the rail
  const T=THREE,tx=faceTex(256,32,(c,w,h)=>{for(let x=-h;x<w+h;x+=12){c.fillStyle=cols[(x/12+99|0)%cols.length];c.beginPath();c.moveTo(x,h);c.lineTo(x+12,h);c.lineTo(x+12+h,0);c.lineTo(x+h,0);c.fill();}});
  tx.wrapS=THREE.RepeatWrapping;tx.repeat.set(len/8,1);const m=new T.Mesh(new T.BoxGeometry(len,.6,2.2),[LM('#2d5a27'),LM('#2d5a27'),new T.MeshLambertMaterial({map:tx}),LM('#2d5a27'),new T.MeshLambertMaterial({map:tx}),new T.MeshLambertMaterial({map:tx})]);
  const Q=rail(POSTU+along);pAt(m,Q,0,across,.3);faceOut(m,Q);g.add(m);}
function floodMast(g,P,along,across,h){const T=THREE,m=new T.Group();pAt(m,P,along,across,0);faceOut(m,P);g.add(m);const st=LM('#b7bcc2');
  const p=new T.Mesh(new T.BoxGeometry(.5,h,.5),st);p.position.y=h/2;m.add(p);for(let i=0;i<6;i++){const l=new T.Mesh(new T.CylinderGeometry(.32,.26,.5,10),LM('#d8dde2','#555555'));l.rotation.x=Math.PI/2;l.position.set(i%2?.45:-.45,h-.4-Math.floor(i/2)*.75,.35);m.add(l);}return m;}
function jpWorld(g,U0,span){bandRibbon(g,U0,span,-4.4,-22,dirtTex(0));bandRail(g,U0,span,-22.4);
  treeClumps(g,120,91,outside(-240,60,95,260));
  const T=THREE,rr=mulberry(93),bm=[LM('#e6e2d8'),LM('#cfd3d6'),LM('#d9cfbf')];   // flats and houses beyond the trees
  for(let i=0;i<40;i++){const u=rr()*CIRC,du=((u-POSTU)%CIRC+CIRC)%CIRC;if(du>CIRC-260||du<70)continue;const P=rail(u),o=TW+190+rr()*220,h=8+rr()*26,b=new T.Mesh(new T.BoxGeometry(18+rr()*30,h,12+rr()*10),bm[i%3]);b.position.set(P.x+P.nx*o,h/2,P.z+P.nz*o);b.rotation.y=Math.atan2(P.nx,P.nz);g.add(b);}}

/* ---- Tokyo: the red horseshoe at the post lettered in gold, the huge stand under its tilted wing of a roof, and Fuji far off ---- */
function tkPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-3,0);faceOut(dg,P);g.add(dg);
  const red='#a8102a',gold='#efc65a',R=1.9,r=1.1,y0=1.7,cy=4.1,H=cy+R-y0,rm=new T.MeshStandardMaterial({color:red,roughness:.45});
  const base=new T.Mesh(new T.BoxGeometry(1.8,y0,1),LM('#eeeeea'));base.position.y=y0/2;base.castShadow=true;dg.add(base);
  const sh=new T.Shape();sh.moveTo(-R,y0);sh.lineTo(-R,cy);sh.absarc(0,cy,R,Math.PI,0,true);sh.lineTo(R,y0);sh.lineTo(r,y0);sh.lineTo(r,cy);sh.absarc(0,cy,r,0,Math.PI,false);sh.lineTo(-r,y0);sh.closePath();
  const ex=new T.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false,curveSegments:40});ex.translate(0,0,-.15);const body=new T.Mesh(ex,rm);body.castShadow=true;dg.add(body);
  const W=512,Hc=Math.round(W*H/(2*R)),k=W/(2*R),X=x=>(x+R)*k,Y=y=>(H-(y-y0))*k,yr=(G&&G.season)||'';
  const tx=faceTex(W,Hc,c=>{c.fillStyle=red;c.fillRect(0,0,W,Hc);c.strokeStyle='#ffffff';c.lineWidth=8;c.textAlign='center';c.textBaseline='middle';c.fillStyle=gold;
    c.font='700 50px "Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif';[...'ジャパンカップ'].forEach((ch,i)=>c.fillText(ch,X(-(R+r)/2),Y(cy+.05)+i*50));
    c.font='700 54px Georgia,"Times New Roman",serif';c.fillText(String(yr),X((R+r)/2),Y(cy-.2));c.font='700 40px Georgia,serif';c.fillText('NOV',X((R+r)/2),Y(cy-.75));});
  const fg=new T.ShapeGeometry(sh,40),uv=fg.attributes.uv,pp=fg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pp.getX(i)+R)/(2*R),(pp.getY(i)-y0)/H);
  twoFaced(dg,fg,new T.MeshStandardMaterial({map:tx,roughness:.45}),.155);
  const rim=new T.Mesh(new T.TorusGeometry(R+.02,.05,6,40,Math.PI),new T.MeshStandardMaterial({color:'#ffffff'}));rim.position.y=cy;dg.add(rim);
  // the plaque on top
  const pq=faceTex(512,280,c=>{c.fillStyle=red;c.beginPath();c.ellipse(256,140,250,136,0,0,7);c.fill();c.strokeStyle=gold;c.lineWidth=10;c.beginPath();c.ellipse(256,140,236,122,0,0,7);c.stroke();
    c.fillStyle=gold;c.textAlign='center';c.textBaseline='middle';c.font='700 70px "Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif';c.fillText('ジャパンカップ',256,118,430);c.font='italic 700 38px Georgia,serif';c.fillText('Japan Cup',256,192);});
  const pl=new T.Group();pl.position.set(0,cy+R+.15,0);dg.add(pl);twoFaced(pl,new T.PlaneGeometry(2.4,1.3),new T.MeshStandardMaterial({map:pq,transparent:true,roughness:.4}),.2);
  const ps=new T.Mesh(new T.BoxGeometry(.3,2.6,.3),LM('#16201c'));ps.position.y=y0+1.3;dg.add(ps);
  flowerStripes(g,P,-24,-2.4,36,['#c62828','#f48fb1','#ffffff']);flowerStripes(g,P,24,-2.4,36,['#c62828','#f48fb1','#ffffff']);
  floodMast(g,P,-3.5,-4.6,12);postOf(g,POSTS.Tokyo,TW+1.5,4.4,.85);return true;}
function tkStand(g){
  const T=THREE,u=POSTU-90,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st);
  const conc=LM('#d8d8d4','#2e2e2c'),glass=LM('#3a4a58','#0a1016'),dark=LM('#33373b'),len=280;
  terr(len,0,.8,7,F*36,F*20);box(len,1,4,0,7.5,F*19,conc);
  terr(len-10,0,9,17,F*28,F*12);box(len-10,1,3,0,17.6,F*11.5,conc);
  terr(len-24,0,19,27,F*22,F*6);box(len-24,1,3,0,27.6,F*5.5,conc);
  box(len-30,5,.4,0,31,F*4,glass);box(len-30,14,26,0,31,-F*9,conc);
  const sk=faceTex(512,64,c=>{c.fillStyle='#55595e';c.fillRect(0,0,512,64);for(let x=0;x<512;x+=32){c.fillStyle='#dfe3e6';c.fillRect(x+4,6,24,52);}});sk.wrapS=THREE.RepeatWrapping;sk.repeat.set(len/16,1);
  const rf=new T.Mesh(new T.BoxGeometry(len+10,1.4,64),[dark,dark,new T.MeshLambertMaterial({map:sk}),LM('#d6dadd','#8a8e92'),dark,dark]);rf.position.set(0,46,F*14);rf.rotation.x=-F*.2;st.add(rf);
  for(let x=-len/2;x<=len/2;x+=20){const b=new T.Mesh(new T.BoxGeometry(1,1.6,54),dark);b.position.set(x,43.5,F*12);b.rotation.x=-F*.2;st.add(b);const c2=new T.Mesh(new T.BoxGeometry(1.4,18,1.4),dark);c2.position.set(x,37,-F*16);st.add(c2);}
  box(30,24,30,len/2+22,12,-F*2,conc);lawnCrowd(st,F,0,len,44);signOn(st,0,8.6,F*19.2,F,50);
  place(st,u,TW+78,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function tkWorld(g,U0,span){jpWorld(g,U0,span);
  const T=THREE,P=rail(POSTU+CIRC*.5),o=TW+1450,fuji=new T.Group();fuji.position.set(P.x+P.nx*o,0,P.z+P.nz*o);g.add(fuji);   // Mt Fuji in the haze
  const cone=new T.Mesh(new T.ConeGeometry(620,300,40,1,true),LM('#7f93a6'));cone.position.y=150;fuji.add(cone);const snow=new T.Mesh(new T.ConeGeometry(190,92,40),LM('#f2f5f8','#6a6f74'));snow.position.y=254;fuji.add(snow);}

/* ---- Chukyo: blue crescents either side of the post, the race-day banners, the big screen; the stand with its white wing ---- */
function ckPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-3.4,0);faceOut(dg,P);g.add(dg);
  const blue=new T.MeshStandardMaterial({color:'#0f5f8f',roughness:.4,side:T.DoubleSide});
  const cres=new T.Shape();cres.absarc(0,0,2.4,-1.2,1.2,false);cres.absarc(-.8,0,2.53,.93,-.93,true);
  const cg=new T.ExtrudeGeometry(cres,{depth:.25,bevelEnabled:false,curveSegments:30});cg.translate(0,0,-.125);
  for(const sx of [-1,1]){const m=new T.Mesh(cg,blue);m.scale.x=-sx;m.position.set(sx*2.3,3.3,0);m.castShadow=true;dg.add(m);}
  const lt=faceTex(64,320,c=>{c.fillStyle='#0f5f8f';c.fillRect(0,0,64,320);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font='700 42px "Saira Condensed",Arial,sans-serif';[...'CHUKYO'].forEach((ch,i)=>c.fillText(ch,32,30+i*52));});
  const lg=new T.Group();lg.position.set(-4.35,3.3,0);lg.rotation.z=-.08;dg.add(lg);twoFaced(lg,new T.PlaneGeometry(.4,2.2),new T.MeshBasicMaterial({map:lt}),.14);
  // the mast with its lamps, and the post in front
  const mast=floodMast(dg,{x:0,z:0,nx:0,nz:1,tx:1,tz:0},0,0,9.5);mast.position.set(0,0,-.6);mast.rotation.set(0,0,0);
  const ps=new T.Mesh(new T.BoxGeometry(.35,3,.35),LM('#3c3a34'));ps.position.set(0,1.5,.1);dg.add(ps);
  // race-day banners: two crossed blades, purple with gold, the race's name down each
  const bt=faceTex(96,640,c=>{c.fillStyle='#7b1e6b';c.fillRect(0,0,96,640);c.fillStyle='#e6c56a';for(let y=0;y<640;y+=160){c.beginPath();c.moveTo(0,y);c.lineTo(96,y+50);c.lineTo(96,y+80);c.lineTo(0,y+30);c.fill();}
    c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font='700 50px "Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif';[...'高松宮記念'].forEach((ch,i)=>c.fillText(ch,48,170+i*60));});
  for(const sx of [-1,1]){const b=new T.Group();b.position.set(sx*.2,4.8,-.4);b.rotation.z=sx*.45;dg.add(b);twoFaced(b,new T.PlaneGeometry(.75,6),new T.MeshStandardMaterial({map:bt,roughness:.5,side:T.DoubleSide}),.02);}
  // the big screen across the infield
  const sc=new T.Group();pAt(sc,P,6,-40,0);faceOut(sc,P);g.add(sc);const fr=new T.Mesh(new T.BoxGeometry(46,16,1.2),LM('#4a4e54'));fr.position.y=10;sc.add(fr);
  const scr=faceTex(512,160,c=>{const gr=c.createLinearGradient(0,0,0,160);gr.addColorStop(0,'#1c3a5e');gr.addColorStop(1,'#0c1a2c');c.fillStyle=gr;c.fillRect(0,0,512,160);c.fillStyle='#e8f1ff';c.textAlign='center';c.textBaseline='middle';c.font='700 46px "Saira Condensed",Arial,sans-serif';c.fillText('CHUKYO',256,80);});
  const sp=new T.Mesh(new T.PlaneGeometry(42,13),new T.MeshBasicMaterial({map:scr}));sp.position.set(0,10,.62);sc.add(sp);for(const sx of [-1,1]){const l=new T.Mesh(new T.BoxGeometry(2,3,1.2),LM('#3a3e44'));l.position.set(sx*18,1.5,0);sc.add(l);}
  flowerStripes(g,P,-20,-2.4,30,['#7e57c2','#ffffff','#ff8f00','#f48fb1']);flowerStripes(g,P,20,-2.4,30,['#7e57c2','#ffffff','#ff8f00','#f48fb1']);
  postOf(g,POSTS.Chukyo,TW+1.5,4.4,.85);return true;}
function ckStand(g){
  const T=THREE,u=POSTU-70,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st);
  const white=LM('#eef0f0','#3c3e3e'),grey=LM('#7d8287'),glass=LM('#9fb7c6','#162028'),len=200;
  terr(len,0,.8,6,F*32,F*18);box(len,1.2,22,0,6.5,F*10,white);terr(len-14,-6,7.4,15,F*24,F*8);box(len-14,1.2,20,-6,15.6,F*8,white);
  terr(len-40,-14,16.4,23,F*16,F*2);box(len-40,9,22,-14,27,-F*6,grey);
  // the wing: a white membrane roof tilting up over the stand, lit along its edge
  const mb=faceTex(512,64,c=>{c.fillStyle='#e9ece9';c.fillRect(0,0,512,64);for(let x=0;x<512;x+=28){c.fillStyle='#b9bdbb';c.fillRect(x,0,3,64);}});mb.wrapS=THREE.RepeatWrapping;mb.repeat.set(len/14,1);
  const rf=new T.Mesh(new T.BoxGeometry(len-10,1.2,56),[white,white,new T.MeshLambertMaterial({map:mb}),new T.MeshLambertMaterial({map:mb,emissive:'#9aa09c'}),white,white]);rf.position.set(-10,40,F*12);rf.rotation.x=-F*.24;st.add(rf);
  const lamps=new T.InstancedMesh(new T.BoxGeometry(.8,.4,.8),new T.MeshBasicMaterial({color:'#fff6d8'}),24),m4=new T.Matrix4();for(let i=0;i<24;i++){m4.makeTranslation(-len/2+10+i*(len-20)/23,30.4,F*(2));lamps.setMatrixAt(i,m4);}st.add(lamps);
  // the glass corner block, the grey core, and the building with bronze fins beside it
  const gt=faceTex(128,256,c=>{c.fillStyle='#a9c0cd';c.fillRect(0,0,128,256);c.strokeStyle='#eef2f3';c.lineWidth=5;for(let x=0;x<=128;x+=32){c.beginPath();c.moveTo(x,0);c.lineTo(x,256);c.stroke();}for(let y=0;y<=256;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(128,y);c.stroke();}});
  box(26,32,24,len/2-6,16,F*6,new T.MeshLambertMaterial({map:gt,emissive:'#101820'}));box(16,36,30,len/2+14,18,F*2,grey);box(18,40,32,len/2+30,20,-F*2,white);
  const fn=faceTex(128,64,c=>{c.fillStyle='#3f4a52';c.fillRect(0,0,128,64);for(let x=0;x<128;x+=10){c.fillStyle='#8a6a4a';c.fillRect(x,0,4,64);}});fn.wrapS=THREE.RepeatWrapping;fn.repeat.set(5,1);
  box(52,30,26,len/2+66,15,F*0,new T.MeshLambertMaterial({map:fn}));lawnCrowd(st,F,0,len,38);signOn(st,-6,7.6,F*21.2,F,40);
  place(st,u,TW+70,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}

VENUE3D.Tokyo={post:tkPost,stand:tkStand,world:tkWorld,front:TW+30,su:[-240,60]};
VENUE3D.Chukyo={post:ckPost,stand:ckStand,world:jpWorld,front:TW+36,su:[-180,140]};
POSTS.Tokyo={pole:'#ffffff',disc:['#a8102a','#ffffff','#a8102a'],rim:'#efc65a'};
POSTS.Chukyo={pole:'#ffffff',disc:['#0f5f8f','#ffffff','#0f5f8f'],rim:'#ffffff'};

/* ---- Meydan: the gold arch over the post, the vast glass stand under its blade of a roof, palms, floodlights and the city beyond ---- */
function mdPost(g){
  const T=THREE,P=rail(POSTU),night=!!(RV.r&&RV.r.night),dg=new T.Group();pAt(dg,P,0,-3.4,0);faceOut(dg,P);g.add(dg);
  const goldM=new T.MeshStandardMaterial({color:'#cdb76e',metalness:.55,roughness:.35,emissive:night?'#3a3010':'#1a1406'}),whiteM=new T.MeshStandardMaterial({color:'#f4f2ea',roughness:.4,emissive:night?'#404040':'#000000'});
  const arch=(R,r,cy,mat,z)=>{const sh=new T.Shape();sh.moveTo(R,0);sh.lineTo(R,cy);sh.absarc(0,cy,R,0,Math.PI,false);sh.lineTo(-R,0);sh.lineTo(-r,0);sh.lineTo(-r,cy);sh.absarc(0,cy,r,Math.PI,0,true);sh.lineTo(r,0);sh.closePath();
    const ex=new T.ExtrudeGeometry(sh,{depth:.4,bevelEnabled:false,curveSegments:48});ex.translate(0,0,-.2+z);const m=new T.Mesh(ex,mat);m.castShadow=true;dg.add(m);};
  arch(4.7,3.9,3.4,goldM,0);arch(3.9,3.5,3.4,whiteM,.05);
  const yr=(G&&G.season)?G.season+1:'',pq=faceTex(512,240,c=>{c.fillStyle='#d9c88a';c.fillRect(0,0,512,240);c.fillStyle='#f6f3e8';c.fillRect(0,150,512,90);c.fillStyle='#8a7330';c.textAlign='center';c.textBaseline='middle';
    c.font='700 58px "Geeza Pro","Noto Naskh Arabic","Arial",sans-serif';c.fillText('ميدان',256,62);c.font='700 40px "Saira Condensed",Arial,sans-serif';c.fillText('MEYDAN RACECOURSE',256,122);c.fillStyle='#8a7330';c.font='700 46px "Saira Condensed",Arial,sans-serif';c.fillText(String(yr),256,196);});
  const pl=new T.Group();pl.position.set(0,3.4+4.7-.2,.3);dg.add(pl);twoFaced(pl,new T.PlaneGeometry(3.8,1.8),new T.MeshStandardMaterial({map:pq,roughness:.45,emissive:night?'#ffffff':'#000000',emissiveMap:pq,emissiveIntensity:night?.35:0}),.12);
  // the post: white, with the finish camera and a gold ball on top
  const col=new T.Mesh(new T.CylinderGeometry(.2,.26,4.6,14),whiteM);col.position.set(0,2.3,.4);col.castShadow=true;dg.add(col);
  const ball=new T.Mesh(new T.SphereGeometry(.42,20,14),goldM);ball.position.set(0,4.95,.4);dg.add(ball);const cam=new T.Mesh(new T.BoxGeometry(.4,.3,.6),LM('#d9dcdf'));cam.position.set(.1,3.9,.65);dg.add(cam);
  // dark boards either side, lettered in gold
  const bt=faceTex(1024,180,c=>{c.fillStyle='#162238';c.fillRect(0,0,1024,180);c.fillStyle='#d6c07a';c.textAlign='center';c.textBaseline='middle';c.font='700 92px "Saira Condensed",Arial,sans-serif';c.fillText('MEYDAN RACECOURSE',512,92,980);});
  for(const sx of [-1,1]){const b=new T.Group();b.position.set(sx*9,1.4,.6);dg.add(b);const bx=new T.Mesh(new T.BoxGeometry(9,2.8,.3),LM('#162238'));b.add(bx);twoFaced(b,new T.PlaneGeometry(8.8,1.55),new T.MeshBasicMaterial({map:bt}),.16);}
  postOf(g,POSTS.Meydan,TW+1.5,4.4,.85);return true;}
function mdStand(g){
  const T=THREE,night=!!(RV.r&&RV.r.night),u=POSTU-110,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st),len=340;
  const white=LM('#eceeef','#3a3c3d'),steel=LM('#9aa2aa'),glass=new T.MeshLambertMaterial({color:night?'#2a3c58':'#3e5a72',emissive:night?'#5d86c4':'#0e1a26',emissiveIntensity:night?.9:1});
  const gw=faceTex(128,128,c=>{c.fillStyle=night?'#1b2a42':'#3d5870';c.fillRect(0,0,128,128);const rr=mulberry(14);for(let y=0;y<128;y+=16)for(let x=0;x<128;x+=8){c.fillStyle=night?(rr()<.7?'#ffe3a6':'#9fc4ff'):'#7f9cb2';c.fillRect(x+1,y+3,6,9);}});gw.wrapS=gw.wrapT=THREE.RepeatWrapping;
  terr(len,0,.8,6,F*34,F*20);box(len,1,24,0,6.4,F*10,white);
  for(let i=0;i<4;i++){const y=7+i*6.2,z0=F*(16-i*2.6);box(len-i*14,5.4,.3,i*7,y+2.9,z0,glass);box(len-i*14,.7,24-i*2,i*7,y+5.9,F*(5-i*1.3),white);}
  box(len-56,10,20,28,36,-F*2,glass);   // the top boxes
  // the roof: a long blade cantilevered over the front, rising to an upturned tip at one end
  const roofM=LM('#e4e7ea','#4a4d50'),blade=new T.Mesh(new T.BoxGeometry(len*.78,1.2,44),roofM);blade.position.set(-len*.08,47,F*14);blade.rotation.x=-F*.08;st.add(blade);
  const tip=new T.Mesh(new T.BoxGeometry(70,1.2,40),roofM);tip.position.set(len*.33,54,F*15);tip.rotation.z=.22;tip.rotation.x=-F*.08;st.add(tip);
  for(let x=-len*.45;x<=len*.4;x+=26){const s1=new T.Mesh(new T.BoxGeometry(.9,18,.9),steel);s1.position.set(x,43,F*4);s1.rotation.x=F*.5;st.add(s1);}
  if(night){const strip=new T.Mesh(new T.BoxGeometry(len*.78,.4,.4),new T.MeshBasicMaterial({color:'#bcd6ff'}));strip.position.set(-len*.08,46.2,F*35);st.add(strip);}
  // the hotel at the end: a tall block of lit windows
  const tex=gw.clone();tex.needsUpdate=true;tex.repeat.set(8,6);box(60,46,34,-len/2-26,23,-F*4,new T.MeshLambertMaterial({map:tex,emissive:night?'#ffffff':'#000000',emissiveMap:night?tex:null,emissiveIntensity:night?.55:0}));
  lawnCrowd(st,F,0,len,44);signOn(st,0,7.6,F*22.3,F,60);
  place(st,u,TW+78+(TNAME==='Meydan (Dirt)'?24:0),0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function mdWorld(g,U0,span){
  const T=THREE,night=!!(RV.r&&RV.r.night),dc=TNAME==='Meydan (Dirt)',ex=dc?24:0;   // on the dirt, the turf course runs round the outside
  if(dc){bandRibbon(g,U0,span,TW+3,TW+24,turfTex());bandRail(g,U0,span,TW+24.4);}else{bandRibbon(g,U0,span,-4.4,-24,dirtTex(0));bandRail(g,U0,span,-24.4);}
  // floodlights round the course
  const poleM=LM('#7b838c'),head=night?new T.MeshBasicMaterial({color:'#fff7dc'}):LM('#d4d8dc','#333333');
  for(let u=0;u<CIRC;u+=140){const P=rail(u),o=TW+16+ex,p=new T.Mesh(new T.CylinderGeometry(.35,.5,30,8),poleM);p.position.set(P.x+P.nx*o,15,P.z+P.nz*o);g.add(p);const h=new T.Mesh(new T.BoxGeometry(4,1.6,1.4),head);h.position.set(P.x+P.nx*o,30.5,P.z+P.nz*o);h.rotation.y=Math.atan2(P.nx,P.nz);g.add(h);}
  // palms along the lawns
  const rr=mulberry(101),trunkM=LM('#8a6e4e'),frondM=LM('#2f6b2f');
  for(let i=0;i<36;i++){const du=-250+rr()*330,P=rail(((POSTU+du)%CIRC+CIRC)%CIRC),o=TW+ex+(rr()<.5?6+rr()*6:58+rr()*10),pm=new T.Group();pm.position.set(P.x+P.nx*o,0,P.z+P.nz*o);g.add(pm);
    const h=8+rr()*4,t=new T.Mesh(new T.CylinderGeometry(.22,.36,h,6),trunkM);t.position.y=h/2;pm.add(t);
    for(let k=0;k<7;k++){const f=new T.Mesh(new T.BoxGeometry(.5,.08,4),frondM);f.position.set(Math.sin(k)*1.6,h-.3,Math.cos(k)*1.6);f.rotation.y=k;f.rotation.x=.35;pm.add(f);}}
  // the city beyond, and its needle of a tower
  const bm=[LM('#5b6672'),LM('#6e7884'),LM('#4c5560')],lit=night?new T.MeshBasicMaterial({color:'#ffd98a'}):null;
  for(let i=0;i<34;i++){const P=rail(POSTU+CIRC*.5+(rr()-.5)*CIRC*.5),o=TW+700+rr()*380,h=60+Math.pow(rr(),1.5)*220,w=20+rr()*26,b=new T.Mesh(new T.BoxGeometry(w,h,w),bm[i%3]);b.position.set(P.x+P.nx*o,h/2,P.z+P.nz*o);g.add(b);
    if(lit){const s2=new T.Mesh(new T.BoxGeometry(w+.4,h*.7,w+.4),new T.MeshBasicMaterial({color:'#e8c27a',transparent:true,opacity:.22}));s2.position.copy(b.position);g.add(s2);}}
  const P=rail(POSTU+CIRC*.5),o=TW+1000,tw=new T.Group();tw.position.set(P.x+P.nx*o,0,P.z+P.nz*o);g.add(tw);
  for(let k=0;k<6;k++){const r0=26-k*4.2,h=90-k*8,seg=new T.Mesh(new T.CylinderGeometry(r0*.8,r0,h,6),LM('#9aa6b2'));seg.position.y=k*78+h/2;tw.add(seg);}
  const sp=new T.Mesh(new T.CylinderGeometry(.6,3,120,6),LM('#b8c2cc'));sp.position.y=480+60;tw.add(sp);if(lit){const b=new T.Mesh(new T.SphereGeometry(3,8,6),new T.MeshBasicMaterial({color:'#ff5a4a'}));b.position.y=602;tw.add(b);}}
VENUE3D.Meydan={post:mdPost,stand:mdStand,world:mdWorld,front:TW+34,su:[-290,70]};
VENUE3D['Meydan (Dirt)']={post:mdPost,stand:mdStand,world:mdWorld,front:TW+58,su:[-290,70]};
POSTS.Meydan={pole:'#ffffff',disc:['#cdb76e','#ffffff','#cdb76e'],rim:'#cdb76e'};POSTS['Meydan (Dirt)']=POSTS.Meydan;

/* ---- Ellerslie: the teal arch lettered ELLERSLIE over the post, two stands (white-roofed and steel-trussed), One Tree Hill beyond ---- */
function elPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-3.2,0);faceOut(dg,P);g.add(dg);
  const teal='#1e6c76',cream='#f2ead2',tm=new T.MeshStandardMaterial({color:teal,roughness:.5}),R=5.4,r=4.4,cy=1.2;
  const sh=new T.Shape();sh.moveTo(R,0);sh.lineTo(R,cy);sh.absarc(0,cy,R,0,Math.PI,false);sh.lineTo(-R,0);sh.lineTo(-r,0);sh.lineTo(-r,cy);sh.absarc(0,cy,r,Math.PI,0,true);sh.lineTo(r,0);sh.closePath();
  const ex=new T.ExtrudeGeometry(sh,{depth:.34,bevelEnabled:false,curveSegments:48});ex.translate(0,0,-.17);const body=new T.Mesh(ex,tm);body.castShadow=true;dg.add(body);
  const W=1024,H=cy+R,Hc=Math.round(W*H/(2*R)),k=W/(2*R),X=x=>(x+R)*k,Y=y=>(H-y)*k;
  const tx=faceTex(W,Hc,c=>{c.fillStyle=teal;c.fillRect(0,0,W,Hc);const rm=(R+r)/2*k,f='700 62px "Saira Condensed","Arial Narrow",Arial,sans-serif';
    arcText(c,'ELLERSLIE',X(0),Y(cy),rm,166,112,f,cream);arcText(c,'ELLERSLIE',X(0),Y(cy),rm,68,14,f,cream);});
  const fg=new T.ShapeGeometry(sh,48),uv=fg.attributes.uv,pp=fg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pp.getX(i)+R)/(2*R),pp.getY(i)/H);
  twoFaced(dg,fg,new T.MeshStandardMaterial({map:tx,roughness:.5}),.175);
  // the panel at the crown
  const pt=faceTex(256,256,c=>{c.fillStyle=teal;c.fillRect(0,0,256,256);c.fillStyle=cream;c.textAlign='center';c.textBaseline='middle';c.font='700 50px "Saira Condensed",Arial,sans-serif';c.fillText('AUCKLAND',128,150);
    c.beginPath();c.arc(128,82,26,Math.PI*.82,Math.PI*2.18);c.lineWidth=12;c.strokeStyle=cream;c.lineCap='round';c.stroke();});
  const pb=new T.Mesh(new T.BoxGeometry(2.4,2.4,.5),tm);pb.position.y=cy+R+.6;dg.add(pb);const pg=new T.Group();pg.position.y=cy+R+.6;dg.add(pg);twoFaced(pg,new T.PlaneGeometry(2.3,2.3),new T.MeshStandardMaterial({map:pt,roughness:.5}),.26);
  // the post: a steel mast with the camera, and flowers along the rail
  const mast=new T.Mesh(new T.BoxGeometry(.32,6.4,.32),LM('#3c6f86'));mast.position.set(0,3.2,.1);dg.add(mast);const cam=new T.Mesh(new T.BoxGeometry(.5,.36,.5),LM('#d8dbde'));cam.position.set(0,5.2,.35);dg.add(cam);
  flowerBed(g,P,-1.6,8,['#f9a825','#ef6c00','#c62828','#fdd835'],260,41);
  postOf(g,POSTS.Ellerslie,TW+1.5,4.4,.85);return true;}
function elStand(g){
  const T=THREE,u=POSTU-50,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st);
  const white=LM('#f1f1ec','#3c3c3a'),dark=LM('#25303a'),steel=LM('#e6e8ea','#444444'),glass=LM('#2c3c4a','#0a1016');
  // the white stand (left as you face it): terraces, a deep white roof with rounded lanterns on top
  terr(110,-70,.6,6,F*30,F*18);terr(100,-70,7,14,F*22,F*8);box(110,16,16,-70,8,-F*2,white);
  box(118,1.4,40,-70,17.2,F*10,white);for(const x of [-100,-70,-40]){const lan=new T.Mesh(new T.CylinderGeometry(4.6,4.6,26,16,1,false,0,Math.PI),white);lan.rotation.z=Math.PI/2;lan.position.set(x,18,F*2);st.add(lan);}
  // the dark stand (right): rows of white seats, a glazed level, and a white steel truss along the roof
  terr(130,58,.6,6,F*30,F*18);box(130,6,.4,58,9,F*17.6,glass);terr(124,58,9.6,15,F*20,F*8);box(130,14,18,58,10,-F*2,dark);box(134,1.2,34,58,17.4,F*8,dark);
  for(let i=0;i<=16;i++){const x=-7+i*8.2;box(.3,5,.3,x,20.6,F*8,steel);if(i<16){const d=new T.Mesh(new T.BoxGeometry(.25,9.4,.25),steel);d.position.set(x+4.1,20.6,F*8);d.rotation.z=i%2?1.05:-1.05;st.add(d);}}
  box(134,.3,.3,58,23.1,F*8,steel);box(134,.3,.3,58,18.1,F*8,steel);
  // the parade ring between the stands and the rail: a white rail round a green oval
  const ring=new T.Mesh(new T.CylinderGeometry(9,9,.1,32),LM('#4c8f3e'));ring.scale.z=.55;ring.position.set(8,.06,F*36);st.add(ring);const rr=new T.Mesh(new T.TorusGeometry(9,.1,4,48),LM('#ffffff'));rr.rotation.x=Math.PI/2;rr.scale.y=.55;rr.position.set(8,1,F*36);st.add(rr);
  lawnCrowd(st,F,-70,100,40);lawnCrowd(st,F,58,120,40);signOn(st,58,17.4,F*25.2,F,46);
  place(st,u,TW+72,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function elWorld(g){
  const T=THREE;treeClumps(g,130,111,outside(-170,70,95,240));
  const rr=mulberry(113),hm=[LM('#efe9dc'),LM('#e2dcd0'),LM('#d6d0c4')],roofs=[LM('#8a3a2e'),LM('#4a5560'),LM('#6b6b6b')];   // the suburbs: houses with pitched roofs
  for(let i=0;i<70;i++){const u=rr()*CIRC,du=((u-POSTU)%CIRC+CIRC)%CIRC;if(du>CIRC-200||du<80)continue;const P=rail(u),o=TW+150+rr()*260,w=9+rr()*6,d=8+rr()*5,h=4+rr()*3,hs=new T.Group();hs.position.set(P.x+P.nx*o,0,P.z+P.nz*o);hs.rotation.y=rr()*Math.PI;g.add(hs);
    const b=new T.Mesh(new T.BoxGeometry(w,h,d),hm[i%3]);b.position.y=h/2;hs.add(b);const rf=new T.Mesh(new T.ConeGeometry(Math.max(w,d)*.72,3.4,4),roofs[i%3]);rf.rotation.y=Math.PI/4;rf.scale.set(w/Math.max(w,d),1,d/Math.max(w,d));rf.position.y=h+1.7;hs.add(rf);}
  // One Tree Hill with its obelisk, and a smaller cone off to one side
  const P=rail(POSTU+CIRC*.45),o=TW+900,hill=new T.Mesh(new T.SphereGeometry(1,24,12,0,Math.PI*2,0,Math.PI/2),LM('#4f7a42'));hill.scale.set(320,150,320);hill.position.set(P.x+P.nx*o,-10,P.z+P.nz*o);g.add(hill);
  const ob=new T.Mesh(new T.CylinderGeometry(1.6,3.2,34,4),LM('#d9d4c8'));ob.position.set(P.x+P.nx*o,140+17,P.z+P.nz*o);g.add(ob);
  const Q=rail(POSTU+CIRC*.7),o2=TW+1100,c2=new T.Mesh(new T.ConeGeometry(200,110,24),LM('#5a8048'));c2.position.set(Q.x+Q.nx*o2,50,Q.z+Q.nz*o2);g.add(c2);}
VENUE3D.Ellerslie={post:elPost,stand:elStand,world:elWorld,front:TW+42,su:[-185,70]};
POSTS.Ellerslie={pole:'#ffffff',disc:['#1e6c76','#ffffff','#1e6c76'],rim:'#ffffff'};

/* ---- Sandown (Hillside): the blue arch over the post with the track-rating board inside it, the 1960s stand with its beams
   standing up over the roof, and the lake in the infield ---- */
function snPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-3,0);faceOut(dg,P);g.add(dg);
  const blue='#1f7fd0',bm=new T.MeshStandardMaterial({color:blue,roughness:.45}),R=4.3,r=3.5,cy=2.2;
  const sh=new T.Shape();sh.moveTo(R,0);sh.lineTo(R,cy);sh.absarc(0,cy,R,0,Math.PI,false);sh.lineTo(-R,0);sh.lineTo(-r,0);sh.lineTo(-r,cy);sh.absarc(0,cy,r,Math.PI,0,true);sh.lineTo(r,0);sh.closePath();
  const ex=new T.ExtrudeGeometry(sh,{depth:.32,bevelEnabled:false,curveSegments:48});ex.translate(0,0,-.16);const body=new T.Mesh(ex,bm);body.castShadow=true;dg.add(body);
  const W=1024,H=cy+R,Hc=Math.round(W*H/(2*R)),k=W/(2*R),X=x=>(x+R)*k,Y=y=>(H-y)*k;
  const tx=faceTex(W,Hc,c=>{c.fillStyle=blue;c.fillRect(0,0,W,Hc);const rm=(R+r)/2*k,f='700 66px "Saira Condensed","Arial Narrow",Arial,sans-serif';
    arcText(c,'SANDOWN',X(0),Y(cy),rm,168,118,f,'#ffffff');arcText(c,'SANDOWN',X(0),Y(cy),rm,62,12,f,'#ffffff');
    for(const a of [180,105,90,75,0]){const t=a*Math.PI/180;c.fillStyle='#ffffff';c.beginPath();c.arc(X(Math.cos(t)*(R+r)/2),Y(cy+Math.sin(t)*(R+r)/2),a%90?14:a?20:14,0,7);c.fill();}});
  const fg=new T.ShapeGeometry(sh,48),uv=fg.attributes.uv,pp=fg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pp.getX(i)+R)/(2*R),pp.getY(i)/H);
  twoFaced(dg,fg,new T.MeshStandardMaterial({map:tx,roughness:.45}),.165);
  // the post inside the arch: yellow at the foot, a black board above with the course and today's rating
  const r0=RV.r||{},gw=r0.dirt?goingTxt(r0).replace('Dirt · ',''):String(r0.going||'Good').toUpperCase(),gn=r0.dirt?'':String(r0.goingN||4);
  const yel=new T.Mesh(new T.BoxGeometry(1,1.8,.6),LM('#f2c200'));yel.position.y=.9;dg.add(yel);
  const bt=faceTex(256,512,c=>{c.fillStyle='#1d1f22';c.fillRect(0,0,256,512);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font='700 46px "Saira Condensed",Arial,sans-serif';c.fillText('HILLSIDE',128,120);
    c.fillStyle='#4a4e54';c.fillRect(24,190,208,250);c.fillStyle='#ffffff';c.font='700 62px "Saira Condensed",Arial,sans-serif';c.fillText(gw,128,262,200);c.font='700 96px "Saira Condensed",Arial,sans-serif';c.fillText(gn,128,370);});
  const bd=new T.Mesh(new T.BoxGeometry(1.1,3.4,.6),[LM('#1d1f22'),LM('#1d1f22'),LM('#1d1f22'),LM('#1d1f22'),new T.MeshBasicMaterial({map:bt}),new T.MeshBasicMaterial({map:bt})]);bd.position.y=1.8+1.7;dg.add(bd);
  const ln=new T.Mesh(new T.PlaneGeometry(.06,4.8),new T.MeshBasicMaterial({color:'#ffffff'}));ln.position.set(0,2.6,.305);dg.add(ln);
  // a yellow board behind and a clipped hedge along the rail
  const yb=faceTex(1024,200,c=>{c.fillStyle='#f2c200';c.fillRect(0,0,1024,200);c.fillStyle='#16306b';c.textAlign='center';c.textBaseline='middle';c.font='700 110px "Saira Condensed",Arial,sans-serif';c.fillText('SANDOWN',512,104);});
  const yg=new T.Group();pAt(yg,P,-9,-5.5,1.4);faceOut(yg,P);g.add(yg);yg.add(new T.Mesh(new T.BoxGeometry(11,2.4,.3),LM('#f2c200')));twoFaced(yg,new T.PlaneGeometry(10.8,2.1),new T.MeshBasicMaterial({map:yb}),.16);
  for(const sd of [-1,1]){const h=new T.Mesh(new T.BoxGeometry(22,1.1,1.2),LM('#2e5a26'));pAt(h,P,sd*13,-2.2,.55);faceOut(h,P);h.rotation.y+=0;g.add(h);}
  postOf(g,POSTS.Sandown,TW+1.5,4.4,.85);return true;}
function snStand(g){
  const T=THREE,u=POSTU-70,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st),len=220;
  const conc=LM('#d9d6cc','#2a2924'),white=LM('#efeee8','#3a3a38'),glass=LM('#2f3a44','#0a1016'),roofM=LM('#3a322b');
  box(len,4,14,0,2,F*14,conc);box(len-10,2.6,.3,0,2.2,F*21.2,glass);for(let x=-len/2+8;x<=len/2-8;x+=12)box(.9,4,.9,x,2,F*21.6,white);
  terr(len,0,4.2,13,F*27,F*6);box(len,1,1.6,0,4.4,F*27.4,white);
  box(len-20,4,.4,-6,15,F*5,glass);box(len-20,8,18,-6,15,-F*4,conc);
  box(len+8,1.6,40,0,20,F*10,roofM);box(len+8,1,.5,0,19.6,F*30.2,LM('#2a241f'));
  for(let x=-len/2+4;x<=len/2;x+=14){const b=new T.Mesh(new T.BoxGeometry(1.6,1.8,30),white);b.position.set(x,22.2,F*12);b.rotation.x=-F*.06;st.add(b);}   // the beams standing up over the roof
  box(10,10,10,len/2-14,26,-F*2,white);box(26,14,22,-len/2-14,7,F*4,conc);
  lawnCrowd(st,F,0,len,38);signOn(st,0,20,F*30.5,F,50);
  place(st,u,TW+70,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function snWorld(g){
  const T=THREE;treeClumps(g,150,121,outside(-190,40,95,260));
  // the lake: long and narrow, its broad end near the post and the home straight, tapering away up the infield on the diagonal
  const ring=[];for(let u=0;u<CIRC;u+=10){const R=rail(u);ring.push([R.x,R.z]);}
  const inside=(x,z)=>{let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const [xi,zi]=ring[i],[xj,zj]=ring[j];if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c;}return c;};
  const clear=(x,z)=>inside(x,z)&&ring.every(([a,b])=>(a-x)**2+(b-z)**2>34*34);
  let cx=0,cz=0;for(const [a,b] of ring){cx+=a;cz+=b;}cx/=ring.length;cz/=ring.length;
  const P=rail(POSTU),sg=sideSign(P)||1,outline=k=>{const pts=[],at=(a,b)=>[cx+(P.tx*a+P.nx*b)*k,cz+(P.tz*a+P.nz*b)*k];
    const cl=a=>18+.16*a,hw=t=>4+44*Math.sin(t*Math.PI/2)**1.6;   // centreline drifts towards the home straight as it nears the post end
    for(let i=0;i<=30;i++){const t=i/30,a=-240+380*t;pts.push(at(a,cl(a)+hw(t)));}
    const ah=140,r=hw(1);for(let i=1;i<12;i++){const th=Math.PI/2-i/12*Math.PI;pts.push(at(ah+Math.cos(th)*r*.8,cl(ah)+Math.sin(th)*r));}
    for(let i=30;i>=0;i--){const t=i/30,a=-240+380*t;pts.push(at(a,cl(a)-hw(t)));}return pts;};
  let k=1,pts=outline(k);while(k>.4&&!pts.every(([x,z])=>clear(x,z))){k*=.93;pts=outline(k);}
  const shp=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));
  const lake=new T.Mesh(new T.ShapeGeometry(shp,1),new T.MeshStandardMaterial({color:'#5d7f95',roughness:.12,metalness:.25}));lake.rotation.x=-Math.PI/2;lake.position.y=.06;g.add(lake);
  const edge=new T.Line(new T.BufferGeometry().setFromPoints(pts.concat([pts[0]]).map(([x,z])=>new T.Vector3(x,.09,z))),new T.LineBasicMaterial({color:'#c9c2a6'}));g.add(edge);}
VENUE3D.Sandown={post:snPost,stand:snStand,world:snWorld,front:TW+40,su:[-190,50],openInfield:true};
POSTS.Sandown={pole:'#ffffff',disc:['#1f7fd0','#ffffff','#1f7fd0'],rim:'#ffffff'};

/* ---- Cranbourne and Pakenham share one post: a thin white pole with a ring on top, a tall dark screen on two legs with the
   track's name across its header and the rating in the corner, a framed wall of flower planters beside it, and red boards
   behind a low hedge on the inside rail. Floodlight masts behind, since both race at night. ---- */
function ssPost(g){
  const T=THREE,P=rail(POSTU),nm=TNAME.toUpperCase(),sans='"Saira Condensed","Arial Narrow",Arial,sans-serif',r0=RV.r||{};
  const gw=(r0.going==='Synthetic'?'SYNTHETIC':`${String(r0.going||'Good').toUpperCase()} ${r0.goingN||4}`);
  const grp=(along,across,y)=>{const o=new T.Group();pAt(o,P,along,across,y);faceOut(o,P);g.add(o);return o;};
  // red boards behind a low clipped hedge, the track's name on them in white
  const rb=faceTex(2048,96,c=>{c.fillStyle='#d3202b';c.fillRect(0,0,2048,96);c.fillStyle='#ffffff';c.font=`italic 700 62px ${sans}`;c.textAlign='center';c.textBaseline='middle';for(let i=0;i<4;i++)c.fillText(nm,256+i*512,52);});
  const rg=grp(-4,-4,1.05);rg.add(new T.Mesh(new T.BoxGeometry(56,1.3,.2),LM('#b81c26')));twoFaced(rg,new T.PlaneGeometry(56,1.3),new T.MeshBasicMaterial({map:rb}),.11);
  const hd=grp(-4,-2.7,.4);hd.add(new T.Mesh(new T.BoxGeometry(56,.8,.9),LM('#2f5a28')));
  // the big screen on two legs, a navy header with a silver edge
  const screen=(along,head,body)=>{const o=grp(along,-7.5,0),dark=LM('#26292e');
    for(const x of [-4.6,4.6]){const l=new T.Mesh(new T.BoxGeometry(.5,9.6,.5),dark);l.position.set(x,4.8,-.2);o.add(l);}
    const ht=faceTex(1024,128,c=>{c.fillStyle='#c9ced6';c.fillRect(0,0,1024,128);c.fillStyle='#22304f';c.fillRect(8,8,1008,112);c.fillStyle='#ffffff';c.font=`700 78px ${sans}`;c.textAlign='center';c.textBaseline='middle';c.fillText(head,512,68,960);});
    const hm=new T.MeshStandardMaterial({map:ht,roughness:.5}),h=new T.Mesh(new T.BoxGeometry(10.4,1.3,.35),[dark,dark,dark,dark,hm,hm]);h.position.y=9.1;o.add(h);
    const st=faceTex(1024,512,c=>{c.fillStyle='#17191c';c.fillRect(0,0,1024,512);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';body(c);});
    const sm=new T.MeshBasicMaterial({map:st}),s=new T.Mesh(new T.BoxGeometry(10.4,5.2,.4),[dark,dark,dark,dark,sm,sm]);s.position.y=5.6;o.add(s);return o;};
  screen(-4.5,`${nm} RACING`,c=>{c.font=`600 34px ${sans}`;c.textAlign='right';c.fillText(gw,990,40);c.textAlign='center';c.font=`700 150px ${sans}`;c.fillText(nm,512,262,940);
    c.font=`600 58px ${sans}`;c.fillStyle='#c9ced6';c.fillText('RACING',512,372);});
  screen(14,nm,c=>{c.font=`700 120px ${sans}`;c.fillText('FURLONG',512,250);c.font=`600 48px ${sans}`;c.fillStyle='#c9ced6';c.fillText(String(r0.nm||'').toUpperCase(),512,360,940);});
  // the wall of flower planters: five rows of hedge boxes in a dark green frame, yellow and white flowers along each
  const fw=grp(-17.5,-7.5,0),fr=LM('#24432a');for(const x of [-4.3,4.3]){const l=new T.Mesh(new T.BoxGeometry(.4,8.6,.4),fr);l.position.set(x,4.3,0);fw.add(l);}
  const top=new T.Mesh(new T.BoxGeometry(9,.35,.5),fr);top.position.y=8.5;fw.add(top);
  const fl=new T.InstancedMesh(new T.SphereGeometry(.13,6,5),LM('#ffffff'),5*34),mx=new T.Matrix4(),rr=mulberry(17),cy=new T.Color('#f2c230'),cw=new T.Color('#f4f1e6');let k=0;
  for(let row=0;row<5;row++){const y=3.4+row*1.05,b=new T.Mesh(new T.BoxGeometry(8.2,.55,.6),LM('#356b2c'));b.position.y=y;fw.add(b);
    for(let i=0;i<34;i++){mx.makeTranslation(-3.9+i*.236+(rr()-.5)*.1,y+.32+rr()*.08,.18+(rr()-.5)*.3);fl.setMatrixAt(k,mx);fl.setColorAt(k,rr()<.65?cy:cw);k++;}}
  fl.instanceColor.needsUpdate=true;fw.add(fl);
  // the winning posts: a thin white pole with a ring on top, on both rails
  const ringPost=(across,h,rad)=>{const o=grp(0,across,0),wm=new T.MeshStandardMaterial({color:'#f6f6f2',roughness:.4});
    const p=new T.Mesh(new T.CylinderGeometry(.06,.09,h,10),wm);p.position.y=h/2;p.castShadow=true;o.add(p);
    const ring=new T.Mesh(new T.TorusGeometry(rad,.06,8,40),new T.MeshStandardMaterial({color:'#efe3b8',roughness:.35,metalness:.2}));ring.position.y=h+rad;o.add(ring);
    const b=new T.Mesh(new T.BoxGeometry(.5,.25,.5),wm);b.position.y=.12;o.add(b);};
  ringPost(-1.9,6.2,.55);ringPost(TW+1.5,4.6,.45);
  floodMast(g,P,-70,-70,42);floodMast(g,P,90,-70,42);
  return true;}
VENUE3D.Cranbourne={post:ssPost,judge:[-32,-10]};VENUE3D.Pakenham={post:ssPost,judge:[-32,-10]};
