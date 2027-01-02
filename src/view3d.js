/* ================= 3D RACE VIEW — the race predictor's track, horses and broadcast graphics ================= */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SILK_SHAPES={"plain":[],"stripes":[["r",10,0,8,64],["r",28,0,8,64],["r",46,0,8,64]],"hoops":[["r",0,16,64,8],["r",0,32,64,8],["r",0,48,64,8]],"hoop":[["r",0,27,64,11]],"quarters":[["r",32,0,32,32],["r",0,32,32,32]],"halves":[["r",32,0,32,64]],"sash":[["p",[8,4,20,4,58,60,46,60]]],"cross":[["p",[8,4,19,4,58,58,47,58]],["p",[45,4,56,4,17,58,6,58]]],"chevrons":[["p",[0,12,32,30,64,12,64,21,32,39,0,21]],["p",[0,32,32,50,64,32,64,41,32,59,0,41]]],"diamond":[["p",[32,19,47,34,32,49,17,34]]],"diamonds":[["p",[14,14,20,20,14,26,8,20]],["p",[32,14,38,20,32,26,26,20]],["p",[50,14,56,20,50,26,44,20]],["p",[14,30,20,36,14,42,8,36]],["p",[32,30,38,36,32,42,26,36]],["p",[50,30,56,36,50,42,44,36]],["p",[14,46,20,52,14,58,8,52]],["p",[32,46,38,52,32,58,26,52]],["p",[50,46,56,52,50,58,44,52]]],"spots":[["c",14,18,4.5],["c",32,18,4.5],["c",50,18,4.5],["c",23,31,4.5],["c",41,31,4.5],["c",14,44,4.5],["c",32,44,4.5],["c",50,44,4.5],["c",23,57,4.5],["c",41,57,4.5]],"stars":[["p",[20.0,15.0,21.9,19.5,26.7,19.8,23.0,23.0,24.1,27.7,20.0,25.1,15.9,27.7,17.0,23.0,13.3,19.8,18.1,19.5]],["p",[44.0,15.0,45.9,19.5,50.7,19.8,47.0,23.0,48.1,27.7,44.0,25.1,39.9,27.7,41.0,23.0,37.3,19.8,42.1,19.5]],["p",[32.0,29.0,33.9,33.5,38.7,33.8,35.0,37.0,36.1,41.7,32.0,39.1,27.9,41.7,29.0,37.0,25.3,33.8,30.1,33.5]],["p",[20.0,43.0,21.9,47.5,26.7,47.8,23.0,51.0,24.1,55.7,20.0,53.1,15.9,55.7,17.0,51.0,13.3,47.8,18.1,47.5]],["p",[44.0,43.0,45.9,47.5,50.7,47.8,47.0,51.0,48.1,55.7,44.0,53.1,39.9,55.7,41.0,51.0,37.3,47.8,42.1,47.5]]],"checks":[["r",8,0,8,8],["r",24,0,8,8],["r",40,0,8,8],["r",56,0,8,8],["r",0,8,8,8],["r",16,8,8,8],["r",32,8,8,8],["r",48,8,8,8],["r",8,16,8,8],["r",24,16,8,8],["r",40,16,8,8],["r",56,16,8,8],["r",0,24,8,8],["r",16,24,8,8],["r",32,24,8,8],["r",48,24,8,8],["r",8,32,8,8],["r",24,32,8,8],["r",40,32,8,8],["r",56,32,8,8],["r",0,40,8,8],["r",16,40,8,8],["r",32,40,8,8],["r",48,40,8,8],["r",8,48,8,8],["r",24,48,8,8],["r",40,48,8,8],["r",56,48,8,8],["r",0,56,8,8],["r",16,56,8,8],["r",32,56,8,8],["r",48,56,8,8]],"braces":[["r",19,0,6,64],["r",39,0,6,64]],"triangle":[["p",[10,6,54,6,32,40]]],"disc":[["c",32,34,13]],"seams":[["r",23,0,3,64],["r",38,0,3,64],["r",0,30,64,3]]};
function silkShapes(g,x,y,w,h,pat){const k=w/64,q=h/64;for(const S of SILK_SHAPES[pat]||[]){g.beginPath();
  if(S[0]==='r')g.rect(x+S[1]*k,y+S[2]*q,S[3]*k,S[4]*q);else if(S[0]==='c')g.ellipse(x+S[1]*k,y+S[2]*q,S[3]*k,S[3]*q,0,0,7);else{const P=S[1];g.moveTo(x+P[0]*k,y+P[1]*q);for(let i=2;i<P.length;i+=2)g.lineTo(x+P[i]*k,y+P[i+1]*q);g.closePath();}g.fill();}}
function sleeveTex(r){return texCanvas(16,16,(c)=>{c.fillStyle=r.sl||r.c1;c.fillRect(0,0,16,16);c.fillStyle=r.sl2||r.c2;   // stripes run down the sleeve; checks are a grid
  if(r.slp==='twotone'){}
  else if(r.slp==='armlets'){c.fillRect(4,0,2.5,16);c.fillStyle=r.sl3||'#ffffff';c.fillRect(6.5,0,2.5,16);c.fillStyle=r.sl2||r.c2;c.fillRect(9,0,2.5,16);}   // three bands round the forearm
  else if(r.slp==='seam'){c.fillRect(0,6,16,3);}   // one stripe the length of the sleeve
  else if(r.slp==='stars'){for(const [cx,cy] of [[4,4],[12,12]]){c.beginPath();for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,q=i%2?1.3:3;c.lineTo(cx+q*Math.cos(a),cy+q*Math.sin(a));}c.closePath();c.fill();}}   // stars on the sleeve
  else if(r.slp==='hoops'){for(let x=0;x<16;x+=8)c.fillRect(x,0,4,16);}   // bands round the sleeve (x runs along the arm)   // plain upper arm; the forearm gets its own colour
  else if(r.slp==='checks'){for(let y=0;y<4;y++)for(let x=0;x<4;x++)if((x+y)%2)c.fillRect(x*4,y*4,4,4);}
  else if(r.slp==='diamonds'){for(let j=0;j<2;j++)for(let i=0;i<5;i++){const x=4+j*8,y=i*4;c.beginPath();c.moveTo(x-4,y);c.lineTo(x,y-2);c.lineTo(x+4,y);c.lineTo(x,y+2);c.closePath();c.fill();}}   // harlequin diamonds, long way down the arm
  else if(r.slp==='chevrons'){for(const x0 of [6,11])for(let y=0;y<16;y++)c.fillRect(x0+Math.abs(y-7.5)*.3,y,2,1);}   // two chevrons round the sleeve
  else for(let y=0;y<4;y++)c.fillRect(0,y*4,16,2);});}   // stripes run down the sleeve (x is along the arm)
function drawSilks(g,x,y,w,h,r){g.fillStyle=r.c1;g.fillRect(x,y,w,h);g.fillStyle=r.c2;silkShapes(g,x,y,w,h,r.pat);}
// the same shapes as SVG, for shirt icons and chips
function silkSvgShapes(pat,col){return (SILK_SHAPES[pat]||[]).map(S=>S[0]==='r'?`<rect x="${S[1]}" y="${S[2]}" width="${S[3]}" height="${S[4]}" fill="${col}"/>`:S[0]==='c'?`<circle cx="${S[1]}" cy="${S[2]}" r="${S[3]}" fill="${col}"/>`:`<polygon points="${S[1].join(' ')}" fill="${col}"/>`).join('');}
const CHIPC={};
function chipCss(r){const a=esc(r.c1),b=esc(r.c2);if(!r.pat||r.pat==='plain'||!SILK_SHAPES[r.pat])return a;const key=a+b+r.pat;
  if(!CHIPC[key])CHIPC[key]='url(data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" preserveAspectRatio="none"><rect width="64" height="64" fill="${a}"/>${silkSvgShapes(r.pat,b)}</svg>`).replace(/'/g,'%27').replace(/\(/g,'%28').replace(/\)/g,'%29')+') center/100% 100% no-repeat,'+a;
  return CHIPC[key];}
const chip=(s,n)=>`<span class="chip" style="background:${chipCss(s)}">${n==null?'':esc(n)}</span>`;

let R3=null,horses3=[],RV=null;
function rail(u){const p=railRaw(u);if(RV&&RV.dir==='clockwise'){p.x=-p.x;p.tx=-p.tx;p.nx=-p.nx;}return p;}
function railR(u){const p=railRun(u);if(RV&&RV.dir==='clockwise'){p.x=-p.x;p.tx=-p.tx;p.nx=-p.nx;}return p;}   // for runners: follows a starting chute
function placeR(obj,u,off,y){const P=railR(u);obj.position.set(P.x+P.nx*off,y||0,P.z+P.nz*off);return P;}
const uOfD=d=>POSTU-RV.D+d;
/* Canvas textures remember how to draw themselves. iPhones can wipe off-screen canvases while the app is in the
   background, and a wiped canvas uploads as black (all horses turned black, since they share one coat pattern).
   So each one is redrawn when the game comes back to the front and whenever the 3D view recovers. */
const CTEX=new Set();
function texCanvas(w,h,fn){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const ctx=cv.getContext('2d');fn(ctx,w,h);const t=new THREE.CanvasTexture(cv);t.anisotropy=4;
  t.userData.redraw=()=>{try{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,w,h);fn(ctx,w,h);t.needsUpdate=true;}catch(e){}};
  const ref=typeof WeakRef==='function'?new WeakRef(t):{deref:()=>t};CTEX.add(ref);t.addEventListener('dispose',()=>CTEX.delete(ref));return t;}
function redrawTextures(){for(const r of CTEX){const t=r.deref();if(!t){CTEX.delete(r);continue;}t.userData.redraw();}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)redrawTextures();});
window.addEventListener('pageshow',e=>{if(e.persisted)redrawTextures();});
function label(text,bg,fg,sx){const t=texCanvas(256,96,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font='700 64px "Saira Condensed",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,w/2,h/2+3);});const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t}));s.scale.set(sx||3,(sx||3)*96/256,1);return s;}
function loadScript(src){return new Promise(res=>{const s=document.createElement('script');s.src=src;s.onload=()=>res(true);s.onerror=()=>res(false);document.head.appendChild(s);});}
async function loadThree(){for(const u of ['three.min.js','https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js','https://unpkg.com/three@0.149.0/build/three.min.js']){if(window.THREE)return;await loadScript(u);}}
function init3D(){
  if(R3)return true;
  if(!window.THREE)return 'lib';
  const T=THREE;let renderer=null;
  for(const o of [{antialias:true,preserveDrawingBuffer:true},{preserveDrawingBuffer:true},{}]){try{renderer=new T.WebGLRenderer(o);break;}catch(e){}}
  if(!renderer)return 'webgl';
  renderer.domElement.addEventListener('webglcontextlost',e=>e.preventDefault());   // let the browser give the 3D view back
  renderer.domElement.addEventListener('webglcontextrestored',()=>redrawTextures());
  renderer.setPixelRatio(1);
  const scene=new T.Scene();scene.background=new T.Color('#a8c9e0');scene.fog=new T.Fog('#c4d7e3',320,1700);
  const cam=new T.PerspectiveCamera(30,16/9,.5,5000);
  const hemi=new T.HemisphereLight('#e6f1ff','#3d5a2b',.72);scene.add(hemi);
  const sun=new T.DirectionalLight('#fff3d6',1.05);sun.position.set(260,480,180);scene.add(sun);scene.add(sun.target);
  const small=Math.min(screen.width,screen.height)<700;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;sun.castShadow=true;sun.shadow.mapSize.set(small?1024:2048,small?1024:2048);Object.assign(sun.shadow.camera,{left:-50,right:50,top:50,bottom:-50,near:1,far:900});sun.shadow.bias=-.0006;
  const ground=new T.Mesh(new T.PlaneGeometry(6000,6000),new T.MeshLambertMaterial({color:'#2f5626'}));ground.rotation.x=-Math.PI/2;ground.position.y=-.05;ground.receiveShadow=true;scene.add(ground);
  const world=new T.Group();scene.add(world);
  const dyn=new T.Group();scene.add(dyn);
  const hg=new T.Group();scene.add(hg);
  R3={renderer,scene,cam,dyn,hg,world,sun,hemi,camPos:new T.Vector3(),camLook:new T.Vector3(),worldKey:null};
  return true;
}
/* a course's own post, stand or scenery is built apart and only added if it builds: a fault in one never stops the race
   opening (it falls back to the plain post and stand) */
function venueTry(g,what,f){const tg=new THREE.Group();try{const r=f(tg);g.add(tg);return r;}catch(e){console.error(`${what} for ${TNAME} failed`,e);clearGroup(tg);return false;}}
function wetness(){const g=RV&&RV.r&&RV.r.going;return g==='Heavy'?2:g==='Soft'?1:0;}
function buildWorld(){ // turf, rails, trees and weather for this venue, direction and going
  const T=THREE,g=R3.world;clearGroup(g);const wet=wetness();R3.worldKey=worldKey();
  const GAP=!STRAIGHT&&TGAP;   // an open course (Epsom): only its real running line is drawn, from behind the start to the end of the pull-up
  const U0=STRAIGHT?POSTU-1500:GAP?TGAP[1]:0,U1=STRAIGHT?POSTU+260:GAP?TGAP[0]+CIRC:CIRC,span=U1-U0;
  const sky=['#a8c9e0','#9eb0bd','#8b979f'][wet],fogc=['#c4d7e3','#b2bec6','#9da7ad'][wet];
  const night=!!(RV.r&&RV.r.night);
  R3.scene.background=new T.Color(night?'#0a1530':sky);R3.scene.fog=new T.Fog(night?'#0a1530':fogc,night?240:wet?220:320,night?1250:wet===2?1100:1700);
  R3.sun.intensity=night?.62:[1.05,.72,.55][wet];R3.sun.color.set(night?'#e4ecff':'#fff3d6');if(R3.hemi){R3.hemi.intensity=night?.5:.72;R3.hemi.color.set(night?'#b9c8ff':'#e6f1ff');}
  const sc=[['#3f7a2d','#37702a'],['#356a26','#2f6122'],['#2b5a20','#264f1c']][wet];
  let stripe=texCanvas(4,1,(c)=>{c.fillStyle=sc[0];c.fillRect(0,0,2,1);c.fillStyle=sc[1];c.fillRect(2,0,2,1);});
  stripe.wrapS=stripe.wrapT=T.RepeatWrapping;stripe.magFilter=T.NearestFilter;
  if(RV.r&&RV.r.dirt)stripe=dirtTex(wet);   // a dirt track
  const N=STRAIGHT?160:520,pos=[],uv=[],ix=[];
  for(let i=0;i<=N;i++){const u=U0+i/N*span,P=rail(u);for(const o of [-.6,TW]){pos.push(P.x+P.nx*o,.02,P.z+P.nz*o);}uv.push(u/18,0,u/18,1);}
  for(let i=0;i<N;i++){const a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3);}
  const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(pos,3));rg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));rg.setIndex(ix);rg.computeVertexNormals();
  {const tm=new T.Mesh(rg,new T.MeshLambertMaterial({map:stripe,side:T.DoubleSide}));tm.receiveShadow=true;g.add(tm);}
  const white=new T.MeshLambertMaterial({color:'#ffffff'});
  const chv=!STRAIGHT&&CH0;   // a course with a starting chute: the outside rail stops where the chute comes in
  for(const o of [-.7,TW+.2]){
    const gap=chv&&o>0?CH0.gap:0,open=STRAIGHT||gap>0||!!GAP,a0=gap?CH0.uJ:U0,sp=gap?CIRC-gap:span;
    const n=STRAIGHT?80:240,pts=[];for(let i=0;i<n;i++){const P=rail(a0+i/(open?n-1:n)*sp);pts.push(new T.Vector3(P.x+P.nx*o,1.05,P.z+P.nz*o));}
    g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,!open),STRAIGHT?200:720,.08,5,!open),white));
    const cnt=Math.floor(sp/7),im=new T.InstancedMesh(new T.BoxGeometry(.1,1.05,.1),white,cnt),m=new T.Matrix4();
    for(let i=0;i<cnt;i++){const P=rail(a0+i*7);m.makeTranslation(P.x+P.nx*o,.52,P.z+P.nz*o);im.setMatrixAt(i,m);}
    g.add(im);
  }
  if(chv){const P=rail(CH0.uJ),L=CH0.len+40,at=(s,o)=>new T.Vector3(P.x-P.tx*s+P.nx*o,0,P.z-P.tz*s+P.nz*o);   // the chute: the same surface, rails both sides, closed at the end
    const cp=[],cu=[],ci=[],M=30;for(let i=0;i<=M;i++){const s=i/M*L;for(const o of [-.6,TW]){const q=at(s,o);cp.push(q.x,.08,q.z);}cu.push(-s/18,0,-s/18,1);}
    for(let i=0;i<M;i++){const a=i*2;ci.push(a,a+2,a+1,a+1,a+2,a+3);}
    const cg=new T.BufferGeometry();cg.setAttribute('position',new T.Float32BufferAttribute(cp,3));cg.setAttribute('uv',new T.Float32BufferAttribute(cu,2));cg.setIndex(ci);cg.computeVertexNormals();
    const cm=new T.Mesh(cg,new T.MeshLambertMaterial({map:stripe,side:T.DoubleSide}));cm.receiveShadow=true;g.add(cm);
    const line=(A,B)=>{A.y=B.y=1.05;g.add(new T.Mesh(new T.TubeGeometry(new T.LineCurve3(A,B),8,.08,5,false),white));const n=Math.max(1,Math.floor(A.distanceTo(B)/7)),im=new T.InstancedMesh(new T.BoxGeometry(.1,1.05,.1),white,n+1),mm=new T.Matrix4();
      for(let i=0;i<=n;i++){const q=A.clone().lerp(B,i/n);mm.makeTranslation(q.x,.52,q.z);im.setMatrixAt(i,mm);}g.add(im);};
    line(at(0,TW+.2),at(L,TW+.2));line(at(CH0.gap+6,-.7),at(L,-.7));line(at(L,-.7),at(L,TW+.2));}
  if(GAP)for(const u of [U0,U1]){const P=rail(u),A=new T.Vector3(P.x-P.nx*.7,1.05,P.z-P.nz*.7),B=new T.Vector3(P.x+P.nx*(TW+.2),1.05,P.z+P.nz*(TW+.2));   // rail across each end
    g.add(new T.Mesh(new T.TubeGeometry(new T.LineCurve3(A,B),8,.08,5,false),white));const n=Math.floor(A.distanceTo(B)/7),im=new T.InstancedMesh(new T.BoxGeometry(.1,1.05,.1),white,n+1),mm=new T.Matrix4();
    for(let i=0;i<=n;i++){const q=A.clone().lerp(B,i/n);mm.makeTranslation(q.x,.52,q.z);im.setMatrixAt(i,mm);}g.add(im);}
  {const V=VENUE3D[TNAME];if(V&&V.world)venueTry(g,'Scenery',tg=>V.world(tg,U0,span));}
  const OPENIN=()=>!!(VENUE3D[TNAME]&&VENUE3D[TNAME].openInfield);   // venues whose infield is a lake or open ground: no pines in it
  const rr=mulberry(42),tc=VENUE3D[TNAME]&&VENUE3D[TNAME].noPines?0:160,trees=new T.InstancedMesh(new T.ConeGeometry(5,13,7),new T.MeshLambertMaterial({color:wet?'#1f3d1a':'#24451d'}),tc),m=new T.Matrix4();
  const ring=[];for(let u=U0;u<U1;u+=15){const P=rail(u);ring.push([P.x+P.nx*TW/2,P.z+P.nz*TW/2]);}
  const clear=(x,z)=>ring.every(([a,b])=>(a-x)*(a-x)+(b-z)*(b-z)>(TW/2+22)**2); // keep trees off the far side of tight infields
  for(let i=0;i<tc;i++){const P=rail(U0+rr()*span);let off=i%4===0?-(110+rr()*50):TW+110+rr()*260;if(off<0&&(OPENIN()||!clear(P.x+P.nx*off,P.z+P.nz*off)))off=TW+110+rr()*260;const s=.7+rr()*.8;m.makeScale(s,s,s);m.setPosition(P.x+P.nx*off,6.5*s,P.z+P.nz*off);trees.setMatrixAt(i,m);}
  if(tc)g.add(trees);
  if(night){ // floodlight towers around the outside of the course
    const poleM=new T.MeshLambertMaterial({color:'#6b7480'}),lampM=new T.MeshBasicMaterial({color:'#fff7dc'}),haloM=new T.MeshBasicMaterial({color:'#fff3c4',transparent:true,opacity:.18,depthWrite:false});
    const su=(typeof VENUE3D!=='undefined'&&VENUE3D[TNAME]||{}).su;   // not in front of a stand built for the track: it carries its own lights
    for(let u=U0;u<U1;u+=STRAIGHT?160:150){if(su){const du=((u-POSTU)%CIRC+CIRC*1.5)%CIRC-CIRC/2;if(du>su[0]-15&&du<su[1]+15)continue;}const P=rail(u),x=P.x+P.nx*(TW+16),z=P.z+P.nz*(TW+16);
      const pole=new T.Mesh(new T.CylinderGeometry(.35,.5,34,8),poleM);pole.position.set(x,17,z);g.add(pole);
      const lamp=new T.Mesh(new T.BoxGeometry(5,2.4,1),lampM);lamp.position.set(x,34.5,z);lamp.rotation.y=Math.atan2(P.nx,P.nz);g.add(lamp);
      const halo=new T.Mesh(new T.SphereGeometry(5,12,8),haloM);halo.position.set(x,34.5,z);g.add(halo);}
  }
  // rain
  R3.rain=null;const raining=wet===2||(wet===1&&(hash(RV.r.id||'x')%2===0));
  if(raining){const M=wet===2?2200:900,rp=new Float32Array(M*6),sp=[];
    for(let i=0;i<M;i++){const x=(rr()-.5)*80,y=rr()*34,z=(rr()-.5)*80,l=wet===2?1.1:.7;rp.set([x,y,z,x+.08,y-l,z],i*6);sp.push(18+rr()*10);}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(rp,3));
    const rain=new T.LineSegments(geo,new T.LineBasicMaterial({color:'#d7e1e6',transparent:true,opacity:wet===2?.55:.4}));rain.frustumCulled=false;g.add(rain);R3.rain={mesh:rain,sp,M};}
  // kick-back: turf divots, or mud when it's wet
  const KN=24*8,kb=new T.InstancedMesh(new T.BoxGeometry(.13,.09,.13),new T.MeshLambertMaterial({color:wet?'#3b2a1a':'#4e6b33'}),KN);kb.frustumCulled=false;
  const hide=new T.Matrix4().makeScale(0,0,0);for(let i=0;i<KN;i++)kb.setMatrixAt(i,hide);g.add(kb);
  R3.kick={mesh:kb,parts:Array.from({length:KN},()=>({life:0,p:new T.Vector3(),v:new T.Vector3()})),next:0,rate:[2.5,6,10][wet]};
}
const worldKey=()=>`${TKEY}|${RV.r&&RV.r.dirt?'d':''}|${RV.dir}|${wetness()}|${RV.r&&RV.r.night?'n':''}|${RV.r&&RV.r.id&&wetness()===1?hash(RV.r.id)%2:0}`;
function weatherTick(pos,dt,moving){
  const T=THREE;
  if(R3.rain){const a=R3.rain.mesh.geometry.attributes.position,arr=a.array,c=R3.cam.position;R3.rain.mesh.position.set(c.x,0,c.z);
    for(let i=0;i<R3.rain.M;i++){const k=i*6,dy=R3.rain.sp[i]*dt;arr[k+1]-=dy;arr[k+4]-=dy;if(arr[k+4]<0){arr[k+1]+=34;arr[k+4]+=34;}}a.needsUpdate=true;}
  const K=R3.kick;if(!K)return;const m=new T.Matrix4(),q=new T.Quaternion(),sc=new T.Vector3(1,1,1);
  if(moving&&dt>0)for(const o of pos){if(Math.random()<K.rate*dt){const P=railR(uOfD(o.d)),pt=K.parts[K.next++%K.parts.length];
    pt.life=.9;pt.p.set(o.x-P.tx*1.1+(Math.random()-.5)*.5,.25,o.z-P.tz*1.1+(Math.random()-.5)*.5);pt.v.set(-P.tx*(3+Math.random()*3)+(Math.random()-.5),2+Math.random()*2.2,-P.tz*(3+Math.random()*3)+(Math.random()-.5));}}
  K.parts.forEach((pt,i)=>{if(pt.life<=0){m.makeScale(0,0,0);K.mesh.setMatrixAt(i,m);return;}pt.life-=dt;pt.v.y-=9.8*dt;pt.p.addScaledVector(pt.v,dt);if(pt.p.y<.05){pt.p.y=.05;pt.v.set(0,0,0);}
    const s=Math.max(0,Math.min(1,pt.life*2));sc.set(s,s,s);m.compose(pt.p,q,sc);K.mesh.setMatrixAt(i,m);});
  K.mesh.instanceMatrix.needsUpdate=true;
}
function disposeMat(m){if(!m||m.userData.keep)return;if(m.map&&!m.map.userData.keep)m.map.dispose();m.dispose();}
function clearGroup(g){while(g.children.length){const c=g.children.pop();c.traverse(o=>{if(o.geometry&&!o.geometry.userData.keep)o.geometry.dispose();if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(disposeMat);});}}
function place(obj,u,off,y){const P=rail(u);obj.position.set(P.x+P.nx*off,y||0,P.z+P.nz*off);return P;}
function buildDyn(){
  const T=THREE,g=R3.dyn,D=RV.D;clearGroup(g);
  const redM=new T.MeshLambertMaterial({color:'#c8202f'}),whM=new T.MeshLambertMaterial({color:'#ffffff'});
  for(let k=100;k<=Math.min(D,STRAIGHT?1500:CIRC-60);k+=100){
    const pole=new T.Mesh(new T.CylinderGeometry(.09,.09,2.4,6),k%200?whM:redM);placeR(pole,POSTU-k,-1.4,1.2);g.add(pole);
    if(k%200===0||k<=400){const s=label(String(k),'#0b241d','#ff9a72',3.4);placeR(s,POSTU-k,-1.4,3.3);g.add(s);}
  }
  const P0=rail(POSTU);
  const line=new T.Mesh(new T.PlaneGeometry(TW+.6,.35),whM);line.rotation.x=-Math.PI/2;const lw=new T.Group();lw.add(line);place(lw,POSTU,TW/2,.04);lw.rotation.y=Math.atan2(-P0.nz,P0.nx);g.add(lw);
  const iron=buildPosts(g),poleM=new T.MeshStandardMaterial({color:'#ffffff',roughness:.35});
  const JA=judgeAt(),jb=new T.Group();place(jb,POSTU+JA[0],JA[1],0);   // beside the post, not hiding it
  for(const [x,z] of [[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]]){const l=new T.Mesh(new T.BoxGeometry(.2,4,.2),poleM);l.position.set(x,2,z);jb.add(l);}
  const cab=new T.Mesh(new T.BoxGeometry(3,2.4,3),poleM);cab.position.y=5.2;cab.castShadow=true;jb.add(cab);
  const win=new T.Mesh(new T.BoxGeometry(3.06,.8,3.06),new T.MeshStandardMaterial({color:'#1b2a3a',roughness:.15,metalness:.4}));win.position.y=5.5;jb.add(win);
  const jroof=new T.Mesh(new T.BoxGeometry(3.7,.3,3.7),new T.MeshStandardMaterial({color:'#ff6a3d',roughness:.5}));jroof.position.y=6.55;jb.add(jroof);
  const jl=label('JUDGE','#0b241d','#ff9a72',3);jl.position.y=7.5;jb.add(jl);g.add(jb);
  const banT=texCanvas(1024,64,(c,w,h)=>{c.fillStyle='#0b241d';c.fillRect(0,0,w,h);c.fillStyle='#ff6a3d';c.fillRect(0,0,w,5);c.fillRect(0,h-5,w,5);c.font='700 42px "Saira Condensed",Arial,sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillStyle='#f5efe1';for(const x of [w/4,w*3/4]){c.fillText('FURLONG',x,h/2+2);}});
  const banM=new T.MeshBasicMaterial({map:banT});
  if(!iron)for(const du of [-17,17])for(const face of [1,-1]){const b=new T.Mesh(new T.PlaneGeometry(24,.95),banM);place(b,POSTU+du,TW+.35+face*.03,.6);b.rotation.y=Math.atan2(face*P0.nx,face*P0.nz);g.add(b);}
  const sl=label('START','#1f7a3a','#ffffff',5);placeR(sl,POSTU-D,TW+1,4);g.add(sl);
  R3.scr=null;
  const V3=VENUE3D[TNAME];
  if(!(V3&&V3.stand&&venueTry(g,'Stand',tg=>V3.stand(tg)))){
  const Ps=rail(POSTU-70),stand=new T.Group(),dark=new T.MeshLambertMaterial({color:'#12352a'}),gold=new T.MeshLambertMaterial({color:'#efe6cf'});
  const body=new T.Mesh(new T.BoxGeometry(220,14,22),dark);body.position.y=7;stand.add(body);
  const roof=new T.Mesh(new T.BoxGeometry(226,1.2,30),gold);roof.position.y=16;stand.add(roof);
  place(stand,POSTU-70,TW+85,0);stand.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(stand);
  const signT=texCanvas(1024,96,(c,w,h)=>{c.fillStyle='#0b241d';c.fillRect(0,0,w,h);c.fillStyle='#ff6a3d';c.font='700 74px "Saira Condensed",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('FURLONG',w/2,h/2+4);});
  const sign=new T.Mesh(new T.PlaneGeometry(150,14),new T.MeshBasicMaterial({map:signT}));place(sign,POSTU-70,TW+73.9,8);sign.rotation.y=Math.atan2(-Ps.nx,-Ps.nz);g.add(sign);
  }
  buildGate();R3.pres=null;
}
const COATS=['#6e3a1c','#3f2414','#93501f','#1a1411','#a9a7a2','#5a2e17','#4a2c1a','#7d4421'];
const HG={},HM={},HP={};
const crs=(p0,p1,p2,p3,t)=>{const t2=t*t,t3=t2*t;return .5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t2+(3*p1-p0-3*p2+p3)*t3);};
function loftS(secs,steps){
  const KK=['x','y','rh','rz','off'],S=[];
  for(let i=0;i<secs.length-1;i++){const a=secs[Math.max(0,i-1)],b=secs[i],c=secs[i+1],d=secs[Math.min(secs.length-1,i+2)];
    for(let s=0;s<steps;s++){const t=s/steps,o={};for(const k of KK)o[k]=crs(a[k]||0,b[k]||0,c[k]||0,d[k]||0,t);S.push(o);}}
  const e=secs[secs.length-1];S.push({x:e.x,y:e.y,rh:e.rh,rz:e.rz,off:e.off||0});
  S.forEach((o,i)=>{const a=S[Math.max(0,i-1)],b=S[Math.min(S.length-1,i+1)];const tx=b.x-a.x,ty=b.y-a.y,l=Math.hypot(tx,ty)||1;o.nx=-ty/l;o.ny=tx/l;o.rh=Math.max(o.rh,.004);o.rz=Math.max(o.rz,.004);});
  return S;
}
const sep=(v,n)=>Math.sign(v)*Math.pow(Math.abs(v),2/n);
function rpt(o,th,n,gr){const s=sep(Math.sin(th),n)*o.rh*gr+o.off,c=sep(Math.cos(th),n)*o.rz*gr;return [o.x+o.nx*s,o.y+o.ny*s,c];}
function surf(S,q){
  const i0=q.i0??0,i1=q.i1??S.length-1,th0=q.th0??-Math.PI/2,th1=q.th1??Math.PI*1.5,ring=q.ring||20,n=q.n||2,gr=q.gr||1,ox=q.ox||0,oy=q.oy||0,col=q.col;
  const pos=[],uv=[],cl=[],idx=[],R1=ring+1,rows=i1-i0+1;
  const pc=(u,v)=>{if(col){const c=col(u,v);cl.push(c,c,c);}};
  for(let i=i0;i<=i1;i++)for(let j=0;j<=ring;j++){const p=rpt(S[i],th0+(th1-th0)*j/ring,n,gr);pos.push(p[0]-ox,p[1]-oy,p[2]);const u=(i-i0)/(rows-1);uv.push(u,j/ring);pc(u,j/ring);}
  for(let i=0;i<rows-1;i++)for(let j=0;j<ring;j++){const a=i*R1+j,b=a+R1;idx.push(a,b,a+1,b,b+1,a+1);}
  if(q.caps){for(const [i,rev] of [[i0,false],[i1,true]]){const o=S[i],ci=pos.length/3,base=(i-i0)*R1;pos.push(o.x+o.nx*o.off-ox,o.y+o.ny*o.off-oy,0);uv.push(rev?1:0,.5);pc(rev?1:0,.5);
    for(let j=0;j<ring;j++)rev?idx.push(ci,base+j+1,base+j):idx.push(ci,base+j,base+j+1);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  if(col)g.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));g.setIndex(idx);g.computeVertexNormals();g.userData.keep=true;return g;
}
const nearI=(S,f)=>{let bi=0,bv=1e9;S.forEach((o,i)=>{const v=Math.abs(f(o));if(v<bv){bv=v;bi=i;}});return bi;};
function coatTex(dap){const t=texCanvas(256,128,(c,w,h)=>{c.fillStyle='#ededed';c.fillRect(0,0,w,h);const RR=mulberry(dap?11:5);
  for(let k=0;k<(dap?240:1600);k++){const x=RR()*w,y=RR()*h,s=dap?3+RR()*8:.8+RR()*2,l=dap?(RR()<.55?255:196):Math.floor(212+RR()*43);c.fillStyle=`rgba(${l},${l},${l},${dap?.6:.45})`;c.beginPath();c.arc(x,y,s,0,7);c.fill();}});
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,2);t.userData.keep=true;return t;}
function hkit(){
  if(HG.ready)return;const T=THREE,k=g=>{g.userData.keep=true;return g;};
  const m=(c,r,mt)=>{const x=new T.MeshStandardMaterial({color:c,roughness:r??.7,metalness:mt||0});x.userData.keep=true;return x;};
  const lathe=pts=>k(new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),16));
  const cap=(r,L)=>k(new T.CapsuleGeometry(r,Math.max(.01,L-2*r),6,14));
  const TS=loftS([{x:-1.10,y:1.52,rh:.04,rz:.03},{x:-1.04,y:1.46,rh:.22,rz:.17},{x:-.92,y:1.42,rh:.38,rz:.31},{x:-.72,y:1.415,rh:.445,rz:.39},
    {x:-.45,y:1.39,rh:.45,rz:.40},{x:-.15,y:1.345,rh:.445,rz:.41},{x:.15,y:1.35,rh:.45,rz:.41},{x:.42,y:1.40,rh:.47,rz:.38},
    {x:.62,y:1.42,rh:.44,rz:.32},{x:.80,y:1.38,rh:.36,rz:.27},{x:.93,y:1.33,rh:.25,rz:.21},{x:1.00,y:1.29,rh:.13,rz:.12},{x:1.03,y:1.29,rh:.03,rz:.03}],5);
  HG.torso=surf(TS,{n:2.3,ring:28,caps:true});
  HG.cloth=surf(TS,{i0:nearI(TS,o=>o.x+.30),i1:nearI(TS,o=>o.x-.32),th0:-.3,th1:Math.PI+.3,ring:24,n:2.3,gr:1.014});
  let s=TS[nearI(TS,o=>o.x-.04)];HP.top=s.y+s.rh;s=TS[nearI(TS,o=>o.x-.32)];HP.girth=s;
  HP.NP=[.80,1.62];
  const NS=loftS([{x:.48,y:1.50,rh:.36,rz:.28},{x:.72,y:1.64,rh:.34,rz:.24},{x:.98,y:1.84,rh:.27,rz:.17,off:.012},{x:1.20,y:2.00,rh:.20,rz:.13,off:.012},{x:1.36,y:2.11,rh:.155,rz:.115},{x:1.46,y:2.16,rh:.13,rz:.105},{x:1.50,y:2.17,rh:.05,rz:.045}],6);
  HP.NS=NS;HG.neck=surf(NS,{n:2.1,ring:22,caps:true,ox:.80,oy:1.62});
  const PL=[1.44,2.17],a=-.73,d=[Math.cos(a),Math.sin(a)],nn=[-d[1],d[0]];Object.assign(HP,{PL,d,n:nn,ang:a});
  const hp=(t,rh,rz,off)=>({x:PL[0]+d[0]*t,y:PL[1]+d[1]*t,rh,rz,off});
  const HS=loftS([hp(-.04,.05,.05,-.02),hp(.02,.14,.10,-.03),hp(.12,.19,.125,-.06),hp(.24,.16,.115,-.04),hp(.38,.12,.095,-.01),hp(.50,.10,.085,-.01),hp(.58,.10,.09,-.015),hp(.64,.07,.07,-.02),hp(.67,.02,.02,-.02)],5);
  const tOf=o=>(o.x-PL[0])*d[0]+(o.y-PL[1])*d[1];
  HG.head=surf(HS,{n:2.2,ring:22,caps:true,ox:PL[0],oy:PL[1],col:u=>u>.78?1-.55*(u-.78)/.22:1});
  HG.blaze=surf(HS,{i0:nearI(HS,o=>tOf(o)-.03),i1:nearI(HS,o=>tOf(o)-.6),th0:Math.PI/2-.22,th1:Math.PI/2+.22,ring:4,n:2.2,gr:1.016,ox:PL[0],oy:PL[1]});
  HG.foreUp=lathe([[.068,-.55],[.08,-.50],[.07,-.44],[.08,-.30],[.105,-.15],[.13,-.03],[.12,.05]]);
  HG.foreLow=lathe([[.058,-.45],[.07,-.41],[.056,-.36],[.047,-.22],[.05,-.08],[.065,-.02],[.06,.03]]);
  HG.hindUp=lathe([[.07,-.62],[.09,-.57],[.075,-.50],[.09,-.36],[.13,-.2],[.17,-.06],[.16,.05]]);
  HG.hindLow=lathe([[.058,-.5],[.07,-.46],[.056,-.40],[.049,-.25],[.052,-.08],[.07,-.02],[.065,.03]]);
  HG.pastern=lathe([[.05,-.15],[.044,-.10],[.05,-.03],[.06,.02]]);
  HG.hoof=lathe([[0,-.1],[.086,-.1],[.076,-.02],[.056,.005],[0,.006]]);
  Object.assign(HG,{sph:k(new T.SphereGeometry(1,16,12)),box:k(new T.BoxGeometry(1,1,1)),ear:k(new T.ConeGeometry(.045,.16,8)),strap:k(new T.TorusGeometry(1,.2,6,28)),girth:k(new T.TorusGeometry(1,.045,6,36)),ring:k(new T.TorusGeometry(1,.22,6,14)),
    mane:k(new T.BoxGeometry(.12,.17,.022)),dock:k(new T.CylinderGeometry(.05,.065,.22,10)),hair1:k(new T.CylinderGeometry(.075,.12,.4,10)),hair2:k(new T.CylinderGeometry(.12,.085,.4,10)),hair3:k(new T.CylinderGeometry(.085,.012,.32,10)),
    rein:k(new T.CylinderGeometry(.011,.011,1,5))});
  const V=(x,y,z)=>new T.Vector3(x,y,z),J=HP.J={H:V(-.02,2.10,0),S:V(.44,2.28,0),Hd:V(.60,2.42,0)};
  for(const [q,s] of [['R',1],['L',-1]]){J['sh'+q]=V(.42,2.25,.17*s);J['el'+q]=V(.58,2.06,.22*s);J['ha'+q]=V(.84,2.08,.13*s);J['hp'+q]=V(0,2.04,.16*s);J['kn'+q]=V(.30,1.97,.31*s);J['an'+q]=V(.12,1.70,.33*s);}
  Object.assign(HG,{jTorso:cap(.155,J.H.distanceTo(J.S)),jUp:cap(.05,J.shR.distanceTo(J.elR)),jFa:cap(.045,J.elR.distanceTo(J.haR)),jTh:cap(.075,J.hpR.distanceTo(J.knR)),jSh:cap(.06,J.knR.distanceTo(J.anR))});
  Object.assign(HM,{dark:m('#211a15',.8),hoof:m('#2a2420',.55),sock:m('#efece6',.8),breech:m('#f2f0ea',.8),boot:m('#0e0e0e',.35),saddle:m('#2a1a10',.55),strap:m('#1a120c',.6),skin:m('#d9a27c',.7),steel:m('#c9ccd1',.3,.8),glove:m('#f4f4f4',.7),greyHair:m('#d8d6d0',.8)});
  HG.coatTex=coatTex(false);HG.dappleTex=coatTex(true);HG.ready=true;
}
function makeHorse(r,i){
  hkit();const T=THREE,GG=HG,M=HM,P=HP,g=new T.Group(),body=new T.Group(),UP=new T.Vector3(0,1,0);g.add(body);
  const fe=RV&&RV.field&&RV.field[i],lk=fe&&fe.h&&fe.h.id&&!String(fe.h.id).startsWith('hl')?looksOf(fe.h):null;
  const col=lk?HCOATS[lk.coat].b[0]:COATS[(r.n*5+i+(r.seed||0))%COATS.length],grey=lk?lk.coat==='grey':col==='#a9a7a2';
  const coat=new T.MeshStandardMaterial({color:col,map:grey?GG.dappleTex:GG.coatTex,roughness:.36,metalness:.08});
  const coatV=coat.clone();coatV.vertexColors=true;
  // colours follow the horse's own looks (the same as its profile picture) whenever we know who it is
  const HC=lk?HCOATS[lk.coat]:null,mat2=c=>new T.MeshStandardMaterial({color:c,roughness:.8});
  const hair=lk?(lk.flax?mat2('#e2c27f'):lk.coat==='grey'?M.greyHair:lk.coat==='chestnut'?mat2(HC.mn):M.dark):grey?M.greyHair:M.dark;
  const lowBase=lk?(HC.pt?(lk.coat==='grey'?mat2(HC.pt):M.dark):coat):(r.n%4===1?M.sock:(r.n%3!==0&&!grey)?M.dark:coat),lowOf=k=>lk&&lk.socks[k]?M.sock:lowBase,low=lowBase;
  const add=(geo,mat,par,x,y,z,sx,sy,sz)=>{const o=new T.Mesh(geo,mat);o.position.set(x||0,y||0,z||0);if(sx)o.scale.set(sx,sy,sz);o.castShadow=true;par.add(o);return o;};
  add(GG.torso,coat,body);
  const neck=new T.Group();neck.position.set(P.NP[0],P.NP[1],0);body.add(neck);add(GG.neck,coat,neck);
  const head=new T.Group();head.position.set(P.PL[0]-P.NP[0],P.PL[1]-P.NP[1],0);neck.add(head);add(GG.head,coatV,head);
  if(r.n%2===0)add(GG.blaze,M.sock,head);
  const hd=(t,o,z)=>[P.d[0]*t+P.n[0]*o,P.d[1]*t+P.n[1]*o,z||0];
  for(const s of [1,-1]){
    const dir=new T.Vector3(P.n[0]-P.d[0]*.4,P.n[1]-P.d[1]*.4,.15*s).normalize(),e=add(GG.ear,coat,head,...hd(.035,.115,.065*s),1,1,.6);
    e.quaternion.setFromUnitVectors(UP,dir);e.position.addScaledVector(dir,.07);
    add(GG.sph,M.dark,head,...hd(.20,.04,.104*s),.03,.03,.018);
    add(GG.sph,M.dark,head,...hd(.625,-.05,.05*s),.022,.02,.014);
    add(GG.ring,M.steel,head,...hd(.555,-.075,.097*s),.03,.03,.03);
  }
  if(lk&&lk.face&&lk.face!=='none'){const F={star:[.16,.075,.035,.022,.034],stripe:[.37,.055,.2,.018,.024],blaze:[.37,.06,.25,.026,.052]}[lk.face];if(F){const fm=add(GG.sph,M.sock,head,...hd(F[0],F[1],0),F[2],F[3],F[4]);fm.rotation.z=Math.atan2(P.d[1],P.d[0]);fm.castShadow=false;}}
  const strap=(t,o,rh,rz)=>{const gg=new T.Group();gg.position.set(...hd(t,o));gg.rotation.z=P.ang;head.add(gg);const tr=add(GG.strap,M.strap,gg);tr.rotation.y=Math.PI/2;tr.scale.set(rz*1.07,rh*1.07,.12);};
  strap(.40,-.01,.12,.095);strap(.05,-.035,.15,.112);
  const fl=add(GG.mane,hair,head,...hd(.07,.13));fl.rotation.z=P.ang;fl.scale.set(1,.6,1.4);
  const manes=[];
  for(let q=0;q<10;q++){const o=P.NS[Math.round((P.NS.length-1)*(.22+q*.075))],tp=o.off+o.rh,gg=new T.Group();
    gg.position.set(o.x+o.nx*tp-P.NP[0],o.y+o.ny*tp-P.NP[1],0);gg.rotation.z=Math.atan2(-o.nx,o.ny);neck.add(gg);
    const c=add(GG.mane,hair,gg,0,-.06,.05);c.rotation.x=-.6;manes.push(c);}
  const legs=[];
  const leg=(x,y,z,fore,k)=>{const low=lowOf(k);const up=new T.Group();up.position.set(x,y,z);body.add(up);const L1=fore?.55:.62,L2=fore?.45:.5;
    add(fore?GG.foreUp:GG.hindUp,coat,up);
    if(fore)add(GG.sph,coat,up,.02,-.12,0,.15,.26,.13);else add(GG.sph,coat,up,.05,-.14,0,.2,.3,.16);
    const j=new T.Group();j.position.y=-L1;up.add(j);add(GG.sph,coat,j,0,0,0,.065,.07,.065);add(fore?GG.foreLow:GG.hindLow,low,j);
    const f=new T.Group();f.position.y=-L2;j.add(f);add(GG.pastern,low,f);const hf=new T.Group();hf.position.y=-.15;hf.rotation.z=-.35;f.add(hf);add(GG.hoof,M.hoof,hf);
    legs.push({up,j,f,fore});};
  leg(.58,1.24,.19,true,0);leg(.58,1.24,-.19,true,1);leg(-.62,1.36,.2,false,2);leg(-.62,1.36,-.2,false,3);
  const tail=[];let par=body;const ts=[[GG.dock,-.11,-.22],[GG.hair1,-.2,-.4],[GG.hair2,-.2,-.4],[GG.hair3,-.16,-.32]];
  ts.forEach(([geo,cy],k)=>{const t=new T.Group();if(k===0)t.position.set(-1.05,1.58,0);else t.position.y=ts[k-1][2];par.add(t);const o=add(geo,k?hair:coat,t,0,cy,0);if(k)o.scale.z=.7;tail.push(t);par=t;});
  const numT=texCanvas(256,512,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#1b2a6b';c.fillRect(0,0,w,24);c.fillRect(0,h-24,w,24);
    c.fillStyle='#111';c.font='700 130px "Saira Condensed",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.save();c.translate(w*.4,h*.82);c.scale(1,.8);c.fillText(String(r.n),0,4);c.restore();c.save();c.translate(w*.4,h*.18);c.rotate(Math.PI);c.scale(1,.8);c.fillText(String(r.n),0,4);c.restore();});
  add(GG.cloth,new T.MeshStandardMaterial({map:numT,roughness:.8}),body);
  add(GG.box,M.saddle,body,.04,P.top+.03,0,.46,.05,.40);
  const gr=add(GG.girth,M.strap,body,.30,P.girth.y,0);gr.rotation.y=Math.PI/2;gr.scale.set(P.girth.rz*1.025,P.girth.rh*1.025,1.4);
  const silkTex=texCanvas(64,64,(c)=>drawSilks(c,0,0,64,64,r));silkTex.wrapS=T.RepeatWrapping;silkTex.repeat.x=2;   // the design twice round the jacket: whole on the back and whole on the front, like real silks
  const silk=new T.MeshStandardMaterial({map:silkTex,roughness:.5}),c1m=new T.MeshStandardMaterial({color:r.sl||r.c1,roughness:.5}),c2m=r.cpp?new T.MeshStandardMaterial({map:capTex(r),roughness:.4}):new T.MeshStandardMaterial({color:r.cp||r.c2,roughness:.4}),armM=r.slp?new T.MeshStandardMaterial({map:sleeveTex(r),roughness:.5}):c1m,faM=r.slp==='twotone'?new T.MeshStandardMaterial({color:r.sl2||r.c2,roughness:.5}):armM,upM=r.slp==='armlets'?c1m:armM;
  const jk=new T.Group();g.add(jk);const J=P.J;
  const seg=(geo,mat,a,b,sc,unit)=>{const o=new T.Mesh(geo,mat),dv=new T.Vector3().subVectors(b,a),L=dv.length();o.position.copy(a).addScaledVector(dv,.5);o.quaternion.setFromUnitVectors(UP,dv.multiplyScalar(1/L));o.scale.set(sc||1,unit?L:1,sc||1);o.castShadow=true;jk.add(o);return o;};
  seg(GG.jTorso,silk,J.H,J.S).scale.z=1.2;
  add(GG.sph,c1m,jk,.53,2.33,0,.075,.07,.075);
  add(GG.sph,M.skin,jk,J.Hd.x+.04,J.Hd.y-.04,0,.09,.09,.085);
  add(GG.sph,c2m,jk,J.Hd.x-.01,J.Hd.y+.035,0,.14,.12,.135);
  add(GG.box,c2m,jk,J.Hd.x+.12,J.Hd.y+.005,0,.11,.016,.15).rotation.z=-.15;
  add(GG.box,M.boot,jk,J.Hd.x+.115,J.Hd.y-.02,0,.04,.045,.17);
  add(GG.sph,c1m,jk,J.Hd.x-.01,J.Hd.y+.16,0,.03,.03,.03);
  for(const [q,s] of [['R',1],['L',-1]]){
    seg(GG.jUp,upM,J['sh'+q],J['el'+q]);seg(GG.jFa,faM,J['el'+q],J['ha'+q]);const h=J['ha'+q];add(GG.sph,M.glove,jk,h.x,h.y,h.z,.048,.048,.048);
    seg(GG.jTh,M.breech,J['hp'+q],J['kn'+q]);seg(GG.jSh,M.boot,J['kn'+q],J['an'+q]);
    const an=J['an'+q];add(GG.box,M.boot,jk,an.x+.05,an.y-.035,an.z,.18,.06,.075);
    seg(GG.rein,M.strap,new T.Vector3(.04,P.top+.02,.22*s),an,0,true);
    add(GG.ring,M.steel,jk,an.x+.04,an.y-.06,an.z,.05,.05,.05).rotation.y=Math.PI/2;
  }
  seg(GG.rein,M.boot,J.haR,new T.Vector3(.40,2.32,.27),1.1,true);
  const reins=[1,-1].map(s=>{const a=add(GG.rein,M.strap,g),b=add(GG.rein,M.strap,g);return {a,b,bit:new T.Vector3(...hd(.555,-.075,.097*s)),via:new T.Vector3(1.22-P.NP[0],2.07-P.NP[1],.15*s),hand:(s>0?J.haR:J.haL).clone()};});
  const mN=new T.Matrix4(),mH=new T.Matrix4(),v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3(),dv=new T.Vector3();
  const span=(o,a,b)=>{dv.subVectors(b,a);const L=dv.length();o.position.copy(a).addScaledVector(dv,.5);o.quaternion.setFromUnitVectors(UP,dv.multiplyScalar(1/L));o.scale.set(1,L,1);};
  const mine=!!r.mine;
  const tag=new T.Sprite(new T.SpriteMaterial({map:texCanvas(64,64,(c)=>{c.fillStyle=mine?'#ff6a3d':'#0b241d';c.beginPath();c.arc(32,32,30,0,7);c.fill();c.lineWidth=5;c.strokeStyle=mine?'#fff':'#ff6a3d';c.stroke();c.fillStyle=mine?'#0b241d':'#fff';c.font='700 34px "Saira Condensed",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(String(r.n),32,34);}),depthTest:false}));
  tag.position.y=3.25;tag.scale.set(mine?1.5:1.15,mine?1.5:1.15,1);g.add(tag);
  const OFF=[.55,.65,0,.1],TAU=Math.PI*2;
  const anim=(ph,mv,amp)=>{const A=mv?(amp??1):0;   // amp under 1: a walk, for the mounting yard
    body.position.y=A*.07*(.5+.5*Math.sin(ph+.8));body.rotation.z=A*.05*Math.sin(ph+2.2);
    neck.rotation.z=A*.10*Math.sin(ph+.3);head.rotation.z=-A*.07*Math.sin(ph+.3);
    jk.position.set(A*.025*Math.sin(ph+.3),A*.02*Math.sin(ph*2),0);
    legs.forEach((L,k)=>{const a=ph+OFF[k]*TAU,fx=Math.pow(Math.max(0,Math.sin(a+1.4)),1.5);
      if(L.fore){L.up.rotation.z=A*(.15+.62*Math.sin(a));L.j.rotation.z=-A*1.35*fx;L.f.rotation.z=.35-A*.75*fx;}
      else{L.up.rotation.z=.12+A*(-.22+.55*Math.sin(a));L.j.rotation.z=-.2+A*(.2-1.05*fx);L.f.rotation.z=.35+A*(-.05-.65*fx);}});
    tail[0].rotation.z=-.75-A*.55+A*.08*Math.sin(ph);tail[1].rotation.z=.15-A*.08+A*.12*Math.sin(ph-.8);tail[2].rotation.z=.12+A*.14*Math.sin(ph-1.6);tail[3].rotation.z=.1+A*.16*Math.sin(ph-2.4);
    manes.forEach((c,k)=>c.rotation.x=-.6+A*.12*Math.sin(ph*2+k*.7));
    body.updateMatrix();neck.updateMatrix();head.updateMatrix();jk.updateMatrix();mN.multiplyMatrices(body.matrix,neck.matrix);mH.multiplyMatrices(mN,head.matrix);
    for(const R of reins){v1.copy(R.hand).applyMatrix4(jk.matrix);v2.copy(R.via).applyMatrix4(mN);v3.copy(R.bit).applyMatrix4(mH);span(R.a,v1,v2);span(R.b,v2,v3);}};
  anim(0,false);
  return {g,tag,anim,off:i*1.7};
}
function buildHorses(){clearGroup(R3.hg);if(HG.ready){HG.coatTex.userData.redraw();HG.dappleTex.userData.redraw();}   // the shared coat pattern, fresh for every race
  horses3=RV.field.map((e,i)=>{const o=makeHorse({n:e.n,...e.h.silks,mine:e.mine,seed:hash(e.h.id)%8},i);R3.hg.add(o.g);return o;});}

/* ---- camera + scene ---- */
let W3=1280,H3=720,OVTOP=0;
// portrait (phone jockey view): keep a usable horizontal view by widening the vertical lens
const fovFit=f=>{const a=W3/H3;if(a>=1.7)return f;const k=Math.min(2.4,(16/9)/a);return Math.min(80,2*Math.atan(Math.tan(f*Math.PI/360)*Math.pow(k,.55))*180/Math.PI);};
function updateScene(fs,dt){
  const n=horses3.length,pos=[];
  for(let i=0;i<n;i++){
    const d=fs.d[i],L=fs.L[i],P=railR(uOfD(d)),h=horses3[i],x=P.x+P.nx*L,z=P.z+P.nz*L;
    h.g.visible=true;h.g.position.set(x,0,z);h.g.rotation.y=Math.atan2(-P.tz,P.tx);
    h.anim(d/6.4*Math.PI*2+h.off,fs.moving||fs.phase==='photo'||fs.phase==='protest');   // a photo freezes them mid-stride, not standing
    h.tag.visible=RV.tags&&fs.phase!=='photo'&&!fs.still&&(RV.cam!=='chase'||i===RV.follow);
    pos.push({i,d,L,x,z});
  }
  RV.lastPos=pos;weatherTick(pos,dt,fs.moving);if(R3.scr)screenTick(fs,pos,dt);
  let yardG=null;if(fs.phase==='yard'){yardG=yardTick(dt,fs.pt);}else if(R3.yard)R3.yard.g.visible=false;
  let royG=null;if(fs.phase==='royal'){royG=royalTick(dt,fs.pt);horses3.forEach(h=>{h.g.visible=false;h.tag.visible=false;});}else if(R3.roy)R3.roy.g.visible=false;
  let presG=null;if(fs.phase==='present'&&RV.result){presG=presentTick(dt,fs.pt);const w=RV.result.order[0];if(presG)horses3.forEach((h,i)=>{h.g.visible=i===w;h.tag.visible=false;if(i===w){h.g.position.copy(presG.position);h.g.position.y+=DAIS_H;h.g.rotation.y=presG.rotation.y;h.anim(fs.pt*1.2,false);}});}
  else if(R3.pres)R3.pres.g.visible=false;
  const T=THREE,ds=pos.map(o=>o.d),dMax=Math.max(...ds),dMean=ds.reduce((a,b)=>a+b,0)/n,spread=dMax-Math.min(...ds);
  gateTick(fs,dt,dMax);
  const vert=false,mode=yardG?'yard':royG?'royal':presG?'present':(fs.phase==='photo'||fs.phase==='protest'||fs.still)?'photo':fs.phase==='replay'?'replay':RV.cam;
  const C=railR(uOfD((dMax+dMean)/2)),tgt=new T.Vector3(C.x+C.nx*6,1.5,C.z+C.nz*6);
  let want,look,fov=30;
  if(mode==='yard'){const yc=yardCam(fs.pt);want=yc.want;look=yc.look;fov=yc.fov;}
  else if(mode==='royal'){const rc=royalCam(fs.pt);want=rc.want;look=rc.look;fov=rc.fov;}
  else if(mode==='present'){const pc=presentCam(fs.pt);want=pc.want;look=pc.look;fov=pc.fov;}
  else if(mode==='photo'){const Q=rail(POSTU);want=new T.Vector3(Q.x+Q.nx*(TW-.6),3.2,Q.z+Q.nz*(TW-.6));look=new T.Vector3(Q.x+Q.nx*6,1.1,Q.z+Q.nz*6);fov=40;}
  else if(mode==='overhead'){want=new T.Vector3(tgt.x-C.tx*28,42+spread*.6,tgt.z-C.tz*28);look=new T.Vector3(tgt.x+C.tx*10,0,tgt.z+C.tz*10);fov=32;}
  else if(mode==='headon'){const Q=railR(uOfD(Math.min(dMax+60,RV.D+75)));want=new T.Vector3(Q.x+Q.nx*12,3.6,Q.z+Q.nz*12);look=tgt;fov=24;}
  else if(mode==='replay'){const Q=rail(POSTU-14),Lp=railR(uOfD(dMax-3)),ro=Math.max(10,Math.min(54,camCap(POSTU-14)));want=new T.Vector3(Q.x+Q.nx*ro,8.5,Q.z+Q.nz*ro);look=new T.Vector3(Lp.x+Lp.nx*8,1.4,Lp.z+Lp.nz*8);fov=ro<53.9?Math.min(50,2*Math.atan(Math.tan(12*Math.PI/180)*54/ro)*180/Math.PI):24;}
  else if(mode==='chase'){const k=RV.follow>=0?RV.follow:pos.reduce((a,b)=>b.d>a.d?b:a).i,o=pos[k],P=railR(uOfD(o.d)),F=railR(uOfD(o.d+16));
    const por=W3/H3<1.2,bk=por?15:13;want=new T.Vector3(o.x-P.tx*bk+P.nx*2.2,por?7:5.2,o.z-P.tz*bk+P.nz*2.2);look=new T.Vector3(F.x+F.nx*o.L,por?1.2:1.6,F.z+F.nz*o.L);fov=46;}
  else{ // broadcast: over the last 200m it leans onto the leaders so the finish stays in shot; where the stands stop it backing off, it widens the lens instead of zooming in
    const fin=RV.D?Math.max(0,Math.min(1,(dMax-(RV.D-220))/160)):0,dC=lerp((dMax+dMean)/2,dMax-6,fin),Cb=railR(uOfD(dC)),tb=new T.Vector3(Cb.x+Cb.nx*6,1.5,Cb.z+Cb.nz*6);
    const dW=32+spread*.8*(1-.45*fin),dist=Math.max(10,Math.min(dW,camCap(uOfD(dC))-6)),z=dW/dist;
    want=new T.Vector3(tb.x+Cb.nx*dist-Cb.tx*dist*.22,1.5+(7.5+dW*.13)/z,tb.z+Cb.nz*dist-Cb.tz*dist*.22);look=new T.Vector3(tb.x+Cb.tx*5,1.5,tb.z+Cb.tz*5);
    fov=z>1.001?Math.min(54,2*Math.atan(Math.tan(15*Math.PI/180)*Math.pow(z,.8))*180/Math.PI):30;}
  fov=fovFit(fov);
  const sT=yardG?yardG.position:tgt;R3.sun.position.set(sT.x+110,240,sT.z+70);R3.sun.target.position.set(sT.x,0,sT.z);
  if(mode!==RV.lastMode){RV.snap=true;RV.lastMode=mode;}
  const k=RV.snap?1:1-Math.exp(-dt*(mode==='chase'?7:4));RV.snap=false;
  R3.camPos.lerp(want,k);R3.camLook.lerp(look,k);
  R3.cam.position.copy(R3.camPos);R3.cam.lookAt(R3.camLook);
  if(Math.abs(R3.cam.fov-fov)>.01){R3.cam.fov=lerp(R3.cam.fov,fov,k);R3.cam.updateProjectionMatrix();}
  if(mode==='photo'){const Q=rail(POSTU),v=new T.Vector3(Q.x+Q.nx*8,1,Q.z+Q.nz*8);R3.cam.updateMatrixWorld();v.project(R3.cam);RV.photoX=(v.x+1)/2*W3;}
  R3.renderer.render(R3.scene,R3.cam);
}

/* ---- broadcast overlay ---- */
const FC='"Saira Condensed","Arial Narrow",Arial,sans-serif';
const font=(w,s)=>`${w} ${Math.round(s)}px ${FC}`;
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function chip2d(g,r,n,x,y,s,mine){g.save();rr(g,x,y,s,s,s*.18);g.clip();drawSilks(g,x,y,s,s,r);g.restore();g.lineWidth=Math.max(1,s*(mine?.1:.05));g.strokeStyle=mine?'#ff9a72':'rgba(0,0,0,.6)';rr(g,x,y,s,s,s*.18);g.stroke();g.font=font(700,s*.6);g.textAlign='center';g.textBaseline='middle';g.lineWidth=s*.12;g.strokeStyle='#000';g.strokeText(String(n),x+s/2,y+s/2+s*.04);g.fillStyle='#fff';g.fillText(String(n),x+s/2,y+s/2+s*.04);g.textAlign='left';g.textBaseline='alphabetic';}
function shoe(g,cx,cy,r){g.beginPath();g.arc(cx,cy,r,0,7);g.fillStyle='#ff6a3d';g.fill();g.beginPath();g.moveTo(cx-r*.38,cy-r*.45);g.lineTo(cx-r*.38,cy+.05*r);g.arc(cx,cy+.05*r,r*.38,Math.PI,0,true);g.lineTo(cx+r*.38,cy-r*.45);g.lineWidth=r*.24;g.lineCap='round';g.strokeStyle='#0b241d';g.stroke();g.lineCap='butt';}
function drawOverlay(g,fs){
  const u=Math.min(W3,H3)/720,m=22*u,mt=m+OVTOP,r=RV.r,F=RV.field;
  g.textBaseline='alphabetic';g.textAlign='left';
  const title=r.nm,sub=`${r.d}m · ${goingTxt(r)} · ${r.tr}`;
  g.font=font(700,30*u);let tw=g.measureText(title).width;g.font=font(500,19*u);tw=Math.min(Math.max(tw,g.measureText(sub).width),W3*.6);
  g.fillStyle='rgba(7,26,20,.9)';rr(g,m,mt,tw+32*u,74*u,8*u);g.fill();g.fillStyle='#ff6a3d';g.fillRect(m,mt+70*u,tw+32*u,4*u);
  g.fillStyle='#ff9a72';g.font=font(700,30*u);g.fillText(title,m+16*u,mt+34*u,tw);
  g.fillStyle='#fff';g.font=font(500,19*u);g.fillText(sub,m+16*u,mt+59*u,tw);
  if(fs.phase==='royal'){royalCard(g,fs);return;}
  if(fs.phase==='yard'){yardCard(g,fs);return;}
  if(fs.phase==='protest'){protestCard(g,fs);return;}
  const dMax=Math.max(...fs.d);
  if(fs.phase==='live'&&dMax<RV.D){
    const togo=Math.max(0,Math.ceil((RV.D-dMax)/10)*10);
    g.font=font(700,46*u);const nw=Math.max(g.measureText(togo+'m').width,70*u);
    g.fillStyle='rgba(7,26,20,.9)';rr(g,W3-m-nw-30*u,mt,nw+30*u,74*u,8*u);g.fill();
    g.fillStyle='#fff';g.textAlign='right';g.fillText(togo+'m',W3-m-15*u,mt+50*u);g.fillStyle='#ff6a3d';g.font=font(600,15*u);g.fillText('TO GO',W3-m-15*u,mt+67*u);g.textAlign='left';
  }
  const tag=t=>{g.font=font(700,26*u);const w=g.measureText(t).width+36*u;g.fillStyle='#ff6a3d';rr(g,W3-m-w,mt,w,46*u,8*u);g.fill();g.fillStyle='#000';g.textAlign='right';g.fillText(t,W3-m-18*u,mt+32*u);g.textAlign='left';};
  if(fs.phase==='replay')tag('REPLAY · FINAL 100M');
  if(fs.phase==='live'&&RV.call&&RV.call.cap&&performance.now()-RV.call.capT<6500){
    g.font=font(600,23*u);const t=RV.call.cap,maxW=W3*.62,words=t.split(' '),lines=[];let ln='';
    for(const w of words){const tt=ln?ln+' '+w:w;if(g.measureText(tt).width>maxW&&ln){lines.push(ln);ln=w;}else ln=tt;}if(ln)lines.push(ln);
    const lh=29*u,bw=Math.min(maxW,Math.max(...lines.map(l=>g.measureText(l).width)))+36*u,bh=lines.length*lh+18*u,bx=(W3-bw)/2,by=mt+92*u;
    g.fillStyle='rgba(7,26,20,.88)';rr(g,bx,by,bw,bh,10*u);g.fill();g.fillStyle='#ff6a3d';g.fillRect(bx,by,5*u,bh);
    g.fillStyle='#fff';g.textAlign='center';lines.forEach((l,i)=>g.fillText(l,W3/2+2*u,by+lh*(i+1)-4*u));g.textAlign='left';}
  if(fs.phase==='live'||fs.phase==='replay'){
    const ord=[...RV.lastPos].sort((a,b)=>b.d-a.d),cs=Math.min(40*u,(W3-2*m-24*u)/ord.length-6*u),bh=cs+48*u,by=H3-m-bh,bw=ord.length*(cs+6*u)+18*u;
    g.fillStyle='rgba(7,26,20,.9)';rr(g,m,by,Math.max(bw,240*u),bh,8*u);g.fill();
    g.fillStyle='#ff6a3d';g.font=font(600,15*u);g.fillText('RUNNING ORDER',m+12*u,by+22*u);const lw2=g.measureText('RUNNING ORDER').width;
    const lead=F[ord[0].i];g.fillStyle='#fff';g.fillText(`Leader: ${lead.h.name}`,m+lw2+24*u,by+22*u,Math.max(bw,240*u)-lw2-36*u);
    ord.forEach((o,k)=>chip2d(g,F[o.i].h.silks,F[o.i].n,m+12*u+k*(cs+6*u),by+32*u,cs,F[o.i].mine));
  }
  const wy=(fs.phase==='live'||fs.phase==='replay')?H3-m-40*u-48*u-14*u:H3-m-14*u;
  g.globalAlpha=.92;g.font=font(700,24*u);g.textAlign='right';const wt='FURLONG',ww=g.measureText(wt).width;
  g.fillStyle='#fff';g.fillText(wt,W3-m,wy);shoe(g,W3-m-ww-17*u,wy-8*u,11*u);g.globalAlpha=1;g.textAlign='left';
  if(fs.phase==='photo'){
    if(fs.frozen){g.fillStyle='rgba(200,32,47,.9)';g.fillRect(RV.photoX-1.5*u,0,3*u,H3);}
    tag('PHOTO FINISH');
    if(fs.frozen){const res=RV.result,win=F[res.order[0]],sec=F[res.order[1]],a=clamp((fs.ft-.35)/.4),cw=Math.min(W3-2*m,660*u),ch=92*u,x=(W3-cw)/2,y=H3-m-ch-46*u;
      g.globalAlpha=a;g.fillStyle='rgba(7,26,20,.94)';rr(g,x,y,cw,ch,10*u);g.fill();g.lineWidth=2*u;g.strokeStyle='#ff6a3d';g.stroke();
      chip2d(g,win.h.silks,win.n,x+18*u,y+18*u,56*u,win.mine);
      g.fillStyle='#ff9a72';g.font=font(700,17*u);g.fillText('WINNER',x+90*u,y+30*u);
      g.fillStyle='#fff';g.font=font(700,34*u);g.fillText(win.h.name,x+90*u,y+64*u,cw-110*u);
      if(sec){g.fillStyle='#9fbcae';g.font=font(500,17*u);g.fillText(`by ${fmtM(res.margins[1]).toLowerCase()} from ${sec.n}. ${sec.h.name}`,x+90*u,y+84*u,cw-110*u);}
      g.globalAlpha=1;const fl=clamp(1-fs.ft/.4);if(fl>0){g.fillStyle=`rgba(255,255,255,${fl*.85})`;g.fillRect(0,0,W3,H3);}}
  }
  if(fs.phase==='present')presentCard(g,fs);
  if(fs.phase==='title')reelCard(g,fs);
  if(fs.phase==='end')reelEnd(g,fs);
  if(fs.phase==='intro')card(g,fs,'intro');
  if(fs.phase==='results')card(g,fs,'results');
  if(fs.phase==='count'){const n=Math.ceil(3-fs.pt);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,W3,H3);g.fillStyle='#ff9a72';g.font=font(700,180*u);g.textAlign='center';g.fillText(n>0?String(n):'GO',W3/2,H3/2+60*u);
    const e=F[RV.myIdx];g.fillStyle='#fff';g.font=font(600,30*u);g.fillText(`You're on ${e.n}. ${e.h.name} · ${SNAME[RV.an.rows[RV.myIdx].st]}`,W3/2,H3/2+120*u);g.textAlign='left';}
}
function card(g,fs,kind){
  const u=Math.min(W3,H3)/720,F=RV.field,a=clamp(fs.pt/.45);
  const lines=kind==='intro'?RV.tips.length:Math.min(4,F.length),rh=62*u,cw=Math.min(W3-40*u,620*u),ch=118*u+lines*rh+44*u,x=(W3-cw)/2,y=(H3-ch)/2;
  g.globalAlpha=a;g.fillStyle='rgba(7,26,20,.94)';rr(g,x,y,cw,ch,12*u);g.fill();g.lineWidth=2.5*u;g.strokeStyle='#ff6a3d';g.stroke();
  g.textAlign='left';g.fillStyle='#ff6a3d';g.font=font(700,20*u);g.fillText(kind==='intro'?'FURLONG TIPS':'RESULT',x+24*u,y+38*u);
  g.fillStyle='#fff';g.font=font(700,36*u);g.fillText(RV.r.nm,x+24*u,y+78*u,cw-48*u);
  g.fillStyle='#9fbcae';g.font=font(500,18*u);g.fillText(kind==='intro'?`${RV.r.d}m · ${RV.r.going} · Pace: ${RV.an.scenario}`:`${RV.r.tr} · ${RV.r.d}m · ${RV.r.going} · Pace: ${RV.result.scenario}`,x+24*u,y+104*u,cw-48*u);
  const items=kind==='intro'?RV.tips.map(t=>[t[0]==='Top selection'?'TOP PICK':t[0]==='Next best'?'NEXT BEST':'ROUGHIE',t[1],'$'+t[1].odds]):RV.result.order.slice(0,lines).map((i,k)=>[ordN(k).toUpperCase(),F[i],k?fmtM(RV.result.margins[k]):'']);
  items.forEach(([lab,e,right],k)=>{
    const yy=y+118*u+k*rh;g.fillStyle=e.mine?'rgba(255,106,61,.2)':'rgba(255,255,255,.06)';g.fillRect(x+16*u,yy+4*u,cw-32*u,rh-8*u);
    g.fillStyle='#ff9a72';g.font=font(700,kind==='intro'?17*u:24*u);g.fillText(lab,x+26*u,yy+rh/2+7*u);
    const cx=x+(kind==='intro'?118:78)*u;chip2d(g,e.h.silks,e.n,cx,yy+rh/2-18*u,36*u,e.mine);
    g.fillStyle='#fff';g.font=font(700,26*u);g.fillText(e.h.name,cx+48*u,yy+rh/2+9*u,cw-(cx-x)-150*u);
    g.textAlign='right';g.fillStyle='#ff9a72';g.font=font(700,24*u);g.fillText(right,x+cw-26*u,yy+rh/2+9*u);g.textAlign='left';
  });
  g.textAlign='center';g.fillStyle='#9fbcae';g.font=font(500,15*u);g.fillText('Furlong',W3/2,y+ch-18*u,cw-32*u);
  g.textAlign='left';g.globalAlpha=1;
}
