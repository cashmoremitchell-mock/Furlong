/* ================= VIEW 3D 7: the mounting yard before the big races, and the stewards' protest card ================= */
const YARD_IN=2.8,YARD_EACH=2.5,YARD_WALK=1.7;
function yardLen(){return RV&&RV.yard?YARD_IN+RV.yard.picks.length*YARD_EACH+.5:0;}
function yardStart(){ // who the cameras follow, and how each one looks in the ring
  const picks=yardPicks(RV.field),notes=RV.field.map((e,i)=>yardNote(e,RV.an&&RV.an.rows?RV.an.rows[i]:null));
  RV.yard={picks,notes};
}
function yardEnd(){if(!RV||RV.phase!=='yard')return;RV.phase=RV.yardAfter||'live';RV.pt=0;RV.snap=true;if(R3.yard)R3.yard.g.visible=false;if(RV.phase==='live')bell();raceCtrls();}
function buildYard(){ // a parade ring well away from the course: bark walking track, white rails, a crowd on the fence, a roofed stand and trees
  const T=THREE,P=rail(POSTU+70),o=TW+430,g=new T.Group(),RX=17,RZ=11,W=3.4;
  g.position.set(P.x+P.nx*o,0,P.z+P.nz*o);g.rotation.y=Math.atan2(P.nx,P.nz);
  const flat=(geo,col,y)=>{const m=new T.Mesh(geo,new T.MeshLambertMaterial({color:col}));m.rotation.x=-Math.PI/2;m.position.y=y;m.receiveShadow=true;g.add(m);return m;};
  flat(new T.CircleGeometry(80,48),'#3f7c33',.02);
  const ell=(rx,rz)=>{const s=new T.Shape();s.absellipse(0,0,rx,rz,0,Math.PI*2,false);return s;};
  const band=ell(RX+W/2,RZ+W/2);band.holes.push(ell(RX-W/2,RZ-W/2));flat(new T.ShapeGeometry(band,64),'#8a6a48',.04);   // the bark track the horses walk
  flat(new T.ShapeGeometry(ell(RX-W/2-.6,RZ-W/2-.6),48),'#4c8f3c',.05);
  // flower beds and a bronze horse in the middle
  const fl=new T.InstancedMesh(new T.SphereGeometry(.22,6,5),new T.MeshLambertMaterial({color:'#ffffff'}),360),mx=new T.Matrix4(),rr=mulberry(77),cols=['#e53935','#ffffff','#fdd835','#ec407a'].map(c=>new T.Color(c));
  for(let i=0;i<360;i++){const a=rr()*Math.PI*2,k=.55+rr()*.3;mx.makeTranslation(Math.cos(a)*(RX-5)*k,.25,Math.sin(a)*(RZ-4.5)*k);fl.setMatrixAt(i,mx);fl.setColorAt(i,cols[i%4]);}
  fl.instanceColor.needsUpdate=true;g.add(fl);
  const pl=new T.Mesh(new T.CylinderGeometry(1.4,1.6,1.2,24),new T.MeshLambertMaterial({color:'#d8d2c4'}));pl.position.y=.6;g.add(pl);
  const st=horseStatue(3);st.g.scale.setScalar(.72);st.g.position.set(0,1.2,0);st.anim(0,false);g.add(st.g);
  // white rails, inside and out
  const rail2=(rx,rz,h,n)=>{const posts=new T.InstancedMesh(new T.BoxGeometry(.12,h,.12),new T.MeshLambertMaterial({color:'#f4f4f2'}),n);
    for(let i=0;i<n;i++){const a=i/n*Math.PI*2;mx.makeTranslation(Math.cos(a)*rx,h/2,Math.sin(a)*rz);posts.setMatrixAt(i,mx);}g.add(posts);
    const pts=[];for(let i=0;i<=96;i++){const a=i/96*Math.PI*2;pts.push(new T.Vector3(Math.cos(a)*rx,0,Math.sin(a)*rz));}const cv=new T.CatmullRomCurve3(pts,true);
    for(const y of [h-.06,h*.55]){const t=new T.Mesh(new T.TubeGeometry(cv,160,.06,6,true),new T.MeshLambertMaterial({color:'#ffffff'}));t.position.y=y;g.add(t);}};
  rail2(RX+W/2+.2,RZ+W/2+.2,1.25,110);rail2(RX-W/2-.2,RZ-W/2-.2,.9,80);
  // the crowd on the fence: simple figures in a ring, two deep
  const NP=170,body=new T.InstancedMesh(new T.CylinderGeometry(.22,.26,1.15,6),new T.MeshLambertMaterial({color:'#ffffff'}),NP),head=new T.InstancedMesh(new T.SphereGeometry(.15,8,6),new T.MeshLambertMaterial({color:'#e2b590'}),NP);
  const dress=['#1d2a44','#f4f4f4','#c0392b','#2e7d32','#f8bbd0','#5d4037','#1565c0','#fbc02d','#333333','#7b1fa2'].map(c=>new T.Color(c)),skin=['#e2b590','#c68c5a','#8d5a3b','#f1c9a5'].map(c=>new T.Color(c));
  for(let i=0;i<NP;i++){const a=rr()*Math.PI*2,row=i%2,sc=.92+rr()*.18,x=Math.cos(a)*(RX+W/2+1.1+row*.9+rr()*.3),z=Math.sin(a)*(RZ+W/2+1.1+row*.9+rr()*.3);
    if(Math.abs(Math.sin(a))>.93&&Math.cos(a)>-.2&&Math.sin(a)<0)continue;   // a gap where the horses come in
    mx.compose(new T.Vector3(x,.58*sc,z),new T.Quaternion(),new T.Vector3(sc,sc,sc));body.setMatrixAt(i,mx);body.setColorAt(i,dress[Math.floor(rr()*dress.length)]);
    mx.compose(new T.Vector3(x,1.3*sc,z),new T.Quaternion(),new T.Vector3(sc,sc,sc));head.setMatrixAt(i,mx);head.setColorAt(i,skin[Math.floor(rr()*skin.length)]);}
  body.instanceColor.needsUpdate=true;head.instanceColor.needsUpdate=true;g.add(body,head);
  // a roofed stand on the far side, and a board with the race on it
  const roof=new T.Mesh(new T.BoxGeometry(46,.35,9),new T.MeshLambertMaterial({color:'#1f4d34'}));roof.position.set(0,5.2,RZ+W/2+9);roof.castShadow=true;g.add(roof);
  for(let x=-22;x<=22;x+=5.5){const p=new T.Mesh(new T.BoxGeometry(.25,5.2,.25),new T.MeshLambertMaterial({color:'#f4f4f2'}));p.position.set(x,2.6,RZ+W/2+5);g.add(p);}
  const stp=new T.Mesh(new T.BoxGeometry(44,2.4,6),crowdMat(44,2.4));stp.position.set(0,1.2,RZ+W/2+9.5);g.add(stp);
  const sign=new T.Mesh(new T.PlaneGeometry(14,1.6),new T.MeshBasicMaterial({map:faceTex(1024,120,(c,w,h)=>{c.fillStyle='#0b241d';c.fillRect(0,0,w,h);c.fillStyle='#f6e3c0';c.font='700 76px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('MOUNTING YARD',w/2,h/2+4);})}));
  sign.position.set(0,6.3,RZ+W/2+4.7);sign.rotation.y=Math.PI;g.add(sign);
  const tr=new T.InstancedMesh(new T.ConeGeometry(4.5,12,7),new T.MeshLambertMaterial({color:'#2b5222'}),46);
  for(let i=0;i<46;i++){const a=i/46*Math.PI*2+rr()*.1,rad=44+rr()*18,s=.8+rr()*.6;mx.compose(new T.Vector3(Math.cos(a)*rad,6*s,Math.sin(a)*rad),new T.Quaternion(),new T.Vector3(s,s,s));tr.setMatrixAt(i,mx);}g.add(tr);
  R3.scene.add(g);R3.yard={g,RX,RZ,per:Math.PI*Math.sqrt(2*(RX*RX+RZ*RZ)),key:R3.worldKey+'|'+POSTU};return R3.yard;
}
function yardPos(i,t){ // where runner i is on the walk at time t, in the ring's own frame, and which way it faces
  const Y=R3.yard,n=RV.field.length,th=-(i/n)*Math.PI*2+t*YARD_WALK/Y.per*Math.PI*2;
  return {x:Math.cos(th)*Y.RX,z:Math.sin(th)*Y.RZ,dx:-Math.sin(th)*Y.RX,dz:Math.cos(th)*Y.RZ,th};
}
function yardWorld(x,z){const g=R3.yard.g,v=new THREE.Vector3(x,0,z);g.updateMatrixWorld();return v.applyMatrix4(g.matrixWorld);}
function yardTick(dt,pt){
  if(!R3.yard||R3.yard.key!==R3.worldKey+'|'+POSTU){if(R3.yard)R3.scene.remove(R3.yard.g);buildYard();}
  const Y=R3.yard,ry=Y.g.rotation.y,t=pt+6;Y.g.visible=true;
  horses3.forEach((h,i)=>{const p=yardPos(i,t),w=yardWorld(p.x,p.z),dx=p.dx*Math.cos(ry)+p.dz*Math.sin(ry),dz=-p.dx*Math.sin(ry)+p.dz*Math.cos(ry);
    h.g.visible=true;h.g.position.copy(w);h.g.rotation.y=Math.atan2(-dz,dx);h.anim(t*YARD_WALK/1.7*Math.PI*2+h.off,true,.28);h.tag.visible=false;});
  return Y.g;
}
function yardFocus(pt){const k=Math.floor((pt-YARD_IN)/YARD_EACH);return pt<YARD_IN||!RV.yard?-1:RV.yard.picks[Math.min(k,RV.yard.picks.length-1)];}
function yardCam(pt){
  const Y=R3.yard,f=yardFocus(pt);
  if(f<0){const a=yardWorld(0,-(Y.RZ+20)),b=yardWorld(0,0);return {want:new THREE.Vector3(a.x,9,a.z),look:new THREE.Vector3(b.x,1.2,b.z),fov:52};}
  const p=yardPos(f,pt+6),rad=Math.hypot(p.x,p.z)||1,ix=p.x-p.x/rad*6.2,iz=p.z-p.z/rad*6.2;   // from inside the ring, a little ahead, looking out at the horse
  const lead=Math.hypot(p.dx,p.dz)||1,cx=ix+p.dx/lead*2.4,cz=iz+p.dz/lead*2.4,c=yardWorld(cx,cz),h=yardWorld(p.x,p.z);
  return {want:new THREE.Vector3(c.x,2.4,c.z),look:new THREE.Vector3(h.x,1.55,h.z),fov:44};
}
function yardCard(g,fs){
  const u=Math.min(W3,H3)/720,pt=fs.pt,f=yardFocus(pt);
  g.font=font(700,20*u);const tag='MOUNTING YARD',tw=g.measureText(tag).width+28*u;g.fillStyle='rgba(7,26,20,.9)';rr(g,W3-tw-22*u,22*u,tw,38*u,8*u);g.fill();g.fillStyle='#f6e3c0';g.textAlign='center';g.fillText(tag,W3-tw/2-22*u,48*u);
  const cw=Math.min(W3-40*u,640*u),x=(W3-cw)/2;
  if(f<0){const a=clamp((pt-.3)/.5)*clamp((YARD_IN-pt)/.4);if(a<=0)return;g.globalAlpha=a;const ch=92*u,y=H3-ch-30*u;
    g.fillStyle='rgba(7,26,20,.92)';rr(g,x,y,cw,ch,12*u);g.fill();g.fillStyle='#ff6a3d';g.fillRect(x,y,cw,4*u);g.textAlign='center';
    g.fillStyle='#ff9a72';g.font=font(700,32*u);g.fillText(`The runners parade for ${theR(RV.r.nm)}`,W3/2,y+46*u,cw-40*u);
    g.fillStyle='#cfe3d8';g.font=font(500,19*u);g.fillText(`${RV.field.length} horses · watch how they look before they go out`,W3/2,y+74*u,cw-40*u);g.globalAlpha=1;return;}
  const k=(pt-YARD_IN)%YARD_EACH,a=clamp(k/.35)*clamp((YARD_EACH-k)/.3);if(a<=0)return;
  const e=RV.field[f],nt=RV.yard.notes[f],ch=118*u,y=H3-ch-28*u;g.globalAlpha=a;
  g.fillStyle='rgba(7,26,20,.93)';rr(g,x,y,cw,ch,12*u);g.fill();g.fillStyle=e.mine?'#ff6a3d':'#2f6b52';g.fillRect(x,y,cw,4*u);
  chip2d(g,e.h.silks,e.n,x+18*u,y+20*u,52*u,e.mine);g.textAlign='left';
  g.fillStyle='#fff';g.font=font(700,30*u);g.fillText(e.h.name,x+86*u,y+46*u,cw-220*u);
  g.fillStyle='#9fbcae';g.font=font(500,17*u);g.fillText(`${FAMOUS[e.h.owner]?e.h.owner+' · ':''}${e.trName} · ${e.j&&e.j.name?e.j.name:'jockey tba'} · ${e.wt}kg`,x+86*u,y+70*u,cw-220*u);
  g.fillStyle=nt.tone==='good'?'#8fe3a9':nt.tone==='bad'?'#ff9a72':'#f2d16b';g.font=font(600,20*u);g.fillText(nt.t,x+86*u,y+100*u,cw-110*u);
  g.textAlign='right';g.fillStyle='#f6e3c0';g.font=font(700,34*u);g.fillText('$'+e.odds,x+cw-20*u,y+50*u);g.fillStyle='#9fbcae';g.font=font(500,15*u);g.fillText('in the market',x+cw-20*u,y+72*u);
  g.globalAlpha=1;g.textAlign='left';
}
/* ---- the stewards: a siren on screen, the protest, then the decision ---- */
function protestCard(g,fs){
  const S=RV.result&&RV.result.stew;if(!S||!S.protest)return;const u=Math.min(W3,H3)/720,pt=fs.pt,p=S.protest,F=RV.field;
  const cw=Math.min(W3-40*u,660*u),ch=176*u,x=(W3-cw)/2,y=H3-ch-26*u,flash=Math.sin(pt*9)>0;
  g.fillStyle='rgba(18,10,10,.93)';rr(g,x,y,cw,ch,12*u);g.fill();g.fillStyle=flash?'#e53935':'#7f1d1d';g.fillRect(x,y,cw,6*u);
  for(const sx of [x+30*u,x+cw-30*u]){g.beginPath();g.arc(sx,y+40*u,12*u,0,7);g.fillStyle=flash?'#ff5252':'#5c1515';g.fill();}
  g.textAlign='center';g.fillStyle='#ff8a80';g.font=font(700,38*u);g.fillText(pt<2.6?'PROTEST':'STEWARDS\u2019 DECISION',W3/2,y+52*u,cw-120*u);
  g.fillStyle='#fff';g.font=font(500,20*u);g.fillText(`${F[p.by].h.name} (2nd) v ${F[p.against].h.name} (1st), ${p.where}`,W3/2,y+88*u,cw-40*u);
  if(pt>=2.6){const a=clamp((pt-2.6)/.4);g.globalAlpha=a;g.fillStyle=p.upheld?'#8fe3a9':'#f2d16b';g.font=font(700,34*u);g.fillText(p.upheld?'UPHELD':'DISMISSED',W3/2,y+132*u);
    g.fillStyle='#cfe3d8';g.font=font(500,18*u);g.fillText(p.upheld?`${F[p.by].h.name} is declared the winner`:'The placings stand',W3/2,y+160*u,cw-40*u);g.globalAlpha=1;}
  else{g.fillStyle='#cfe3d8';g.font=font(500,18*u);g.fillText('The stewards are reviewing the run home'+'.'.repeat(1+Math.floor(pt*2)%3),W3/2,y+132*u);}
  g.textAlign='left';
}

/* ---- Happy Valley: a tight right-handed track in a canyon of city towers, lit up on Wednesday nights ---- */
function hvWorld(g){
  const T=THREE,rr=mulberry(77),night=!!(RV.r&&RV.r.night);
  // one tile is 8 windows across and 8 floors up (about 12m by 24m)
  const face=texCanvas(64,128,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);c.fillStyle='rgba(24,34,48,.82)';for(let y=0;y<8;y++)for(let x=0;x<8;x++)c.fillRect(x*8+1,y*16+4,6,9);});
  const lit=texCanvas(64,128,(c,w,h)=>{c.fillStyle='#000';c.fillRect(0,0,w,h);const r2=mulberry(5);for(let y=0;y<8;y++)for(let x=0;x<8;x++)if(r2()<.6){c.fillStyle=r2()<.7?'#ffcf7a':'#d6ecff';c.fillRect(x*8+1,y*16+4,6,9);}});
  for(const t of [face,lit]){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;}
  const cols=night?['#4b5560','#5a5f66','#3f4a55','#5e5a52','#47505a','#565049']:['#e8e4da','#cfd6dc','#b7c3cc','#efe9dd','#d9d2c4','#9fb1bf','#f3efe6','#c4b8a8'],beacon=new T.MeshBasicMaterial({color:'#ff3b30'});
  let n=0;const tower=(x,z,h,w,d)=>{const f=face.clone(),l=lit.clone();f.needsUpdate=l.needsUpdate=true;f.repeat.set(Math.max(1,Math.round(w/12)),Math.max(1,Math.round(h/24)));l.repeat.copy(f.repeat);
    const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({map:f,color:cols[n++%cols.length],emissive:'#ffffff',emissiveMap:l,emissiveIntensity:night?1.15:.04}));
    m.position.set(x,h/2,z);m.rotation.y=rr()*Math.PI;g.add(m);
    if(night&&h>150){const b=new T.Mesh(new T.BoxGeometry(1.2,1.2,1.2),beacon);b.position.set(x,h+.8,z);g.add(b);}};
  // towers all the way round the outside of the course, except where the stands are
  for(let k=0;k<150&&n<95;k++){const u=rr()*CIRC,du=((u-POSTU)%CIRC+CIRC)%CIRC;if(du>CIRC-290||du<90)continue;
    const P=rail(u),off=TW+75+rr()*190,h=55+Math.pow(rr(),1.4)*175;tower(P.x+P.nx*off,P.z+P.nz*off,h,14+rr()*16,14+rr()*14);}
  // a second, taller row on the hillside behind the back straight
  for(let k=0;k<26;k++){const u=POSTU-CIRC*.5+(rr()-.5)*CIRC*.45,P=rail(((u%CIRC)+CIRC)%CIRC),off=TW+290+rr()*170,h=120+rr()*140;tower(P.x+P.nx*off,P.z+P.nz*off,h,16+rr()*14,16+rr()*12);}
  // the infield: sports pitches, lined in white
  const pitch=texCanvas(256,160,(c,w,h)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#3f8a3a':'#458f40';c.fillRect(i*w/8,0,w/8,h);}c.strokeStyle='#f4f4f4';c.lineWidth=2;c.strokeRect(6,6,w-12,h-12);c.beginPath();c.moveTo(w/2,6);c.lineTo(w/2,h-6);c.stroke();c.beginPath();c.arc(w/2,h/2,18,0,7);c.stroke();});
  for(const [du,off] of [[-170,-95],[-20,-95]]){const P=rail(((POSTU+du)%CIRC+CIRC)%CIRC),m=new T.Mesh(new T.PlaneGeometry(96,62),new T.MeshLambertMaterial({map:pitch}));m.rotation.x=-Math.PI/2;m.rotation.z=Math.atan2(P.tz,P.tx);m.position.set(P.x+P.nx*off,.05,P.z+P.nz*off);m.receiveShadow=true;g.add(m);}
}
/* the winning post: a big yellow horseshoe arch lettered in navy, the post inside it with its orange strip, a camera mast, flowers and hedges */
function hvPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group(),night=!!(RV.r&&RV.r.night);pAt(dg,P,0,-2.5,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const R=3.75,r=2.88,cy=2.35,a0=-Math.asin(cy/R),H=cy+R,yel='#ffd21a',navy='#1a2a6b',ym=new T.MeshStandardMaterial({color:yel,roughness:.4,emissive:night?'#3a2c00':'#2a2000'});
  const sh=new T.Shape(),Ro=[Math.cos(a0)*R,0],Li=[Math.cos(Math.PI-a0)*r,cy+Math.sin(Math.PI-a0)*r],Ri=[-Li[0],Li[1]];
  sh.moveTo(Ro[0],0);sh.absarc(0,cy,R,a0,Math.PI-a0,false);sh.lineTo(Li[0],0);sh.lineTo(Li[0],Li[1]);sh.absarc(0,cy,r,Math.PI-a0,a0,true);sh.lineTo(Ri[0],0);sh.lineTo(Ro[0],0);
  const ex=new T.ExtrudeGeometry(sh,{depth:.34,bevelEnabled:false,curveSegments:48});ex.translate(0,0,-.17);const body=new T.Mesh(ex,ym);body.castShadow=true;dg.add(body);
  const W=1024,Hc=Math.round(W*H/(2*R)),k=W/(2*R),X=x=>(x+R)*k,Y=y=>(H-y)*k;
  const tx=faceTex(W,Hc,(c)=>{c.fillStyle=yel;c.fillRect(0,0,W,Hc);
    const rm=(R+r)/2*k,fE='italic 700 56px Arial,"Helvetica Neue",sans-serif',fC='700 58px "PingFang HK","PingFang SC","Hiragino Sans","Noto Sans CJK TC","Noto Serif CJK TC","Microsoft JhengHei",sans-serif';
    arcText(c,'Happy Valley Racecourse',X(0),Y(cy),rm,202,133,fE,navy);arcText(c,'跑馬地馬場',X(0),Y(cy),rm,128,100,fC,navy);
    arcText(c,'香港',X(0),Y(cy),rm,80,67,fC,navy);arcText(c,'Hong Kong',X(0),Y(cy),rm,58,22,fE,navy);
    // the badge at the crown: a white horseshoe on navy, ringed in white
    const mx=X(0),my=Y(cy+rm/k);c.fillStyle='#ffffff';c.beginPath();c.arc(mx,my,52,0,7);c.fill();c.fillStyle=navy;c.beginPath();c.arc(mx,my,46,0,7);c.fill();
    c.strokeStyle='#ffffff';c.lineWidth=10;c.lineCap='round';c.beginPath();c.arc(mx,my+4,22,Math.PI*.82,Math.PI*2.18);c.stroke();
    c.fillStyle=navy;for(const a of [1.0,1.25,1.5,1.75,2.0])c.fillRect(mx+Math.cos(a*Math.PI)*22-1.5,my+4+Math.sin(a*Math.PI)*22-1.5,3,3);});
  const fg=new T.ShapeGeometry(sh,48),uv=fg.attributes.uv,pp=fg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pp.getX(i)+R)/(2*R),pp.getY(i)/H);
  const fm=new T.MeshStandardMaterial({map:tx,roughness:.45});fm.emissive=new T.Color('#ffffff');fm.emissiveMap=tx;fm.emissiveIntensity=night?.22:.16;
  twoFaced(dg,fg,fm,.175);
  // the post: a tall grey mast with the photo-finish camera, an orange strip lettered down its face, on a green base
  const mast=new T.Mesh(new T.CylinderGeometry(.16,.2,8.6,12),new T.MeshStandardMaterial({color:'#9aa1a8',metalness:.5,roughness:.35}));mast.position.set(0,4.3,-.05);mast.castShadow=true;dg.add(mast);
  for(const [y,w] of [[6.35,.62],[7.7,.5]]){const cam=new T.Mesh(new T.BoxGeometry(w,.3,.36),LM('#d8dbde'));cam.position.set(0,y,.12);dg.add(cam);const arm=new T.Mesh(new T.BoxGeometry(.9,.08,.08),LM('#7d848b'));arm.position.set(0,y-.2,0);dg.add(arm);}
  const frame=new T.Mesh(new T.BoxGeometry(.66,3.3,.34),new T.MeshStandardMaterial({color:'#2b3035',roughness:.5}));frame.position.y=3.05;frame.castShadow=true;dg.add(frame);
  const st=faceTex(128,640,(c,w,h)=>{c.fillStyle='#f0a21a';c.fillRect(0,0,w,h);c.strokeStyle='#c77d06';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#1b2430';c.textAlign='center';c.textBaseline='middle';
    c.font='700 78px "PingFang HK","PingFang SC","Hiragino Sans","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';['跑','馬','地'].forEach((ch,i)=>c.fillText(ch,w/2,h*(.25+i*.25)));});
  const sm=new T.MeshStandardMaterial({map:st,roughness:.4});if(night){sm.emissive=new T.Color('#ffffff');sm.emissiveMap=st;sm.emissiveIntensity=.3;}
  twoFaced(dg,new T.PlaneGeometry(.5,3.05),sm,.175);dg.children.slice(-2).forEach(m=>m.position.y=3.05);
  const base=new T.Mesh(new T.BoxGeometry(.95,1.4,.8),new T.MeshStandardMaterial({color:'#22503a',roughness:.6}));base.position.y=.7;base.castShadow=true;dg.add(base);
  const pan=new T.Mesh(new T.PlaneGeometry(.4,.3),new T.MeshBasicMaterial({color:'#d9e4ec'}));pan.position.set(0,.95,.41);dg.add(pan);
  // flowers under the arch and hedges along the rail either side
  flowerBed(g,P,-1.6,3,['#c62828','#ffb300','#e53935','#ff8f00'],150,23);flowerBed(g,P,-2.6,2.6,['#ffb300','#c62828'],110,29,false);
  const hm=LM('#2f6a2a');for(const sd of [-1,1]){const hd=new T.Mesh(new T.BoxGeometry(16,1.05,1.1),hm);pAt(hd,P,sd*12.6,-1.7,.52);faceAlong(hd,P);hd.castShadow=true;g.add(hd);}
  postOf(g,POSTS['Happy Valley']||CLASSIC_POST,TW+1.5,4.4,.85);
  return true;
}
VENUE3D['Happy Valley']={post:hvPost,world:hvWorld,front:TW+30,su:[-200,30]};
POSTS['Happy Valley']={pole:'#ffffff',disc:['#16244d','#ffffff','#16244d'],rim:'#c9a227'};
