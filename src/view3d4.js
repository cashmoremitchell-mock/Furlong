/* ================= Trophies and the presentation ================= */
// The feature races get a trophy of their own; any other Group 1 you win gets a classic gold cup. No sponsor names on any of them.
const TROPHY_RACES={'Melbourne Cup':'mcup','Caulfield Cup':'ccup','W.S. Cox Plate':'plate','Golden Slipper Stakes':'slipper','The Everest':'everest','Golden Eagle':'eagle','Epsom Handicap':'epsom',
  'Hong Kong Vase':'hkvase','Hong Kong Sprint':'hksprint','Hong Kong Cup':'hkcup','Gold Cup':'ascot','AJC Queen Elizabeth Stakes':'qes','Kentucky Derby':'kderby',"Prix de l'Arc de Triomphe":'arc','King Charles III Stakes':'kcs','Victoria Derby':'vderby','Japan Cup':'jcup','Irish Derby':'iderby','Epsom Derby':'ederby','Saudi Cup':'scup','Dubai World Cup':'dwc','New Zealand Derby':'nzderby','Preakness Stakes':'preak','Belmont Stakes':'belmont'};
const PRES_LEN=12.5,PRES_BURST=5.2,DAIS_H=.35;
function trophyKind(r){return (r&&TROPHY_RACES[r.nm])||'cup';}
function isMajorTrophy(r){return !!(r&&TROPHY_RACES[r.nm]);}
let TROPHY_ENV=null,SPARK_TEX=null;
function trophyEnv(){ // a soft racecourse panorama for the metal to reflect: sky, a bright horizon, stands, turf
  if(TROPHY_ENV)return TROPHY_ENV;
  const t=texCanvas(512,256,(c,w,h)=>{
    const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#8fbbe6');gr.addColorStop(.4,'#e8f3ff');gr.addColorStop(.5,'#ffffff');gr.addColorStop(.53,'#7d9b62');gr.addColorStop(1,'#203a1a');
    c.fillStyle=gr;c.fillRect(0,0,w,h);
    c.fillStyle='rgba(38,40,48,.9)';for(let i=0;i<9;i++){const x=i*57+13,ww=20+(i*37)%30,hh=12+(i*23)%22;c.fillRect(x,h*.5-hh,ww,hh);}
    const sg=c.createRadialGradient(w*.3,h*.17,0,w*.3,h*.17,44);sg.addColorStop(0,'rgba(255,255,240,1)');sg.addColorStop(1,'rgba(255,255,240,0)');c.fillStyle=sg;c.fillRect(0,0,w,h);
    c.fillStyle='rgba(255,255,255,.95)';c.fillRect(w*.62,h*.08,70,12);c.fillRect(w*.08,h*.3,44,7);c.fillRect(w*.86,h*.22,30,30);});
  t.mapping=THREE.EquirectangularReflectionMapping;TROPHY_ENV=t;return t;}
function trophyMats(){
  const T=THREE,env=trophyEnv(),S=(o)=>new T.MeshStandardMaterial({envMap:env,...o});
  return {gold:S({color:'#f2c45c',metalness:1,roughness:.18,envMapIntensity:1.3,emissive:'#2a1c02'}),
    silver:S({color:'#f1f4f7',metalness:1,roughness:.08,envMapIntensity:1.25,emissive:'#121416'}),
    chrome:S({color:'#f4f6f8',metalness:1,roughness:.05,envMapIntensity:1.35,flatShading:true,emissive:'#101214'}),
    timber:S({color:'#7a3420',metalness:.1,roughness:.28,envMapIntensity:.4}),
    marble:S({color:'#f3f0ea',metalness:0,roughness:.22,envMapIntensity:.55}),
    black:S({color:'#17191d',metalness:.35,roughness:.22,envMapIntensity:.7})};}
const tLathe=(pts,mat,seg)=>{const m=new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),seg||40),mat);m.castShadow=true;return m;};
const tTube=(pts,r,mat)=>{const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x,y,z])=>new THREE.Vector3(x,y,z||0))),36,r,8,false),mat);m.castShadow=true;return m;};
function engraveTex(lines,col,w,h){return texCanvas(w||512,h||200,(c,W,H)=>{c.clearRect(0,0,W,H);c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;
  for(const [txt,size,y,face] of lines){c.font=`${face==='serif'?'italic 700':'700'} ${size}px ${face==='serif'?'Georgia,"Times New Roman",serif':'"Saira Condensed","Arial Narrow",Arial,sans-serif'}`;c.fillText(txt,W/2,y*H,W*.94);}});}
function tBand(rt,rb,h,y,arc,tex){ // engraving or plaque wrapped round a curved surface, centred on the front (+z)
  const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,32,1,true,-arc/2,arc),new THREE.MeshStandardMaterial({map:tex,transparent:true,depthWrite:false,metalness:.55,roughness:.4,polygonOffset:true,polygonOffsetFactor:-2}));m.position.y=y;return m;}
const ENGRAVE='rgba(112,74,8,.82)',GOLDTXT='#f0c860';
function trophyMCup(M,yr){
  const g=new THREE.Group();
  g.add(tLathe([[0,0],[.3,0],[.3,.03],[.285,.045],[.275,.06],[.27,.17],[.255,.185],[.245,.2],[.24,.21],[0,.21]],M.timber));
  g.add(tLathe([[0,.21],[.23,.21],[.232,.228],[.215,.245],[.17,.285],[.12,.33],[.085,.36],[.065,.385],[.05,.41],[.05,.45],[.068,.47],[.068,.49],[.048,.51],[.036,.6],[.032,.66],[.05,.68],[.062,.7],[.048,.72],[.05,.735],[.12,.755],[.19,.79],[.232,.85],[.247,.92],[.25,.975],[.262,.99],[.25,.995],[.24,.94],[.22,.87],[.12,.8],[0,.785]],M.gold,48));
  for(let i=0;i<3;i++){const h=tTube([[.232,.955],[.31,.975],[.355,.955],[.362,.9],[.35,.85],[.3,.83],[.236,.84]],.012,M.gold);h.scale.z=2.6;const p=new THREE.Group();p.add(h);p.rotation.y=Math.PI/2+i*Math.PI*2/3;g.add(p);}
  g.add(tBand(.2545,.2415,.11,.92,1.45,engraveTex([['Melbourne Cup',78,.36,'serif'],[String(yr),70,.76,'serif']],ENGRAVE)));
  g.add(tBand(.2735,.2735,.07,.115,1.1,engraveTex([['MELBOURNE CUP',120,.52]],GOLDTXT,512,160)));
  g.userData.h=1;return g;}
function trophyCCup(M,yr){
  const g=new THREE.Group();
  g.add(tLathe([[0,0],[.3,0],[.3,.035],[.285,.05],[.285,.07],[.265,.08],[.25,.1],[.24,.17],[.23,.2],[.215,.215],[.222,.232],[.21,.25],[0,.25]],M.timber));
  g.add(tLathe([[0,.25],[.18,.25],[.182,.265],[.165,.28],[.13,.31],[.095,.345],[.07,.375],[.058,.4],[.06,.415],[.045,.43],[.033,.5],[.03,.56],[.044,.58],[.044,.595],[.03,.61],[.028,.63],[.05,.645],[.1,.67],[.15,.72],[.19,.79],[.213,.87],[.224,.95],[.236,.985],[.224,.99],[.212,.93],[.2,.86],[.1,.7],[0,.675]],M.gold,48));
  for(const ry of [0,Math.PI]){const p=new THREE.Group();p.add(tTube([[.15,.725],[.2,.735],[.26,.79],[.29,.9],[.29,1.03],[.26,1.12],[.215,1.15],[.18,1.13],[.175,1.09],[.2,1.075],[.222,1.092]],.014,M.gold));p.rotation.y=ry;g.add(p);}
  g.add(tBand(.2295,.2135,.1,.905,1.5,engraveTex([['Caulfield Cup',78,.36,'serif'],[String(yr),70,.76,'serif']],ENGRAVE)));
  g.add(tBand(.2445,.2505,.06,.135,1.1,engraveTex([['CAULFIELD CUP',120,.52]],GOLDTXT,512,160)));
  g.userData.h=1.15;return g;}
function trophyPlate(M,yr,r){
  const T=THREE,g=new T.Group(),R=.5;
  const st=new T.Mesh(new T.BoxGeometry(.72,.1,.36),M.black);st.position.y=.05;g.add(st);
  const back=new T.Mesh(new T.BoxGeometry(.16,.56,.05),M.black);back.position.set(0,.34,-.13);back.rotation.x=-.2;g.add(back);
  const lip=new T.Mesh(new T.BoxGeometry(.52,.07,.06),M.black);lip.position.set(0,.135,.09);g.add(lip);
  const pl=new T.Group();pl.position.set(0,.13+R,0);pl.rotation.x=Math.PI/2-.2;g.add(pl);
  pl.add(tLathe([[0,0],[.4,0],[.43,.012],[.47,.03],[.5,.04],[.5,.05],[.47,.045],[.43,.024],[.4,.014],[0,.014]],M.silver,64));
  const ring=new T.Mesh(new T.TorusGeometry(.4,.006,6,64),M.silver);ring.rotation.x=Math.PI/2;ring.position.y=.016;pl.add(ring);
  const rim=new T.Mesh(new T.TorusGeometry(R,.022,8,72),M.gold);rim.rotation.x=Math.PI/2;rim.position.y=.045;pl.add(rim);
  const N=110,bd=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),M.gold,N),mx=new T.Matrix4(),q=new T.Quaternion(),rr=mulberry(5);   // the crusted gold edge
  for(let i=0;i<N;i++){const a=i/N*Math.PI*2+rr()*.03,s=.016+rr()*.012,rad=R+(rr()-.5)*.012;q.setFromEuler(new T.Euler(rr()*6,rr()*6,0));mx.compose(new T.Vector3(Math.cos(a)*rad,.045+(rr()-.5)*.02,Math.sin(a)*rad),q,new T.Vector3(s,s,s));bd.setMatrixAt(i,mx);}pl.add(bd);
  const med=new T.Mesh(new T.CylinderGeometry(.045,.045,.02,24),M.gold);med.position.set(0,.05,-R-.04);pl.add(med);
  const tx=texCanvas(512,512,(c,W,H)=>{c.clearRect(0,0,W,H);c.textAlign='center';c.textBaseline='middle';c.fillStyle='rgba(22,26,32,.86)';
    c.font='700 54px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.fillText(String(yr),W/2,H*.31);
    c.font='700 104px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.fillText('COX PLATE',W/2,H*.47,W*.8);
    c.font='600 30px "Saira Condensed","Arial Narrow",Arial,sans-serif';c.fillText(`GROUP 1 · W.F.A · ${(r&&r.d)||2040} METRES`,W/2,H*.6,W*.7);
    c.strokeStyle='rgba(22,26,32,.5)';c.lineWidth=3;c.beginPath();c.moveTo(W*.3,H*.54);c.lineTo(W*.7,H*.54);c.stroke();});
  const face=new T.Mesh(new T.CircleGeometry(.39,48),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));face.rotation.x=-Math.PI/2;face.position.y=.0165;pl.add(face);
  g.userData.h=1.16;return g;}
function slipperMesh(mat){ // a court shoe: sole and heel, low sides, a covered toe and a cupped heel
  const T=THREE,g=new T.Group(),s=new T.Shape();
  s.moveTo(.21,0);s.lineTo(.03,0);s.bezierCurveTo(-.03,0,-.07,.125,-.13,.132);s.lineTo(-.2,.135);s.lineTo(-.2,.152);s.lineTo(-.13,.148);s.bezierCurveTo(-.06,.14,-.02,.014,.03,.014);s.lineTo(.205,.014);s.quadraticCurveTo(.218,.008,.21,0);
  const wOf=x=>.04*(x>.12?Math.max(.3,1-(x-.12)/.1*.7):x<-.14?.78:1);
  const geo=new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false,curveSegments:12});geo.translate(0,0,-.04);
  const p=geo.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)*wOf(p.getX(i))/.04);geo.computeVertexNormals();
  g.add(new T.Mesh(geo,mat));
  const heel=new T.Mesh(new T.CylinderGeometry(.022,.011,.135,10),mat);heel.position.set(-.178,.068,0);g.add(heel);
  const C=new T.SplineCurve([[-.2,.152],[-.15,.148],[-.09,.125],[-.04,.06],[.02,.018],[.1,.014],[.212,.014]].map(([x,y])=>new T.Vector2(x,y)));
  const sm=(a,b,x)=>{const k=Math.min(1,Math.max(0,(x-a)/(b-a)));return k*k*(3-2*k);};
  const phiOf=x=>1.15+(.42-1.15)*sm(-.14,-.07,x)+(Math.PI/2-.42)*sm(.02,.1,x),hvOf=x=>(.066-.006*sm(-.14,-.06,x))*(1-.8*sm(.15,.215,x));
  const wallW=x=>wOf(x)*Math.sqrt(sm(-.2,-.165,x))*.98+.001;
  const N=40,Mj=8,pos=[],idx=[];
  for(const side of [1,-1]){const base=pos.length/3;
    for(let i=0;i<=N;i++){const c=C.getPoint(i/N),x=c.x,phi=phiOf(x),hv=hvOf(x),w=wallW(x);
      for(let j=0;j<=Mj;j++){const th=phi*j/Mj;pos.push(x,c.y+Math.sin(th)*hv,side*Math.cos(th)*w);}}
    for(let i=0;i<N;i++)for(let j=0;j<Mj;j++){const a=base+i*(Mj+1)+j,b=a+Mj+1;idx.push(a,b,a+1,b,b+1,a+1);}}
  const ug=new T.BufferGeometry();ug.setAttribute('position',new T.Float32BufferAttribute(pos,3));ug.setIndex(idx);ug.computeVertexNormals();
  const um=mat.clone();um.side=T.DoubleSide;g.add(new T.Mesh(ug,um));
  for(const sd of [-1,1]){const lp=new T.Mesh(new T.TorusGeometry(.017,.006,6,12),mat);lp.position.set(.07,.075,sd*.02);lp.rotation.set(Math.PI/2,0,sd*.6);g.add(lp);}
  const kn=new T.Mesh(new T.SphereGeometry(.009,8,6),mat);kn.position.set(.07,.075,0);g.add(kn);
  g.traverse(o=>{if(o.isMesh)o.castShadow=true;});return g;}
function trophySlipper(M,yr){
  const g=new THREE.Group();
  g.add(tLathe([[0,0],[.21,0],[.21,.03],[.19,.045],[.185,.3],[.2,.315],[.2,.34],[0,.34]],M.marble));
  const band=new THREE.Mesh(new THREE.TorusGeometry(.187,.007,6,40),M.gold);band.rotation.x=Math.PI/2;band.position.y=.285;g.add(band);
  g.add(tBand(.1885,.1885,.09,.17,1.5,engraveTex([['GOLDEN SLIPPER',96,.34],[String(yr),80,.76]],GOLDTXT,512,200)));
  const sh=slipperMesh(M.gold);sh.scale.setScalar(1.6);sh.position.set(.03,.34,0);sh.rotation.y=.3;g.add(sh);
  g.userData.h=.66;return g;}
function trophyEverest(M,yr){
  const T=THREE,g=new T.Group();
  const base=new T.Mesh(new T.BoxGeometry(.58,.16,.34),M.black);base.position.y=.08;g.add(base);
  const pq=new T.Mesh(new T.PlaneGeometry(.52,.13),new T.MeshStandardMaterial({map:engraveTex([[`THE EVEREST  ${yr}`,120,.52]],GOLDTXT,768,150),transparent:true,depthWrite:false,metalness:.6,roughness:.35}));pq.position.set(0,.08,.171);g.add(pq);
  const peak=(r,h,x,z,sd)=>{const geo=new T.ConeGeometry(r,h,7,3),p=geo.attributes.position;   // faceted chrome peaks
    for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i);if(Y>h/2-.001)continue;const k=Math.sin(Math.round(X*997)*12.9898+Math.round(Y*991)*78.233+Math.round(Z*983)*37.719+sd)*43758.5453,f=.8+(k-Math.floor(k))*.4;p.setX(i,X*f);p.setZ(i,Z*f);}
    const m=new T.Mesh(geo,M.chrome);m.position.set(x,.16+h/2,z);m.castShadow=true;return m;};
  g.add(peak(.2,.5,0,0,1),peak(.15,.3,-.16,.04,2),peak(.13,.26,.165,-.02,3),peak(.1,.18,.07,.1,4));
  const pole=new T.Mesh(new T.CylinderGeometry(.005,.005,.17,6),M.gold);pole.position.set(0,.735,0);g.add(pole);
  const fg=new T.PlaneGeometry(.11,.068,8,1),fp=fg.attributes.position;for(let i=0;i<fp.count;i++){const x=fp.getX(i)+.055;fp.setZ(i,Math.sin(x*40)*.008);}fg.computeVertexNormals();
  const flag=new T.Mesh(fg,M.gold.clone());flag.material.side=T.DoubleSide;flag.position.set(.058,.78,0);g.add(flag);
  g.userData.h=.82;return g;}
function trophyCup(M,yr,r){
  const g=new THREE.Group();
  g.add(tLathe([[0,0],[.26,0],[.26,.03],[.245,.045],[.24,.15],[.225,.165],[.215,.18],[0,.18]],M.timber));
  g.add(tLathe([[0,.18],[.19,.18],[.18,.21],[.06,.26],[.045,.43],[.07,.47],[.2,.53],[.245,.72],[.24,.8],[.255,.81],[.235,.805],[.225,.72],[.18,.56],[0,.53]],M.gold,48));
  for(const ry of [0,Math.PI]){const p=new THREE.Group();p.add(tTube([[.232,.73],[.31,.75],[.345,.69],[.305,.61],[.212,.59]],.014,M.gold));p.rotation.y=ry;g.add(p);}
  g.add(tBand(.2465,.2285,.1,.665,1.5,engraveTex([[(r&&r.nm)||'Group 1',70,.36,'serif'],[String(yr),62,.76,'serif']],ENGRAVE)));
  g.userData.h=.82;return g;}
function trophyEpsom(M,yr){ // a silver covered cup: gadrooned bowl, strap handles with thumb scrolls, a domed lid and urn finial, on a black plinth
  const T=THREE,g=new T.Group();
  g.add(tLathe([[0,0],[.22,0],[.222,.018],[.212,.03],[.206,.15],[.19,.162],[0,.162]],M.black,48));
  g.add(tBand(.2135,.2135,.07,.09,1.05,engraveTex([['EPSOM HANDICAP',112,.52]],'#e9edf0',512,160)));
  g.add(tLathe([[0,.162],[.162,.162],[.168,.178],[.152,.192],[.112,.222],[.077,.256],[.061,.28],[.063,.298],[.048,.314],[.04,.355],[.044,.375],[.062,.387],[.046,.402],[.05,.418],[.1,.44],[.15,.48],[.185,.54],[.2,.6],[.205,.66],[.2,.72],[.19,.76],[.186,.778],[.2,.792],[.206,.806],[.192,.812],[.18,.79],[0,.79]],M.silver,56));
  g.add(tLathe([[0,.806],[.198,.806],[.204,.818],[.19,.832],[.168,.852],[.138,.88],[.1,.904],[.068,.914],[.05,.92],[.056,.934],[.04,.944],[.03,.955],[.044,.972],[.05,.998],[.042,1.026],[.024,1.047],[.009,1.062],[0,1.068]],M.silver,48));
  const N=30,gd=new T.InstancedMesh(new T.SphereGeometry(1,10,8),M.silver,N),o=new T.Object3D();   // the gadroons round the bottom of the bowl
  for(let i=0;i<N;i++){const a=i/N*Math.PI*2;o.position.set(Math.cos(a)*.163,.5,Math.sin(a)*.163);o.rotation.set(0,-a,-.52,'YZX');o.scale.set(.014,.058,.019);o.updateMatrix();gd.setMatrixAt(i,o.matrix);}
  g.add(gd);
  for(const [rr,y,t] of [[.204,.6,.007],[.188,.778,.006],[.172,.85,.005],[.062,.388,.007]]){const b=new T.Mesh(new T.TorusGeometry(rr,t,6,56),M.silver);b.rotation.x=Math.PI/2;b.position.y=y;g.add(b);}   // beaded rings
  for(const ry of [0,Math.PI]){const p=new T.Group();
    const h=tTube([[.188,.745],[.245,.77],[.3,.75],[.318,.68],[.3,.6],[.25,.555],[.19,.55]],.012,M.silver);h.scale.z=2.2;p.add(h);
    const c=tTube([[.245,.77],[.282,.8],[.305,.822],[.298,.842],[.278,.838],[.274,.82]],.01,M.silver);c.scale.z=2;p.add(c);
    p.rotation.y=ry;g.add(p);}
  g.add(tBand(.2075,.2075,.1,.665,1.35,engraveTex([['Epsom Handicap',76,.36,'serif'],[String(yr),66,.76,'serif']],'rgba(36,40,48,.82)')));
  g.userData.h=1.07;return g;}
function horseBust(mat,s){ // a stylised horse's head and neck, nose to +x, the cut of the neck on y=0
  const T=THREE,sh=new T.Shape(),P=[[.12,0],[.2,.2],[.3,.42],[.38,.55],[.45,.63],[.6,.6],[.88,.46],[.98,.52],[1.0,.62],[.95,.72],[.42,1.2],[.36,1.28],[.3,1.44],[.25,1.25],[.12,1.12],[-.08,.86],[-.25,.45],[-.32,0]];
  sh.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++)sh.lineTo(P[i][0],P[i][1]);sh.lineTo(P[0][0],P[0][1]);
  const geo=new T.ExtrudeGeometry(sh,{depth:.22,bevelEnabled:true,bevelThickness:.09,bevelSize:.07,bevelSegments:4,curveSegments:8});geo.translate(-.4,0,-.11);geo.computeVertexNormals();
  const g=new T.Group(),m=new T.Mesh(geo,mat);m.castShadow=true;g.add(m);
  const mane=tTube([[.22-.4,1.22,0],[.08-.4,1.08,0],[-.1-.4,.82,0],[-.26-.4,.42,0],[-.31-.4,.06,0]],.055,mat);g.add(mane);
  for(const z of [.2,-.2]){const e=new T.Mesh(new T.SphereGeometry(.04,8,6),mat);e.position.set(.5-.4,1.0,z);e.scale.z=.5;g.add(e);const n=new T.Mesh(new T.SphereGeometry(.035,8,6),mat);n.position.set(.93-.4,.6,z*.9);n.scale.z=.4;g.add(n);}
  g.scale.setScalar(s);return g;}
function trophyHKVase(M,yr){ // a silver urn with horses' heads for handles, leaves round the bowl, on a dark timber plinth banded in silver
  const T=THREE,g=new T.Group();
  const dk=M.timber.clone();dk.color.set('#3b2016');g.add(tLathe([[0,0],[.25,0],[.252,.03],[.236,.042],[.236,.2],[.246,.212],[.246,.23],[0,.23]],dk,48));
  g.add(tLathe([[.2365,.165],[.2405,.168],[.2405,.204],[.2365,.207]],M.silver,48));
  g.add(tBand(.2415,.2415,.034,.186,1.1,engraveTex([['HONG KONG VASE',120,.52]],'rgba(30,34,40,.9)',512,140)));
  g.add(tLathe([[0,.23],[.2,.23],[.204,.245],[.186,.26],[.14,.29],[.1,.315],[.076,.34],[.065,.37],[.076,.386],[.06,.4],[.055,.42],[.08,.44],[.13,.47],[.17,.52],[.19,.58],[.195,.66],[.19,.74],[.186,.78],[.19,.8],[.205,.815],[.21,.85],[.2,.868],[.196,.88],[.206,.9],[0,.9]],M.silver,56));
  g.add(tLathe([[0,.9],[.2,.9],[.19,.915],[.15,.93],[.1,.945],[.062,.956],[.05,.97],[.062,.985],[.05,1.0],[.02,1.01],[0,1.012]],M.silver,48));
  const wr=new T.Mesh(new T.TorusGeometry(.04,.009,6,24),M.silver);wr.position.y=1.05;g.add(wr);
  const N=22,lv=new T.InstancedMesh(new T.ConeGeometry(1,1,4),M.silver,N),o=new T.Object3D();   // leaves cupping the bowl
  for(let i=0;i<N;i++){const a=i/N*Math.PI*2;o.position.set(Math.cos(a)*.152,.505,Math.sin(a)*.152);o.rotation.set(0,-a,-.62,'YZX');o.scale.set(.032,.1,.012);o.updateMatrix();lv.setMatrixAt(i,o.matrix);}g.add(lv);
  for(const [rr,y,t] of [[.19,.585,.006],[.188,.78,.006],[.21,.85,.006],[.078,.386,.006]]){const b=new T.Mesh(new T.TorusGeometry(rr,t,6,56),M.silver);b.rotation.x=Math.PI/2;b.position.y=y;g.add(b);}
  for(const sd of [1,-1]){const h=horseBust(M.silver,.155);h.position.set(sd*.2,.8,0);h.rotation.set(0,sd>0?0:Math.PI,.12);g.add(h);}
  g.add(tBand(.1985,.1985,.11,.665,1.25,engraveTex([['Hong Kong Vase',76,.36,'serif'],[String(yr),66,.76,'serif']],'rgba(36,40,48,.82)')));
  g.userData.h=1.07;return g;}
function trophyAscot(M,yr){ // a gold covered cup with straight flat handles and a crown engraved above the words, on a tall black plinth
  const T=THREE,g=new T.Group();
  g.add(tLathe([[0,0],[.27,0],[.272,.03],[.255,.045],[.24,.06],[.235,.3],[.225,.31],[0,.31]],M.black,56));
  g.add(tLathe([[0,.31],[.2,.31],[.205,.325],[.17,.345],[.11,.37],[.07,.4],[.05,.44],[.042,.48],[.05,.49],[.055,.505],[.05,.52],[.045,.53],[.06,.545],[.09,.555],[.13,.58],[.17,.63],[.2,.7],[.215,.78],[.222,.86],[.225,.93],[.235,.95],[.238,.97],[.226,.975],[0,.975]],M.gold,56));
  g.add(tLathe([[0,.975],[.24,.975],[.245,.99],[.23,1.0],[.2,1.02],[.15,1.05],[.11,1.075],[.09,1.1],[.08,1.13],[.07,1.16],[.05,1.175],[.04,1.18],[.045,1.2],[.035,1.215],[.03,1.235],[.04,1.25],[.034,1.27],[.02,1.29],[.012,1.31],[0,1.32]],M.gold,48));
  const fr=engraveTex([['✦  ✦  ✦  ✦  ✦  ✦  ✦  ✦  ✦  ✦  ✦  ✦',90,.52]],'rgba(112,74,8,.9)',1024,120);g.add(tBand(.2385,.2385,.022,.958,Math.PI*2,fr));   // the decorated band under the lid
  for(const [rr,y,t] of [[.238,.947,.005],[.238,.969,.005],[.052,.505,.008]]){const b=new T.Mesh(new T.TorusGeometry(rr,t,6,56),M.gold);b.rotation.x=Math.PI/2;b.position.y=y;g.add(b);}
  for(const ry of [0,Math.PI]){const p=new T.Group();const bar=tTube([[.222,.93],[.285,.955],[.37,.995]],.016,M.gold);bar.scale.z=1.7;p.add(bar);p.add(tTube([[.228,.93],[.236,.86],[.226,.8],[.212,.76]],.009,M.gold));p.rotation.y=ry;g.add(p);}
  const tx=texCanvas(512,420,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle=ENGRAVE;c.strokeStyle=ENGRAVE;c.lineWidth=5;const cx=W/2;   // a plain crown, then the words
    c.beginPath();c.moveTo(cx-40,112);c.lineTo(cx-46,62);c.lineTo(cx-22,84);c.lineTo(cx,52);c.lineTo(cx+22,84);c.lineTo(cx+46,62);c.lineTo(cx+40,112);c.closePath();c.fill();c.fillRect(cx-42,116,84,10);
    for(const x of [-46,0,46])c.beginPath(),c.arc(cx+x,x?58:48,7,0,7),c.fill();
    c.textAlign='center';c.textBaseline='middle';c.font='600 52px Georgia,"Times New Roman",serif';c.fillText('THE GOLD CUP',cx,196,W*.94);c.fillText('ROYAL ASCOT',cx,262,W*.94);c.fillText(String(yr),cx,328);});
  g.add(tBand(.231,.207,.24,.79,1.05,tx));
  g.userData.h=1.32;return g;}
function trophyQES(M,yr){ // a polished horseshoe standing open-end up, a rose-gold horse's head inside it, on a clear block
  const T=THREE,g=new T.Group(),rose=new T.MeshStandardMaterial({envMap:trophyEnv(),color:'#efb08f',metalness:1,roughness:.2,envMapIntensity:1.25,emissive:'#2a140a'});
  const glass=new T.MeshStandardMaterial({color:'#dfeef5',metalness:.1,roughness:.05,transparent:true,opacity:.4,envMap:trophyEnv(),envMapIntensity:1});
  g.add(new T.Mesh(new T.BoxGeometry(.46,.03,.2),M.silver));g.children[0].position.y=.015;
  const blk=new T.Mesh(new T.BoxGeometry(.42,.15,.17),glass);blk.position.y=.105;g.add(blk);const top=new T.Mesh(new T.BoxGeometry(.44,.02,.19),M.silver);top.position.y=.19;g.add(top);
  const pt=new T.Mesh(new T.PlaneGeometry(.36,.11),new T.MeshBasicMaterial({map:engraveTex([['QUEEN ELIZABETH STAKES',64,.36],[`GROUP 1 · RANDWICK · ${yr}`,44,.72]],'rgba(30,34,40,.88)',512,160),transparent:true,depthWrite:false}));pt.position.set(0,.105,.0855);g.add(pt);
  const R=.33,r=.235,a0=Math.PI/2+.5,a1=Math.PI/2-.5+Math.PI*2,sh=new T.Shape();sh.absarc(0,0,R,a0,a1,false);sh.absarc(0,0,r,a1,a0,true);
  const hs=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:true,bevelThickness:.014,bevelSize:.012,bevelSegments:3,curveSegments:40}),M.chrome);hs.geometry.translate(0,0,-.025);hs.position.y=.2+R+.012;hs.castShadow=true;g.add(hs);
  for(const a of [a0,a1]){const c=new T.Mesh(new T.BoxGeometry(.13,.045,.085),M.chrome);c.position.set(Math.cos(a)*(R+r)/2,.2+R+.012+Math.sin(a)*(R+r)/2,0);c.rotation.z=a+Math.PI/2;g.add(c);}   // square heels
  for(let i=0;i<8;i++){const a=a0+.35+(a1-a0-.7)*i/7,n=new T.Mesh(new T.CylinderGeometry(.009,.009,.1,8),M.black);n.rotation.x=Math.PI/2;n.position.set(Math.cos(a)*(R+r)/2,.2+R+.012+Math.sin(a)*(R+r)/2,0);g.add(n);}   // nail holes
  const hb=horseBust(rose,.3);hb.position.set(-.01,.2+.13,0);hb.rotation.y=-.35;g.add(hb);
  g.userData.h=.9;return g;}
function trophyKDerby(M,yr){ // a tall covered urn, silver with gold leaves and handles, a medallion on the front and a gold horse and rider on the lid
  const T=THREE,g=new T.Group();
  g.add(tLathe([[0,0],[.17,0],[.175,.012],[.165,.022],[.13,.035],[.095,.05],[.07,.07],[.058,.09],[0,.09]],M.silver,48));
  g.add(tLathe([[0,.09],[.06,.09],[.075,.11],[.08,.14],[.07,.17],[.05,.19],[.042,.2],[0,.2]],M.gold,40));
  const N=14,lv=new T.InstancedMesh(new T.ConeGeometry(1,1,4),M.gold,N),o=new T.Object3D();
  for(let i=0;i<N;i++){const a=i/N*Math.PI*2;o.position.set(Math.cos(a)*.07,.15,Math.sin(a)*.07);o.rotation.set(0,-a,-.35,'YZX');o.scale.set(.026,.09,.01);o.updateMatrix();lv.setMatrixAt(i,o.matrix);}g.add(lv);
  g.add(tLathe([[0,.2],[.05,.2],[.06,.21],[.05,.22],[.07,.24],[.11,.29],[.145,.37],[.168,.46],[.178,.55],[.18,.62],[.176,.68],[.17,.71],[0,.71]],M.silver,56));
  for(const [rr,y,t] of [[.172,.71,.008],[.052,.215,.008]]){const b=new T.Mesh(new T.TorusGeometry(rr,t,6,56),M.gold);b.rotation.x=Math.PI/2;b.position.y=y;g.add(b);}
  g.add(tLathe([[0,.712],[.185,.712],[.19,.722],[.175,.73],[.15,.745],[.115,.77],[.085,.8],[.07,.82],[0,.82]],M.silver,48));
  g.add(tLathe([[0,.82],[.07,.82],[.09,.83],[.095,.845],[.08,.855],[.06,.86],[0,.86]],M.gold,40));
  for(const ry of [0,Math.PI]){const p=new T.Group(),h=tTube([[.172,.7],[.215,.705],[.238,.67],[.232,.6],[.2,.55],[.172,.53]],.011,M.gold);h.scale.z=1.8;p.add(h);p.rotation.y=ry;g.add(p);}
  const mdT=texCanvas(256,256,(c,W,H)=>{c.fillStyle='#e6e9ec';c.fillRect(0,0,W,H);c.fillStyle='rgba(36,40,48,.88)';c.textAlign='center';c.textBaseline='middle';c.font='700 44px Georgia,serif';c.fillText('KENTUCKY',W/2,H*.36,W*.8);c.fillText('DERBY',W/2,H*.55);c.font='600 34px Georgia,serif';c.fillText(String(yr),W/2,H*.74);});
  const md=new T.Mesh(new T.CircleGeometry(.07,40),new T.MeshStandardMaterial({map:mdT,color:'#f2f4f6',metalness:.55,roughness:.28,envMap:trophyEnv(),envMapIntensity:1}));md.position.set(0,.5,.176);g.add(md);
  const mr=new T.Mesh(new T.TorusGeometry(.07,.007,6,40),M.gold);mr.position.set(0,.5,.176);g.add(mr);
  const hr=royalHorse(960,true);hr.g.traverse(m=>{if(m.isMesh&&m.visible)m.material=M.gold;});hr.g.scale.setScalar(.075);hr.g.position.set(0,.86,0);g.add(hr.g);
  g.userData.h=1.0;return g;}
function rRect(w,h,r){const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s;}
function trophyArc(M,yr){ // the triumphal arch in silver, sculpture panels on its piers and shields along the attic, standing on a tray with four feet
  const T=THREE,g=new T.Group(),S=M.silver.clone(),dark=new T.MeshStandardMaterial({color:'#5d636b',metalness:.8,roughness:.45}),add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);o.castShadow=true;g.add(o);return o;};S.color.set('#d6dade');S.roughness=.16;
  const plate=new T.Mesh(new T.ExtrudeGeometry(rRect(.66,.42,.06),{depth:.02,bevelEnabled:true,bevelThickness:.004,bevelSize:.004,bevelSegments:2}),S);plate.rotation.x=-Math.PI/2;plate.position.y=.065;g.add(plate);
  const rimS=rRect(.66,.42,.06);rimS.holes.push(rRect(.62,.38,.045));const rim=new T.Mesh(new T.ExtrudeGeometry(rimS,{depth:.016,bevelEnabled:true,bevelThickness:.003,bevelSize:.003,bevelSegments:2}),S);rim.rotation.x=-Math.PI/2;rim.position.y=.085;g.add(rim);
  for(const [x,z] of [[-.28,-.16],[.28,-.16],[-.28,.16],[.28,.16]]){add(new T.SphereGeometry(.022,12,10),S,x,.022,z);add(new T.CylinderGeometry(.012,.02,.03,10),S,x*.98,.05,z*.98);
    const sc=tTube([[x*.96,.064,z*.96],[x*1.06,.06,z*1.08],[x*1.1,.045,z*1.12],[x*1.06,.036,z*1.08]],.006,S);g.add(sc);}   // ball-and-scroll feet
  const y0=.085,W=.34,D=.17,H=.3,sh=new T.Shape();sh.moveTo(-W/2,0);sh.lineTo(-.07,0);sh.lineTo(-.07,.165);sh.absarc(0,.165,.07,Math.PI,0,true);sh.lineTo(.07,0);sh.lineTo(W/2,0);sh.lineTo(W/2,H);sh.lineTo(-W/2,H);sh.lineTo(-W/2,0);
  const body=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:true,bevelThickness:.003,bevelSize:.003,bevelSegments:1,curveSegments:20}),S);body.geometry.translate(0,0,-D/2);body.position.y=y0;body.castShadow=true;g.add(body);
  const side=new T.Shape();side.moveTo(-.035,0);side.lineTo(-.035,.095);side.absarc(0,.095,.035,Math.PI,0,true);side.lineTo(.035,0);side.lineTo(-.035,0);
  for(const sd of [1,-1]){const m=new T.Mesh(new T.ShapeGeometry(side,12),dark);m.position.set(sd*(W/2+.0035),y0+.03,0);m.rotation.y=sd*Math.PI/2;g.add(m);}   // the smaller arches through the ends
  for(const z of [D/2+.0035,-D/2-.0035]){const sz=Math.sign(z);for(const x of [-.12,.12]){   // sculpture groups on the piers, and the panels above them
    add(new T.BoxGeometry(.07,.116,.006),S,x,y0+.115,z);add(new T.BoxGeometry(.058,.1,.004),dark,x,y0+.115,z+sz*.003);
    for(const [dx,dy,sx,sy] of [[-.012,-.02,.011,.03],[.011,-.016,.01,.028],[0,.022,.012,.022],[-.016,.03,.006,.012],[.017,.03,.006,.012]]){const f=add(new T.SphereGeometry(1,10,8),S,x+dx,y0+.115+dy,z+sz*.007);f.scale.set(sx,sy,.008);}
    add(new T.BoxGeometry(.074,.044,.006),S,x,y0+.245,z);add(new T.BoxGeometry(.062,.032,.004),dark,x,y0+.245,z+sz*.003);
    for(let k=0;k<4;k++){const f=add(new T.SphereGeometry(1,8,6),S,x-.021+k*.014,y0+.245,z+sz*.006);f.scale.set(.005,.012,.004);}}}
  for(const sd of [-1,1]){const pw=W/2-.07;add(new T.BoxGeometry(pw+.006,.012,D+.012),S,sd*(.07+pw/2+.003),y0+.165,0);add(new T.BoxGeometry(pw+.005,.02,D+.01),S,sd*(.07+pw/2+.0025),y0+.01,0);}   // the impost moulding at the spring of the arch, and the base course
  for(const z of [D/2+.002,-D/2-.002])add(new T.TorusGeometry(.074,.004,6,32,Math.PI),S,0,y0+.165,z);   // moulding round the main arch
  add(new T.BoxGeometry(.362,.02,.192),S,0,.395);
  const fr=engraveTex([['❖ ❖ ❖ ❖ ❖ ❖ ❖ ❖ ❖ ❖ ❖ ❖ ❖ ❖',70,.52]],'rgba(40,44,52,.8)',1024,110);
  for(const sd of [1,-1]){const b=add(new T.BoxGeometry(.346,.04,.18),S,0,.425);const pl=new T.Mesh(new T.PlaneGeometry(.34,.036),new T.MeshBasicMaterial({map:fr,transparent:true,depthWrite:false}));pl.position.set(0,.425,sd*.0905);if(sd<0)pl.rotation.y=Math.PI;g.add(pl);}
  add(new T.BoxGeometry(.362,.015,.192),S,0,.4525);add(new T.BoxGeometry(.34,.06,.175),S,0,.49);add(new T.BoxGeometry(.352,.01,.186),S,0,.525);
  for(const z of [.0885,-.0885])for(let i=0;i<9;i++){const d=add(new T.CylinderGeometry(.009,.009,.004,14),S,-.152+i*.038,.49,z);d.rotation.x=Math.PI/2;}   // shields along the attic
  const et=engraveTex([["PRIX DE L'ARC DE TRIOMPHE · "+yr,96,.55]],'rgba(36,40,48,.85)',1024,100);const ep=new T.Mesh(new T.PlaneGeometry(.42,.03),new T.MeshBasicMaterial({map:et,transparent:true,depthWrite:false}));ep.position.set(0,.085,.2145);g.add(ep);
  g.userData.h=.53;return g;}
function buildTrophy(kind,r){
  const M=trophyMats(),yr=(r&&r.yr)||(G&&G.season)||'';
  const g=kind==='mcup'?trophyMCup(M,yr):kind==='ccup'?trophyCCup(M,yr):kind==='plate'?trophyPlate(M,yr,r):kind==='slipper'?trophySlipper(M,yr):kind==='everest'?trophyEverest(M,yr):kind==='eagle'?trophyEagle(M,yr):kind==='epsom'?trophyEpsom(M,yr):kind==='hkvase'?trophyHKVase(M,yr):kind==='ascot'?trophyAscot(M,yr):kind==='qes'?trophyQES(M,yr):kind==='kderby'?trophyKDerby(M,yr):kind==='arc'?trophyArc(M,yr):kind==='kcs'?trophyKCS(M,yr):kind==='vderby'?trophyVDerby(M,yr):kind==='jcup'?trophyJCup(M,yr):kind==='iderby'?trophyIDerby(M,yr):kind==='ederby'?trophyEDerby(M,yr):kind==='scup'?trophySCup(M,yr):kind==='dwc'?trophyDWC(M,yr):kind==='nzderby'?trophyNZDerby(M,yr):kind==='preak'?trophyPreak(M,yr):kind==='belmont'?trophyBelmont(M,yr):kind==='hksprint'?trophyHKSprint(M,yr):kind==='hkcup'?trophyHKCup(M,yr):trophyCup(M,yr,r);
  const H=g.userData.h,sp=[],sm=new THREE.SpriteMaterial({map:sparkTex(),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true});
  for(let i=0;i<7;i++){const s=new THREE.Sprite(sm),a=-1.1+i*.37;s.position.set(Math.sin(a)*.27,H*(.4+((i*37)%10)/17),Math.cos(a)*.27+.03);s.userData.ph=i*1.9;s.scale.setScalar(0);g.add(s);sp.push(s);}
  g.userData.spark=sp;return g;}
function sparkTex(){if(SPARK_TEX)return SPARK_TEX;SPARK_TEX=texCanvas(64,64,(c,w,h)=>{const gr=c.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.22,'rgba(255,242,200,.7)');gr.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=gr;c.fillRect(0,0,w,h);
  const lg=c.createLinearGradient(0,0,0,h);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(.5,'rgba(255,255,255,1)');lg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=lg;c.fillRect(30.5,0,3,h);
  const lh=c.createLinearGradient(0,0,w,0);lh.addColorStop(0,'rgba(255,255,255,0)');lh.addColorStop(.5,'rgba(255,255,255,1)');lh.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=lh;c.fillRect(0,30.5,w,3);});return SPARK_TEX;}

/* ---- people for the presentation: blocky, but they walk, hand over, clap and lift ---- */
function personFig(o){
  const T=THREE,g=new T.Group(),m=c=>new T.MeshLambertMaterial({color:c}),suit=m(o.suit),skin=m(o.skin||'#e2b590'),shoe=m('#18181a'),legs=[],arms=[],hands=[];
  for(const sx of [-1,1]){
    const lp=new T.Group();lp.position.set(sx*.1,.9,0);const leg=new T.Mesh(new T.BoxGeometry(.14,.88,.16),o.dress?skin:o.check?new T.MeshLambertMaterial({map:morningTex('check')}):m(o.pants||o.suit));leg.position.y=-.44;lp.add(leg);
    const sh=new T.Mesh(new T.BoxGeometry(.13,.07,.26),o.dress?m(o.suit):shoe);sh.position.set(0,-.865,.05);lp.add(sh);g.add(lp);legs.push(lp);
    const ap=new T.Group();ap.position.set(sx*.27,1.42,0);const arm=new T.Mesh(new T.BoxGeometry(.1,.58,.11),suit);arm.position.y=-.29;ap.add(arm);
    const hand=new T.Mesh(new T.SphereGeometry(.052,8,6),skin);hand.position.y=-.62;ap.add(hand);g.add(ap);arms.push(ap);hands.push(hand);}
  const torso=new T.Mesh(new T.BoxGeometry(.44,.6,.25),suit);torso.position.y=1.2;g.add(torso);
  if(o.dress){const sk=new T.Mesh(new T.CylinderGeometry(.21,.34,.55,16),suit);sk.position.y=.72;g.add(sk);}
  else{const sht=new T.Mesh(new T.PlaneGeometry(.12,.3),m('#f4f4f4'));sht.position.set(0,1.33,.126);g.add(sht);const tie=new T.Mesh(new T.BoxGeometry(.04,.25,.012),m(o.tie||'#8b1a1a'));tie.position.set(0,1.3,.132);g.add(tie);}
  const head=new T.Mesh(new T.SphereGeometry(.125,14,10),skin);head.position.y=1.64;g.add(head);
  const hair=new T.Mesh(new T.SphereGeometry(.132,14,8,0,Math.PI*2,0,Math.PI*.52),m(o.hair||'#3a2a1e'));hair.position.y=1.655;hair.rotation.x=-.28;g.add(hair);
  if(o.hat){const hm=m(o.hat),br=new T.Mesh(new T.CylinderGeometry(.21,.21,.015,20),hm),cr=new T.Mesh(new T.CylinderGeometry(.12,.13,.12,16),hm);br.position.y=1.74;cr.position.y=1.8;g.add(br,cr);}
  if(o.fasc){const f=new T.Mesh(new T.SphereGeometry(.06,10,8),m(o.fasc));f.scale.set(1,.6,1.3);f.position.set(.1,1.76,0);g.add(f);}
  if(o.topHat){const hm=m(o.topHat),br=new T.Mesh(new T.CylinderGeometry(.2,.2,.016,24),hm),cr=new T.Mesh(new T.CylinderGeometry(.118,.11,.3,20),hm),bd=new T.Mesh(new T.CylinderGeometry(.113,.113,.05,20),m('#2a2a2a'));br.position.y=1.745;cr.position.y=1.9;bd.position.y=1.785;g.add(br,cr,bd);}
  if(o.tails){for(const sx of [-1,1]){const t=new T.Mesh(new T.BoxGeometry(.2,.52,.04),suit);t.position.set(sx*.1,.78,-.135);t.rotation.x=.14;g.add(t);}   // morning dress: tails, grey double-breasted waistcoat, spotted tie
    const wc=new T.Mesh(new T.PlaneGeometry(.26,.36),new T.MeshLambertMaterial({map:morningTex('waist')}));wc.position.set(0,1.13,.1265);g.add(wc);
    const tie=new T.Mesh(new T.BoxGeometry(.05,.24,.012),new T.MeshLambertMaterial({map:morningTex('tie')}));tie.position.set(0,1.31,.134);g.add(tie);}
  g.traverse(x=>{if(x.isMesh)x.castShadow=true;});
  return {g,legs,arms,hands};}
function poseFig(F,{walk=0,ph=0,armA=0,armB=0,clap=0,t=0}){
  F.legs[0].rotation.x=Math.sin(ph)*.45*walk;F.legs[1].rotation.x=-Math.sin(ph)*.45*walk;
  const sw=Math.sin(ph)*.35*walk;
  F.arms.forEach((a,k)=>{const sx=k?1:-1;let ax=armA+(armA===0?(k?sw:-sw):0),az=-sx*armB;
    if(clap){ax=-1.15;az=-sx*(.42+.22*Math.max(0,Math.sin(t*15)));}
    a.rotation.set(ax,0,az);});}
const lerp3=(a,b,k)=>a+(b-a)*k,ease=k=>k<=0?0:k>=1?1:k*k*(3-2*k);
const turnTo=(o,dx,dz)=>Math.atan2(dx,dz);
function angLerp(a,b,k){let d=b-a;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return a+d*k;}

function buildPresent(){
  if(R3.pres&&R3.pres.g&&R3.pres.g.parent)R3.pres.g.parent.remove(R3.pres.g);R3.pres=null;if(!RV||!RV.r||RV.mode==='demo')return;
  const T=THREE,g=new T.Group();g.visible=false;const u=POSTU+26,off=TW+12,P=place(g,u,off,0);g.rotation.y=Math.atan2(-P.tz,P.tx);const s=sideSign(P),Zc=-s;
  const dais=new T.Mesh(new T.CylinderGeometry(4.6,4.8,DAIS_H,48),new T.MeshLambertMaterial({color:'#0b241d'}));dais.position.y=DAIS_H/2;dais.receiveShadow=true;g.add(dais);
  const ring=new T.Mesh(new T.TorusGeometry(4.7,.07,6,72),new T.MeshBasicMaterial({color:'#ff6a3d'}));ring.rotation.x=Math.PI/2;ring.position.y=DAIS_H+.01;g.add(ring);
  // the trophy table, draped
  const TB=new T.Vector3(3.5,DAIS_H,Zc*1.15),tbl=new T.Group();tbl.position.copy(TB);
  const cloth=new T.Mesh(new T.CylinderGeometry(.5,.62,.92,28),new T.MeshLambertMaterial({color:'#0e2f25'}));cloth.position.y=.46;cloth.castShadow=true;tbl.add(cloth);
  const top=new T.Mesh(new T.CylinderGeometry(.52,.52,.04,28),new T.MeshLambertMaterial({color:'#f5efe1'}));top.position.y=.93;tbl.add(top);
  const trim=new T.Mesh(new T.TorusGeometry(.52,.015,6,40),new T.MeshBasicMaterial({color:'#f2c14e'}));trim.rotation.x=Math.PI/2;trim.position.y=.91;tbl.add(trim);g.add(tbl);
  const kind=trophyKind(RV.r),tro=buildTrophy(kind,RV.r),H=tro.userData.h;tro.position.set(TB.x,TB.y+.95,TB.z);tro.rotation.y=Zc>0?0:Math.PI;g.add(tro);
  // people: the presenter brings it over, your trainer lifts it, the owner joins in
  const mine=RV.field[RV.result?RV.result.order[0]:0]&&RV.field[RV.result?RV.result.order[0]:0].mine;
  const royal=TNAME==='Ascot (UK)';   // Royal Ascot: everyone in top hat and tails
  const wE=RV.field[RV.result?RV.result.order[0]:0],kingOwns=!!(wE&&wE.h.owner==='His Majesty The King');   // the King's own winner: he joins in as the owner
  const Pr=royal&&!kingOwns?kingFig():personFig(royal?{suit:'#1c2233',hair:'#bfbfbf',tails:true,topHat:'#111111'}:{suit:'#1c2a48',tie:'#c9a227',hair:'#bfbfbf'}),   // at Royal Ascot the King presents the trophy
    LK=mine&&G.look?G.look:null,   // your own trainer dresses the way you set them up
    Tr=royal?personFig({suit:'#1c2233',hair:LK?LK.hair:'#5a4030',skin:LK?LK.skin:undefined,tails:true,topHat:'#111111',check:true}):LK?personFig({suit:LK.suit,tie:LK.tie,hair:LK.style==='bald'?LK.skin:LK.hair,skin:LK.skin,dress:LK.outfit==='dress',hat:LK.hat==='none'?undefined:LK.hat==='akubra'?'#6b4a2b':LK.hat==='cap'?LK.tie:shade(LK.suit,.6),fasc:LK.outfit==='dress'&&LK.hat==='none'?LK.tie:undefined}):personFig({suit:'#3b3f45',tie:'#1d5c3a',hat:'#4a3b2a',hair:'#5a4030'}),
    Ow=kingOwns?kingFig():royal?personFig({suit:'#20263a',hair:'#6d4c2f',tails:true,topHat:'#111111',check:true}):personFig({suit:'#c2185b',dress:true,fasc:'#f8bbd0',hair:'#6d4c2f'});
  g.add(Pr.g,Tr.g,Ow.g);
  // banner behind
  const bt=texCanvas(1024,320,(c,w,h)=>{c.fillStyle='#0b241d';c.fillRect(0,0,w,h);c.fillStyle='#ff6a3d';c.fillRect(0,h-22,w,22);
    c.textAlign='center';c.fillStyle='#ff9a72';c.font='700 58px "Saira Condensed",Arial,sans-serif';c.fillText((isMajorTrophy(RV.r)?`${G.season||''} · GROUP 1`:clsName(RV.r.cls||'G1')).toUpperCase(),w/2,64);
    c.fillStyle='#ffffff';c.font='700 100px "Saira Condensed",Arial,sans-serif';c.fillText(RV.r.nm||'',w/2,166,w-60);});   // the lower part stays clear for the trophy going up
  const banner=new T.Mesh(new T.PlaneGeometry(12,3.75),new T.MeshBasicMaterial({map:bt,side:T.DoubleSide}));banner.position.set(.6,3.95,s*6.2);banner.rotation.y=s>0?Math.PI:0;g.add(banner);
  for(const x of [-5.5,6.7]){const pole=new T.Mesh(new T.CylinderGeometry(.08,.08,6.4,8),new T.MeshLambertMaterial({color:'#e8efe9'}));pole.position.set(x,3.2,s*6.2);g.add(pole);}
  // confetti and streamers, held back until the trophy goes up
  const mk=(geo,n)=>{const im=new T.InstancedMesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide}),n),cols=['#f2c14e','#ffffff','#f2c14e','#ff6a3d','#ffe9a8','#8ee6a8'].map(c=>new T.Color(c));for(let i=0;i<n;i++)im.setColorAt(i,cols[i%cols.length]);im.instanceColor.needsUpdate=true;im.frustumCulled=false;g.add(im);return im;};
  const conf=mk(new T.PlaneGeometry(.12,.08),340),strm=mk(new T.PlaneGeometry(.035,.55),46);
  const cs=[];for(let i=0;i<386;i++)cs.push({on:false,x:0,y:-9,z:0,vx:0,vy:0,vz:0,r:Math.random()*6,vr:2+Math.random()*4,st:i>=340});
  g.userData.s=s;R3.dyn.add(g);
  R3.pres={rid:RV.r.id,g,s,Zc,TB,tro,H,kind,Pr,Tr,Ow,conf,strm,cs,burst:false,m:new T.Matrix4(),q:new T.Quaternion(),e:new T.Euler(),v:new T.Vector3(),sc:new T.Vector3(1,1,1),z0:new T.Vector3(0,0,0),w:new T.Vector3()};
}
function handsMid(PR,F){const a=F.hands[0].getWorldPosition(new THREE.Vector3()),b=F.hands[1].getWorldPosition(new THREE.Vector3());return PR.g.worldToLocal(a.add(b).multiplyScalar(.5));}
function presentTick(dt,pt){
  if(!R3.pres||R3.pres.rid!==RV.r.id)buildPresent();
  const PR=R3.pres;if(!PR)return null;const T=THREE,g=PR.g,Zc=PR.Zc,{Pr,Tr,Ow,TB,tro,H}=PR;g.visible=true;
  const front=Zc>0?0:Math.PI,faceX=turnTo(0,-1,0),faceCam=turnTo(0,0,Zc);
  // presenter: waits, lifts the trophy off the table, turns, walks it over, hands it on, steps back and claps
  const PS={x:3.05,z:Zc*.38},PH={x:1.72,z:Zc*1.62},PB={x:2.15,z:Zc*1.95},faceT=turnTo(0,TB.x-PS.x,TB.z-PS.z),faceW=turnTo(0,PH.x-PS.x,PH.z-PS.z);
  let px=PS.x,pz=PS.z,pr=faceT,pw=0,pa=0,pb=0,pclap=0;
  if(pt>=1.3&&pt<2.0){const k=ease((pt-1.3)/.6);pa=-1.25*k;pb=.3*k;}
  else if(pt>=2.0&&pt<3.7){pa=-1.25;pb=.3;pr=angLerp(faceT,faceW,ease((pt-2)/.4));if(pt>=2.3){const k=ease((pt-2.3)/1.25);px=lerp3(PS.x,PH.x,k);pz=lerp3(PS.z,PH.z,k);pw=pt<3.5?1:0;}if(pt>3.45)pr=angLerp(faceW,faceX,ease((pt-3.45)/.25));}
  else if(pt>=3.7){pr=faceX;px=PH.x;pz=PH.z;if(pt<4.3){pa=-1.25;pb=.3;}else{const k=ease((pt-4.3)/.6);px=lerp3(PH.x,PB.x,k);pz=lerp3(PH.z,PB.z,k);pr=angLerp(faceX,turnTo(0,-.6,Zc),k);pw=k<1?.6:0;if(pt>4.7)pclap=1;}}
  Pr.g.position.set(px,DAIS_H,pz);Pr.g.rotation.y=pr;poseFig(Pr,{walk:pw,ph:pt*9,armA:pa,armB:pb,clap:pclap,t:pt});
  // trainer: waits by the horse's shoulder, takes the trophy, turns to the crowd and lifts it high
  let tr=turnTo(0,1,0),ta=0,tb=0;
  if(pt>=3.4&&pt<4.3){const k=ease((pt-3.4)/.5);ta=-1.25*k;tb=.3*k;}
  else if(pt>=4.3){tr=angLerp(turnTo(0,1,0),faceCam,ease((pt-4.3)/.55));const k=ease((pt-4.85)/.65);ta=lerp3(-1.25,-2.95,k);tb=lerp3(.3,.22,k);if(pt>5.6)ta=-2.95+.13*Math.sin((pt-5.6)*3.2);}
  Tr.g.position.set(.8,DAIS_H,Zc*1.55);Tr.g.rotation.y=tr;poseFig(Tr,{armA:ta,armB:tb});
  // owner: claps from the handover, a little bounce once it's up
  Ow.g.position.set(-.35,DAIS_H+(pt>PRES_BURST?Math.abs(Math.sin(pt*6.5))*.06:0),Zc*1.95);Ow.g.rotation.y=angLerp(faceCam,turnTo(0,1,Zc*.4),pt<4.3?1:Math.max(0,1-(pt-4.3)/.6));
  poseFig(Ow,{clap:pt>4.2?1:0,t:pt+.4});
  g.updateMatrixWorld(true);
  // where the trophy is
  const onTable=new T.Vector3(TB.x,TB.y+.95,TB.z),hold=f=>handsMid(PR,f).add(new T.Vector3(0,-H*.32,0));let tp;
  if(pt<1.6)tp=onTable;
  else if(pt<2.0)tp=onTable.clone().lerp(hold(Pr),ease((pt-1.6)/.4));
  else if(pt<3.75)tp=hold(Pr);
  else if(pt<4.3)tp=hold(Pr).lerp(hold(Tr),ease((pt-3.75)/.5));
  else if(pt<4.85)tp=hold(Tr);
  else{const up=handsMid(PR,Tr).add(new T.Vector3(0,-H*.1,0)),k=ease((pt-4.85)/.65);tp=hold(Tr).lerp(up,k);}
  tro.position.copy(tp);tro.rotation.y=front+(pt<1.6?Math.sin(pt*.9)*.25:0);
  tro.userData.spark.forEach(sp=>{const v=Math.max(0,Math.sin(pt*3.1+sp.userData.ph));sp.scale.setScalar(Math.pow(v,10)*.2*(pt>PRES_BURST?1.4:1));});
  // the burst
  if(!PR.burst&&pt>=PRES_BURST){PR.burst=true;const C=[[-1.8,.4,Zc*3.1],[2.9,.4,Zc*3.1]];PR.cs.forEach((c,i)=>{const o=C[i%2];c.on=true;c.x=o[0]+(Math.random()-.5)*.3;c.y=o[1];c.z=o[2];c.vx=(i%2?-1:1)*(.3+Math.random()*1.7);c.vy=(c.st?5.5:6.5)+Math.random()*3.8;c.vz=-Zc*(.3+Math.random()*2);});}
  const m=PR.m;let ci=0,si=0;
  for(const c of PR.cs){
    if(c.on){const term=c.st?-.75:-1.1;
      if(c.vy>term){c.vy-=9.8*dt;c.vx*=.985;c.vz*=.985;}else{c.vy=term;c.vx=Math.sin(c.r*.6)*.35;c.vz*=.95;}
      c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;c.r+=c.vr*dt;
      if(c.y<.38&&c.vy<0){c.x=-4.5+Math.random()*11;c.z=Zc*(-1+Math.random()*5.5);c.y=6+Math.random()*3;c.vx=0;c.vz=0;c.vy=term;}
      PR.e.set(c.st?Math.sin(c.r)*.5:c.r,c.r*.7,c.st?Math.sin(c.r*.8)*.6:c.r*.3);PR.q.setFromEuler(PR.e);PR.v.set(c.x,c.y,c.z);m.compose(PR.v,PR.q,PR.sc);}
    else m.compose(PR.z0,PR.q,PR.z0);
    if(c.st)PR.strm.setMatrixAt(si++,m);else PR.conf.setMatrixAt(ci++,m);}
  PR.conf.instanceMatrix.needsUpdate=true;PR.strm.instanceMatrix.needsUpdate=true;
  return g;
}
function presentCam(pt){ // close on the trophy, then the handover, then the lift
  const PR=R3.pres,T=THREE,Zc=PR.Zc,g=PR.g;let look,want,fov=38;
  if(W3/H3<1.2){ // phone, upright: tighter shots that keep the trophy big and clear of the board behind
    if(pt<2.2){look=new T.Vector3(PR.TB.x,PR.TB.y+.95+PR.H*.45,PR.TB.z);const a=.42+pt*.09;want=look.clone().add(new T.Vector3(Math.sin(a)*2.3,.15,Zc*Math.cos(a)*2.3));fov=36;}
    else if(pt<4.45){look=new T.Vector3(1.6,1.45,Zc*1.45);want=look.clone().add(new T.Vector3(-.6,.35,Zc*5.2));fov=40;}
    else{look=new T.Vector3(.75,1.85,Zc*1.25);const a=-.3+(pt-4.45)*.05;want=look.clone().add(new T.Vector3(Math.sin(a)*6.1,1.4,Zc*Math.cos(a)*6.1));fov=42;}
    g.updateMatrixWorld(true);return {want:g.localToWorld(want),look:g.localToWorld(look),fov};}
  if(pt<2.2){look=new T.Vector3(PR.TB.x,PR.TB.y+.95+PR.H*.48,PR.TB.z);const a=.42+pt*.09;want=look.clone().add(new T.Vector3(Math.sin(a)*2.7,.32,Zc*Math.cos(a)*2.7));fov=34;}
  else if(pt<4.45){look=new T.Vector3(1.75,1.3,Zc*1.45);want=look.clone().add(new T.Vector3(-.9,.55,Zc*5.6));}
  else{look=new T.Vector3(.55,1.6,Zc*1.25);const a=-.45+(pt-4.45)*.075;want=look.clone().add(new T.Vector3(Math.sin(a)*7.6,1.2,Zc*Math.cos(a)*7.6));fov=40;}
  g.updateMatrixWorld(true);return {want:g.localToWorld(want),look:g.localToWorld(look),fov};}
function presentCard(g,fs){
  const pt=fs.pt;if(pt>PRES_BURST&&pt<PRES_BURST+.35){g.fillStyle=`rgba(255,255,255,${(1-(pt-PRES_BURST)/.35)*.45})`;g.fillRect(0,0,W3,H3);}
  const u=Math.min(W3,H3)/720,a=clamp((pt-5.7)/.6);if(a<=0)return;
  const F=RV.field,w=F[RV.result.order[0]],r=RV.r,cw=Math.min(W3-40*u,700*u),ch=150*u,x=(W3-cw)/2,y=H3-ch-30*u;
  const tr=w.mine?{name:G.trainer,stable:G.stable}:(()=>{const t=G.rivals&&G.rivals.find(q=>q.id===w.h.trainer);return t?{name:t.name,stable:t.stable||''}:null;})();
  g.globalAlpha=a;g.fillStyle='rgba(7,26,20,.92)';rr(g,x,y,cw,ch,12*u);g.fill();g.fillStyle='#ff6a3d';g.fillRect(x,y,cw,5*u);
  chip2d(g,w.h.silks,w.n,x+22*u,y+30*u,70*u,true);
  g.fillStyle='#ff9a72';g.font=font(700,19*u);g.fillText(isMajorTrophy(r)?`${G.season||''} ${r.nm} WINNER`.toUpperCase().trim():`${clsName(r.cls).toUpperCase()} WINNER`,x+108*u,y+42*u,cw-130*u);
  g.fillStyle='#fff';g.font=font(700,40*u);g.fillText(w.h.name,x+108*u,y+84*u,cw-130*u);
  g.fillStyle='#9fbcae';g.font=font(500,19*u);g.fillText(`${r.nm} · ${w.j?w.j.name:''}${tr?(w.j?' · ':'')+'trained by '+tr.name:''}`,x+108*u,y+114*u,cw-130*u);
  g.fillText(`${FAMOUS[w.h.owner]?'for '+w.h.owner+' · ':''}${tr&&tr.stable?tr.stable+' · ':''}prize ${moneyK(r.prize)}${TNAME==='Ascot (UK)'?' · presented by the King':''}`,x+108*u,y+138*u,cw-130*u);g.globalAlpha=1;
}

/* ================= Royal Randwick: the blue arch at the post, the big stand and the screen ================= */
function randwickPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group();pAt(dg,P,0,-2.6,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const blue=new T.MeshStandardMaterial({color:'#17357a',roughness:.45}),gold=new T.MeshStandardMaterial({color:'#d4ad3a',metalness:.75,roughness:.3}),R=1.85,bw=3.7,b0=2.55,bh=1.35;
  for(const x of [-1.6,1.6]){const p=new T.Mesh(new T.BoxGeometry(.2,b0,.2),blue);p.position.set(x,b0/2,0);p.castShadow=true;dg.add(p);}
  const boardT=texCanvas(1024,384,(c,w,h)=>{c.fillStyle='#17357a';c.fillRect(0,0,w,h);c.strokeStyle='#d4ad3a';c.lineWidth=14;c.strokeRect(18,18,w-36,h-36);
    c.fillStyle='#e6c25a';c.textAlign='center';c.textBaseline='middle';c.font='700 150px Georgia,"Times New Roman",serif';c.fillText('ROYAL RANDWICK',w/2,h/2+6,w-90);});
  const bm=new T.MeshStandardMaterial({map:boardT,roughness:.5});
  const board=new T.Mesh(new T.BoxGeometry(bw,bh,.14),[blue,blue,blue,blue,bm,bm]);board.position.y=b0+bh/2;board.castShadow=true;dg.add(board);
  const archT=texCanvas(1024,512,(c,w,h)=>{c.fillStyle='#17357a';c.fillRect(0,0,w,h);const cx=w/2,cy=h;c.strokeStyle='#d4ad3a';c.lineWidth=12;c.beginPath();c.arc(cx,cy,w*.47,Math.PI,0);c.stroke();c.lineWidth=5;c.beginPath();c.arc(cx,cy,w*.3,Math.PI,0);c.stroke();
    c.fillStyle='#e6c25a';c.font='700 74px Georgia,"Times New Roman",serif';c.textAlign='center';c.textBaseline='middle';const txt='ROYAL  RANDWICK',rad=w*.385,span=Math.PI*.78;
    for(let i=0;i<txt.length;i++){const a=Math.PI+(Math.PI-span)/2+span*(i+.5)/txt.length;c.save();c.translate(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad);c.rotate(a+Math.PI/2);c.fillText(txt[i],0,0);c.restore();}
    c.beginPath();c.arc(cx,cy-w*.12,w*.085,0,7);c.fill();c.fillStyle='#17357a';c.beginPath();c.arc(cx,cy-w*.12,w*.06,0,7);c.fill();});
  const sh=new T.Shape();sh.absarc(0,0,R,0,Math.PI,false);sh.lineTo(R,0);
  const ag=new T.ShapeGeometry(sh,32),uv=ag.attributes.uv,pp=ag.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pp.getX(i)+R)/(2*R),pp.getY(i)/R);
  const am=new T.MeshStandardMaterial({map:archT,roughness:.5});
  for(const sd of [1,-1]){const a=new T.Mesh(ag,am);a.position.set(0,b0+bh,sd*.07);if(sd<0)a.rotation.y=Math.PI;dg.add(a);}
  const edge=new T.Mesh(new T.CylinderGeometry(R,R,.14,40,1,true,-Math.PI/2,Math.PI),blue);edge.rotation.x=-Math.PI/2;edge.position.y=b0+bh;dg.add(edge);
  const rim=new T.Mesh(new T.TorusGeometry(R,.06,8,48,Math.PI),gold);rim.position.y=b0+bh;dg.add(rim);
  const med=new T.Mesh(new T.CylinderGeometry(.42,.42,.12,36),gold);med.rotation.x=Math.PI/2;med.position.y=b0+bh+R+.3;med.castShadow=true;dg.add(med);
  const medIn=new T.Mesh(new T.TorusGeometry(.3,.03,6,36),new T.MeshStandardMaterial({color:'#17357a'}));medIn.position.set(0,b0+bh+R+.3,.07);dg.add(medIn);
  const medIn2=medIn.clone();medIn2.position.z=-.07;dg.add(medIn2);
  // flower beds, red and yellow, along the outside rail either side of the post
  const half=15,bed=new T.Mesh(new T.BoxGeometry(2*half,.34,1),new T.MeshLambertMaterial({color:'#2a4a20'}));pAt(bed,P,0,-1.3,.17);faceAlong(bed,P);g.add(bed);
  const N=420,fl=new T.InstancedMesh(new T.SphereGeometry(.12,6,5),new T.MeshLambertMaterial({color:'#ffffff'}),N),mx=new T.Matrix4(),rr=mulberry(13),red=new T.Color('#d22a2a'),yel=new T.Color('#ffd23f');
  for(let i=0;i<N;i++){const a=(rr()-.5)*2*half,c=(rr()-.5)*.9;const v=pAt(new T.Object3D(),P,a,-1.3+c,.38+rr()*.12).position;mx.makeTranslation(v.x,v.y,v.z);fl.setMatrixAt(i,mx);fl.setColorAt(i,(Math.floor((a+half)/2.5)%2===0)===(c<0)?red:yel);}
  fl.instanceColor.needsUpdate=true;g.add(fl);
  postOf(g,POSTS['Royal Randwick'],TW+1.5,4.4,.85);
}
function randwickStand(g){
  const T=THREE,u=POSTU-70,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s;   // F: the side of the stand that faces the track
  const L=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e||'#000'}),conc=L('#dcdcd6','#3a3a38'),white=L('#f4f4f2','#4a4a48'),glass=L('#4f7396'),seats=crowdMat(190,10),orange=L('#e8901c'),drumM=L('#a9cadf'),dark=L('#3a3f46');
  const box=(w,h,d,x,y,z,m)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);st.add(b);return b;};
  const len=190;
  box(len,9,26,0,4.5,0,conc);box(len,8,21,0,13,-F*2.5,conc);box(len,7,16,0,20.5,-F*5,conc);   // three levels stepping back
  box(len,2.4,.4,0,4.8,F*13.1,glass);box(len,3,.4,0,13.4,F*8.1,glass);box(len,2.6,.4,0,20.6,F*3.1,glass);   // glass fronts
  const terr=(y0,y1,z0,z1)=>{const d=Math.hypot(z1-z0,y1-y0),t=new T.Mesh(new T.BoxGeometry(len,.5,d),seats);t.position.set(0,(y0+y1)/2,(z0+z1)/2);t.rotation.x=Math.atan2(-(y1-y0),z1-z0);st.add(t);};
  terr(1,7,F*20,F*13.4);terr(9.6,15.6,F*15,F*8.4);   // seating terraces out the front
  box(len,.9,.6,0,9.3,F*13.3,white);box(len,.9,.6,0,16.9,F*8.3,white);box(len,.9,.6,0,24.2,F*3.3,white);   // white balcony edges
  const roof=box(len+6,.8,34,0,27,-F*1,white);roof.rotation.x=F*-.04;box(len+6,1.6,.5,0,27,F*16,white);   // cantilevered roof and its fascia
  for(let x=-len/2+10;x<=len/2-10;x+=30)box(.9,26,.9,x,13,-F*11,dark);
  // the tall orange block and the glass drum at the end nearest the post
  box(16,40,20,len/2-9,20,F*2,orange);box(16.3,1.2,20.3,len/2-9,33,F*2,white);
  const drum=new T.Mesh(new T.CylinderGeometry(9,9,27,32),drumM);drum.position.set(len/2+8,13.5,F*1);st.add(drum);
  for(let y=4;y<27;y+=4.5){const b=new T.Mesh(new T.CylinderGeometry(9.15,9.15,.7,32),white);b.position.set(len/2+8,y,F*1);st.add(b);}
  const cap=new T.Mesh(new T.CylinderGeometry(10,10,1,32),white);cap.position.set(len/2+8,27.5,F*1);st.add(cap);
  place(st,u,TW+85,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);
  const signT=texCanvas(1024,96,(c,w,h)=>{c.fillStyle='#0b241d';c.fillRect(0,0,w,h);c.fillStyle='#ff6a3d';c.font='700 74px "Saira Condensed",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('FURLONG',w/2,h/2+4);});
  const sign=new T.Mesh(new T.PlaneGeometry(64,6),new T.MeshBasicMaterial({map:signT}));place(sign,u,TW+85+F*s*16.3,27.2);sign.rotation.y=Math.atan2(-Ps.nx,-Ps.nz);g.add(sign);
  lawnCrowd(st,F,-10,240);randwickScreen(g);return true;}
function randwickScreen(g){venueScreen(g,-55,-42,'ROYAL RANDWICK');}
function venueScreen(g,du,off,title){ // the big screen across the course, showing the race as it's run
  const T=THREE,u=POSTU+du,P=rail(u),sg=new T.Group();pAt(sg,P,0,off,0);sg.rotation.y=Math.atan2(P.nx,P.nz);g.add(sg);
  const W=34,Hh=13,y0=5,frame=new T.MeshLambertMaterial({color:'#1b1e22'});
  const bx=new T.Mesh(new T.BoxGeometry(W+1.6,Hh+1.6,1.2),frame);bx.position.y=y0+Hh/2;sg.add(bx);
  for(const x of [-W*.3,W*.3]){const l=new T.Mesh(new T.BoxGeometry(1.4,y0,1.4),frame);l.position.set(x,y0/2,0);sg.add(l);}
  const cv=document.createElement('canvas');cv.width=768;cv.height=294;const tex=new T.CanvasTexture(cv);
  const scr=new T.Mesh(new T.PlaneGeometry(W,Hh),new T.MeshBasicMaterial({map:tex}));scr.position.set(0,y0+Hh/2,.61);sg.add(scr);
  const back=scr.clone();back.material=new T.MeshLambertMaterial({color:'#1b1e22'});back.position.z=-.61;back.rotation.y=Math.PI;sg.add(back);
  R3.scr={cv,ctx:cv.getContext('2d'),tex,key:'',t:9,title};screenDraw(['idle']);}
function screenDraw(st){
  const S=R3.scr;if(!S)return;const c=S.ctx,w=S.cv.width,h=S.cv.height;
  c.fillStyle='#07120e';c.fillRect(0,0,w,h);c.fillStyle='#ff6a3d';c.fillRect(0,0,w,6);
  const f=(wt,sz)=>`${wt} ${sz}px "Saira Condensed","Arial Narrow",Arial,sans-serif`;c.textBaseline='middle';
  const r=RV&&RV.r,ttl=S.title||'ROYAL RANDWICK',nm=(r&&r.nm)||ttl;
  if(st[0]==='run'){c.fillStyle='#9fbcae';c.font=f(600,30);c.textAlign='left';c.fillText(nm.toUpperCase(),20,34,w*.62);c.textAlign='right';c.fillText(st[1],w-20,34);
    st[2].forEach((o,k)=>{const y=86+k*54;c.textAlign='left';c.fillStyle=k?'#cfe0d6':'#f2c14e';c.font=f(700,40);c.fillText(String(k+1),22,y);
      c.fillStyle=o.c1;c.fillRect(64,y-20,40,40);c.fillStyle=o.c2;c.fillRect(64,y-6,40,12);c.fillStyle='#ffffff';c.font=f(700,40);c.fillText(`${o.n}  ${o.name}`.toUpperCase(),120,y,w-140);});}
  else if(st[0]==='win'){c.textAlign='center';c.fillStyle='#ff9a72';c.font=f(700,40);c.fillText(st[2]?'PHOTO FINISH':'WINNER',w/2,64);c.fillStyle='#ffffff';c.font=f(700,84);c.fillText(st[2]?'PLEASE HOLD TICKETS':st[1].toUpperCase(),w/2,150,w-60);c.fillStyle='#9fbcae';c.font=f(600,32);c.fillText(nm.toUpperCase(),w/2,232,w-60);}
  else{c.textAlign='center';c.fillStyle='#ff6a3d';c.font=f(700,40);c.fillText(ttl,w/2,80);c.fillStyle='#ffffff';c.font=f(700,72);c.fillText(r&&r.nm?r.nm.toUpperCase():'WELCOME',w/2,160,w-60);
    if(r&&r.d){c.fillStyle='#9fbcae';c.font=f(600,32);c.fillText(`${r.d}m · ${r.going||'Good'}`,w/2,232);}}
  S.tex.needsUpdate=true;}
function screenTick(fs,pos,dt){
  const S=R3.scr;if(!S)return;S.t+=dt;if(S.t<.4)return;S.t=0;
  try{let st,key;
    if(fs.phase==='live'&&RV.field&&pos&&pos.length&&fs.moving){const top=[...pos].sort((a,b)=>b.d-a.d).slice(0,4).map(o=>{const e=RV.field[o.i],h=e&&e.h;return {n:e?e.n:o.i+1,name:h?h.name:'',c1:h&&h.silks?h.silks.c1:'#888',c2:h&&h.silks?h.silks.c2:'#fff'};});
      const left=Math.max(0,Math.round(((RV.D||0)-Math.max(...pos.map(o=>o.d)))/10)*10);st=['run',left>0?`${left}m TO GO`:'FINISH',top];key='r'+top.map(o=>o.n).join()+left;}
    else if(RV.result&&RV.field&&['photo','present','results','replay'].includes(fs.phase)){const w=RV.field[RV.result.order[0]];st=['win',w&&w.h?w.h.name:'',fs.phase==='photo'];key='w'+st[1]+st[2];}
    else{st=['idle'];key='i'+(RV&&RV.r?RV.r.nm:'');}
    if(key!==S.key){S.key=key;screenDraw(st);}}catch(e){}
}

/* crowds: a speckle of hats, suits and dresses for the stands and the lawn */
let CROWD_TEX=null;
function crowdTex(){if(CROWD_TEX)return CROWD_TEX;
  const t=texCanvas(512,128,(c,w,h)=>{c.fillStyle='#2b2d33';c.fillRect(0,0,w,h);const cols=['#f4f4f4','#1b1b1b','#22305a','#b3202a','#e05a8a','#d8b48a','#6b4a2a','#3d6b3a','#e8d36a','#8aa0c8','#ffffff','#111111','#c9c9c9'],rr=mulberry(21);
    for(let i=0;i<2600;i++){const x=rr()*w,y=rr()*h;c.fillStyle=cols[Math.floor(rr()*cols.length)];c.fillRect(x,y,2+rr()*2.5,3+rr()*3);if(rr()<.55){c.fillStyle=rr()<.8?'#d8b48a':'#6b4a2a';c.fillRect(x+.5,y-2,2,2);}}});
  t.wrapS=t.wrapT=THREE.RepeatWrapping;CROWD_TEX=t;return t;}
function crowdMat(w,d){const t=crowdTex().clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(Math.max(1,w/9),Math.max(1,d/4));return new THREE.MeshLambertMaterial({map:t});}
function lawnCrowd(st,F,cx,len,zz){const b=new THREE.Mesh(new THREE.BoxGeometry(len,1.8,4),crowdMat(len,2));b.position.set(cx,.9,F*(zz||63));st.add(b);}   // about 20-24m off the outside rail, behind the presentation dais
/* Flemington's stands: the big modern grandstand with its glass levels near the post, a lower wing beyond it, and the older white stand with its canopy */
function flemingtonStand(g){
  const T=THREE,u=POSTU-60,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s;
  const L=(c,e)=>new T.MeshLambertMaterial({color:c,emissive:e||'#000'}),white=L('#efefea','#4a4a48'),off=L('#dcdcd4','#3e3e3a'),glass=L('#3e5552'),glass2=L('#56706c'),dark=L('#2e3236');
  const box=(w,h,d,x,y,z,m)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);st.add(b);return b;};
  const terr=(len,x,y0,y1,z0,z1)=>{const d=Math.hypot(z1-z0,y1-y0),t=new T.Mesh(new T.BoxGeometry(len,.4,d),crowdMat(len,d));t.position.set(x,(y0+y1)/2,(z0+z1)/2);t.rotation.x=Math.atan2(-(y1-y0),z1-z0);st.add(t);};
  const level=(len,cx,y0,h,d,zc,m)=>{box(len,h,d,cx,y0+h/2,zc,m);box(len+2,.9,d+2,cx,y0+h+.45,zc,white);box(len,1.3,1.4,cx,y0+h+1.55,zc+F*(d/2+.3),crowdMat(len,1.3));};
  // main grandstand
  box(130,7,30,20,3.5,0,white);terr(130,20,1,6.6,F*24,F*15.2);
  level(130,20,7,5,26,-F*2,glass);level(130,20,13.2,4.6,22,-F*4,glass);level(130,20,19.2,4.4,18,-F*6,glass);
  box(134,1.2,24,20,25.6,-F*5,white);box(134,1.6,.5,20,25.4,F*7,white);
  // the lower wing toward the post
  box(50,6,24,110,3,-F*2,white);level(50,110,6,5,20,-F*4,glass2);box(52,1,24,110,13,-F*4,white);
  // the older stand, canopy roof
  box(100,9,22,-100,4.5,-F*3,off);terr(100,-100,1,5.2,F*16,F*8.4);terr(100,-100,9.4,14.5,F*8.5,F*1.5);
  box(104,1.6,30,-100,20,F*1,white);box(104,2.4,.5,-100,19.6,F*16,white);
  for(let x=-145;x<=-55;x+=15)box(.8,19,.8,x,9.5,-F*13,dark);
  lawnCrowd(st,F,-10,250);
  const signT=texCanvas(1024,96,(c,w,h)=>{c.fillStyle='#0b241d';c.fillRect(0,0,w,h);c.fillStyle='#ff6a3d';c.font='700 74px "Saira Condensed",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('FURLONG',w/2,h/2+4);});
  const sign=new T.Mesh(new T.PlaneGeometry(56,4.6),new T.MeshBasicMaterial({map:signT}));sign.position.set(20,25.4,F*7.3);if(F<0)sign.rotation.y=Math.PI;st.add(sign);
  place(st,u,TW+85,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}

let MORNING={};
function morningTex(k){if(MORNING[k])return MORNING[k];let t;
  if(k==='check')t=texCanvas(64,64,(c,w,h)=>{c.fillStyle='#e4e4e2';c.fillRect(0,0,w,h);c.fillStyle='#2b2b2e';for(let y=0;y<h;y+=4)for(let x=(y/4%2)*2;x<w;x+=4)c.fillRect(x,y,2,2);});   // houndstooth-ish trousers
  else if(k==='waist')t=texCanvas(128,160,(c,w,h)=>{c.fillStyle='#f4f4f2';c.fillRect(0,0,w,h);c.fillStyle='#777b82';c.beginPath();c.moveTo(0,0);c.lineTo(w*.36,0);c.lineTo(w/2,h*.42);c.lineTo(w*.64,0);c.lineTo(w,0);c.lineTo(w,h);c.lineTo(0,h);c.fill();
    c.fillStyle='rgba(255,255,255,.08)';for(let y=0;y<h;y+=3)c.fillRect(0,y,w,1);c.fillStyle='#cfd2d6';for(let i=0;i<3;i++)for(const x of [w*.36,w*.64]){c.beginPath();c.arc(x,h*.55+i*h*.14,4,0,7);c.fill();}});
  else t=texCanvas(32,96,(c,w,h)=>{c.fillStyle='#14182a';c.fillRect(0,0,w,h);c.fillStyle='#ffffff';for(let y=4;y<h;y+=8)for(let x=(y/8%2)*4+4;x<w;x+=8){c.beginPath();c.arc(x,y,1.4,0,7);c.fill();}});
  if(k==='check'){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,3);}
  MORNING[k]=t;return t;}

/* the Golden Eagle: a gold eagle, wings raised, landing on a gold orb above a black plinth (a design of our own on the race's name) */
function trophyEagle(M,yr){
  const T=THREE,g=new T.Group();
  const base=new T.Mesh(new T.BoxGeometry(.36,.14,.36),M.black);base.position.y=.07;g.add(base);const top=new T.Mesh(new T.BoxGeometry(.3,.04,.3),M.black);top.position.y=.16;g.add(top);
  const pq=new T.Mesh(new T.PlaneGeometry(.32,.11),new T.MeshStandardMaterial({map:engraveTex([['GOLDEN EAGLE',92,.36],[String(yr),78,.78]],GOLDTXT,512,180),transparent:true,depthWrite:false,metalness:.6,roughness:.35}));pq.position.set(0,.07,.181);g.add(pq);
  const ped=new T.Mesh(new T.CylinderGeometry(.04,.055,.08,20),M.gold);ped.position.y=.22;g.add(ped);
  const orb=new T.Mesh(new T.SphereGeometry(.065,24,16),M.gold);orb.position.y=.315;g.add(orb);
  const eg=new T.Group();eg.position.y=.36;g.add(eg);
  const body=new T.Mesh(new T.SphereGeometry(1,20,14),M.gold);body.scale.set(.07,.15,.085);body.position.set(0,.14,.005);body.rotation.x=.18;eg.add(body);
  const head=new T.Mesh(new T.SphereGeometry(.045,16,12),M.gold);head.position.set(0,.3,.05);eg.add(head);
  const beak=new T.Mesh(new T.ConeGeometry(.018,.06,10),M.gold);beak.position.set(0,.29,.1);beak.rotation.x=Math.PI/2+.5;eg.add(beak);
  for(const sx of [-1,1]){const leg=new T.Mesh(new T.CylinderGeometry(.012,.016,.07,8),M.gold);leg.position.set(sx*.03,.0,.015);eg.add(leg);
    for(let k=0;k<3;k++){const t=new T.Mesh(new T.ConeGeometry(.007,.04,6),M.gold);t.position.set(sx*.03+(k-1)*.012,-.03,.035);t.rotation.x=Math.PI/2+.9;eg.add(t);}}
  // wings: a feathered outline, raised high in a V and swept back a little
  const w=new T.Shape();w.moveTo(0,0);w.bezierCurveTo(.04,.2,.22,.44,.46,.56);   // arched leading edge, then the feathers back to the shoulder
  const fe=[[.48,.4],[.41,.41],[.45,.26],[.37,.29],[.39,.12],[.31,.17],[.31,.0],[.23,.07],[.21,-.06],[.14,.01],[.1,-.08],[.05,-.03]];
  for(let i=0;i<fe.length;i+=2){const tip=fe[i],notch=fe[i+1];w.quadraticCurveTo(tip[0]+.02,tip[1]-.03,tip[0],tip[1]);w.lineTo(notch[0],notch[1]);}
  w.lineTo(0,0);
  const wg=new T.ExtrudeGeometry(w,{depth:.016,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:10});wg.translate(0,0,-.008);
  for(const sx of [-1,1]){const piv=new T.Group();piv.position.set(sx*.045,.2,-.01);eg.add(piv);const wing=new T.Mesh(wg,M.gold);wing.scale.set(sx,1,1);wing.rotation.set(0,sx*-.3,sx*.12);piv.add(wing);wing.castShadow=true;}
  const tail=new T.Shape();tail.moveTo(-.02,0);tail.lineTo(-.06,-.12);tail.quadraticCurveTo(0,-.15,.06,-.12);tail.lineTo(.02,0);tail.lineTo(-.02,0);
  const tm=new T.Mesh(new T.ExtrudeGeometry(tail,{depth:.012,bevelEnabled:false}),M.gold);tm.position.set(0,.06,-.07);tm.rotation.x=-.5;eg.add(tm);
  g.traverse(o=>{if(o.isMesh)o.castShadow=true;});
  g.userData.h=.98;return g;}
