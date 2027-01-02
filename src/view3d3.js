/* ================= Winning posts ================= */
// Flemington's follows the real one: about 28m of hand-forged black wrought iron with gold-leaf scrolls and roses,
// either side of a central post. The other major tracks each get a post of their own; any other track keeps the classic disc.
const POSTS={
  'Royal Randwick':{pole:'#ffffff',disc:['#1d3f8a','#ffffff','#c9a227'],rim:'#c9a227',top:'crown',base:'plinth'},
  'Rosehill Gardens':{pole:'#ffffff',disc:['#c2185b','#ffffff','#c2185b'],rim:'#ffffff',base:'roses',flower:'#d81b60'},
  'Canterbury Park':{pole:'#2b2f36',disc:['#0d47a1','#ffffff','#0d47a1'],rim:'#bfe6ff',glow:'#bfe6ff'},
  'Warwick Farm':{pole:'#7a5232',disc:['#111111','#ffffff','#111111'],rim:'#7a5232',base:'plinth'},
  'Caulfield':{frame:'h',pole:'#f4f4f4',disc:['#14532d','#ffffff','#14532d'],rim:'#111111'},
  'Moonee Valley':{pole:'#2b2f36',disc:['#f5c400','#111111','#f5c400'],rim:'#ffd84a',glow:'#ffd84a'},
  'Sandown':{frame:'lattice',pole:'#ffffff',disc:['#111111','#ffffff','#c8202f'],rim:'#ffffff'},
  'Eagle Farm':{pole:'#ffffff',disc:['#7b1e2b','#ffffff','#7b1e2b'],rim:'#c9a227',top:'ball',base:'plinth'},
  'Doomben':{pole:'#ffffff',disc:['#e0a100','#ffffff','#e0a100'],rim:'#ffffff',base:'roses',flower:'#ffd54a'},
  'Gold Coast':{pole:'#ffffff',disc:['#00897b','#ffffff','#00897b'],rim:'#ffffff'},
  'Morphettville':{frame:'h',pole:'#1a2a5a',disc:['#c8202f','#ffffff','#1a2a5a'],rim:'#ffffff'},
  'Ascot':{pole:'#ffffff',disc:['#111111','#c9a227','#111111'],rim:'#c9a227',top:'ball'},
  'Belmont Park':{frame:'h',pole:'#b8c2cc',disc:['#1565c0','#ffffff','#1565c0'],rim:'#ffffff'},
  'Hobart':{pole:'#ffffff',disc:['#2e7d32','#ffffff','#2e7d32'],rim:'#ffffff',base:'plinth'},
  'Launceston':{pole:'#ffffff',disc:['#1a237e','#ffffff','#c8202f'],rim:'#ffffff'},
  'Sha Tin':{pole:'#ffffff',disc:['#16244d','#ffffff','#16244d'],rim:'#c9a227'},
  'Ascot (UK)':{pole:'#ffffff',disc:['#1f5130','#ffffff','#c9a227'],rim:'#c9a227',top:'crown'}};
const CLASSIC_POST={pole:'#ffffff',disc:['#c8202f','#ffffff','#c8202f'],rim:'#ffffff'};
const pAt=(o,P,along,across,y)=>{o.position.set(P.x+P.tx*along+P.nx*across,y,P.z+P.tz*along+P.nz*across);return o;};
const faceAlong=(o,P)=>{o.rotation.y=Math.atan2(-P.tz,P.tx);return o;};
function discTex(c){return texCanvas(256,256,g=>{[[127,c[0]],[94,c[1]],[52,c[2]]].forEach(([r,f])=>{g.fillStyle=f;g.beginPath();g.arc(128,128,r,0,7);g.fill();});});}
function postDisc(T,P,along,across,y,rad,cols,rim,glow){
  const dg=new T.Group();pAt(dg,P,along,across,y);dg.rotation.y=Math.atan2(P.nx,P.nz);
  const side=new T.MeshStandardMaterial({color:rim,roughness:.4}),face=new T.MeshStandardMaterial({map:discTex(cols),roughness:.45});
  const d=new T.Mesh(new T.CylinderGeometry(rad,rad,.1,48),[side,face,face]);d.rotation.x=Math.PI/2;d.castShadow=true;dg.add(d);
  dg.add(new T.Mesh(new T.TorusGeometry(rad,.07,8,48),side));
  if(glow){const gl=new T.Mesh(new T.TorusGeometry(rad+.16,.06,8,48),new T.MeshBasicMaterial({color:glow}));dg.add(gl);}
  return dg;}
function postOf(g,S,across,h,rad){
  const T=THREE,P=rail(POSTU),M=new T.MeshStandardMaterial({color:S.pole,roughness:.4,metalness:S.pole==='#b8c2cc'?.5:.05});
  const pole=(along,ht,r0,r1)=>{const m=new T.Mesh(new T.CylinderGeometry(r0,r1,ht,12),M);pAt(m,P,along,across,ht/2);m.castShadow=true;g.add(m);};
  if(S.frame==='h'){const w=rad+.3,top=h+rad*1.9;pole(-w,top,.1,.13);pole(w,top,.1,.13);const bar=faceAlong(pAt(new T.Mesh(new T.BoxGeometry(2*w+.3,.18,.18),M),P,0,across,top),P);g.add(bar);}
  else if(S.frame==='lattice'){const top=h+.1;for(const a of [-.45,.45])for(const c of [-.45,.45]){const m=new T.Mesh(new T.BoxGeometry(.08,top,.08),M);pAt(m,P,a,across+c,top/2);g.add(m);}
    for(let y=.6;y<top;y+=1.1){for(const c of [-.45,.45]){const b=faceAlong(pAt(new T.Mesh(new T.BoxGeometry(1.15,.06,.06),M),P,0,across+c,y),P);b.rotation.z=(y*7%2?.62:-.62);g.add(b);}}}
  else pole(0,h,.11,.16);
  if(S.base==='plinth'){const m=faceAlong(pAt(new T.Mesh(new T.BoxGeometry(1.1,.6,1.1),M),P,0,across,.3),P);g.add(m);}
  else if(S.base==='roses'){const box=faceAlong(pAt(new T.Mesh(new T.BoxGeometry(2.6,.45,1.2),new T.MeshLambertMaterial({color:'#2d4a22'})),P,0,across,.22),P);g.add(box);
    const fl=new T.InstancedMesh(new T.SphereGeometry(.11,6,5),new T.MeshLambertMaterial({color:S.flower||'#c2185b'}),26),mx=new T.Matrix4(),rr=mulberry(7);
    for(let i=0;i<26;i++){const a=(rr()-.5)*2.3,c=(rr()-.5)*1;const v=pAt(new T.Object3D(),P,a,across+c,.5+rr()*.12).position;mx.makeTranslation(v.x,v.y,v.z);fl.setMatrixAt(i,mx);}g.add(fl);}
  else {const b=new T.Mesh(new T.BoxGeometry(.8,.3,.8),M);pAt(b,P,0,across,.15);g.add(b);}
  const dy=h+rad*.9;g.add(postDisc(T,P,0,across,dy,rad,S.disc,S.rim,S.glow));
  if(S.top==='crown'){const gold=new T.MeshStandardMaterial({color:'#c9a227',metalness:.8,roughness:.3}),cy=dy+rad+.22;
    const ring=new T.Mesh(new T.CylinderGeometry(.32,.36,.22,16,1,true),gold);pAt(ring,P,0,across,cy);g.add(ring);
    for(let i=0;i<5;i++){const a=i/5*Math.PI*2,c=new T.Mesh(new T.ConeGeometry(.07,.3,6),gold);pAt(c,P,Math.cos(a)*.3,across+Math.sin(a)*.3,cy+.24);g.add(c);}}
  else if(S.top==='ball'){const b=new T.Mesh(new T.SphereGeometry(.2,12,10),new T.MeshStandardMaterial({color:'#c9a227',metalness:.8,roughness:.3}));pAt(b,P,0,across,dy+rad+.25);g.add(b);}
}
/* Flemington: the post is a dark pillar with a silver cup on the inside rail; behind it, two tiers of yellow roses on red boxes,
   then the wrought-iron gates with the name in gold on the arch (a plain medallion where the club crest would be) */
function flemingtonPost(g){
  const T=THREE,P=rail(POSTU),iron=new T.MeshStandardMaterial({color:'#151515',metalness:.6,roughness:.45}),gold=new T.MeshStandardMaterial({color:'#c9a227',metalness:.85,roughness:.28});
  const add=(m,a,c,y)=>{pAt(m,P,a,c,y);faceAlong(m,P);g.add(m);return m;};
  // the winning post
  const pm=new T.MeshStandardMaterial({color:'#3b3f45',roughness:.5}),pil=add(new T.Mesh(new T.BoxGeometry(.46,3.6,.46),pm),0,-1.5,1.8);pil.castShadow=true;
  add(new T.Mesh(new T.BoxGeometry(.6,.1,.6),pm),0,-1.5,3.65);add(new T.Mesh(new T.BoxGeometry(.6,.25,.6),pm),0,-1.5,.12);
  const cupM=new T.MeshStandardMaterial({color:'#e3e7ec',metalness:.9,roughness:.18,envMap:trophyEnv(),envMapIntensity:1.15});
  const cup=tLathe([[0,0],[.17,0],[.16,.03],[.06,.08],[.042,.24],[.07,.28],[.19,.36],[.235,.52],[.245,.66],[.225,.66],[.21,.53],[.1,.39],[0,.36]],cupM,32);pAt(cup,P,0,-1.5,3.7);g.add(cup);
  // roses
  const half=16,red=new T.MeshLambertMaterial({color:'#b3202a'}),hedge=new T.MeshLambertMaterial({color:'#2d5a22'});
  const N=520,fl=new T.InstancedMesh(new T.SphereGeometry(.11,6,5),new T.MeshLambertMaterial({color:'#f2c62e'}),N),mx=new T.Matrix4(),rr=mulberry(11);let fi=0;
  for(const [c,h] of [[-2.7,.45],[-3.55,.95]]){add(new T.Mesh(new T.BoxGeometry(2*half,h,.8),red),0,c,h/2);add(new T.Mesh(new T.BoxGeometry(2*half,.5,.78),hedge),0,c,h+.25);
    for(let i=0;i<N/2;i++){const v=pAt(new T.Object3D(),P,(rr()-.5)*2*half,c+.42-rr()*.5,h+.35+rr()*.42).position;mx.makeTranslation(v.x,v.y,v.z);fl.setMatrixAt(fi++,mx);}}
  g.add(fl);
  // the iron run either side
  const off=-4.7;
  add(new T.Mesh(new T.BoxGeometry(2*half,.09,.09),iron),0,off,2.3);add(new T.Mesh(new T.BoxGeometry(2*half,.07,.07),iron),0,off,.42);add(new T.Mesh(new T.BoxGeometry(2*half,.05,.06),gold),0,off,2.42);
  for(let a=-half;a<=half+.01;a+=3.5){if(Math.abs(a)<7.6)continue;add(new T.Mesh(new T.BoxGeometry(.13,2.4,.13),iron),a,off,1.2);const f=new T.Mesh(new T.SphereGeometry(.1,10,8),gold);pAt(f,P,a,off,2.55);g.add(f);
    if(a+3.5<=half+.01&&Math.abs(a+1.75)>7.6){const mid=a+1.75;const arch=add(new T.Mesh(new T.TorusGeometry(1.75,.04,6,24,Math.PI),iron),mid,off,2.3);arch.scale.y=.42;
      add(new T.Mesh(new T.TorusGeometry(.34,.035,6,20),gold),mid-.55,off,1.35);add(new T.Mesh(new T.TorusGeometry(.34,.035,6,20),gold),mid+.55,off,1.35);
      for(const x of [-1.2,-.4,.4,1.2])add(new T.Mesh(new T.BoxGeometry(.035,1.85,.035),iron),mid+x,off,1.36);}}
  // the gates: openwork columns with finials, and the arch
  const latT=texCanvas(64,512,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#000';c.lineWidth=5;c.strokeRect(3,3,w-6,h-6);c.lineWidth=3;
    for(let y=0;y<h;y+=64){c.beginPath();c.moveTo(3,y);c.lineTo(w-3,y+64);c.moveTo(w-3,y);c.lineTo(3,y+64);c.stroke();c.beginPath();c.arc(w/2,y+32,12,0,7);c.stroke();}});
  const latM=new T.MeshStandardMaterial({map:latT,alphaTest:.5,side:T.DoubleSide,color:'#2a2a2a',metalness:.5,roughness:.5});
  for(const a of [-7.3,7.3]){add(new T.Mesh(new T.BoxGeometry(.75,7,.75),latM),a,off,3.5);add(new T.Mesh(new T.BoxGeometry(.95,.25,.95),iron),a,off,7.1);
    add(new T.Mesh(new T.BoxGeometry(.6,.8,.6),latM),a,off,7.6);const cn=new T.Mesh(new T.ConeGeometry(.32,1,4),iron);pAt(cn,P,a,off,8.5);g.add(cn);const b=new T.Mesh(new T.SphereGeometry(.12,10,8),gold);pAt(b,P,a,off,9.1);g.add(b);}
  const archT=texCanvas(1024,320,(c,w,h)=>{c.clearRect(0,0,w,h);const cx=w/2,base=h-6,R=w*.47,ry=h*.78,ell=(rx,ryy,lw,col)=>{c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.ellipse(cx,base,rx,ryy,0,Math.PI,0);c.stroke();};
    ell(R,ry,9,'#111');ell(R*.66,ry*.48,7,'#111');
    c.strokeStyle='#111';c.lineWidth=4;for(let k=0;k<26;k++){const t=Math.PI+(k+.5)/26*Math.PI,x=cx+Math.cos(t)*R*.9,y=base+Math.sin(t)*ry*.9;c.beginPath();c.arc(x,y,13,0,7);c.stroke();const x2=cx+Math.cos(t)*R*.6,y2=base+Math.sin(t)*ry*.4;c.beginPath();c.arc(x2,y2,9,0,7);c.stroke();}
    ell(R*.78,ry*.66,58,'#1a1a1a');ell(R*.78,ry*.66+29,4,'#c9a227');ell(R*.78,ry*.66-29,4,'#c9a227');
    c.fillStyle='#f0c85a';c.font='700 54px Georgia,"Times New Roman",serif';c.textAlign='center';c.textBaseline='middle';const txt='FLEMINGTON',span=Math.PI*.56;
    for(let i=0;i<txt.length;i++){const t=Math.PI+(Math.PI-span)/2+span*(i+.5)/txt.length,x=cx+Math.cos(t)*R*.78,y=base+Math.sin(t)*ry*.66;const tx=-Math.sin(t)*R*.78,ty=Math.cos(t)*ry*.66;c.save();c.translate(x,y);c.rotate(Math.atan2(ty,tx));c.fillText(txt[i],0,2);c.restore();}
    const my=base-ry*.86;c.fillStyle='#1a1a1a';c.beginPath();c.arc(cx,my,30,0,7);c.fill();c.strokeStyle='#c9a227';c.lineWidth=6;c.beginPath();c.arc(cx,my,26,0,7);c.stroke();c.beginPath();c.arc(cx,my,12,0,7);c.stroke();
    c.fillStyle='#111';c.beginPath();c.moveTo(cx-10,my-30);c.lineTo(cx,my-58);c.lineTo(cx+10,my-30);c.fill();});
  const am=new T.MeshStandardMaterial({map:archT,alphaTest:.5,side:T.FrontSide,metalness:.4,roughness:.5});
  for(const sd of [1,-1]){const pl=new T.Mesh(new T.PlaneGeometry(14.6,4.56),am),dg=new T.Group();pAt(dg,P,0,off+sd*.02,7.3);dg.rotation.y=Math.atan2(P.nx,P.nz)+(sd<0?Math.PI:0);dg.add(pl);g.add(dg);}
}
// the winning post stands on the inside rail, where the horses run past it and the photo finish sees it; a smaller marker matches it on the outside
function buildPosts(g){const V=VENUE3D[TNAME];if(V&&V.post&&venueTry(g,'Post',tg=>{V.post(tg);return true;}))return true;const S=POSTS[TNAME]||CLASSIC_POST;postOf(g,S,-1.9,6.8,1.3);postOf(g,S,TW+1.5,4.4,.85);return false;}
