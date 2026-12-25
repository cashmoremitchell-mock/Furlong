/* ================= The Royal Procession (Royal Ascot, before the race) ================= */
// Outriders in scarlet lead four open landaus down the straight, each drawn by four grey horses with postilions in scarlet and gold.
// The King rides in the first, wearing a crown and waving. Foot guards in scarlet and bearskins line the outside rail.
const ROYAL_LEN=26,ROYAL_SPEED=6.2;
function isRoyalAscot(r){return !!(r&&r.overseas&&r.st==='OS:UK'&&r.tr==='Ascot');}
function royalOn(r){return isRoyalAscot(r)&&UI.opts.royal!==false;}
function mergeParts(parts){ // [[geometry, matrix, colour]] into one geometry with vertex colours: one draw call
  const T=THREE,pos=[],nor=[],col=[],c=new T.Color();
  for(const [g0,mx,hex] of parts){const geo=(g0.index?g0.toNonIndexed():g0.clone());geo.applyMatrix4(mx);const p=geo.attributes.position,n=geo.attributes.normal;c.set(hex);
    for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i));col.push(c.r,c.g,c.b);}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));return g;}
const M4=(x,y,z,rx,ry,rz,sx,sy,sz)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0)),new THREE.Vector3(sx||1,sy||1,sz||1));
function guardGeo(){const T=THREE,B=(w,h,d)=>new T.BoxGeometry(w,h,d),red='#c8102e',skin='#e2b590';
  return mergeParts([[B(.13,.9,.15),M4(-.1,.45,0),'#111111'],[B(.13,.9,.15),M4(.1,.45,0),'#111111'],[B(.44,.62,.26),M4(0,1.21,0),red],[B(.45,.07,.27),M4(0,1.0,0),'#f4f4f4'],
    [B(.1,.6,.11),M4(-.27,1.13,0),red],[B(.1,.6,.11),M4(.27,1.13,0),red],[B(.07,.08,.07),M4(-.27,.79,0),skin],[B(.07,.08,.07),M4(.27,.79,0),skin],
    [new T.SphereGeometry(.12,10,8),M4(0,1.62,0),skin],[new T.CylinderGeometry(.15,.165,.5,12),M4(0,1.95,0),'#0d0d0d'],[B(.02,.6,.02),M4(.33,1.15,.05,0,0,-.08),'#c9ccd1']]);}
function wheelGeo(r){const T=THREE,parts=[[new T.TorusGeometry(r,.045,6,28),M4(0,0,0),'#141414'],[new T.TorusGeometry(r-.09,.012,4,28),M4(0,0,.03),'#8b1a1a'],[new T.CylinderGeometry(.1,.1,.2,12),M4(0,0,0,Math.PI/2),'#141414']];
  for(let i=0;i<12;i++)parts.push([new T.BoxGeometry(.03,r-.08,.03),M4(Math.cos(i/12*Math.PI*2)*(r-.08)/2,Math.sin(i/12*Math.PI*2)*(r-.08)/2,0,0,0,i/12*Math.PI*2-Math.PI/2),'#141414']);
  return mergeParts(parts);}
function landauGeo(){const T=THREE,B=(w,h,d)=>new T.BoxGeometry(w,h,d),body='#18261f',gold='#c9a227',cream='#e8dcc0',black='#111111';
  const hood=new T.CylinderGeometry(.55,.55,1.3,16,1,true,0,Math.PI);
  return mergeParts([[B(2.5,.6,1.3),M4(0,.98,0),body],[B(2.52,.05,1.32),M4(0,1.3,0),gold],[B(2.52,.05,1.32),M4(0,.7,0),gold],
    [B(.7,.25,1.16),M4(-.6,1.36,0),cream],[B(.12,.5,1.16),M4(-.98,1.5,0),cream],[B(.6,.25,1.16),M4(.6,1.36,0),cream],[B(.12,.38,1.16),M4(.95,1.45,0),cream],
    [hood,M4(-1.12,1.3,0,Math.PI/2,0,0),black],[B(.35,.12,1.1),M4(-1.55,.62,0),body],
    [B(.16,.24,.16),M4(1.2,1.5,.62),black],[B(.16,.24,.16),M4(1.2,1.5,-.62),black],[B(.18,.05,.18),M4(1.2,1.64,.62),gold],[B(.18,.05,.18),M4(1.2,1.64,-.62),gold],
    [B(.9,.08,1.4),M4(0,.55,0),black],[B(.12,.12,1.7),M4(-1.0,.78,0),black],[B(.12,.12,1.5),M4(1.0,.56,0),black],[B(.9,.1,.1),M4(1.6,.62,0),black],
    ...[-1.25,-.6,.6,1.25].map(z=>[B(7.2,.04,.04),M4(5.2,1.28,z),black])]);}
function seatFig(F){F.legs.forEach(l=>l.rotation.x=-1.45);return F;}
function crownOn(F){const T=THREE,g=new T.Group(),gold=new T.MeshStandardMaterial({color:'#e0b84a',metalness:.85,roughness:.25,emissive:'#2a1c02'});g.position.y=1.79;F.g.add(g);
  const band=new T.Mesh(new T.CylinderGeometry(.13,.135,.08,20,1,true),gold);band.material=gold.clone();band.material.side=T.DoubleSide;g.add(band);
  const cap=new T.Mesh(new T.SphereGeometry(.12,14,8,0,Math.PI*2,0,Math.PI/2),new T.MeshStandardMaterial({color:'#8e1b2a',roughness:.7}));cap.position.y=.01;g.add(cap);
  const erm=new T.Mesh(new T.TorusGeometry(.135,.025,6,20),new T.MeshStandardMaterial({color:'#f4f2ec'}));erm.rotation.x=Math.PI/2;erm.position.y=-.04;g.add(erm);
  for(let i=0;i<2;i++){const a=new T.Mesh(new T.TorusGeometry(.13,.014,6,16,Math.PI),gold);a.rotation.y=i*Math.PI/2;a.position.y=.03;g.add(a);}
  const orb=new T.Mesh(new T.SphereGeometry(.03,10,8),gold);orb.position.y=.19;g.add(orb);const cx=new T.Mesh(new T.BoxGeometry(.016,.07,.016),gold);cx.position.y=.24;g.add(cx);
  for(let i=0;i<8;i++){const j=new T.Mesh(new T.SphereGeometry(.012,6,4),new T.MeshStandardMaterial({color:i%2?'#1e5bd8':'#c8102e',emissive:'#200'}));j.position.set(Math.cos(i/8*Math.PI*2)*.135,0,Math.sin(i/8*Math.PI*2)*.135);g.add(j);}
  return g;}
function royalHorse(k,ridden){ // a grey carriage horse; the near-side ones carry a postilion in scarlet and gold
  const n=3,i=2000+k,seed=((4-(n*5+i))%8+8)%8,o=makeHorse({n,c1:'#c8102e',c2:'#d4af37',pat:'plain',seed},i);
  o.g.traverse(m=>{if(!m.isMesh)return;if(m.geometry===HG.cloth)m.visible=false;if(m.material&&m.material.map===HG.dappleTex){m.material=m.material.clone();m.material.color.set('#eceae4');}});
  o.tag.visible=false;if(!ridden){o.g.children[1].visible=false;o.g.children.forEach(c=>{if(c.isMesh&&c.geometry===HG.rein)c.visible=false;});}
  return o;}
function buildRoyal(){
  if(R3.roy&&R3.roy.g.parent)R3.roy.g.parent.remove(R3.roy.g);R3.roy=null;
  const T=THREE,g=new T.Group(),items=[],A=TW*.6,sd=sideSign(rail(POSTU));g.visible=false;R3.dyn.add(g);   // sd: which local side faces the stands
  const lg=landauGeo(),cm=new T.MeshStandardMaterial({vertexColors:true,roughness:.45}),wR=wheelGeo(.78),wF=wheelGeo(.56);let hk=0;
  // two outriders up front
  for(const z of [-1.3,1.3]){const h=royalHorse(hk++,true);g.add(h.g);items.push({o:h.g,off:0,z,horse:h});}
  const guests=[[{suit:'#16181f',tails:true,topHat:'#111111',check:true,hair:'#5a4030'},{suit:'#2a6fdb',dress:true,hat:'#f2f2f2',hair:'#6d4c2f'}],
    [{suit:'#c2185b',dress:true,hat:'#c2185b',hair:'#3a2a1e'},{suit:'#1c2233',tails:true,topHat:'#111111',check:true,hair:'#bfbfbf'}],
    [{suit:'#1c2233',tails:true,topHat:'#111111',check:true,hair:'#3a2a1e'},{suit:'#2e7d32',dress:true,hat:'#f8bbd0',hair:'#a0703a'}]];
  for(let c=0;c<4;c++){const o0=12+c*22;
    for(const [dx,lead] of [[0,true],[3.3,false]])for(const z of [-.9,.9]){const h=royalHorse(hk++,z>0);g.add(h.g);items.push({o:h.g,off:o0+dx,z,horse:h});}
    const car=new T.Group();car.add(new T.Mesh(lg,cm));const wheels=[];
    for(const [x,r,geo] of [[-1,.78,wR],[1,.56,wF]])for(const z of [-.82,.82]){const w=new T.Mesh(geo,cm);w.position.set(x,r,z);car.add(w);wheels.push({w,r});}
    for(const z of [-.32,.32]){const f=personFig({suit:'#c8102e',pants:'#f4f4f4',tie:'#d4af37',topHat:'#111111',hair:'#5a4030'});f.g.scale.setScalar(.92);f.g.position.set(-1.62,.62,z);f.g.rotation.y=Math.PI/2;car.add(f.g);}   // footmen standing at the back
    const pax=[];
    if(c===0){const K=seatFig(kingFig());
      K.g.position.set(-.6,.45,.3*sd);K.g.rotation.y=Math.PI/2;car.add(K.g);pax.push({F:K,king:true});
      const C=seatFig(personFig({suit:'#16181f',tails:true,topHat:'#111111',check:true,hair:'#5a4030'}));C.g.position.set(-.6,.45,-.3*sd);C.g.rotation.y=Math.PI/2;car.add(C.g);pax.push({F:C});}
    else for(let s=0;s<2;s++){const F=seatFig(personFig(guests[c-1][s]));F.g.position.set(-.6,.45,s?-.3:.3);F.g.rotation.y=Math.PI/2;car.add(F.g);pax.push({F,ph:c*1.7+s});}
    car.traverse(m=>{if(m.isMesh)m.castShadow=true;});g.add(car);items.push({o:car,off:o0+3.3+4.1,z:0,car:true,wheels,pax});}
  // foot guards along the outside rail, facing the course
  const gg=guardGeo(),N=26,gm=new T.InstancedMesh(gg,new T.MeshLambertMaterial({vertexColors:true}),N),mx=new T.Matrix4(),q=new T.Quaternion(),up=new T.Vector3(0,1,0);
  for(let i=0;i<N;i++){const P=rail(POSTU-215+i*7.5);q.setFromAxisAngle(up,Math.atan2(-P.nx,-P.nz));mx.compose(new T.Vector3(P.x+P.nx*(TW+2.4),0,P.z+P.nz*(TW+2.4)),q,new T.Vector3(1,1,1));gm.setMatrixAt(i,mx);}
  g.add(gm);
  R3.roy={g,items,A,rid:RV.r.id,kingCar:items.find(x=>x.car)};
}
function royalHeadU(pt){return POSTU-170+ROYAL_SPEED*pt;}
function royalTick(dt,pt){
  if(!R3.roy||R3.roy.rid!==RV.r.id)buildRoyal();const R=R3.roy;if(!R)return null;R.g.visible=true;
  const head=royalHeadU(pt);
  for(const it of R.items){const u=head-it.off,P=rail(u);it.o.position.set(P.x+P.nx*(R.A+it.z),0,P.z+P.nz*(R.A+it.z));it.o.rotation.y=Math.atan2(-P.tz,P.tx);
    if(it.horse)it.horse.anim((u-POSTU)/6.4*Math.PI*2*.55+it.off,true);
    if(it.car){for(const W of it.wheels)W.w.rotation.z=-(u-POSTU)/W.r;
      for(const p of it.pax){const a=p.F.arms;if(p.king){a[1].rotation.set(-2.55+.12*Math.sin(pt*5),0,-.35*Math.sin(pt*5));a[0].rotation.set(-.4,0,0);}   // the King waves to the crowd
        else{const w=Math.sin(pt*1.3+p.ph)>.55;a[1].rotation.set(w?-2.4:-.35,0,w?-.3*Math.sin(pt*6):0);}}}}
  return R.g;}
function royalCam(pt){ // a wide shot down the straight, alongside the King's carriage, close on the King, then from ahead
  const T=THREE,R=R3.roy,A=R.A,kingU=royalHeadU(pt)-R.kingCar.off,at=(u,o,y)=>{const P=rail(u);return new T.Vector3(P.x+P.nx*o,y,P.z+P.nz*o);};
  if(pt<6)return {want:at(POSTU-40,TW+26,12),look:at(royalHeadU(pt)-30,A,1.5),fov:28};
  if(pt<13)return {want:at(kingU+6,A+9,3.5),look:at(kingU,A,1.8),fov:42};
  if(pt<19)return {want:at(kingU+1.2,A+5.6,3.6),look:at(kingU-.6,A+.3,2.0),fov:30};
  return {want:at(POSTU-8,A-3.5,1.9),look:at(kingU,A,1.9),fov:24};}
function royalCard(g,fs){
  const u=Math.min(W3,H3)/720,pt=fs.pt,a=clamp((pt-.3)/.6)*clamp((6-pt)/.6);if(a<=0)return;
  const cw=Math.min(W3-40*u,620*u),ch=108*u,x=(W3-cw)/2,y=H3-ch-34*u;
  g.globalAlpha=a;g.fillStyle='rgba(12,20,40,.9)';rr(g,x,y,cw,ch,12*u);g.fill();g.fillStyle='#c9a227';g.fillRect(x,y,cw,5*u);
  g.textAlign='center';g.fillStyle='#e6c25a';g.font=font(700,36*u);g.fillText('THE ROYAL PROCESSION',W3/2,y+50*u,cw-40*u);
  g.fillStyle='#d9e0ea';g.font=font(500,19*u);g.fillText(`Royal Ascot · before the ${RV.r.nm}`,W3/2,y+84*u,cw-40*u);g.textAlign='left';g.globalAlpha=1;}
function royalEnd(){if(!RV||RV.phase!=='royal')return;RV.phase=RV.after||'live';RV.pt=0;RV.snap=true;if(R3.roy)R3.roy.g.visible=false;if(RV.phase==='live')bell();raceCtrls();}
function kingFig(){const F=personFig({suit:'#8e1b2a',pants:'#1c2233',tie:'#d4af37',hair:'#bdbdbd'});crownOn(F);   // the King: crown, ermine collar, crimson
  const ermine=new THREE.Mesh(new THREE.BoxGeometry(.5,.12,.3),new THREE.MeshStandardMaterial({color:'#f4f2ec'}));ermine.position.y=1.45;F.g.add(ermine);
  const dots=new THREE.Mesh(new THREE.BoxGeometry(.52,.02,.31),new THREE.MeshStandardMaterial({color:'#111111'}));dots.position.y=1.4;F.g.add(dots);return F;}
