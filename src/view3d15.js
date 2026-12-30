/* ================= View 15: King Abdulaziz Racecourse, Riyadh ================= */
// The tall blue-fronted stand with its white-framed glass boxes and blue and red striped seats, under a deep roof edged in terracotta, the tower at one end with its
// slim white columns, tiered seats down to the dirt; the turf course inside the dirt (or the dirt round the turf), palms,
// a low Najdi-style building with its patterned frieze, and sand beyond the lawns. No sponsor names.
function kaStand(g){
  const T=THREE,turf=TNAME==='King Abdulaziz (Turf)',u=POSTU-60,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st);
  const cream=LM('#2b36a8','#060a24'),green=LM('#1f2a8a','#04061a'),gl=LM('#a8c4bc','#0e1614'),bal=LM('#f3f1ea','#2a2a26'),terra=LM('#b0603c','#1c0a04'),soff=LM('#4a3a30'),white=LM('#f3f1ea','#3a3a36'),len=170;
  terr(len,0,.6,6.5,F*34,F*20);                                  // seats down to the lawn
  { const sq=texCanvas(512,128,(c,w,h)=>{for(let i=0;i<14;i++){c.fillStyle=i%2?'#c8303a':'#2a3aa8';c.fillRect(0,i*h/14,w,h/14+1);}c.fillStyle='#f3f1ea';for(let x=0;x<w;x+=128)c.fillRect(x,0,8,h);});sq.wrapS=THREE.RepeatWrapping;sq.repeat.set(len/36,1);
    const th=Math.atan2(5.9,14),sm=new T.Mesh(new T.PlaneGeometry(len,15.2),new T.MeshLambertMaterial({map:sq}));sm.rotation.order='YXZ';sm.rotation.set(-(Math.PI/2-th),F<0?Math.PI:0,0);sm.position.set(0,3.75,F*27);st.add(sm); }   // blue and red striped seats
  box(len,34,22,0,17,F*4,cream);                                 // the main block
  for(let i=0;i<4;i++){const y=10+i*6;box(len-12,.8,5,0,y-2.6,F*16.5,bal);for(let x=-len/2+8;x<=len/2-8;x+=14)box(.5,5,.5,x,y,F*15.3,bal);box(len-12,3.4,.3,0,y,F*15.2,gl);box(len-12,1,.15,0,y-1.7,F*18.8,gl);box(len-12,1.3,.4,0,y+2.4,F*15.4,green);}   // floors of green glass, balconies with glass fronts
  box(len-30,4,.4,0,33,F*15.2,green);                            // the deep green band at the top
  // the roof: deep and flat, dark underneath, a terracotta edge all round, carried on steel struts
  box(len+16,1.4,46,0,39,F*10,soff);box(len+16,1.8,.6,0,39.2,F*33.2,terra);for(const sx of [-1,1])box(.6,1.8,46,sx*(len/2+8),39.2,F*10,terra);
  const steel=LM('#6b6f74');for(let x=-len/2+10;x<=len/2-10;x+=20){const d=new T.Mesh(new T.BoxGeometry(.4,.4,24),steel);d.position.set(x,40.6,F*14);d.rotation.x=F*.16;st.add(d);box(.4,5,.4,x,38,F*-4,steel);}
  // the tower at the near end: its own lower roof on tall slim white columns, a green banner for the big race
  const tx=-len/2-17;box(30,30,22,tx,15,F*2,white);box(34,1.2,30,tx,33,F*12,soff);box(34,1.5,.5,tx,33.1,F*27,terra);
  for(const cx of [-12,-4,4,12])box(1,33,1,tx+cx,16.5,F*26,white);
  const bn=faceTex(256,512,(c,w,h)=>{c.fillStyle='#0f5a3a';c.fillRect(0,0,w,h);c.strokeStyle='#d8b45a';c.lineWidth=6;c.strokeRect(10,10,w-20,h-20);c.fillStyle='#e7c46a';c.textAlign='center';c.textBaseline='middle';
    c.font='italic 700 54px Georgia,serif';c.fillText('Saudi',w/2,h*.2);c.fillText('Cup',w/2,h*.31);c.font='700 30px "Saira Condensed",Arial,sans-serif';c.fillText('RIYADH',w/2,h*.85);
    c.fillStyle='#e7c46a';c.beginPath();c.moveTo(w*.38,h*.66);c.lineTo(w*.62,h*.66);c.lineTo(w*.58,h*.56);c.quadraticCurveTo(w*.72,h*.45,w*.64,h*.4);c.lineTo(w*.36,h*.4);c.quadraticCurveTo(w*.28,h*.45,w*.42,h*.56);c.closePath();c.fill();c.fillRect(w*.46,h*.66,w*.08,h*.06);c.fillRect(w*.36,h*.72,w*.28,h*.03);});
  const ban=new T.Mesh(new T.PlaneGeometry(10,20),new T.MeshBasicMaterial({map:bn}));ban.position.set(tx+6,17,F*13.3);if(F<0)ban.rotation.y=Math.PI;st.add(ban);
  // a low Najdi-style building at the far end, its frieze of triangles
  const nj=faceTex(512,64,(c,w,h)=>{c.fillStyle='#b07a4a';c.fillRect(0,0,w,h);c.fillStyle='#6e4426';for(let x=0;x<w;x+=32){c.beginPath();c.moveTo(x,h);c.lineTo(x+16,h*.2);c.lineTo(x+32,h);c.fill();}c.fillStyle='#e9d6b4';for(let x=8;x<w;x+=32)c.fillRect(x+4,h*.62,8,8);});nj.wrapS=THREE.RepeatWrapping;nj.repeat.set(6,1);
  const nx=len/2+52;box(60,12,26,nx,6,-F*2,LM('#d9c09a','#2a2014'));const fr=new T.Mesh(new T.BoxGeometry(60.4,3,26.4),[LM('#b07a4a'),LM('#b07a4a'),LM('#b07a4a'),LM('#b07a4a'),new T.MeshLambertMaterial({map:nj}),new T.MeshLambertMaterial({map:nj})]);fr.position.set(nx,13.5,-F*2);st.add(fr);
  lawnCrowd(st,F,0,len,42);signOn(st,0,5.6,F*19.2,F,56);
  place(st,u,TW+(turf?88:60),0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function kaWorld(g,U0,span){
  const T=THREE,turf=TNAME==='King Abdulaziz (Turf)',ex=turf?28:0,rr=mulberry(2020);
  if(turf){bandRibbon(g,U0,span,TW+3,TW+28,dirtTex(0));bandRail(g,U0,span,TW+28.4);}   // the dirt course round the outside of the turf
  else{bandRibbon(g,U0,span,-4.4,-25.4,turfTex());bandRail(g,U0,span,-25.8);}           // the turf course inside the dirt
  // lawns out to the stands, then sand
  const sand=texCanvas(2,2,(c,w,h)=>{c.fillStyle='#c9a774';c.fillRect(0,0,w,h);});
  bandRibbon(g,0,CIRC,TW+ex+130,TW+ex+1400,sand);
  if(CH0&&!turf){const P=rail(CH0.uJ),L=CH0.len+80,pos=[],ix=[];for(const s of [150,L])for(const o of [-32,TW+45])pos.push(P.x-P.tx*s+P.nx*o,.05,P.z-P.tz*s+P.nz*o);   // from where the turn has fallen away   // lawn either side of the chute
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex([0,2,1,1,2,3]);geo.computeVertexNormals();g.add(new T.Mesh(geo,new T.MeshLambertMaterial({color:'#2f5626',side:T.DoubleSide})));}
  // palms along the lawns and round the stand ends
  const trunkM=LM('#8a6e4e'),frondM=LM('#2f6b2f');
  for(let i=0;i<44;i++){const du=-260+rr()*360,P=rail(((POSTU+du)%CIRC+CIRC)%CIRC),o=TW+ex+(rr()<.45?8+rr()*8:92+rr()*30),pm=new T.Group();pm.position.set(P.x+P.nx*o,0,P.z+P.nz*o);g.add(pm);
    const h=8+rr()*5,t=new T.Mesh(new T.CylinderGeometry(.22,.36,h,6),trunkM);t.position.y=h/2;pm.add(t);
    for(let k=0;k<7;k++){const f=new T.Mesh(new T.BoxGeometry(.5,.08,4),frondM);f.position.set(Math.sin(k)*1.6,h-.3,Math.cos(k)*1.6);f.rotation.y=k;f.rotation.x=.35;pm.add(f);}}
  // floodlights round the course
  const night=!!(RV.r&&RV.r.night),poleM=LM('#7b838c'),head=night?new T.MeshBasicMaterial({color:'#fff7dc'}):LM('#d4d8dc','#333333');
  for(let u=0;u<CIRC;u+=150){const P=rail(u),o=TW+ex+18,p=new T.Mesh(new T.CylinderGeometry(.35,.5,32,8),poleM);p.position.set(P.x+P.nx*o,16,P.z+P.nz*o);g.add(p);const hh=new T.Mesh(new T.BoxGeometry(4,1.6,1.4),head);hh.position.set(P.x+P.nx*o,32.5,P.z+P.nz*o);hh.rotation.y=Math.atan2(P.nx,P.nz);g.add(hh);}
  // low buildings far off in the haze
  const bm=[LM('#b9a888'),LM('#a89676'),LM('#c7b796')],lit=night?new T.MeshBasicMaterial({color:'#ffd98a'}):null;
  for(let i=0;i<30;i++){const P=rail(rr()*CIRC),o=TW+ex+800+rr()*400,h=12+rr()*40,w=30+rr()*40,b=new T.Mesh(new T.BoxGeometry(w,h,w*.7),bm[i%3]);b.position.set(P.x+P.nx*o,h/2,P.z+P.nz*o);g.add(b);
    if(lit){const l=new T.Mesh(new T.PlaneGeometry(w*.8,1.2),lit);l.position.set(b.position.x,h*.6,b.position.z);l.lookAt(P.x,h*.6,P.z);g.add(l);}}}
VENUE3D['King Abdulaziz']={stand:kaStand,world:kaWorld,front:TW+38,su:[-200,40],noPines:true};
VENUE3D['King Abdulaziz (Turf)']={stand:kaStand,world:kaWorld,front:TW+66,su:[-200,40],noPines:true};
POSTS['King Abdulaziz']={pole:'#ffffff',disc:['#0f5a3a','#ffffff','#0f5a3a'],rim:'#d8b45a'};POSTS['King Abdulaziz (Turf)']=POSTS['King Abdulaziz'];
