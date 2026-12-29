/* ================= View 23: Newmarket (the Rowley Mile) ================= */
// The grandstand under four great arched white canopies on steel ribs, a two-storey front of dark glass lettered in gold, a white
// band over a tier of seats, the crowd down to the rail behind blue boards, the stack of glass balconies to the right and a small
// white canopy to the left; at the post a green column with a gold horse and rider in front of a tall navy board, long navy boards
// either side, and the open heath all round. Every board carries the track's name only.
function nmPost(g){
  const T=THREE,P=rail(POSTU),serif='Georgia,"Times New Roman",serif',navy='#1c2a4e',gold=new T.MeshStandardMaterial({color:'#e2b64c',metalness:.7,roughness:.25,emissive:'#3a2806'});
  // the tall navy board behind the post
  const bg=new T.Group();pAt(bg,P,0,-6,0);faceOut(bg,P);g.add(bg);const nm=LM(navy);
  const bt=faceTex(400,400,(c,w,h)=>{c.fillStyle=navy;c.fillRect(0,0,w,h);c.strokeStyle='#c9a24a';c.lineWidth=10;c.beginPath();c.arc(w/2,h*.42,110,0,7);c.stroke();c.fillStyle='#f4f1e8';c.textAlign='center';c.textBaseline='middle';c.font=`700 58px ${serif}`;c.fillText('NEWMARKET',w/2,h*.86,w*.86);});
  const bm=new T.MeshLambertMaterial({map:bt}),board=new T.Mesh(new T.BoxGeometry(4.2,4.2,.3),[nm,nm,nm,nm,bm,bm]);board.position.y=3.1;board.castShadow=true;bg.add(board);
  for(const sx of [-1.6,1.6]){const l=new T.Mesh(new T.BoxGeometry(.2,1.1,.2),nm);l.position.set(sx,.55,0);bg.add(l);}
  // the winning post: a green column with a gold horse and rider on top
  const pg=new T.Group();pAt(pg,P,0,-1.5,0);faceOut(pg,P);g.add(pg);const gm=LM('#4a6a58');
  const col=new T.Mesh(new T.BoxGeometry(.34,3.4,.34),gm);col.position.y=1.7;col.castShadow=true;pg.add(col);const pl=new T.Mesh(new T.BoxGeometry(.6,.25,.45),gold);pl.position.y=3.5;pg.add(pl);
  const st=tHorse(1100,true,gold,.26);st.position.y=3.62;st.rotation.y=(sideSign(P)>0?0:Math.PI)+.5;pg.add(st);
  // long navy boards either side, lettered in white
  const lb=faceTex(1024,150,(c,w,h)=>{c.fillStyle=navy;c.fillRect(0,0,w,h);c.fillStyle='#f4f1e8';c.textAlign='center';c.textBaseline='middle';c.font=`italic 700 96px ${serif}`;c.fillText('Newmarket',w/2,h/2+4,w*.8);});
  const lm=new T.MeshBasicMaterial({map:lb});for(let k=0;k<24;k++){const du=(k%2?1:-1)*(8.6+Math.floor(k/2)*13),Q=rail(POSTU+du),b=new T.Mesh(new T.PlaneGeometry(12.6,1.8),lm);pAt(b,Q,0,-5.4,1.05);faceOut(b,Q);g.add(b);}
  // blue boards along the outside rail, facing the course
  const ob=faceTex(1024,96,(c,w,h)=>{c.fillStyle='#1f4fa0';c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.textAlign='center';c.textBaseline='middle';c.font='700 62px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.fillText('NEWMARKET',w/2,h/2+3,w*.8);});
  const om=new T.MeshBasicMaterial({map:ob});for(let du=-190;du<=120;du+=11){const Q=rail(POSTU+du),b=new T.Mesh(new T.PlaneGeometry(10.6,1),om);pAt(b,Q,0,TW+.35,.62);faceOut(b,Q);b.rotation.y+=Math.PI;g.add(b);}
  postOf(g,CLASSIC_POST,TW+1.5,4.4,.85);venueScreen(g,40,-56,'NEWMARKET');return true;}
function nmStand(g){
  const T=THREE,u=POSTU-60,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,X=xp=>F*xp,{box,terr}=standKit(st);
  const white=LM('#f2f2ef','#36363a'),glass=LM('#2e3c48','#0a1016'),grail=LM('#cfe0e6','#1a2a30'),steel=LM('#b9bec4'),serif='Georgia,"Times New Roman",serif';
  const mem=new T.MeshLambertMaterial({color:'#fbfbf8',emissive:'#8a8a8e',side:T.DoubleSide});
  // the crowd down to the rail, a tier of seats behind blue boards, the white band above
  terr(250,X(-5),.8,5,F*38,F*24);terr(200,X(-5),7,13,F*22,F*12);
  const bb=new T.MeshLambertMaterial({map:faceTex(1024,64,(c,w,h)=>{c.fillStyle='#1f4fa0';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='700 44px "Saira Condensed",Arial,sans-serif';for(let k=0;k<4;k++)c.fillText('NEWMARKET',w*(k+.5)/4,h/2+2);})});
  box(200,1.2,.3,X(-5),6.4,F*22.8,bb);box(206,2.2,3,X(-5),14.2,F*12,white);
  // the dark glass front over two storeys, lettered in gold, a glass-railed balcony and the gallery above
  const gf=new T.MeshLambertMaterial({map:faceTex(2048,100,(c,w,h)=>{c.fillStyle='#14262a';c.fillRect(0,0,w,h);c.fillStyle='rgba(120,150,160,.18)';for(let x=0;x<w;x+=40)c.fillRect(x,0,2,h);c.fillStyle='#d8b65a';c.textAlign='center';c.textBaseline='middle';c.font=`600 40px ${serif}`;c.fillText('NEWMARKET',w*.12,h*.5);c.fillText('NEWMARKET',w*.88,h*.5);c.font=`600 26px ${serif}`;c.fillText('THE ROWLEY MILE',w*.5,h*.5);}),emissive:'#0a1214'});
  const front=new T.Mesh(new T.BoxGeometry(196,9.5,.4),[glass,glass,glass,glass,gf,gf]);front.position.set(X(-5),20.3,F*10.5);st.add(front);
  box(200,.8,4,X(-5),25.4,F*10.5,white);box(200,1.2,.15,X(-5),26.4,F*12.4,grail);box(196,5,.3,X(-5),28.6,F*8.6,glass);box(196,26,16,X(-5),18,F*-1,white);box(200,.8,20,X(-5),31.4,F*1,white);
  // four great arched canopies on steel ribs, flat lattice between them and at the ends
  const BW=44;for(const xb of [-75,-27,21,69]){const NI=16,NJ=6,pos=[],ix=[],uv=[];
    for(let i=0;i<=NI;i++)for(let j=0;j<=NJ;j++){const t=i/NI,sj=j/NJ;pos.push(F*(xb+(t-.5)*BW),32+Math.sin(Math.PI*t)*10.5*(.82+.18*sj),F*(-8+sj*28));uv.push(t,sj);}
    for(let i=0;i<NI;i++)for(let j=0;j<NJ;j++){const a=i*(NJ+1)+j,c=a+NJ+1;ix.push(a,c,a+1,a+1,c,c+1);}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();const m=new T.Mesh(geo,mem);m.castShadow=true;st.add(m);
    const arc=sj=>{const p=[];for(let i=0;i<=24;i++){const t=i/24;p.push(new T.Vector3(F*(xb+(t-.5)*BW),32+Math.sin(Math.PI*t)*10.5*(.82+.18*sj)+.15,F*(-8+sj*28)));}return p;};
    for(const sj of [0,.5,1])st.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(arc(sj)),48,sj===1?.32:.18,6,false),steel));
    for(const t of [.15,.35,.5,.65,.85]){const p=[];for(let j=0;j<=6;j++){const sj=j/6;p.push(new T.Vector3(F*(xb+(t-.5)*BW),32+Math.sin(Math.PI*t)*10.5*(.82+.18*sj)+.12,F*(-8+sj*28)));}st.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),12,.12,5,false),steel));}}
  for(const xg of [-99,-51,-3,45,93]){box(4,1.4,28,X(xg),32.4,F*6,steel);for(let k=0;k<5;k++){const d=box(.15,1.6,.15,X(xg-1.6+k*.8),32.4,F*(-6+k*6),steel);d.rotation.z=k%2?.6:-.6;}}
  box(26,.6,24,X(-114),31.2,F*6,mem);box(30,.6,22,X(110),31.2,F*6,mem);
  // the stack of glass balconies to the right, a white block beyond it, and a small white canopy to the left
  box(20,32,14,X(103),16,F*2,white);for(let i=0;i<5;i++){const y=7+i*5.4;box(18,3.6,.3,X(103),y+1.9,F*9.2,glass);box(20,.5,3,X(103),y,F*10.4,white);box(20,1.1,.12,X(103),y+.8,F*11.8,grail);}
  box(30,14,18,X(132),7,F*0,white);box(28,3,.3,X(132),10,F*9.2,glass);
  const tc=new T.Mesh(new T.ConeGeometry(16,5,4,1,true),mem);tc.rotation.y=Math.PI/4;tc.scale.z=.5;tc.position.set(X(-128),10.5,F*14);st.add(tc);box(.4,9,.4,X(-128),8,F*14,steel);
  lawnCrowd(st,F,X(-5),280,42);signOn(st,X(-5),14.2,F*13.6,F,40);
  place(st,u,TW+68,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function nmWorld(g,U0,span){treeClumps(g,70,1636,outside(-280,160,220,520));}   // the open heath: a few distant stands of trees
VENUE3D.Newmarket={post:nmPost,stand:nmStand,world:nmWorld,front:TW+30,su:[-220,110],judge:[-30,-9],noPines:true};
