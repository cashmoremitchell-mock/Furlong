/* ================= Venues with a look of their own: post, stands and extras ================= */
// Each entry may give post(g) (the winning post, on the inside rail), stand(g) (returns true when it built the stands),
// world(g,U0,span) (things that run the length of the course) and judge [along, across] for the judge's box.
const VENUE3D={   // front: how far out the stands start (metres from the inside rail), su: where along the course they run, both for keeping cameras out of them
  'Royal Randwick':{post:randwickPost,stand:randwickStand,front:TW+65,su:[-170,30]},
  'Flemington':{post:flemingtonPost,stand:flemingtonStand,front:TW+61,su:[-215,80]},
  'Sha Tin':{post:shaTinPost,stand:shaTinStand,world:shaTinWorld,judge:[-26,-21],front:TW+26,su:[-300,40]},
  'Moonee Valley':{post:valleyPost,stand:valleyStand,front:TW+29,su:[-115,-8]},
  'Ascot (UK)':{post:ascotPost,stand:ascotStand,world:ascotWorld,front:TW+54,su:[-245,25]},
  'Rosehill Gardens':{post:rosehillPost,stand:rosehillStand,front:TW+34,su:[-245,35]},
  'Caulfield':{post:caulfieldPost,stand:caulfieldStand,front:TW+37,su:[-195,35]},
  'Eagle Farm':{post:eagleFarmPost,stand:eagleFarmStand,front:TW+24,su:[-205,20]},
  'Doomben':{post:doombenPost,stand:doombenStand,front:TW+38,su:[-150,20]},
  'Morphettville':{post:morphPost,stand:morphStand,front:TW+26,su:[-140,0]},
  'Ascot':{post:ascotWAPost,stand:ascotWAStand,front:TW+30,su:[-200,20]},
  'Warwick Farm':{post:warwickPost,stand:warwickStand,front:TW+22,su:[-170,20]},
  'Canterbury Park':{post:canterburyPost,stand:canterburyStand,world:canterburyWorld,front:TW+24,su:[-160,20]},
  'Gold Coast':{post:goldCoastPost,stand:goldCoastStand,world:goldCoastWorld,front:TW+26,su:[-185,30]}};
function camCap(u){const V=VENUE3D[TNAME];if(!V||!V.front||!V.su)return 1e9;const d=u-POSTU;return d>=V.su[0]-40&&d<=V.su[1]+40?V.front-5:1e9;}   // furthest out a camera may sit here
function judgeAt(){const V=VENUE3D[TNAME];return V?(V.judge||[-26,-9]):[-7,-9];}
const LM=(c,e)=>new THREE.MeshLambertMaterial({color:c,emissive:e||'#000000'});
function standKit(st){ // the helpers every stand uses
  const T=THREE;
  const box=(w,h,d,x,y,z,m)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);st.add(b);return b;};
  const terr=(len,x,y0,y1,z0,z1)=>{const d=Math.hypot(z1-z0,y1-y0),t=new T.Mesh(new T.BoxGeometry(len,.4,d),crowdMat(len,d));t.position.set(x,(y0+y1)/2,(z0+z1)/2);t.rotation.x=Math.atan2(-(y1-y0),z1-z0);st.add(t);return t;};
  return {box,terr};}
function signOn(st,x,y,z,F,w){const T=THREE,signT=texCanvas(1024,96,(c,W,H)=>{c.fillStyle='#0b241d';c.fillRect(0,0,W,H);c.fillStyle='#ff6a3d';c.font='700 74px "Saira Condensed",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('FURLONG',W/2,H/2+4);});
  const s=new T.Mesh(new T.PlaneGeometry(w,w*.094),new T.MeshBasicMaterial({map:signT}));s.position.set(x,y,z);if(F<0)s.rotation.y=Math.PI;st.add(s);}
function railRow(g,u0,u1,across,step,make){for(let u=u0;u<=u1;u+=step){const P=rail(u),m=make(u);pAt(m,P,0,across,m.position.y);faceAlong(m,P);g.add(m);}}   // something repeated along the rail, following the bends
function flowerBed(g,P,across,half,cols,n,seed,box){
  const T=THREE;if(box!==false){const bed=new T.Mesh(new T.BoxGeometry(2*half,.34,1),LM('#2a4a20'));pAt(bed,P,0,across,.17);faceAlong(bed,P);g.add(bed);}
  const fl=new T.InstancedMesh(new T.SphereGeometry(.12,6,5),LM('#ffffff'),n),mx=new T.Matrix4(),rr=mulberry(seed),C=cols.map(c=>new T.Color(c));
  for(let i=0;i<n;i++){const a=(rr()-.5)*2*half,c=(rr()-.5)*.9,v=pAt(new T.Object3D(),P,a,across+c,.38+rr()*.12).position;mx.makeTranslation(v.x,v.y,v.z);fl.setMatrixAt(i,mx);fl.setColorAt(i,C[(Math.floor((a+half)/2.2)+(c<0?0:1))%C.length]);}
  fl.instanceColor.needsUpdate=true;g.add(fl);}
function faceTex(w,h,draw){return texCanvas(w,h,draw);}
function twoFaced(dg,geo,mat,z){for(const sd of [1,-1]){const m=new THREE.Mesh(geo,mat);m.position.z=sd*z;if(sd<0)m.rotation.y=Math.PI;dg.add(m);}}   // a sign readable from both sides
function arcText(c,txt,cx,cy,rad,a0,a1,font,col){ // letters along an arc, angles in degrees measured up from the right, read from a0 to a1
  c.save();c.fillStyle=col;c.font=font;c.textAlign='center';c.textBaseline='middle';const n=txt.length;
  for(let i=0;i<n;i++){const a=(a0+(a1-a0)*(i+.5)/n)*Math.PI/180,x=cx+Math.cos(a)*rad,y=cy-Math.sin(a)*rad,dir=a1<a0?1:-1,rot=Math.atan2(Math.cos(a)*dir,Math.sin(a)*dir);
    c.save();c.translate(x,y);c.rotate(rot);c.fillText(txt[i],0,0);c.restore();}
  c.restore();}

/* ---- Sha Tin: the horseshoe arch at the post, the dirt track inside the turf, the huge grandstand and the towers behind ---- */
function shaTinWorld(g,U0,span){
  const T=THREE,N=STRAIGHT?160:520,pos=[],uv=[],ix=[];
  for(let i=0;i<=N;i++){const u=U0+i/N*span,P=rail(u);for(const o of [-4.3,-17]){pos.push(P.x+P.nx*o,.03,P.z+P.nz*o);}uv.push(u/10,0,u/10,1);}
  for(let i=0;i<N;i++){const a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3);}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();
  const dt=texCanvas(128,64,(c,w,h)=>{c.fillStyle='#a57d55';c.fillRect(0,0,w,h);const rr=mulberry(9);for(let i=0;i<70;i++){c.fillStyle=rr()<.5?'rgba(120,88,58,.5)':'rgba(196,160,120,.45)';c.fillRect(0,rr()*h,w,1+rr()*1.5);}});
  dt.wrapS=dt.wrapT=T.RepeatWrapping;const dm=new T.Mesh(geo,new T.MeshLambertMaterial({map:dt,side:T.DoubleSide}));dm.receiveShadow=true;g.add(dm);
  const white=LM('#ffffff');
  for(const o of [-3.9,-17.4]){const n=STRAIGHT?80:240,pts=[];for(let i=0;i<n;i++){const P=rail(U0+i/(STRAIGHT?n-1:n)*span);pts.push(new T.Vector3(P.x+P.nx*o,1.05,P.z+P.nz*o));}
    g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,!STRAIGHT),STRAIGHT?200:720,.08,5,!STRAIGHT),white));
    const cnt=Math.floor(span/7),im=new T.InstancedMesh(new T.BoxGeometry(.1,1.05,.1),white,cnt),m=new T.Matrix4();for(let i=0;i<cnt;i++){const P=rail(U0+i*7);m.makeTranslation(P.x+P.nx*o,.52,P.z+P.nz*o);im.setMatrixAt(i,m);}g.add(im);}
  // hedges: between the turf and the dirt, and along the outside rail in front of the crowd
  const hm=LM('#2f5e2a'),hedge=(u0,u1,across)=>{const cnt=Math.floor((u1-u0)/3),im=new T.InstancedMesh(new T.BoxGeometry(3.05,.85,.8),hm,cnt),m=new T.Matrix4(),q=new T.Quaternion(),sc=new T.Vector3(1,1,1);
    let k=0;for(let i=0;i<cnt;i++){const u=u0+i*3+1.5;if(Math.abs(u-POSTU)<9&&across<0)continue;const P=rail(u);q.setFromAxisAngle(new T.Vector3(0,1,0),Math.atan2(-P.tz,P.tx));m.compose(new T.Vector3(P.x+P.nx*across,.42,P.z+P.nz*across),q,sc);im.setMatrixAt(k++,m);}im.count=k;g.add(im);};
  hedge(U0,U0+span-3,-2.9);hedge(POSTU-330,POSTU+60,TW+3.2);
}
function shaTinPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-2.4,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const R=3.4,r=2.62,cy=3,a0=-Math.asin(cy/R),H=cy+R,navy=new T.MeshStandardMaterial({color:'#16244d',roughness:.45});
  const sh=new T.Shape(),Ro=[Math.cos(a0)*R,0],Lo=[-Ro[0],0],Li=[Math.cos(Math.PI-a0)*r,cy+Math.sin(Math.PI-a0)*r],Ri=[-Li[0],Li[1]];
  sh.moveTo(Ro[0],0);sh.absarc(0,cy,R,a0,Math.PI-a0,false);sh.lineTo(Li[0],0);sh.lineTo(Li[0],Li[1]);sh.absarc(0,cy,r,Math.PI-a0,a0,true);sh.lineTo(Ri[0],0);sh.lineTo(Ro[0],0);
  const ex=new T.ExtrudeGeometry(sh,{depth:.36,bevelEnabled:false,curveSegments:40});ex.translate(0,0,-.18);const body=new T.Mesh(ex,navy);body.castShadow=true;dg.add(body);
  const W=1024,Hc=Math.round(W*H/(2*R)),k=W/(2*R),X=x=>(x+R)*k,Y=y=>(H-y)*k;
  const tx=faceTex(W,Hc,(c)=>{c.fillStyle='#16244d';c.fillRect(0,0,W,Hc);c.strokeStyle='#c9a227';c.lineWidth=5;
    for(const rad of [R-.07,r+.07]){c.beginPath();c.arc(X(0),Y(cy),rad*k,0,Math.PI*2);c.stroke();}
    const rm=(R+r)/2*k,fE='700 64px "Saira Condensed","Arial Narrow",Arial,sans-serif',fC='700 60px "PingFang HK","PingFang SC","Hiragino Sans","Noto Sans CJK TC","Noto Serif CJK TC","Microsoft JhengHei",sans-serif';
    arcText(c,'SHA TIN RACECOURSE',X(0),Y(cy),rm,236,110,fE,'#ffffff');arcText(c,'沙田馬場',X(0),Y(cy),rm,70,30,fC,'#ffffff');arcText(c,'HONG KONG',X(0),Y(cy),rm,22,-54,fE,'#ffffff');
    const mx=X(0),my=Y(cy+rm/k);c.fillStyle='#c9a227';c.beginPath();c.arc(mx,my,46,0,7);c.fill();c.fillStyle='#16244d';c.beginPath();c.arc(mx,my,36,0,7);c.fill();c.strokeStyle='#c9a227';c.lineWidth=5;c.beginPath();c.arc(mx,my,20,0,7);c.stroke();});
  const fg=new T.ShapeGeometry(sh,40),uv=fg.attributes.uv,pp=fg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pp.getX(i)+R)/(2*R),pp.getY(i)/H);
  twoFaced(dg,fg,new T.MeshStandardMaterial({map:tx,roughness:.5}),.185);
  // the post inside the arch, with its orange strip, and the camera mast behind
  const pil=new T.Mesh(new T.BoxGeometry(.55,5.4,.5),new T.MeshStandardMaterial({color:'#1c1f24',roughness:.5}));pil.position.y=2.7;pil.castShadow=true;dg.add(pil);
  const strip=new T.PlaneGeometry(.34,3.3);twoFaced(dg,strip,new T.MeshStandardMaterial({color:'#f39c12',roughness:.4,emissive:'#3a2000'}),.255);dg.children.slice(-2).forEach(m=>m.position.y=2.95);
  const base=new T.Mesh(new T.BoxGeometry(.9,.5,.8),new T.MeshStandardMaterial({color:'#24452f'}));base.position.y=.25;dg.add(base);
  const mast=new T.Mesh(new T.CylinderGeometry(.3,.36,15,12),LM('#b9bec4'));mast.position.set(0,7.5,-1.3);dg.add(mast);
  for(const sd of [-1,1]){const cam=new T.Mesh(new T.BoxGeometry(.5,.32,.32),LM('#e8e8e8'));cam.position.set(sd*.45,13.6,-1.1);dg.add(cam);}
  flowerBed(g,P,-1.25,12,['#c62828','#ff9800','#ffb300'],380,17);
  postOf(g,POSTS['Sha Tin']||CLASSIC_POST,TW+1.5,4.4,.85);
}
let WIN_TEX=null;
function winTex(){if(WIN_TEX)return WIN_TEX;WIN_TEX=texCanvas(64,64,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);c.fillStyle='#5f7f86';for(let y=4;y<h;y+=16)for(let x=4;x<w;x+=16)c.fillRect(x,y,10,9);c.fillStyle='rgba(255,255,255,.35)';for(let y=4;y<h;y+=16)c.fillRect(0,y+9,w,2);});WIN_TEX.wrapS=WIN_TEX.wrapT=THREE.RepeatWrapping;return WIN_TEX;}
function shaTinStand(g){
  const T=THREE,u=POSTU-90,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st);
  const white=LM('#eceef0','#6a6c6e'),glass=LM('#5b7884','#14191b'),roof=LM('#dfe2e5','#5a5c5e'),grey=LM('#b4b9be'),under=LM('#6d7278');
  const level=(len,cx,y0,h,d,zc)=>{box(len,h,d,cx,y0+h/2,zc,glass);box(len+2,.9,d+2,cx,y0+h+.45,zc,white);box(len,1.3,1.4,cx,y0+h+1.55,zc+F*(d/2+.3),crowdMat(len,1.3));};
  terr(330,-40,1,13,F*36,F*13);box(330,13,26,-40,6.5,0,white);
  level(160,-125,13,6,24,-F*1);level(160,-125,19.9,5,20,-F*3);
  box(164,1.4,40,-125,29,F*6,roof);box(164,2,.6,-125,28.6,F*26,white);box(164,.3,38,-125,28.2,F*6,under);
  level(170,40,13,5,26,0);level(170,40,18.9,5,24,-F*1);level(170,40,24.8,5,22,-F*2);level(170,40,30.7,4.6,20,-F*3);
  box(174,1.4,44,40,37.6,F*7,roof);box(174,2.2,.6,40,37.2,F*29,white);box(174,.3,42,40,36.8,F*7,under);
  for(let x=-40;x<=124;x+=12)box(.6,2.6,42,x,39.6,F*7,grey);
  lawnCrowd(st,F,-40,330,39);signOn(st,40,37.2,F*29.35,F,60);
  // the towers behind
  const rr=mulberry(31),fac=['#efe6d6','#e7d2c4','#d9dde2','#cfd8cf'].map(c=>{const t=winTex().clone();t.needsUpdate=true;return new T.MeshLambertMaterial({map:t,color:c});});
  for(let k=0;k<28;k++){const w=16+rr()*10,d=16+rr()*10,h=70+rr()*90,geo=new T.BoxGeometry(w,h,d),uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/5,uv.getY(i)*h/3.6);
    const b=new T.Mesh(geo,fac[k%fac.length]);b.position.set(-320+k*23+rr()*8,h/2,-F*(50+rr()*95));st.add(b);}
  place(st,u,TW+62,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}

/* ---- Moonee Valley: the arch over the boards at the post, red and white flowers; the new curved white stand ---- */
function valleyPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-3.2,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const frame=new T.MeshStandardMaterial({color:'#8c9196',metalness:.4,roughness:.45}),add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);dg.add(o);return o;};
  const boardT=faceTex(1024,512,(c,w,h)=>{c.fillStyle='#e2231a';c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.font='700 190px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('FURLONG',w/2,h/2+10,w-80);});
  const bm=new T.MeshStandardMaterial({map:boardT,roughness:.5});
  for(const sd of [-1,1]){const b=add(new T.BoxGeometry(6.8,3.5,.2),[frame,frame,frame,frame,bm,bm],sd*3.9,3.05);b.castShadow=true;}
  const latT=faceTex(256,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#e9ecef';c.lineWidth=7;for(let i=-w;i<w*2;i+=40){c.beginPath();c.moveTo(i,0);c.lineTo(i+h,h);c.stroke();c.beginPath();c.moveTo(i,h);c.lineTo(i+h,0);c.stroke();}c.strokeStyle='#8c9196';c.lineWidth=14;c.strokeRect(0,0,w,h);});
  latT.wrapS=latT.wrapT=T.RepeatWrapping;const lm=new T.MeshStandardMaterial({map:latT,alphaTest:.5,side:T.DoubleSide,roughness:.5});
  for(const sd of [-1,1]){const l=add(new T.PlaneGeometry(2.6,5.4),lm,sd*8.6,2.7);l.material=lm.clone();l.material.map=latT.clone();l.material.map.needsUpdate=true;l.material.map.repeat.set(2,4);}
  const top=add(new T.PlaneGeometry(14.6,1.2),lm.clone(),0,5.4);top.material.map=latT.clone();top.material.map.needsUpdate=true;top.material.map.repeat.set(12,1);
  for(const x of [-9.9,-7.3,-.45,.45,7.3,9.9])add(new T.BoxGeometry(.22,6,.24),frame,x,3);
  add(new T.BoxGeometry(20,.22,.24),frame,0,6.05);add(new T.BoxGeometry(20,.22,.24),frame,0,1.25);
  // the winning post itself, between the boards
  add(new T.BoxGeometry(.5,6.1,.32),new T.MeshStandardMaterial({color:'#f4f4f4',roughness:.4}),0,3.05).castShadow=true;
  dg.add(postDisc(T,{x:0,z:0,tx:1,tz:0,nx:0,nz:1},0,0,6.6,.42,['#f5c400','#111111','#f5c400'],'#ffd84a'));
  // the arch over the top
  const archT=faceTex(1024,240,(c,w,h)=>{c.clearRect(0,0,w,h);const cx=w/2,base=726,R1=704,A=.78;
    c.strokeStyle='#e9ecef';c.lineWidth=5;for(let a=0;a<70;a++){const t=Math.PI*1.5+(a-35)/35*(A-.03);c.beginPath();c.moveTo(cx+Math.cos(t)*(R1-150),base+Math.sin(t)*(R1-150));c.lineTo(cx+Math.cos(t+.025)*(R1-12),base+Math.sin(t+.025)*(R1-12));c.stroke();}
    c.strokeStyle='#8c9196';c.lineWidth=12;for(const rr2 of [R1-8,R1-150]){c.beginPath();c.arc(cx,base,rr2,Math.PI*1.5-A,Math.PI*1.5+A);c.stroke();}
    c.strokeStyle='#f6f7f8';c.lineWidth=66;c.beginPath();c.arc(cx,base,R1-79,Math.PI*1.5-.5,Math.PI*1.5+.5);c.stroke();c.strokeStyle='#8c9196';c.lineWidth=4;for(const d of [-33,33]){c.beginPath();c.arc(cx,base,R1-79+d,Math.PI*1.5-.5,Math.PI*1.5+.5);c.stroke();}
    arcText(c,'MOONEE VALLEY',cx,base,R1-79,90+24,90-24,'700 52px "Saira Condensed","Arial Narrow",Arial,sans-serif','#3a3f45');});
  const am=new T.MeshStandardMaterial({map:archT,alphaTest:.5,roughness:.5});twoFaced(dg,new T.PlaneGeometry(15.4,3.6),am,.03);dg.children.slice(-2).forEach(m=>m.position.y=7.65);
  flowerBed(g,P,-1.45,16,['#d32f2f','#f5f5f5'],460,19);
  postOf(g,POSTS['Moonee Valley'],TW+1.5,4.4,.85);
}
function roundSlab(len,depth,h,y,zc,mat,st){ // a slab with fully rounded ends, in plan
  const T=THREE,r=depth/2,sh=new T.Shape();sh.moveTo(-len/2+r,-r);sh.lineTo(len/2-r,-r);sh.absarc(len/2-r,0,r,-Math.PI/2,Math.PI/2,false);sh.lineTo(-len/2+r,r);sh.absarc(-len/2+r,0,r,Math.PI/2,Math.PI*1.5,false);
  const geo=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false,curveSegments:16});geo.rotateX(-Math.PI/2);const m=new T.Mesh(geo,mat);m.position.set(0,y,zc);st.add(m);return m;}
function valleyStand(g){
  const T=THREE,u=POSTU-62,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st);
  const white=LM('#f2f2ef','#4c4c4a'),glass=LM('#56707f','#1e1a12');
  box(96,5,22,0,2.5,-F*2,white);terr(96,0,.8,4.6,F*16,F*9);
  const L=[[100,26,6,F*1],[104,28,11.5,F*2],[98,26,17,F*2.5],[84,22,22.5,F*3]];
  for(let i=0;i<L.length;i++){const [len,d,y,zc]=L[i];roundSlab(len,d,1.5,y,zc,white,st);if(i<L.length-1){const n=L[i+1];roundSlab(Math.min(len,n[0])-6,Math.min(d,n[1])-5,n[2]-y-1.5,y+1.5,(zc+n[3])/2-F*1.5,glass,st);}}
  roundSlab(70,16,1.2,24,F*1,white,st);
  const tt=faceTex(1024,96,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#3a3f45';c.font='700 76px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('MOONEE VALLEY RACECOURSE',w/2,h/2,w-20);});
  const tl=new T.Mesh(new T.PlaneGeometry(46,4.3),new T.MeshBasicMaterial({map:tt,transparent:true}));tl.position.set(-8,27.4,F*7);if(F<0)tl.rotation.y=Math.PI;st.add(tl);
  lawnCrowd(st,F,0,110,23);
  place(st,u,TW+45,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);
  railRow(g,POSTU-150,POSTU+10,TW+2.6,2.2,()=>{const m=new T.Mesh(new T.BoxGeometry(2.1,.5,.8),LM('#5e3a8a'));m.position.y=.25;return m;});
  return true;}

/* ---- Royal Ascot: the cream building at the post, roses tumbling off the roof, the crown; the stand under its folded white roof ---- */
function ascotPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-4.2,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const cream=new T.MeshStandardMaterial({color:'#e8dcc1',roughness:.7}),gold=new T.MeshStandardMaterial({color:'#c9a227',metalness:.85,roughness:.28}),add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);dg.add(o);return o;};
  add(new T.BoxGeometry(8,3.6,3.2),cream,0,1.8).castShadow=true;
  for(const sd of [1,-1]){const w=add(new T.PlaneGeometry(3.4,1.4),new T.MeshStandardMaterial({color:'#1b2333',roughness:.2,metalness:.3}),-1.3,1.25,sd*1.61);if(sd<0)w.rotation.y=Math.PI;}
  // the plaque with the crown
  const pt=faceTex(512,384,(c,w,h)=>{c.fillStyle='#e8dcc1';c.fillRect(0,0,w,h);c.fillStyle='#4a3b22';c.textAlign='center';c.textBaseline='middle';c.font='700 108px Georgia,"Times New Roman",serif';c.fillText('ROYAL',w/2,h*.3);c.fillText('ASCOT',w/2,h*.62);c.font='700 70px Georgia,serif';c.fillText(String((G&&G.season)||''),w/2,h*.88);});
  const pm=new T.MeshStandardMaterial({map:pt,roughness:.6});add(new T.BoxGeometry(1.8,1.35,.4),[cream,cream,cream,cream,pm,pm],0,4.25);
  const crown=new T.Group();crown.position.set(0,5.15,0);dg.add(crown);
  const band=new T.Mesh(new T.CylinderGeometry(.42,.45,.26,24,1,true),gold);band.material=gold.clone();band.material.side=T.DoubleSide;crown.add(band);
  const cap=new T.Mesh(new T.SphereGeometry(.38,16,10,0,Math.PI*2,0,Math.PI/2),new T.MeshStandardMaterial({color:'#8e1b2a',roughness:.7}));cap.position.y=.05;crown.add(cap);
  for(let i=0;i<2;i++){const arch=new T.Mesh(new T.TorusGeometry(.42,.04,6,20,Math.PI),gold);arch.position.y=.1;arch.rotation.y=i*Math.PI/2;crown.add(arch);}
  const orb=new T.Mesh(new T.SphereGeometry(.09,12,10),gold);orb.position.y=.6;crown.add(orb);
  const cr1=new T.Mesh(new T.BoxGeometry(.05,.28,.05),gold),cr2=new T.Mesh(new T.BoxGeometry(.2,.05,.05),gold);cr1.position.y=.8;cr2.position.y=.84;crown.add(cr1,cr2);
  // the clock, plain
  const clk=faceTex(256,256,(c,w,h)=>{c.fillStyle='#f7f7f5';c.beginPath();c.arc(128,128,124,0,7);c.fill();c.strokeStyle='#222';c.lineWidth=4;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.beginPath();c.moveTo(128+Math.cos(a)*100,128+Math.sin(a)*100);c.lineTo(128+Math.cos(a)*116,128+Math.sin(a)*116);c.stroke();}
    c.lineWidth=8;c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.cos(-2.3)*62,128+Math.sin(-2.3)*62);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.cos(-.4)*92,128+Math.sin(-.4)*92);c.stroke();});
  const silver=new T.MeshStandardMaterial({color:'#c8ccd0',metalness:.8,roughness:.25});
  for(const sd of [1,-1]){const cg=new T.Group();cg.position.set(2.5,2.45,sd*1.75);if(sd<0)cg.rotation.y=Math.PI;dg.add(cg);
    const rim=new T.Mesh(new T.TorusGeometry(.68,.08,8,32),silver);cg.add(rim);const face=new T.Mesh(new T.CircleGeometry(.66,32),new T.MeshBasicMaterial({map:clk}));face.position.z=.02;cg.add(face);}
  // roses along the roof edge and down the corners, and beds along the rail
  const N=420,ro=new T.InstancedMesh(new T.SphereGeometry(.13,6,5),new T.MeshLambertMaterial({color:'#ffffff'}),N),mx=new T.Matrix4(),rr=mulberry(23),pink=[new T.Color('#e0457b'),new T.Color('#c2185b'),new T.Color('#f48fb1')];let k=0;
  const put=(x,y,z)=>{if(k>=N)return;const v=dg.localToWorld(new T.Vector3(x,y,z));mx.makeTranslation(v.x,v.y,v.z);ro.setMatrixAt(k,mx);ro.setColorAt(k,pink[k%3]);k++;};
  dg.updateMatrixWorld(true);
  for(let i=0;i<190;i++){const x=(rr()-.5)*8.2,z=(rr()-.5)*3.4;put(x,3.62+rr()*.25,z);}
  for(const sx of [-1,1])for(const sz of [-1,1])for(let i=0;i<38;i++){const t=rr();put(sx*(4.05-rr()*.15),3.6-t*t*3.3,sz*(1.66-rr()*.2));}
  for(let i=0;i<70;i++){put((rr()-.5)*8.1,3.55-rr()*.6,1.66+rr()*.08);}
  ro.count=k;ro.instanceColor.needsUpdate=true;g.add(ro);
  flowerBed(g,P,-1.4,14,['#e0457b','#c2185b','#f48fb1'],420,29);
  postOf(g,POSTS['Ascot (UK)']||CLASSIC_POST,TW+1.5,4.4,.85);
}
function ascotStand(g){
  const T=THREE,u=POSTU-110,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st);
  const navy=LM('#2a3352'),clad=LM('#b97642','#2a1608'),glass=LM('#26365a'),white=LM('#f2f2ee','#4c4c4a'),under=LM('#3c4048');
  const len=260;
  terr(len,0,.8,5,F*26,F*17);box(len,8,30,0,4,0,clad);
  const lv=(y,d,zc)=>{box(len,1,d+2,0,y,zc,navy);box(len,1.3,1.4,0,y+1.15,zc+F*(d/2+.4),crowdMat(len,1.3));box(len,4.6,d,0,y+2.8,zc-F*1,clad);box(len-6,2.2,.3,0,y+3,zc+F*(d/2-.85),glass);};
  lv(8,28,-F*1);lv(13.4,26,-F*2);lv(18.8,24,-F*3);lv(24.2,22,-F*4);
  // the roof: a deep canopy whose front edge folds up and down into white triangles
  box(len+6,.8,44,0,31,F*4,under);
  const n=Math.round(len/14),pos=[],zf=F*26,zb=-F*14;
  for(let i=0;i<n;i++){const x0=-len/2+i*len/n,x1=x0+len/n,xm=(x0+x1)/2;
    pos.push(x0,32,zb, xm,41,zf, x1,32,zb);   // a tall white sail
    pos.push(x0,32,zb, x0,32.6,zf, xm,41,zf); pos.push(xm,41,zf, x1,32.6,zf, x1,32,zb);}
  const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(pos,3));rg.computeVertexNormals();
  st.add(new T.Mesh(rg,new T.MeshLambertMaterial({color:'#f4f4f0',emissive:'#3c3c3a',side:T.DoubleSide,flatShading:true})));
  for(let i=0;i<=n;i++)box(.5,9,.5,-len/2+i*len/n,36.5,zf,LM('#d0d2d4'));
  lawnCrowd(st,F,0,len,40);lawnCrowd(st,F,-5,250,72);signOn(st,0,30.2,F*26.3,F,60);   // the second crowd lines the rail
  place(st,u,TW+80,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}

/* ---- Rosehill Gardens: the navy arch with the name in teal, two jockey statues either side of the post; the big white-roofed stand ---- */
function jockeyStatue(c1,c2){ // a painted lawn-jockey figure on a small green base
  const T=THREE,g=new T.Group(),m=c=>new T.MeshStandardMaterial({color:c,roughness:.45});
  const base=new T.Mesh(new T.BoxGeometry(.55,.12,.45),m('#3d6b2f'));base.position.y=.06;g.add(base);
  for(const sx of [-1,1]){const boot=new T.Mesh(new T.BoxGeometry(.11,.34,.14),m('#111111'));boot.position.set(sx*.08,.29,0);g.add(boot);const leg=new T.Mesh(new T.BoxGeometry(.12,.32,.14),m('#f4f4f4'));leg.position.set(sx*.08,.62,0);g.add(leg);}
  const body=new T.Mesh(new T.BoxGeometry(.34,.38,.2),m(c1));body.position.y=.97;g.add(body);
  const sash=new T.Mesh(new T.BoxGeometry(.08,.42,.21),m(c2));sash.position.set(0,.97,0);sash.rotation.z=.6;g.add(sash);
  for(const sx of [-1,1]){const arm=new T.Mesh(new T.BoxGeometry(.08,.34,.1),m(c1));arm.position.set(sx*.21,.95,0);g.add(arm);}
  const head=new T.Mesh(new T.SphereGeometry(.1,12,10),m('#e2b590'));head.position.y=1.26;g.add(head);
  const cap=new T.Mesh(new T.SphereGeometry(.105,12,8,0,Math.PI*2,0,Math.PI/2),m(c2));cap.position.y=1.28;g.add(cap);
  const peak=new T.Mesh(new T.BoxGeometry(.12,.02,.08),m(c2));peak.position.set(0,1.28,.1);g.add(peak);
  g.traverse(o=>{if(o.isMesh)o.castShadow=true;});return g;}
function rosehillPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-3.2,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const navy='#1b2350',teal='#62d2c6',nm=new T.MeshStandardMaterial({color:navy,roughness:.5}),y0=.9,yb=3.4,R=4.1,r=3.1;
  const tf='700 64px "Saira Condensed","Arial Narrow",Arial,sans-serif';
  // the arch
  const sh=new T.Shape();sh.absarc(0,0,R,0,Math.PI,false);sh.lineTo(-r,0);sh.absarc(0,0,r,Math.PI,0,true);sh.lineTo(R,0);
  const ex=new T.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false,curveSegments:36});ex.translate(0,0,-.15);const arch=new T.Mesh(ex,nm);arch.position.y=yb;arch.castShadow=true;dg.add(arch);
  const W=1024,Hc=W/2,k=W/(2*R),at=faceTex(W,Hc,c=>{c.fillStyle=navy;c.fillRect(0,0,W,Hc);arcText(c,'ROSEHILL GARDENS',W/2,Hc,(R+r)/2*k,166,14,'700 92px "Saira Condensed","Arial Narrow",Arial,sans-serif',teal);});
  const fg=new T.ShapeGeometry(sh,36),uv=fg.attributes.uv,pp=fg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pp.getX(i)+R)/(2*R),pp.getY(i)/R);
  twoFaced(dg,fg,new T.MeshStandardMaterial({map:at,roughness:.5}),.155);dg.children.slice(-2).forEach(m=>m.position.y=yb);
  const med=new T.Mesh(new T.CylinderGeometry(.5,.5,.14,32),nm);med.rotation.x=Math.PI/2;med.position.y=yb+R+.55;dg.add(med);
  const ring=new T.Mesh(new T.TorusGeometry(.38,.035,6,32),new T.MeshStandardMaterial({color:teal}));for(const z of [.08,-.08]){const rg=ring.clone();rg.position.set(0,yb+R+.55,z);dg.add(rg);}
  // boards under the arch, the name on both sides of the post
  const bt=faceTex(512,384,(c,w,h)=>{c.fillStyle=navy;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(0,h*.33,w,4);c.fillStyle=teal;c.textAlign='center';c.textBaseline='middle';c.font=tf;c.fillText('ROSEHILL GARDENS',w/2,h*.16,w-30);c.font='700 76px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.fillText('ROSEHILL',w/2,h*.55);c.fillText('GARDENS',w/2,h*.8);});
  const bm=new T.MeshStandardMaterial({map:bt,roughness:.5});
  for(const sd of [-1,1]){const b=new T.Mesh(new T.BoxGeometry(3.7,yb-y0,.25),[nm,nm,nm,nm,bm,bm]);b.position.set(sd*2.25,(y0+yb)/2,0);b.castShadow=true;dg.add(b);}
  const leg=new T.Mesh(new T.BoxGeometry(8.4,y0,.2),new T.MeshStandardMaterial({color:'#2a2f3a'}));leg.position.y=y0/2;dg.add(leg);
  // the post: a tall dark column with a silver frame, the year and the finish camera
  const col=new T.Mesh(new T.BoxGeometry(.7,6.4,.5),new T.MeshStandardMaterial({color:'#20242c',roughness:.4}));col.position.y=3.2;col.castShadow=true;dg.add(col);
  for(const sx of [-1,1]){const fr=new T.Mesh(new T.BoxGeometry(.06,6.4,.54),new T.MeshStandardMaterial({color:'#c9ced4',metalness:.6,roughness:.3}));fr.position.set(sx*.35,3.2,0);dg.add(fr);}
  const yt=faceTex(256,128,(c,w,h)=>{c.fillStyle='#20242c';c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.font='700 86px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(String((G&&G.season)||''),w/2,h/2+4);});
  twoFaced(dg,new T.PlaneGeometry(.62,.31),new T.MeshBasicMaterial({map:yt}),.26);dg.children.slice(-2).forEach(m=>m.position.y=5.6);
  const cam=new T.Mesh(new T.BoxGeometry(.32,.26,.42),LM('#e8e8e8'));cam.position.y=6.55;dg.add(cam);
  // the two jockeys on the boards
  const jl=jockeyStatue('#2149b8','#e0457b');jl.position.set(-1.6,yb,0);dg.add(jl);const jr=jockeyStatue('#2aa59a','#ffffff');jr.position.set(1.6,yb,0);dg.add(jr);
  // long boards either side, a hedge behind and white flowers at the foot of the post
  const lt=faceTex(1024,160,(c,w,h)=>{c.fillStyle='#14171d';c.fillRect(0,0,w,h);c.fillStyle='#ff6a3d';c.font='700 104px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('FURLONG',w/2,h/2+6);});
  const lm=new T.MeshStandardMaterial({map:lt,roughness:.6}),dk=new T.MeshStandardMaterial({color:'#14171d'});
  for(const sd of [-1,1]){const b=new T.Mesh(new T.BoxGeometry(10,2.4,.2),[dk,dk,dk,dk,lm,lm]);b.position.set(sd*9.3,y0+1.2,-.1);dg.add(b);}
  const hedge=new T.Mesh(new T.BoxGeometry(30,1.1,1),LM('#2f5e2a'));pAt(hedge,P,0,-4.6,.55);faceAlong(hedge,P);g.add(hedge);
  flowerBed(g,P,-1.5,7,['#ffffff','#f1f1ea'],220,37);
  postOf(g,POSTS['Rosehill Gardens'],TW+1.5,4.4,.85);
}
function rosehillStand(g){
  const T=THREE,u=POSTU-80,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st),BASE=60;
  const white=LM('#f2f2f0','#5a5a58'),grey=LM('#9ca1a8'),dglass=LM('#30363f'),dark=LM('#3a3f46'),len=200,cx=10;
  terr(len,cx,1,8,F*26,F*12);box(len,9,24,cx,4.5,-F*2,grey);box(len,3.4,4,cx,9.6,F*10,dglass);
  terr(len,cx,11.3,18.5,F*12,0);box(len,9,3,cx,15,-F*1.5,grey);
  box(len+6,1.6,34,cx,22.5,F*8,white);box(len+6,2.6,.6,cx,22.2,F*25,white);
  const N=Math.floor(len/8)*2,lights=new T.InstancedMesh(new T.CircleGeometry(.5,12),new T.MeshBasicMaterial({color:'#fff6d8'}),N),mx=new T.Matrix4(),q=new T.Quaternion().setFromEuler(new T.Euler(Math.PI/2,0,0));let k=0;
  for(let x=cx-len/2+4;x<cx+len/2&&k<N;x+=8)for(const z of [F*20,F*12]){mx.compose(new T.Vector3(x,21.65,z),q,new T.Vector3(1,1,1));lights.setMatrixAt(k++,mx);}lights.count=k;st.add(lights);
  for(let x=cx-len/2+10;x<=cx+len/2-10;x+=25)box(.7,22,.7,x,11,-F*8,dark);
  // the older stand along from it, under its curved white roofs
  box(60,7,18,-130,3.5,-F*1,grey);terr(60,-130,1,6.4,F*16,F*8);
  for(let i=0;i<3;i++){const sh=new T.Mesh(new T.CylinderGeometry(10,10,26,20,1,true,-Math.PI/2,Math.PI),new T.MeshLambertMaterial({color:'#f4f4f2',emissive:'#4a4a48',side:T.DoubleSide}));sh.rotation.x=Math.PI/2;sh.scale.set(1,1,.42);sh.position.set(-150+i*20,11,F*3);st.add(sh);}
  // lawn, crowd, white picket fence and the floral arch
  lawnCrowd(st,F,-20,260,40);
  pickets(st,-20,260,F*(BASE-4));
  const fa=new T.Group();fa.position.set(-60,0,F*(BASE-15));st.add(fa);
  const arc=new T.Mesh(new T.TorusGeometry(2.6,.32,8,30,Math.PI),LM('#6f8a3a'));arc.position.y=.4;fa.add(arc);
  const fl=new T.InstancedMesh(new T.SphereGeometry(.16,6,5),LM('#ffffff'),160),cols=[new T.Color('#f6d36b'),new T.Color('#fff3c4'),new T.Color('#e8b84a')],rr=mulberry(41);
  for(let i=0;i<160;i++){const a=rr()*Math.PI,rad=2.6+(rr()-.5)*.5;mx.makeTranslation(Math.cos(a)*rad,.4+Math.sin(a)*rad,(rr()-.5)*.6);fl.setMatrixAt(i,mx);fl.setColorAt(i,cols[i%3]);}fl.instanceColor.needsUpdate=true;fa.add(fl);
  signOn(st,cx,22.2,F*25.35,F,56);
  place(st,u,TW+BASE,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}

function pickets(st,cx,len,z){const T=THREE,pk=faceTex(256,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#ffffff';for(let x=6;x<w;x+=22){c.fillRect(x,10,10,h-10);c.beginPath();c.moveTo(x,10);c.lineTo(x+5,2);c.lineTo(x+10,10);c.fill();}c.fillRect(0,22,w,6);c.fillRect(0,46,w,6);});
  pk.wrapS=T.RepeatWrapping;pk.repeat.set(len/5,1);const f=new T.Mesh(new T.PlaneGeometry(len,1.1),new T.MeshLambertMaterial({map:pk,alphaTest:.5,side:T.DoubleSide}));f.position.set(cx,.55,z);st.add(f);return f;}
function pinkBox(dg,x,y,z,w,seed,cols){ // a planter of flowers (pink petunias unless told otherwise) along the top of a wall, spilling over the front
  const T=THREE,box=new T.Mesh(new T.BoxGeometry(w,.35,.7),LM('#2d4a22'));box.position.set(x,y+.17,z);dg.add(box);
  const n=Math.round(w*34),fl=new T.InstancedMesh(new T.SphereGeometry(.11,6,5),LM('#ffffff'),n),mx=new T.Matrix4(),rr=mulberry(seed),C=(cols||['#e0409a','#f06cb4','#c2187a']).map(c=>new T.Color(c));
  for(let i=0;i<n;i++){const a=(rr()-.5)*w,front=rr()<.4,yy=front?y+.3-rr()*rr()*1.1:y+.38+rr()*.2,zz=front?z+.4+rr()*.08:z+(rr()-.5)*.7;mx.makeTranslation(x+a,yy,zz);fl.setMatrixAt(i,mx);fl.setColorAt(i,C[i%3]);}
  fl.instanceColor.needsUpdate=true;dg.add(fl);return fl;}

/* ---- Caulfield: the tall navy wall at the post with the name in white, pink petunias on top; glass stand and the older open stands ---- */
function caulfieldPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-3.1,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const navy='#1b2440',nm=new T.MeshStandardMaterial({color:navy,roughness:.55}),gold=new T.MeshStandardMaterial({color:'#c9a227',metalness:.8,roughness:.3});
  const wt=faceTex(1024,720,(c,w,h)=>{c.fillStyle=navy;c.fillRect(0,0,w,h);c.fillStyle='#f4f1e8';c.textAlign='center';c.textBaseline='alphabetic';c.font='400 250px Georgia,"Times New Roman",serif';c.fillText('Caulfield',w/2,h*.56,w-80);
    c.font='400 78px Georgia,"Times New Roman",serif';const t='RACECOURSE';let x=w/2-((t.length-1)*62)/2;for(const ch of t){c.fillText(ch,x,h*.74);x+=62;}});
  const wm=new T.MeshStandardMaterial({map:wt,roughness:.55});
  const wall=new T.Mesh(new T.BoxGeometry(7.4,5.2,.5),[nm,nm,nm,nm,wm,wm]);wall.position.set(-3.85,2.6,0);wall.castShadow=true;dg.add(wall);
  const st2=new T.Mesh(new T.BoxGeometry(.26,5.5,.6),gold);st2.position.set(0,2.75,0);st2.castShadow=true;dg.add(st2);   // the line
  const back=new T.Mesh(new T.BoxGeometry(4.4,4,.45),nm);back.position.set(2.45,2,-.55);back.castShadow=true;dg.add(back);
  const rule=new T.Mesh(new T.BoxGeometry(4.4,.06,.47),gold);rule.position.set(2.45,1.2,-.55);dg.add(rule);
  pinkBox(dg,-3.85,5.2,0,7.2,43);pinkBox(dg,2.45,4,-.55,4.2,47);
  const hedge=new T.Mesh(new T.BoxGeometry(22,.85,.9),LM('#2f5e2a'));pAt(hedge,P,0,-1.9,.43);faceAlong(hedge,P);g.add(hedge);
  postOf(g,POSTS['Caulfield'],TW+1.5,4.4,.85);
}
function caulfieldStand(g){
  const T=THREE,u=POSTU-80,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st),BASE=55;
  const cream=LM('#e8e0cc','#4a463c'),white=LM('#f2f2ee','#545452'),dark=LM('#3a3f46');
  const gt=faceTex(256,128,(c,w,h)=>{c.fillStyle='#6f8a9b';c.fillRect(0,0,w,h);c.fillStyle='rgba(40,52,64,.55)';for(let y=70;y<h;y+=14)c.fillRect(0,y,w,6);c.fillStyle='#e8eef2';for(let x=0;x<w;x+=32)c.fillRect(x,0,3,h);c.fillRect(0,0,w,3);c.fillRect(0,62,w,3);});
  gt.wrapS=gt.wrapT=T.RepeatWrapping;
  const glassM=(w,h)=>{const t=gt.clone();t.needsUpdate=true;t.repeat.set(w/8,1);return new T.MeshLambertMaterial({map:t,emissive:'#1a2026'});};
  // the modern stand nearest the post: a wall of glass under a cream band
  box(92,4,26,65,2,-F*1,cream);const gl=new T.Mesh(new T.BoxGeometry(90,15,22),[cream,cream,cream,cream,glassM(90,15),glassM(90,15)]);gl.position.set(65,11.5,-F*1);st.add(gl);
  box(94,4,24,65,21,-F*1,cream);box(95,.8,25,65,23.4,-F*1,white);box(1,6,1,80,27,-F*6,dark);box(3,.4,.4,80,29.5,-F*6,dark);
  terr(88,65,.8,3.6,F*18,F*12);
  // the older stands: two open tiers under flat roofs
  const old=(cx,len,h)=>{box(len,6,18,cx,3,-F*2,cream);terr(len,cx,.8,5.6,F*14,F*7);box(len+2,.8,20,cx,6.4,-F*1,white);terr(len,cx,7,h-3,F*9,F*1);box(len,h-6,3,cx,(h-6)/2+6,-F*9,cream);
    box(len+4,1,24,cx,h,F*1,white);box(len+4,1.6,.5,cx,h-.2,F*13,white);for(let x=cx-len/2+6;x<=cx+len/2-6;x+=14)box(.5,h,.5,x,h/2,F*9,dark);};
  old(-10,62,16);old(-82,56,13);
  lawnCrowd(st,F,-10,240,38);pickets(st,-10,240,F*(BASE-4));signOn(st,65,21,F*11.1,F,50);
  place(st,u,TW+BASE,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}

/* Royal Ascot's infield over the final 200m: rows of white marquees, boards with the name, and a big screen */
function ascotWorld(g){
  const T=THREE,u0=POSTU-230,u1=POSTU+70,rows=[[-15,7.2],[-23.5,7.2],[-33,9]],walls=[],roofs=[],rr=mulberry(51);
  for(const [across,step] of rows)for(let u=u0+(across<-20?3.6:0);u<=u1;u+=step){if(Math.abs(u-POSTU)<10&&across>-20)continue;if(rr()<.12)continue;const P=rail(u);walls.push([P,across]);roofs.push([P,across]);}
  const n=walls.length,wm=new T.InstancedMesh(new T.BoxGeometry(6,2.4,6),new T.MeshLambertMaterial({color:'#f6f4ee',emissive:'#3e3d3a'}),n),
    rg=new T.ConeGeometry(4.25,2.4,4,1);rg.rotateY(Math.PI/4);const rm=new T.InstancedMesh(rg,new T.MeshLambertMaterial({color:'#ffffff',emissive:'#4a4a48'}),n),
    fm=new T.InstancedMesh(new T.ConeGeometry(.08,.7,6),new T.MeshLambertMaterial({color:'#c9a227'}),n),mx=new T.Matrix4(),q=new T.Quaternion(),one=new T.Vector3(1,1,1),up=new T.Vector3(0,1,0);
  walls.forEach(([P,a],i)=>{q.setFromAxisAngle(up,Math.atan2(-P.tz,P.tx));const x=P.x+P.nx*a,z=P.z+P.nz*a;mx.compose(new T.Vector3(x,1.2,z),q,one);wm.setMatrixAt(i,mx);mx.compose(new T.Vector3(x,3.6,z),q,one);rm.setMatrixAt(i,mx);mx.compose(new T.Vector3(x,5.15,z),q,one);fm.setMatrixAt(i,mx);});
  g.add(wm,rm,fm);
  // white picket rail along the front of the tents
  const bt=faceTex(1024,256,(c,w,h)=>{c.fillStyle='#173a2a';c.fillRect(0,0,w,h);c.strokeStyle='#c9a227';c.lineWidth=8;c.strokeRect(14,14,w-28,h-28);c.fillStyle='#d9b54a';c.font='700 120px Georgia,"Times New Roman",serif';c.textAlign='center';c.textBaseline='middle';c.fillText('ROYAL ASCOT',w/2,h/2+6);});
  const bm=new T.MeshLambertMaterial({map:bt}),pm=LM('#d0d2d4');
  for(const du of [-150,-60,40]){const P=rail(POSTU+du),bg=new T.Group();pAt(bg,P,0,-42,0);bg.rotation.y=Math.atan2(P.nx,P.nz);g.add(bg);
    const b=new T.Mesh(new T.BoxGeometry(14,3.5,.3),[pm,pm,pm,pm,bm,bm]);b.position.y=6.5;bg.add(b);for(const x of [-5,5]){const l=new T.Mesh(new T.BoxGeometry(.4,5,.4),pm);l.position.set(x,2.5,0);bg.add(l);}}
  venueScreen(g,-105,-48,'ROYAL ASCOT');
}

/* ---- Eagle Farm: the round black iron hoop at the post with two horse statues inside; marquees, roses and apartments on the other side ---- */
function horseStatue(k){const o=royalHorse(900+k,false),bm=new THREE.MeshStandardMaterial({color:'#121212',metalness:.6,roughness:.35});   // a black bronze horse
  o.g.traverse(m=>{if(m.isMesh&&m.visible)m.material=bm;});o.g.children[1].visible=false;return o;}
function eagleFarmPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-3.2,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const black=new T.MeshStandardMaterial({color:'#141414',metalness:.45,roughness:.4}),R=3.3,r=2.85,cy=3.65,add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);dg.add(o);o.castShadow=true;return o;};
  add(new T.BoxGeometry(7.2,.4,1.3),black,0,.2);
  // the hoop: a solid band with the name across the top, iron scrollwork inside it
  const sh=new T.Shape();sh.absarc(0,0,R,0,Math.PI*2,false);const hole=new T.Path();hole.absarc(0,0,r,0,Math.PI*2,true);sh.holes.push(hole);
  const ex=new T.ExtrudeGeometry(sh,{depth:.26,bevelEnabled:false,curveSegments:48});ex.translate(0,0,-.13);add(ex,black,0,cy);
  const W=1024,k=W/(2*R),ft=faceTex(W,W,c=>{c.fillStyle='#141414';c.fillRect(0,0,W,W);c.strokeStyle='#d8d8d8';c.lineWidth=4;for(const rad of [R-.05,r+.05]){c.beginPath();c.arc(W/2,W/2,rad*k,0,7);c.stroke();}
    arcText(c,'EAGLE FARM',W/2,W/2,(R+r)/2*k,128,52,'700 64px Georgia,"Times New Roman",serif','#f2f2f2');
    for(const a of [143,37]){const ar=a*Math.PI/180,x=W/2+Math.cos(ar)*(R+r)/2*k,y=W/2-Math.sin(ar)*(R+r)/2*k;c.strokeStyle='#d8d8d8';c.lineWidth=4;c.beginPath();c.arc(x,y,20,0,7);c.stroke();}});
  const fg=new T.ShapeGeometry(sh,48),uv=fg.attributes.uv,pp=fg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pp.getX(i)+R)/(2*R),(pp.getY(i)+R)/(2*R));
  twoFaced(dg,fg,new T.MeshStandardMaterial({map:ft,roughness:.45}),.135);dg.children.slice(-2).forEach(m=>m.position.y=cy);
  const lt=faceTex(512,512,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#141414';c.lineWidth=7;for(let i=0;i<36;i++){const a=i/36*Math.PI*2,x=w/2+Math.cos(a)*w*.42,y=h/2+Math.sin(a)*h*.42;c.beginPath();c.arc(x,y,22,a,a+4.2);c.stroke();}
    c.lineWidth=5;c.beginPath();c.arc(w/2,h/2,w*.49,0,7);c.stroke();c.beginPath();c.arc(w/2,h/2,w*.35,0,7);c.stroke();});
  const lat=new T.Mesh(new T.RingGeometry(r*.72,r,64,1),new T.MeshStandardMaterial({map:lt,alphaTest:.5,side:T.DoubleSide,color:'#ffffff'}));
  const luv=lat.geometry.attributes.uv,lp=lat.geometry.attributes.position;for(let i=0;i<luv.count;i++)luv.setXY(i,lp.getX(i)/(2*r)+.5,lp.getY(i)/(2*r)+.5);lat.position.y=cy;dg.add(lat);
  // the post inside, with its lamp, and two black horses facing it
  add(new T.BoxGeometry(.24,5.2,.24),new T.MeshStandardMaterial({color:'#2a2d33',roughness:.4}),0,2.95);add(new T.BoxGeometry(.26,1.4,.26),new T.MeshStandardMaterial({color:'#e8b818'}),0,1.1);
  add(new T.BoxGeometry(.4,.3,.4),LM('#e8e8e8','#555555'),0,5.65);
  for(const sd of [-1,1]){const st=horseStatue(sd>0?1:0);st.g.scale.setScalar(.42);st.g.position.set(sd*1.2,.4,0);st.g.rotation.y=sd>0?Math.PI:0;st.anim(0,false);dg.add(st.g);}
  // planters either side with the name, flowers on top, purple flowers in front
  const pt=faceTex(1024,256,(c,w,h)=>{c.fillStyle='#141414';c.fillRect(0,0,w,h);c.fillStyle='#e8e8e8';c.font='400 120px Georgia,"Times New Roman",serif';c.textAlign='center';c.textBaseline='middle';c.fillText('EAGLE FARM',w/2,h/2+6,w-60);});
  const pm=new T.MeshStandardMaterial({map:pt,roughness:.5});
  for(const sd of [-1,1]){const b=new T.Mesh(new T.BoxGeometry(6,1.7,1),[black,black,black,black,pm,pm]);b.position.set(sd*7.1,.85,0);b.castShadow=true;dg.add(b);pinkBox(dg,sd*7.1,1.7,0,5.8,61+sd,['#ff9800','#ffc107','#e65100','#7cb342']);}
  flowerBed(g,P,-1.5,12,['#7e57c2','#b39ddb','#9575cd'],360,63);
  postOf(g,POSTS['Eagle Farm'],TW+1.5,4.4,.85);
  venueScreen(g,-45,-40,'EAGLE FARM');
}
function eagleFarmStand(g){
  const T=THREE,u=POSTU-90,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box}=standKit(st),BASE=40,Z=off=>F*(BASE-off);   // Z(off): local z for a distance out from the outside rail
  pickets(st,-5,220,Z(2.6));
  const bush=new T.MeshLambertMaterial({color:'#4f8a2a'});for(let x=-110;x<=100;x+=13){const b=new T.Mesh(new T.SphereGeometry(1.15,14,10),bush);b.scale.set(1,.85,1);b.position.set(x,1.0,Z(4.2));st.add(b);}
  lawnCrowd(st,F,-5,220,BASE-9);lawnCrowd(st,F,-5,220,BASE-14);
  // the walkway arch, roses up both posts
  const ag=new T.Group();ag.position.set(-40,0,Z(11.5));if(F<0)ag.rotation.y=Math.PI;st.add(ag);
  const R=3.4,r=2.9,ash=new T.Shape();ash.absarc(0,0,R,0,Math.PI,false);ash.lineTo(-r,0);ash.absarc(0,0,r,Math.PI,0,true);ash.lineTo(R,0);
  const at=faceTex(1024,512,c=>{c.fillStyle='#151515';c.fillRect(0,0,1024,512);arcText(c,'EAGLE FARM',512,512,(R+r)/2*(1024/(2*R)),150,30,'700 62px Georgia,"Times New Roman",serif','#f4f4f4');});
  const ageo=new T.ShapeGeometry(ash,36),auv=ageo.attributes.uv,ap=ageo.attributes.position;for(let i=0;i<auv.count;i++)auv.setXY(i,(ap.getX(i)+R)/(2*R),ap.getY(i)/R);
  const am=new T.MeshStandardMaterial({map:at,roughness:.5});for(const sd of [1,-1]){const m=new T.Mesh(ageo,am);m.position.set(0,3.4,sd*.08);if(sd<0)m.rotation.y=Math.PI;ag.add(m);}
  const since=new T.Mesh(new T.PlaneGeometry(1.8,.42),new T.MeshBasicMaterial({map:faceTex(256,64,c=>{c.fillStyle='#151515';c.fillRect(0,0,256,64);c.fillStyle='#eee';c.font='600 34px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('SINCE 1865',128,34);})}));since.position.set(0,5.3,.1);ag.add(since);
  const rose=new T.InstancedMesh(new T.SphereGeometry(.13,6,5),LM('#ffffff'),220),mx=new T.Matrix4(),rr=mulberry(71),RC=[new T.Color('#e91e63'),new T.Color('#f48fb1'),new T.Color('#c62828'),new T.Color('#5a8f3a')];
  for(let i=0;i<220;i++){const sd=i%2?1:-1,y=rr()*3.4;mx.makeTranslation(sd*(r+.25)+(rr()-.5)*.4,y,(rr()-.5)*.4);rose.setMatrixAt(i,mx);rose.setColorAt(i,RC[i%4]);}rose.instanceColor.needsUpdate=true;ag.add(rose);
  // umbrellas and white marquees, then the apartments behind
  const umb=(c)=>{const gg=new T.Group(),cn=new T.Mesh(new T.ConeGeometry(1.6,.7,8),LM(c)),pl=new T.Mesh(new T.CylinderGeometry(.05,.05,2.6,6),LM('#dddddd'));cn.position.y=2.6;pl.position.y=1.3;gg.add(cn,pl);return gg;};
  for(let i=0;i<22;i++){const um=umb(i%3===0?'#f6c90e':'#d32f2f');um.position.set(-100+i*9+rr()*3,0,Z(18+rr()*4));st.add(um);}
  const tw=new T.MeshLambertMaterial({color:'#f6f4ee',emissive:'#3e3d3a'}),tr=new T.MeshLambertMaterial({color:'#ffffff',emissive:'#4a4a48'});
  for(let i=0;i<8;i++){const x=-95+i*24,tb=new T.Mesh(new T.BoxGeometry(20,4,10),tw);tb.position.set(x,2,Z(30));st.add(tb);const rg=new T.CylinderGeometry(.01,10.3,3,4,1);rg.rotateY(Math.PI/4);const ro=new T.Mesh(rg,tr);ro.scale.set(1,1,.5);ro.position.set(x,5.5,Z(30));st.add(ro);}
  const apx=winTex().clone();apx.needsUpdate=true;apx.repeat.set(120/6,24/3.4);const apm=new T.MeshLambertMaterial({map:apx,color:'#ead9c4',emissive:'#2a2420'});   // the apartments behind, balconies facing the course
  const apt=new T.Mesh(new T.BoxGeometry(120,24,18),apm);apt.position.set(-10,12+6,Z(86));st.add(apt);box(120,6,20,-10,3,Z(86),LM('#9a5e48'));
  for(let y=9;y<30;y+=3.4)box(120,.25,1.4,-10,y,Z(86)-F*9.7,LM('#c8d2d8','#30363a'));
  place(st,u,TW+BASE,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}

/* ---- Doomben: the red horseshoe at the post with the name on two black boards, jockey statues and round bushes; the white stand with its huge flat roof ---- */
function doombenPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-3.2,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const red=new T.MeshStandardMaterial({color:'#d71e1e',roughness:.45}),white=new T.MeshStandardMaterial({color:'#f4f4f4',roughness:.4}),blackM=new T.MeshStandardMaterial({color:'#141414',roughness:.45});
  const add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);dg.add(o);o.castShadow=true;return o;};
  // the horseshoe, open at the bottom
  const R=2.9,r=2.25,cy=4.7,a0=-.62,sh=new T.Shape();sh.absarc(0,cy,R,a0,Math.PI-a0,false);sh.absarc(0,cy,r,Math.PI-a0,a0,true);
  const ex=new T.ExtrudeGeometry(sh,{depth:.28,bevelEnabled:false,curveSegments:40});ex.translate(0,0,-.14);add(ex,red,0,0);
  for(const z of [.15,-.15]){const rim=new T.Mesh(new T.TorusGeometry(r+.04,.03,6,40,Math.PI-2*a0),white);rim.rotation.z=a0;rim.position.set(0,cy,z);dg.add(rim);}
  for(const sd of [-1,1])for(const z of [.15,-.15]){const d=new T.Mesh(new T.CircleGeometry(.24,20),white);d.position.set(sd*(R+r)/2*Math.cos(.35),cy+(R+r)/2*Math.sin(.35),z*1.01);if(z<0)d.rotation.y=Math.PI;dg.add(d);}
  // the name on two tall black boards, letters stacked
  const nt=faceTex(128,640,(c,w,h)=>{c.fillStyle='#141414';c.fillRect(0,0,w,h);c.fillStyle='#ededed';c.font='400 84px Georgia,"Times New Roman",serif';c.textAlign='center';c.textBaseline='middle';'DOOMBEN'.split('').forEach((ch,i)=>c.fillText(ch,w/2,52+i*86));});
  const nm=new T.MeshStandardMaterial({map:nt,roughness:.5});
  for(const sd of [-1,1]){const b=new T.Mesh(new T.BoxGeometry(.62,3.1,.2),[blackM,blackM,blackM,blackM,nm,nm]);b.position.set(sd*.62,4.5,0);dg.add(b);}
  add(new T.CylinderGeometry(.09,.09,6.6,10),new T.MeshStandardMaterial({color:'#c9ced4',metalness:.7,roughness:.3}),0,3.3);   // the post
  add(new T.BoxGeometry(.9,1.4,.9),red,0,.7);
  // red-framed boards each side with jockey statues on top, round bushes in front
  const lt=faceTex(1024,200,(c,w,h)=>{c.fillStyle='#d71e1e';c.fillRect(0,0,w,h);c.fillStyle='#141414';c.fillRect(14,14,w-28,h-28);c.fillStyle='#ececec';c.font='700 110px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('FURLONG',w/2,h/2+6);});
  const lm=new T.MeshStandardMaterial({map:lt,roughness:.55});
  for(const sd of [-1,1]){const b=new T.Mesh(new T.BoxGeometry(9,2.2,.3),[red,red,red,red,lm,lm]);b.position.set(sd*6.6,1.45,-.5);dg.add(b);
    const j=jockeyStatue('#f57c00','#212121');j.position.set(sd*3.2,2.55,-.5);dg.add(j);
    const bu=new T.Mesh(new T.SphereGeometry(1.05,16,12),LM('#4f8a2a'));bu.scale.set(1,1.15,1);bu.position.set(sd*2.2,1.15,.6);dg.add(bu);}
  flowerBed(g,P,-1.5,14,['#ab47bc','#f48fb1','#ffffff','#7e57c2'],420,67);
  postOf(g,POSTS['Doomben'],TW+1.5,4.4,.85);
}
function doombenStand(g){
  const T=THREE,u=POSTU-65,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st),BASE=55;
  const white=LM('#f2f1ec','#585854'),glass=LM('#4d6170','#141a1e'),gold=LM('#d8b25a','#2a2008');
  const len=110;
  box(len,6,20,0,3,-F*3,white);
  const seats=(y0,y1,z0,z1)=>{const d=Math.hypot(z1-z0,y1-y0),t=new T.Mesh(new T.BoxGeometry(len,.4,d),gold);t.position.set(0,(y0+y1)/2,(z0+z1)/2);t.rotation.x=Math.atan2(-(y1-y0),z1-z0);st.add(t);};
  terr(len,0,.8,5.6,F*17,F*8);seats(6.4,12,F*8,F*1);
  box(len,5.5,14,0,15,-F*4,glass);box(len+2,.8,16,0,12.4,-F*4,white);box(len,3,12,0,20,-F*6,white);
  // the huge flat roof, tilted up at the front
  const rf=new T.Mesh(new T.BoxGeometry(len+14,2.4,38),white);rf.position.set(0,25,F*2);rf.rotation.x=F*-.06;st.add(rf);
  for(const x of [-len/2+8,len/2-8])box(1.2,24,1.2,x,12,-F*12,white);
  box(len*.7,.9,1.2,0,1.6,F*19,LM('#4f8a2a'));lawnCrowd(st,F,0,120,BASE-14);
  signOn(st,0,25.2,F*21.3,F,46);
  place(st,u,TW+BASE,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}

/* ---- Morphettville: the grey arched frame at the post with the name in red script; the glass pavilion under its thin dark roof ---- */
function morphPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-3.4,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const grey=new T.MeshStandardMaterial({color:'#8f969c',metalness:.5,roughness:.4}),add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);dg.add(o);o.castShadow=true;return o;};
  for(const x of [-7.2,7.2]){add(new T.BoxGeometry(.6,6.2,.6),grey,x,3.1);add(new T.BoxGeometry(.8,.3,.8),grey,x,6.35);}
  const arc=new T.Mesh(new T.TorusGeometry(12.6,.22,8,40,1.21),grey);arc.rotation.z=Math.PI/2-.605;arc.position.set(0,-6.6+.2,0);arc.scale.set(1,1,1.4);dg.add(arc);   // a shallow arch from column to column
  add(new T.BoxGeometry(14.4,.3,.35),grey,0,3.35);
  const st=faceTex(1024,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#e8402a';c.font='italic 400 170px "Brush Script MT","Segoe Script","Snell Roundhand","Apple Chancery",cursive';c.textAlign='center';c.textBaseline='middle';c.fillText('Morphettville',w/2,h/2+10,w-40);});
  twoFaced(dg,new T.PlaneGeometry(11,2.75),new T.MeshBasicMaterial({map:st,transparent:true,depthWrite:false,side:T.FrontSide}),.05);dg.children.slice(-2).forEach(m=>m.position.y=6.9);
  // blue boards along the bottom and the red-and-white post at the line
  const bt=faceTex(1024,160,(c,w,h)=>{c.fillStyle='#1f7cc8';c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.font='700 104px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('FURLONG',w/2,h/2+6);});
  const bm=new T.MeshStandardMaterial({map:bt,roughness:.5}),bb=new T.MeshStandardMaterial({color:'#1f7cc8'});
  for(const sd of [-1,1]){const b=new T.Mesh(new T.BoxGeometry(6.4,1.4,.25),[bb,bb,bb,bb,bm,bm]);b.position.set(sd*3.75,1.05,.1);dg.add(b);}
  add(new T.BoxGeometry(.55,4.6,.4),new T.MeshStandardMaterial({color:'#d32f2f',roughness:.45}),0,2.3);add(new T.BoxGeometry(.18,4.6,.42),new T.MeshStandardMaterial({color:'#ffffff'}),0,2.3);
  const hedge=new T.Mesh(new T.BoxGeometry(32,1,1),LM('#3f6e2a'));pAt(hedge,P,0,-4.6,.5);faceAlong(hedge,P);g.add(hedge);
  // flags flying on the right
  const ft=faceTex(256,128,(c,w,h)=>{c.fillStyle='#012169';c.fillRect(0,0,w,h);const cw=w/2,ch=h/2;c.strokeStyle='#ffffff';c.lineWidth=14;c.beginPath();c.moveTo(0,0);c.lineTo(cw,ch);c.moveTo(cw,0);c.lineTo(0,ch);c.stroke();c.strokeStyle='#c8102e';c.lineWidth=5;c.stroke();
    c.fillStyle='#ffffff';c.fillRect(cw/2-9,0,18,ch);c.fillRect(0,ch/2-9,cw,18);c.fillStyle='#c8102e';c.fillRect(cw/2-5,0,10,ch);c.fillRect(0,ch/2-5,cw,10);
    c.fillStyle='#ffffff';const star=(x,y,r)=>{c.beginPath();for(let i=0;i<14;i++){const a=i*Math.PI/7-Math.PI/2,rr=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.fill();};star(cw/2,h*.76,16);star(w*.75,h*.22,9);star(w*.62,h*.5,9);star(w*.88,h*.42,9);star(w*.75,h*.85,9);});
  for(const [x,ph] of [[9.4,0],[11.2,1]]){const pole=add(new T.CylinderGeometry(.05,.05,7.2,6),LM('#e8e8e8'),x,3.6);const fg=new T.PlaneGeometry(1.5,.75,8,1),fp=fg.attributes.position;for(let i=0;i<fp.count;i++)fp.setZ(i,Math.sin((fp.getX(i)+.75)*3+ph)*.08);fg.computeVertexNormals();
    const fl=new T.Mesh(fg,new T.MeshLambertMaterial({map:ft,side:T.DoubleSide}));fl.position.set(x+.78,6.7,0);dg.add(fl);}
  flowerBed(g,P,-1.5,12,['#ffffff','#f8bbd0','#81c784'],300,73);
  postOf(g,POSTS['Morphettville']||CLASSIC_POST,TW+1.5,4.4,.85);
  venueScreen(g,-50,-40,'MORPHETTVILLE');
}
function morphStand(g){
  const T=THREE,u=POSTU-70,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box}=standKit(st),BASE=45,Z=off=>F*(BASE-off);
  const glassT=faceTex(256,128,(c,w,h)=>{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#9fb7c6');gr.addColorStop(.6,'#5e7889');gr.addColorStop(1,'#3d4f5b');c.fillStyle=gr;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(0,h*.15,w,4);c.fillStyle='#2b2f33';for(let x=0;x<w;x+=32)c.fillRect(x,0,2,h);});
  glassT.wrapS=T.RepeatWrapping;const gm=(w)=>{const t=glassT.clone();t.needsUpdate=true;t.repeat.set(w/5,1);return new T.MeshLambertMaterial({map:t,emissive:'#121a20'});};
  const dark=LM('#2b2d31'),dk2=LM('#3a3d42');
  const gw=new T.Mesh(new T.BoxGeometry(84,13,22),[dark,dark,dark,dark,gm(84),gm(84)]);gw.position.set(-14,6.5,Z(34)-F*11);st.add(gw);   // the glass pavilion
  box(84,.6,24,-14,6.3,Z(34)-F*11,dark);
  box(40,2.2,1,10,7.6,Z(33.2),LM('#cfd8dc','#2a3034'));box(40,1.3,1.4,10,8.4,Z(33.6),crowdMat(40,1.3));   // balcony with its crowd behind glass
  const roof=new T.Mesh(new T.BoxGeometry(104,1.1,34),dark);roof.position.set(-14,14,Z(34)-F*9);roof.rotation.x=F*-.03;st.add(roof);
  box(104,.4,34.4,-14,13.4,Z(34)-F*9,dk2);
  box(36,8,16,48,4,Z(36)-F*8,dk2);box(36,1.3,1.4,48,8.6,Z(35.4),crowdMat(36,1.3));box(36,2.4,1,48,9.4,Z(35),LM('#cfd8dc','#2a3034'));   // the annex with its balcony
  lawnCrowd(st,F,0,140,BASE-24);pickets(st,0,150,Z(19));
  for(let i=0;i<10;i++){const um=new T.Group(),cn=new T.Mesh(new T.ConeGeometry(1.3,1.6,8),LM('#1e88e5')),pl=new T.Mesh(new T.CylinderGeometry(.05,.05,2.8,6),LM('#dddddd'));cn.position.y=2.8;pl.position.y=1.4;um.add(cn,pl);um.position.set(20+i*5,0,Z(29));st.add(um);}
  signOn(st,-14,14,Z(34)-F*9+F*17.3,F,40);
  place(st,u,TW+BASE,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}

/* ---- Ascot (Perth): the big white A rising off the black board at the post; the long cream stand with its lattice balcony and dark roof ---- */
function ascotWAPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-3.4,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const black=new T.MeshStandardMaterial({color:'#141518',roughness:.5}),white=new T.MeshStandardMaterial({color:'#f6f6f4',roughness:.4}),add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);dg.add(o);o.castShadow=true;return o;};
  const bt=faceTex(1024,256,(c,w,h)=>{c.fillStyle='#141518';c.fillRect(0,0,w,h);c.fillStyle='#f4f4f4';c.textAlign='left';c.textBaseline='middle';c.font='700 128px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.fillText('SCOT',w*.32,h*.42);c.font='600 50px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.fillText('RACECOURSE',w*.32+8,h*.8);});
  const bm=new T.MeshStandardMaterial({map:bt,roughness:.5});const b=new T.Mesh(new T.BoxGeometry(8.4,2.4,.3),[black,black,black,black,bm,bm]);b.position.set(.6,3.6,0);b.castShadow=true;dg.add(b);
  // the big A, standing proud of the board and rising above it
  const A=new T.Shape();A.moveTo(-1.35,0);A.lineTo(-.62,0);A.lineTo(-.42,.72);A.lineTo(.42,.72);A.lineTo(.62,0);A.lineTo(1.35,0);A.lineTo(.32,3.6);A.lineTo(-.32,3.6);A.lineTo(-1.35,0);
  const hole=new T.Path();hole.moveTo(-.24,1.25);hole.lineTo(0,2.15);hole.lineTo(.24,1.25);hole.lineTo(-.24,1.25);A.holes.push(hole);
  const ag=new T.ExtrudeGeometry(A,{depth:.3,bevelEnabled:false});const am=add(ag,white,-1.95,2.4,.1);am.position.z=.0;
  const am2=add(ag,white,-1.95,2.4,-.4);am2.position.z=-.45;
  // the post itself: a tall dark column with the finish camera on top
  add(new T.BoxGeometry(.5,7,.5),black,-.2,3.5);add(new T.BoxGeometry(.4,.35,.55),LM('#e8e8e8','#555555'),-.2,7.2);
  // the boards underneath, purple and red
  const lt=(bg)=>faceTex(1024,200,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.font='700 112px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('FURLONG',w/2,h/2+6);});
  const pm=new T.MeshStandardMaterial({map:lt('#4a2a78'),roughness:.5}),rm=new T.MeshStandardMaterial({map:lt('#9e1530'),roughness:.5}),pb=new T.MeshStandardMaterial({color:'#4a2a78'}),rb=new T.MeshStandardMaterial({color:'#9e1530'});
  const b1=new T.Mesh(new T.BoxGeometry(4,2.1,.25),[pb,pb,pb,pb,pm,pm]);b1.position.set(-2.2,1.25,.05);dg.add(b1);const b2=new T.Mesh(new T.BoxGeometry(4,2.1,.25),[rb,rb,rb,rb,rm,rm]);b2.position.set(2.2,1.25,.05);dg.add(b2);
  for(const sd of [-1,1]){const lb=new T.Mesh(new T.BoxGeometry(10,1.4,.2),[black,black,black,black,new T.MeshStandardMaterial({map:lt('#2a1f2e'),roughness:.6}),new T.MeshStandardMaterial({map:lt('#2a1f2e'),roughness:.6})]);lb.position.set(sd*9.6,.9,-.3);dg.add(lb);}
  const hedge=new T.Mesh(new T.BoxGeometry(30,1,1),LM('#3f6e2a'));pAt(hedge,P,0,-4.8,.5);faceAlong(hedge,P);g.add(hedge);
  postOf(g,POSTS['Ascot'],TW+1.5,4.4,.85);
}
function ascotWAStand(g){
  const T=THREE,u=POSTU-80,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st),BASE=55,Z=off=>F*(BASE-off);
  const cream=LM('#efe3c4','#4a4436'),dark=LM('#4b3a2e'),glass=LM('#4d6574','#141a1e'),white=LM('#f6f6f4','#585856');
  const len=170,cx=10;
  box(len,7,26,cx,3.5,Z(52),cream);terr(len,cx,.8,7,Z(30),Z(40));
  const lt=faceTex(256,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#ffffff';c.lineWidth=4;for(let x=0;x<w;x+=32){c.beginPath();c.arc(x+16,h/2,12,0,7);c.stroke();c.strokeRect(x+4,6,24,h-12);}c.fillStyle='#ffffff';c.fillRect(0,0,w,5);c.fillRect(0,h-5,w,5);});
  lt.wrapS=T.RepeatWrapping;lt.repeat.set(len/6,1);const lat=new T.Mesh(new T.PlaneGeometry(len,1.6),new T.MeshLambertMaterial({map:lt,alphaTest:.5,side:T.DoubleSide}));lat.position.set(cx,8.6,Z(40.2));st.add(lat);   // the white lattice balcony
  box(len,.6,3,cx,7.6,Z(41),white);terr(len,cx,8.2,14.5,Z(41),Z(51));
  box(len,5,18,cx,17,Z(58),glass);box(len+1,1,20,cx,14.6,Z(58),cream);box(len,4.2,16,cx,21.6,Z(60),cream);
  const rf=new T.Mesh(new T.BoxGeometry(len+8,1,34),dark);rf.position.set(cx,24.4,Z(48));rf.rotation.x=F*-.03;st.add(rf);box(len+8,1.4,.5,cx,24.2,Z(31),white);
  for(let x=cx-len/2;x<=cx+len/2;x+=10)box(.4,1.6,30,x,23.4,Z(48),LM('#3a2c22'));   // roof beams showing under the edge
  const yt=new T.Mesh(new T.PlaneGeometry(6,1.2),new T.MeshBasicMaterial({map:faceTex(256,64,c=>{c.fillStyle='#1f2226';c.fillRect(0,0,256,64);c.fillStyle='#eee';c.font='700 46px "Saira Condensed",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('1969',128,34);})}));yt.position.set(cx+len/2-12,25.4,Z(30.7));if(F<0)yt.rotation.y=Math.PI;st.add(yt);
  signOn(st,cx-len/2+22,25.4,Z(30.7),F,24);
  // the old clubhouse with its tiled roof, shade sails and blue umbrellas
  box(44,7,20,-110,3.5,Z(50),cream);const rfg=new T.ConeGeometry(26,6,4,1);rfg.rotateY(Math.PI/4);const tr=new T.Mesh(rfg,LM('#a5472f'));tr.scale.set(1,1,.48);tr.position.set(-110,10.5,Z(50));st.add(tr);
  for(let i=0;i<5;i++){const sg=new T.Mesh(new T.PlaneGeometry(10,8),new T.MeshLambertMaterial({color:'#f2efe6',emissive:'#3a3934',side:T.DoubleSide}));sg.position.set(-120+i*11,5.5,Z(36));sg.rotation.set(-Math.PI/2+.25,0,.2*(i%2?1:-1));st.add(sg);}
  for(let i=0;i<14;i++){const um=new T.Group(),cn=new T.Mesh(new T.ConeGeometry(1.3,.7,8),LM('#1e3f9e')),pl=new T.Mesh(new T.CylinderGeometry(.05,.05,2.5,6),LM('#dddddd'));cn.position.y=2.5;pl.position.y=1.25;um.add(cn,pl);um.position.set(-135+i*4,0,Z(28+(i%3)));st.add(um);}
  lawnCrowd(st,F,-20,250,BASE-22);pickets(st,-20,250,Z(18));
  place(st,u,TW+BASE,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}

/* ---- shared pieces for the arches at Warwick Farm, Canterbury and the Gold Coast ---- */
function archBand(dg,o){ // a band between radii r and R from angle a0 to a1 (radians, up from the right), centred cy above the ground, with lettering along it
  const T=THREE,{R,r,cy,a0,a1}=o,S=1024,k=S/2/R;
  const tex=faceTex(S,S,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle=o.bg;c.beginPath();c.moveTo(w/2+R*k,h/2);c.arc(w/2,h/2,R*k,0,7);c.moveTo(w/2+r*k,h/2);c.arc(w/2,h/2,r*k,0,7);c.fill('evenodd');
    if(o.rim){c.strokeStyle=o.rim;c.lineWidth=o.rimW||10;c.beginPath();c.arc(w/2,h/2,R*k-c.lineWidth/2,0,7);c.stroke();c.beginPath();c.arc(w/2,h/2,r*k+c.lineWidth/2,0,7);c.stroke();}
    for(const [t,b0,b1] of o.txt)arcText(c,t,w/2,h/2,(R+r)/2*k,b0,b1,o.font,o.fg);});
  const sh=new T.Shape();sh.absarc(0,0,R,a0,a1,false);sh.absarc(0,0,r,a1,a0,true);
  const geo=new T.ShapeGeometry(sh,48),uv=geo.attributes.uv,pp=geo.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pp.getX(i)+R)/(2*R),(pp.getY(i)+R)/(2*R));
  const m=new T.MeshStandardMaterial({map:tex,roughness:.5});if(o.glow){m.emissive=new T.Color('#ffffff');m.emissiveMap=tex;m.emissiveIntensity=o.glow;}
  const d=o.d||.16;for(const sd of [1,-1]){const a=new T.Mesh(geo,m);a.position.set(0,cy,sd*d/2);if(sd<0)a.rotation.y=Math.PI;a.castShadow=true;dg.add(a);}
  const em=new T.MeshStandardMaterial({color:o.edge||o.bg,side:T.DoubleSide});
  for(const rr of [R,r]){const e=new T.Mesh(new T.CylinderGeometry(rr,rr,d,48,1,true,a0+Math.PI/2,a1-a0),em);e.rotation.x=Math.PI/2;e.position.y=cy;dg.add(e);}}
function boardTex(bg,fg,lines,px,font){return faceTex(1024,200,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font=`700 ${px}px ${font||'"Saira Condensed","Arial Narrow",Arial,sans-serif'}`;
  for(const [t,x,y] of lines)c.fillText(t,w*x,h*y);});}
function boardBox(dg,w,h,x,y,z,bg,fg,lines,px,glow){const T=THREE,t=boardTex(bg,fg,lines,px),side=new T.MeshStandardMaterial({color:bg}),face=new T.MeshStandardMaterial({map:t,roughness:.5});
  if(glow){face.emissive=new T.Color('#ffffff');face.emissiveMap=t;face.emissiveIntensity=glow;}
  const b=new T.Mesh(new T.BoxGeometry(w,h,.22),[side,side,side,side,face,face]);b.position.set(x,y,z||0);b.castShadow=true;dg.add(b);return b;}
function railTex(){return faceTex(256,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='rgba(215,232,238,.28)';c.fillRect(0,8,w,h-8);c.fillStyle='#ffffff';c.fillRect(0,2,w,7);c.fillRect(0,h-6,w,6);for(let x=0;x<w;x+=32)c.fillRect(x,2,5,h-2);});}
function balRail(st,len,x,y,z,F){const T=THREE,t=railTex();t.wrapS=T.RepeatWrapping;t.repeat.set(len/4,1);const m=new T.Mesh(new T.PlaneGeometry(len,1.15),new T.MeshLambertMaterial({map:t,transparent:true,depthWrite:false,side:T.DoubleSide,emissive:'#333333'}));m.position.set(x,y,z);st.add(m);return m;}
function seatMat(w,d,col,busy){const T=THREE,t=faceTex(128,64,(c,W,H)=>{c.fillStyle='#4a4a46';c.fillRect(0,0,W,H);const rr=mulberry(7);
  for(let y=4;y<H;y+=10)for(let x=1;x<W;x+=6){c.fillStyle=col;c.fillRect(x,y,5,5);if(rr()<(busy||.12)){c.fillStyle=['#f4f4f4','#1d2a44','#c0392b','#e8c39e','#2e7d32'][Math.floor(rr()*5)];c.fillRect(x,y-3,5,7);}}});
  t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(Math.max(1,w/8),Math.max(1,d/3));return new T.MeshLambertMaterial({map:t});}
function seatTerr(st,len,x,y0,y1,z0,z1,m){const T=THREE,d=Math.hypot(z1-z0,y1-y0),t=new T.Mesh(new T.BoxGeometry(len,.4,d),m);t.position.set(x,(y0+y1)/2,(z0+z1)/2);t.rotation.x=Math.atan2(-(y1-y0),z1-z0);st.add(t);return t;}
function standBox(box,Z){return (w,h,o0,o1,x,y,m)=>box(w,h,Math.abs(o1-o0),x,y,Z((o0+o1)/2),m);}   // a block that runs from o0 to o1 metres out from the outside rail

/* ---- Warwick Farm: the navy arch split by the white post, its name in lime along both halves; the tan stand with the box cantilevered out above it ---- */
function warwickPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-3.4,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const navy='#1c2a5e',lime='#bcd636',nm=new T.MeshStandardMaterial({color:navy,roughness:.5}),white=new T.MeshStandardMaterial({color:'#f4f4f2',roughness:.4});
  const add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);o.castShadow=true;dg.add(o);return o;};
  archBand(dg,{R:3.35,r:2.72,cy:1.95,a0:0,a1:Math.PI,bg:navy,fg:lime,font:'700 60px "Saira Condensed","Arial Narrow",Arial,sans-serif',txt:[['WARWICK FARM',171,101],['WARWICK FARM',79,9]],d:.2});
  add(new T.BoxGeometry(.55,5.45,.5),white,0,2.72);add(new T.BoxGeometry(.22,4.3,.52),LM('#2a2e33'),0,2.95);   // the white post with the camera slot
  const med=add(new T.CylinderGeometry(.62,.62,.16,36),nm,0,5.98);med.rotation.x=Math.PI/2;
  for(const z of [.09,-.09]){const mr=new T.Mesh(new T.TorusGeometry(.47,.04,6,36),white);mr.position.set(0,5.98,z);dg.add(mr);}
  boardBox(dg,7.4,1.35,-3.75,1.28,0,navy,lime,[['WARWICK',.27,.33],['FARM',.27,.72],['WARWICK',.73,.33],['FARM',.73,.72]],64);
  boardBox(dg,6.6,1.2,3.45,1.2,0,'#2152a8','#ffffff',[['FURLONG',.5,.53]],110);
  const hedge=new T.Mesh(new T.BoxGeometry(46,1.15,1.1),LM('#35602a'));pAt(hedge,P,0,-2.2,.58);faceAlong(hedge,P);g.add(hedge);
  flowerBed(g,P,-1.15,21,['#d32f2f','#ffffff','#ffffff'],540,91);
  postOf(g,POSTS['Warwick Farm'],TW+1.5,4.4,.85);
  venueScreen(g,-48,-42,'WARWICK FARM');
}
function warwickStand(g){
  const T=THREE,u=POSTU-75,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box,terr}=standKit(st),BASE=50,Z=off=>F*(BASE-off),B=standBox(box,Z);
  const tan=LM('#cdb994','#3d3629'),tan2=LM('#b09a73','#2e281e'),dark=LM('#2f2c28'),glass=LM('#56656d','#151a1d'),white=LM('#f4f4f2','#55554f');
  const len=180,cx=-5;
  pickets(st,cx,len+60,Z(12));B(len+60,1,13,14.4,cx,.5,LM('#35602a'));lawnCrowd(st,F,cx,len,BASE-18);
  B(len,5.4,26,52,cx,2.7,dark);for(let x=cx-len/2+6;x<=cx+len/2;x+=12)B(.5,5.4,26,26.6,x,2.7,white);   // the shaded concourse and its columns
  B(len,1.2,24,52,cx,6,tan);balRail(st,len,cx,7.2,Z(24.1),F);B(len,1.3,24.6,26,cx,7.25,crowdMat(len,1.3));   // first balcony
  terr(len,cx,6.6,11,Z(26),Z(33));
  B(len,1.2,31,54,cx,11.6,tan);balRail(st,len,cx,12.8,Z(31.1),F);B(len,1.3,31.6,33,cx,12.85,crowdMat(len,1.3));   // second balcony
  terr(len,cx,12.2,16.2,Z(33),Z(39));B(len,6,39,54,cx,15.5,glass);
  B(len+10,1.1,20,58,cx,20.4,tan);B(len+10,1.7,19.6,20.4,cx,20.2,tan2);B(len,22,54,62,cx,11,tan2);   // the long roof and the stand's back
  signOn(st,cx-40,20.2,Z(19.4),F,30);
  const xT=cx+len/2-26;   // the box near the post, out over the roof
  B(28,9,12,32,xT,28,tan);B(28.3,3.2,11.6,12,xT,29,glass);B(22,3,16,32,xT,22.4,tan2);B(3,3,26,30,xT+8,34,LM('#9aa3a8'));
  B(16,24,38,56,cx+len/2+8,12,tan2);B(30,2.6,14,46,cx+len/2+12,24.2,tan);   // the slab that juts out at the far end
  place(st,u,TW+BASE,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}

/* ---- Canterbury Park: the navy arch with the name in white across the top, lit for the night meetings; the concrete stand with yellow seats and lights along its roof ---- */
function canterburyPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group(),night=!!(RV.r&&RV.r.night);pAt(dg,P,0,-3.4,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const navy='#1f3477',add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);o.castShadow=true;dg.add(o);return o;};
  archBand(dg,{R:3.7,r:2.72,cy:2.15,a0:0,a1:Math.PI,bg:navy,fg:'#eef3ff',rim:'#8eaee6',rimW:7,font:'700 92px "Saira Condensed","Arial Narrow",Arial,sans-serif',txt:[['CANTERBURY PARK',166,14]],d:.3,glow:night?.35:0});
  for(const sd of [-1,1])boardBox(dg,3.4,1.15,sd*2,1.58,0,navy,'#e6ecfa',[['CANTERBURY',.5,.34],['PARK',.5,.72]],70,night?.3:0);
  add(new T.BoxGeometry(.5,4.7,.45),new T.MeshStandardMaterial({color:'#e8eaec',metalness:.3,roughness:.35}),0,2.35);add(new T.BoxGeometry(.7,.5,.55),LM('#2a2e33'),0,4.2);
  const lamp=night?new T.MeshBasicMaterial({color:'#fff6dc'}):LM('#dfe3e6','#555555');for(const sd of [-1,1])add(new T.BoxGeometry(.5,.3,.35),lamp,sd*.62,3.55);
  for(const sd of [-1,1])boardBox(dg,9,1.3,sd*9.6,.95,-.4,'#1b1d22','#9aa0a8',[['FURLONG',.5,.53]],96,night?.2:0);
  const hedge=new T.Mesh(new T.BoxGeometry(40,1,1),LM('#3b6a2c'));pAt(hedge,P,0,-2,.5);faceAlong(hedge,P);g.add(hedge);
  postOf(g,POSTS['Canterbury Park'],TW+1.5,4.4,.85);
  venueScreen(g,-46,-42,'CANTERBURY PARK');
}
function canterburyStand(g){
  const T=THREE,u=POSTU-70,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box}=standKit(st),BASE=50,Z=off=>F*(BASE-off),B=standBox(box,Z),night=!!(RV.r&&RV.r.night);
  const conc=LM('#cbbf9f','#3b372c'),conc2=LM('#b4a987','#2f2b22'),dark=LM('#34322e'),win=LM('#3a4248','#121618'),yel=seatMat(170,12,'#e3b21f',.1);
  const len=170,cx=0;
  pickets(st,cx,len+60,Z(14));lawnCrowd(st,F,cx,len*.6,BASE-20);
  seatTerr(st,len,cx,.8,6,Z(26),Z(36),yel);B(len,.6,36,39,cx,6,conc);seatTerr(st,len,cx,6.4,13,Z(39),Z(49),yel);   // two banks of yellow seats with a walkway between
  for(let x=cx-len/2+20;x<len/2;x+=42)seatTerr(st,2.4,x,.9,13.2,Z(26),Z(49),conc);   // the aisles
  B(len,6,26,52,cx,-2.9,conc2);B(len,4,49,58,cx,15,win);B(len,13,49,64,cx,6.5,conc2);
  B(len+8,1,22,62,cx,18.2,conc);const tube=new T.Mesh(new T.CylinderGeometry(1.1,1.1,len+8,16),conc);tube.rotation.z=Math.PI/2;tube.position.set(cx,18,Z(22));st.add(tube);   // the thin roof with its rounded edge
  const lampM=night?new T.MeshBasicMaterial({color:'#fff7dc'}):LM('#e4e6e8','#444444'),frameM=LM('#9aa0a4');
  for(let i=0;i<6;i++){const x=cx-len/2+18+i*26;for(const sd of [-1,1]){const l=box(.3,6.4,.3,x+sd*1.8,21.8,Z(46),frameM);l.rotation.z=sd*.25;}
    box(5.6,2.6,.6,x,25.2,Z(45.6),lampM);box(5.8,.3,1.2,x,26.6,Z(46),frameM);}   // the light frames standing on the roof
  B(30,4,40,60,cx+len/2-28,20.7,LM('#ddd5c0','#3f3b31'));B(28,1.6,39.8,40,cx+len/2-28,21,win);
  B(11,30,44,56,cx+len/2+5,15,conc2);B(11.4,7,43.8,56.2,cx+len/2+5,27,dark);signOn(st,cx+len/2+5,27,Z(43.6),F,9);
  place(st,u,TW+BASE,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function canterburyWorld(g,U0,span){ // tall light poles round the course, dark by day (night meetings light their own)
  if(RV.r&&RV.r.night)return;const T=THREE,poleM=LM('#7b838c'),headM=LM('#cfd3d6','#333333');
  for(let u=U0;u<U0+span;u+=150){const P=rail(u),x=P.x+P.nx*(TW+16),z=P.z+P.nz*(TW+16);const pole=new T.Mesh(new T.CylinderGeometry(.3,.45,32,8),poleM);pole.position.set(x,16,z);g.add(pole);
    const h=new T.Mesh(new T.BoxGeometry(4,2,.8),headM);h.position.set(x,32.5,z);h.rotation.y=Math.atan2(P.nx,P.nz);g.add(h);}}

/* ---- Gold Coast: the navy horseshoe at the post with flower towers inside it, the white glass stand, and the skyline across the infield ---- */
function goldCoastPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-3.4,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const navy='#1d3a8a',white=new T.MeshStandardMaterial({color:'#f6f6f4',roughness:.4}),add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);o.castShadow=true;dg.add(o);return o;};
  archBand(dg,{R:3.1,r:2.32,cy:3.35,a0:-.95,a1:Math.PI+.95,bg:navy,fg:'#ffffff',rim:'#ffffff',rimW:13,font:'700 84px "Saira Condensed","Arial Narrow",Arial,sans-serif',txt:[['GOLD COAST',148,32]],d:.36,edge:'#ffffff'});
  for(const sd of [-1,1])add(new T.BoxGeometry(1.1,.7,.6),white,sd*1.58,.35);
  // two towers of flowers inside the shoe, the dark boards and the post between them
  const fN=520,fl=new T.InstancedMesh(new T.SphereGeometry(.11,6,5),LM('#ffffff'),fN),mx=new T.Matrix4(),rr=mulberry(29),cR=new T.Color('#d32f2f'),cW=new T.Color('#fafafa'),cG=new T.Color('#2e6b2a');
  for(let i=0;i<fN;i++){const sd=i%2?1:-1,y=.4+rr()*3.4,a=rr()*6.283,rad=.34+rr()*.06;mx.makeTranslation(sd*1.08+Math.cos(a)*rad,y,Math.sin(a)*rad);fl.setMatrixAt(i,mx);const q=rr();fl.setColorAt(i,q<.45?cR:q<.85?cW:cG);}
  fl.instanceColor.needsUpdate=true;dg.add(fl);for(const sd of [-1,1])add(new T.CylinderGeometry(.33,.38,3.6,10),LM('#2e5a26'),sd*1.08,2.1);
  const vt=faceTex(128,640,(c,w,h)=>{c.fillStyle='#16181d';c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.font='700 92px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.save();c.translate(w/2,h/2);c.rotate(-Math.PI/2);c.fillText('FURLONG',0,4);c.restore();});
  const vm=new T.MeshStandardMaterial({map:vt,roughness:.5}),vb=new T.MeshStandardMaterial({color:'#16181d'});for(const sd of [-1,1]){const b=new T.Mesh(new T.BoxGeometry(.52,3.5,.2),[vb,vb,vb,vb,vm,vm]);b.position.set(sd*.42,2.25,0);dg.add(b);}
  add(new T.CylinderGeometry(.07,.07,4.6,8),new T.MeshStandardMaterial({color:'#d7dbde',metalness:.6,roughness:.3}),0,2.3);
  boardBox(dg,10,1.3,-9.2,.95,-.2,'#111214','#ffffff',[['FURLONG',.18,.53],['FURLONG',.5,.53],['FURLONG',.82,.53]],62);
  boardBox(dg,8.6,1.6,9,3.4,-.2,'#ffffff','#1d3a8a',[['GOLD COAST',.5,.55]],118);for(const sd of [-1,1])add(new T.BoxGeometry(.2,2.6,.2),LM('#cfd3d6'),9+sd*3.8,1.3,-.2);
  boardBox(dg,8.6,1.1,9,1.9,-.2,'#1b1b1b','#ff8a3d',[['FURLONG',.5,.55]],80);
  flowerBed(g,P,-1.2,18,['#e91e63','#f8bbd0','#d32f2f'],460,57);
  postOf(g,POSTS['Gold Coast'],TW+1.5,4.4,.85);
}
function goldCoastStand(g){
  const T=THREE,u=POSTU-70,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,{box}=standKit(st),BASE=50,Z=off=>F*(BASE-off),B=standBox(box,Z);
  const white=LM('#f2f2ef','#5a5a55'),warm=LM('#f3dcae','#7a6038'),dg=LM('#2c3a44','#10161a'),blue=seatMat(150,8,'#2f63c8',.08);
  const len=150,cx=0;
  pickets(st,cx,len+90,Z(14));lawnCrowd(st,F,cx,len*.7,BASE-20);
  B(len,4.6,28,54,cx,2.3,white);B(len-6,2.6,27.8,28,cx,1.7,dg);   // the white base with dark doors
  seatTerr(st,len,cx,4.7,8.2,Z(28),Z(35),blue);B(len,.5,35,38,cx,8.2,white);   // blue seats out the front
  B(len-24,6.6,38,54,cx-6,11.7,warm);B(len,.8,37.6,54,cx,8.6,white);B(len,1.3,37,56,cx,15.6,white);   // the glass level, lit warm
  for(let x=cx-len/2+10;x<cx+len/2-20;x+=14)B(.35,6.6,37.8,38.1,x,11.7,white);
  B(26,6,42,56,cx+6,19.2,white);B(24,1.8,41.8,42,cx+6,19.8,dg);   // the box on the roof
  const xL=cx-len/2-16;B(32,10,36,54,xL,5,warm);B(32,1,35.6,54,xL,10.3,white);
  for(const dx of [-10.7,0,10.7]){const v=new T.Mesh(new T.CylinderGeometry(5.35,5.35,20,20,1,false,Math.PI/2,Math.PI),white);v.rotation.x=Math.PI/2;v.scale.set(1,1,.42);v.position.set(xL+dx,10.8,Z(45));st.add(v);}   // three barrel roofs on the wing
  B(30,6,40,56,cx+len/2+15,3,dg);B(32,.5,34,42,cx+len/2+15,6.3,white);
  signOn(st,cx-20,15.6,Z(36.6),F,28);
  place(st,u,TW+BASE,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function goldCoastWorld(g,U0,span){ // the high-rise towers across the infield, and marquees inside the course
  const T=THREE,rr=mulberry(101),wt=faceTex(64,128,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);c.fillStyle='rgba(40,60,80,.55)';for(let y=4;y<h;y+=8)for(let x=3;x<w;x+=8)c.fillRect(x,y,5,5);});
  wt.wrapS=wt.wrapT=T.RepeatWrapping;const cols=['#dfe5ea','#b9c8d3','#ece6da','#8fb2c4','#c9d3d9','#f2f0ea'];
  for(let i=0;i<30;i++){const du=-480+rr()*720,off=-(640+rr()*460),P=rail(POSTU+du),h=45+Math.pow(rr(),1.7)*190,w=14+rr()*18,d=14+rr()*14,t=wt.clone();t.needsUpdate=true;t.repeat.set(w/8,h/8);
    const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({map:t,color:cols[i%cols.length],emissive:'#1a1f24'}));m.position.set(P.x+P.nx*off,h/2,P.z+P.nz*off);m.rotation.y=rr()*1.2;g.add(m);
    if(h>180){const sp=new T.Mesh(new T.CylinderGeometry(.6,1.6,40,6),LM('#cfd6db'));sp.position.set(m.position.x,h+20,m.position.z);g.add(sp);}}
  const tent=LM('#f7f7f4','#4d4d4a');for(let i=0;i<5;i++){const P=rail(POSTU-70+i*14),o=-36-(i%2)*3,b=new T.Mesh(new T.BoxGeometry(11,2.6,7),tent),r=new T.Mesh(new T.ConeGeometry(6.6,2.4,4),tent);
    pAt(b,P,0,o,1.3);faceAlong(b,P);g.add(b);pAt(r,P,0,o,3.8);r.rotation.y=Math.atan2(P.nx,P.nz)+Math.PI/4;r.scale.set(1.15,1,.75);g.add(r);}
}
