/* ================= View 18: Belmont Park, New York (the new grandstand) ================= */
// The new stand: four floors of glass with balconies, seats down to the apron, under a vast white roof that sweeps up at its ends
// with a line of light along its edge; a two-level glass pavilion beside it; the white FINISH pillar with its ball and green panels;
// green boards along the rail; the turf course inside the dirt (or the dirt round it), trees, and the city faint on the horizon.
function bpPost(g){
  const T=THREE,P=rail(POSTU),white=new T.MeshStandardMaterial({color:'#f4f3ef',roughness:.4}),green=new T.MeshStandardMaterial({color:'#1d5a3a',roughness:.5}),silver=new T.MeshStandardMaterial({color:'#e8ebee',metalness:.5,roughness:.25,emissive:'#202224'});
  const pg=new T.Group();pAt(pg,P,0,-1.8,0);faceOut(pg,P);g.add(pg);
  const tx=faceTex(128,640,(c,w,h)=>{c.fillStyle='#f4f3ef';c.fillRect(0,0,w,h);c.fillStyle='#141414';c.textAlign='center';c.textBaseline='middle';c.font='700 78px Georgia,"Times New Roman",serif';[...'FINISH'].forEach((ch,i)=>c.fillText(ch,w/2,h*(.12+i*.14)));});
  const fm=new T.MeshStandardMaterial({map:tx,roughness:.4}),col=new T.Mesh(new T.BoxGeometry(1.1,5.6,1.1),[fm,fm,white,white,fm,fm]);col.position.y=5.2;col.castShadow=true;pg.add(col);
  const pn=faceTex(256,256,(c,w,h)=>{c.fillStyle='#1d5a3a';c.fillRect(0,0,w,h);c.strokeStyle='#e9efe9';c.lineWidth=6;c.strokeRect(10,10,w-20,h-20);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font='700 52px Georgia,serif';c.fillText('BELMONT',w/2,h*.4,w*.8);c.fillText('PARK',w/2,h*.64,w*.8);});
  const pm=new T.MeshStandardMaterial({map:pn,roughness:.5}),bx=new T.Mesh(new T.BoxGeometry(2.2,2.2,2.2),[pm,pm,green,green,pm,pm]);bx.position.y=1.3;pg.add(bx);
  const cap=new T.Mesh(new T.BoxGeometry(1.4,.3,1.4),white);cap.position.y=8.15;pg.add(cap);const ball=new T.Mesh(new T.SphereGeometry(.5,20,14),silver);ball.position.y=8.8;ball.castShadow=true;pg.add(ball);
  // green boards along the inside rail with the track's name
  const brd=faceTex(1024,110,(c,w,h)=>{c.fillStyle='#1d5a3a';c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font='700 64px Georgia,serif';c.fillText('BELMONT PARK',w/2,h/2+3,w*.86);});
  const bm=new T.MeshBasicMaterial({map:brd});for(let du=-110;du<=110;du+=11){if(Math.abs(du)<5)continue;const Q=rail(POSTU+du),b=new T.Mesh(new T.PlaneGeometry(10.6,1.15),bm);pAt(b,Q,0,-.95,.6);faceOut(b,Q);g.add(b);}
  venueScreen(g,-60,-48,'BELMONT PARK');
  postOf(g,POSTS['Belmont Park (USA)'],TW+1.5,4.4,.85);return true;}
function bpStand(g){
  const T=THREE,turf=TNAME==='Belmont Park (Turf)',u=POSTU-80,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st);
  const white=LM('#f2f2ef','#3a3a38'),glass=LM('#5b7384','#0e1820'),warm=LM('#d9c7a2','#2a2010'),len=220;
  terr(len,0,.6,6,F*36,F*22);                                               // seats down to the apron
  box(len,6,20,0,3,F*10,white);
  for(let i=0;i<4;i++){const y=9+i*5.2,inset=i*3;box(len-inset*2,4,.3,inset,y,F*(17-i*1.2),i===1?warm:glass);box(len-inset*2+2,.6,6,inset,y-2.4,F*(18-i*1.2),white);box(len-inset*2,1,.12,inset,y-1.6,F*(20.8-i*1.2),LM('#dfe6ea'));}   // glass floors, balconies
  box(len-10,22,16,0,14,F*2,white);
  // the roof: a vast white wing, its front edge sweeping up towards the ends, a line of light along its underside
  const L=len+70,N=40,M=6,pos=[],ix=[],edge=[],y0=31,zb=-F*10,zf=F*40;
  for(let i=0;i<=N;i++){const x=-L/2+i/N*L,e=Math.pow(Math.abs(x)/(L/2),3);for(let j=0;j<=M;j++){const t=j/M,y=y0+t*(2+e*9)-(1-t)*e*1.5;pos.push(x,y,zb+(zf-zb)*t*(1-e*.25));}}
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j,b=a+M+1;ix.push(a,b,a+1,a+1,b,b+1);}
  const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(pos,3));rg.setIndex(ix);rg.computeVertexNormals();
  st.add(new T.Mesh(rg,new T.MeshStandardMaterial({color:'#eef0f2',metalness:.35,roughness:.35,side:T.DoubleSide,emissive:'#1a1c1e'})));
  const fe=[];for(let i=0;i<=N;i++){const k=i*(M+1)+M;fe.push(new T.Vector3(pos[k*3],pos[k*3+1],pos[k*3+2]));}
  st.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(fe),120,.9,6,false),LM('#f4f5f6','#30323a')));   // the thick front edge
  const le=fe.map(v=>new T.Vector3(v.x*.82,v.y-1.6,v.z-F*5));st.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(le),100,.25,5,false),new T.MeshBasicMaterial({color:'#fffbe8'})));   // the light strip
  for(let x=-len/2+20;x<=len/2-20;x+=40)box(1.4,10,1.4,x,26,-F*4,LM('#cfd3d6'));
  // the two-level glass pavilion beside it under a peaked roof
  const px=len/2+45;box(50,4,22,px,6,F*14,glass);box(52,.6,24,px,3.8,F*14,white);box(52,.6,24,px,8.3,F*14,white);box(50,4,22,px,10.6,F*14,glass);
  const sh=new T.Shape();sh.moveTo(-13,0);sh.lineTo(13,0);sh.lineTo(0,5);sh.closePath();const pr=new T.ExtrudeGeometry(sh,{depth:54,bevelEnabled:false});pr.translate(0,0,-27);const roof=new T.Mesh(pr,LM('#d8d6d0'));roof.rotation.y=Math.PI/2;roof.position.set(px,12.8,F*14);st.add(roof);
  lawnCrowd(st,F,0,len,44);signOn(st,0,5.4,F*20.2,F,56);
  place(st,u,TW+(turf?96:70),0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function bpWorld(g,U0,span){
  const T=THREE,turf=TNAME==='Belmont Park (Turf)';
  if(turf){bandRibbon(g,U0,span,TW+3,TW+30,dirtTex(0));bandRail(g,U0,span,TW+30.4);}
  else{bandRibbon(g,U0,span,-4.4,-26.4,turfTex());bandRail(g,U0,span,-26.8);}
  treeClumps(g,170,1905,outside(-260,120,turf?130:100,turf?380:340));
  const rr=mulberry(1867),bm=LM('#9fb0c0'),bm2=LM('#8a9cad');   // the city, faint on the horizon
  for(let i=0;i<22;i++){const P=rail(POSTU-CIRC*.25+(rr()-.5)*CIRC*.18),o=TW+1150+rr()*250,h=70+Math.pow(rr(),1.4)*260,w=14+rr()*20,b=new T.Mesh(new T.BoxGeometry(w,h,w),i%2?bm:bm2);b.position.set(P.x+P.nx*o,h/2,P.z+P.nz*o);g.add(b);}}
VENUE3D['Belmont Park (USA)']={post:bpPost,stand:bpStand,world:bpWorld,front:TW+40,su:[-230,70],judge:[-34,-9],noPines:true};
VENUE3D['Belmont Park (Turf)']={post:bpPost,stand:bpStand,world:bpWorld,front:TW+66,su:[-230,70],judge:[-34,-9],noPines:true};
POSTS['Belmont Park (USA)']={pole:'#ffffff',disc:['#1d5a3a','#ffffff','#1d5a3a'],rim:'#ffffff'};POSTS['Belmont Park (Turf)']=POSTS['Belmont Park (USA)'];
