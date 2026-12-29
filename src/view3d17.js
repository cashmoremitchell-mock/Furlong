/* ================= View 17: Laurel Park, Maryland ================= */
// The white FINISH pillar with its gold ball on the inside rail, black-and-white striped rail either side of the line, the turf
// course inside the dirt; the long white stand with its tall glass front, red trim and red tower at the far end, open steel
// bleachers down to the track; trees all round and the white barns of the backstretch. The track's name, no sponsors.
function lpPost(g){
  const T=THREE,P=rail(POSTU),white=new T.MeshStandardMaterial({color:'#f4f3ef',roughness:.4}),gold=new T.MeshStandardMaterial({color:'#e2bd5c',metalness:.45,roughness:.3,emissive:'#3a2a08'});
  const pg=new T.Group();pAt(pg,P,0,-1.7,0);faceOut(pg,P);g.add(pg);
  const tx=faceTex(128,640,(c,w,h)=>{c.fillStyle='#f4f3ef';c.fillRect(0,0,w,h);c.fillStyle='#141414';c.textAlign='center';c.textBaseline='middle';c.font='700 84px Georgia,"Times New Roman",serif';[...'FINISH'].forEach((ch,i)=>c.fillText(ch,w/2,h*(.1+i*.135)));
    c.strokeStyle='#2a2a2a';c.lineWidth=4;c.beginPath();c.arc(w/2,h*.93,22,0,7);c.stroke();c.font='700 22px Georgia,serif';c.fillText('LP',w/2,h*.93);});
  const fm=new T.MeshStandardMaterial({map:tx,roughness:.4}),col=new T.Mesh(new T.BoxGeometry(1,5.8,1),[fm,fm,white,white,fm,fm]);col.position.y=3.6;col.castShadow=true;pg.add(col);
  const base=new T.Mesh(new T.BoxGeometry(1.5,.7,1.5),white);base.position.y=.35;pg.add(base);const cap=new T.Mesh(new T.BoxGeometry(1.25,.3,1.25),white);cap.position.y=6.65;pg.add(cap);
  const ball=new T.Mesh(new T.SphereGeometry(.42,20,14),gold);ball.position.y=7.2;ball.castShadow=true;pg.add(ball);
  // black-and-white striped rail either side of the line
  const st=texCanvas(256,32,(c,w,h)=>{c.fillStyle='#f4f4f2';c.fillRect(0,0,w,h);c.fillStyle='#161616';for(let x=-h;x<w+h;x+=32){c.beginPath();c.moveTo(x,h);c.lineTo(x+16,h);c.lineTo(x+16+h,0);c.lineTo(x+h,0);c.closePath();c.fill();}});st.wrapS=THREE.RepeatWrapping;st.repeat.set(4,1);
  const sm=new T.MeshLambertMaterial({map:st});for(let du=-60;du<=60;du+=6){const Q=rail(POSTU+du),b=new T.Mesh(new T.BoxGeometry(6.1,.22,.12),sm);pAt(b,Q,0,-.75,1.08);faceAlong(b,Q);g.add(b);}
  venueScreen(g,-40,-46,'LAUREL PARK');
  postOf(g,POSTS['Laurel Park'],TW+1.5,4.4,.85);return true;}
function lpStand(g){
  const T=THREE,u=POSTU-70,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st);
  const white=LM('#f2f1ec','#3a3a36'),glass=LM('#2c3a46','#081018'),red=LM('#c62d3a','#1c0406'),steel=LM('#4a4f55'),len=190;
  // open steel bleachers stepping down to the rail, their frames showing
  terr(len*.55,-len*.2,.6,5.4,F*34,F*20);
  for(let x=-len/2+6;x<len*.08;x+=7){const f=new T.Mesh(new T.BoxGeometry(.25,7,.25),steel);f.position.set(x,2.6,F*24);f.rotation.x=F*.55;st.add(f);box(.25,4.8,.25,x,2.4,F*19.6,steel);}
  // the main stand: white, a tall glass front over two floors, red trim along the top
  box(len,22,22,0,11,F*4,white);
  box(len-20,10,.4,6,12,F*15.2,glass);for(let x=-len/2+16;x<=len/2-4;x+=6)box(.2,10,.25,x,12,F*15.4,white);   // the mullions
  box(len-20,.6,4,6,6.6,F*16.5,white);box(len-20,1.1,.15,6,7.4,F*18.4,LM('#dfe6ea'));   // a balcony with its glass rail
  box(len+2,1.8,.5,0,22.4,F*15.3,red);box(len,1,24,0,23.4,F*4,white);
  // the end wall with the track's name, and the red tower at the far end
  const nm=faceTex(512,128,(c,w,h)=>{c.fillStyle='#f2f1ec';c.fillRect(0,0,w,h);c.fillStyle='#141414';c.textAlign='center';c.textBaseline='middle';c.font='700 72px Georgia,"Times New Roman",serif';c.fillText('LAUREL PARK',w/2,h*.5,w*.9);});
  const sign=new T.Mesh(new T.PlaneGeometry(26,6.5),new T.MeshBasicMaterial({map:nm}));sign.position.set(-len/2-.05,16,F*8);sign.rotation.y=-Math.PI/2;st.add(sign);
  box(18,8,14,len/2-8,27,F*2,red);box(22,1,18,len/2-8,31.5,F*3,white);box(20,2,.4,len/2-8,24,F*9.5,glass);
  // a long low roofed stand running on past the post
  box(90,9,14,len/2+48,4.5,F*6,white);box(94,.8,20,len/2+48,9.4,F*9,LM('#6a6f75'));for(let x=len/2+6;x<=len/2+92;x+=11)box(.4,9,.4,x,4.5,F*18,white);
  lawnCrowd(st,F,0,len,40);signOn(st,10,5.2,F*15.6,F,50);
  place(st,u,TW+72,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function lpWorld(g,U0,span){
  const T=THREE;bandRibbon(g,U0,span,-4.4,-24.4,turfTex());bandRail(g,U0,span,-24.8);   // the turf course inside the dirt
  treeClumps(g,150,1911,outside(-240,110,110,330));
  // the white barns of the backstretch, long and low with grey roofs
  const wm=LM('#f1f0ea','#2c2c2a'),rm=LM('#8a8f95'),rr=mulberry(77);
  for(let i=0;i<14;i++){const P=rail(POSTU+CIRC*.5+(rr()-.5)*CIRC*.28),o=TW+80+(i%2)*28+rr()*10,bg=new T.Group();bg.position.set(P.x+P.nx*o,0,P.z+P.nz*o);bg.rotation.y=Math.atan2(-P.tz,P.tx);g.add(bg);
    const L=50+rr()*30,b=new T.Mesh(new T.BoxGeometry(L,5,14),wm);b.position.y=2.5;bg.add(b);const sh=new T.Shape();sh.moveTo(-7.6,0);sh.lineTo(7.6,0);sh.lineTo(0,3.2);sh.closePath();
    const rg=new T.ExtrudeGeometry(sh,{depth:L+1,bevelEnabled:false});rg.translate(0,0,-(L+1)/2);const roof=new T.Mesh(rg,rm);roof.rotation.y=Math.PI/2;roof.position.y=5;bg.add(roof);}}
VENUE3D['Laurel Park']={post:lpPost,stand:lpStand,world:lpWorld,front:TW+38,su:[-180,60],judge:[-30,-9]};
POSTS['Laurel Park']={pole:'#ffffff',disc:['#1a1a1a','#ffffff','#c9a24a'],rim:'#c9a24a'};
