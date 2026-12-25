/* ================= View 8: the King Charles III Stakes trophy ================= */
// A gold crown: a jewelled band with crosses and fleurs-de-lis, two pearled arches over a purple velvet cap,
// an orb and cross on top, sitting on a mirrored hexagonal stand with a purple pad. The game's own take on it,
// not a replica.
function trophyKCS(M,yr){
  const T=THREE,g=new T.Group(),env=trophyEnv(),y0=.218,R=.2;
  const velvet=new T.MeshStandardMaterial({color:'#3a0b2c',roughness:.96,metalness:0,emissive:'#0c0208'});
  const mirror=new T.MeshStandardMaterial({color:'#b9bec6',metalness:1,roughness:.16,envMap:env,envMapIntensity:1.1,flatShading:true});
  const gem=c=>new T.MeshStandardMaterial({color:c,metalness:.25,roughness:.08,envMap:env,envMapIntensity:1.5,emissive:new T.Color(c).multiplyScalar(.22)});
  const G={red:gem('#c0102a'),blue:gem('#1e6fd0'),purple:gem('#6a2a9c'),orange:gem('#e0661a'),green:gem('#2f9a3e')};
  const at=(o,a,r,y)=>{o.position.set(Math.sin(a)*r,y,Math.cos(a)*r);o.rotation.y=a;return o;};   // stand a piece on the crown, facing out
  const flat=(shape,depth,mat)=>{const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:10});geo.translate(0,0,-depth/2);const m=new T.Mesh(geo,mat);m.castShadow=true;return m;};

  // the stand: mirrored hexagon, a lip, a purple pad, and an engraved plate on the front face
  const hex=new T.Mesh(new T.CylinderGeometry(.262,.285,.19,6),mirror);hex.rotation.y=Math.PI/6;hex.position.y=.095;hex.castShadow=true;g.add(hex);
  const lip=new T.Mesh(new T.CylinderGeometry(.27,.264,.012,6),mirror);lip.rotation.y=Math.PI/6;lip.position.y=.196;g.add(lip);
  const pad=new T.Mesh(new T.CylinderGeometry(.25,.255,.014,6),velvet);pad.rotation.y=Math.PI/6;pad.position.y=.209;g.add(pad);
  const pl=new T.Mesh(new T.PlaneGeometry(.3,.1),new T.MeshBasicMaterial({map:engraveTex([['KING CHARLES III STAKES',62,.36],[`GROUP 1 · RANDWICK · ${yr}`,42,.74]],'rgba(28,30,36,.9)',512,170),transparent:true,depthWrite:false}));
  pl.position.set(0,.095,.2735*.866+.004);pl.rotation.x=-Math.atan2(.023,.19);g.add(pl);

  // the gold ring it sits on, then the band with its stones
  g.add(tLathe([[.15,y0],[.19,y0+.004],[.207,y0+.018],[.21,y0+.032],[.205,y0+.046],[.198,y0+.052],[.15,y0+.052]],M.gold,48));
  g.add(tLathe([[R-.004,y0+.052],[R,y0+.052],[R+.002,y0+.06],[R+.002,y0+.122],[R,y0+.13],[R-.004,y0+.13]],M.gold,48));
  for(const y of [y0+.058,y0+.124]){const b=new T.Mesh(new T.TorusGeometry(R+.004,.0045,6,64),M.gold);b.rotation.x=Math.PI/2;b.position.y=y;g.add(b);}   // pearled edges
  const bandStones=[G.purple,G.orange,G.blue,G.red,G.purple,G.orange,G.blue,G.green];
  bandStones.forEach((mat,i)=>{const a=i*Math.PI/4,oval=i%2===0;
    const s=new T.Mesh(new T.SphereGeometry(1,14,10),mat);s.scale.set(oval?.017:.014,oval?.022:.014,.008);at(s,a,R+.004,y0+.091);g.add(s);
    const fr=new T.Mesh(new T.TorusGeometry(1,.16,6,24),M.gold);fr.scale.set(oval?.022:.019,oval?.028:.019,.02);at(fr,a,R+.004,y0+.091);g.add(fr);
    for(const dx of [-1,1]){const p=new T.Mesh(new T.SphereGeometry(.005,8,6),M.gold);at(p,a+dx*.2,R+.004,y0+.091);g.add(p);}});

  // crosses pattée and fleurs-de-lis round the top of the band
  const cross=k=>{const s=new T.Shape(),w0=.011*k,w1=.028*k,L=.038*k;
    s.moveTo(-w1,L);s.lineTo(w1,L);s.lineTo(w0,w0);s.lineTo(L,w1);s.lineTo(L,-w1);s.lineTo(w0,-w0);s.lineTo(w1,-L);s.lineTo(-w1,-L);s.lineTo(-w0,-w0);s.lineTo(-L,-w1);s.lineTo(-L,w1);s.lineTo(-w0,w0);s.closePath();return s;};
  const fleur=()=>{const s=new T.Shape();
    s.moveTo(0,.082);s.bezierCurveTo(.018,.064,.024,.042,.01,.026);s.bezierCurveTo(.026,.044,.05,.05,.046,.028);s.bezierCurveTo(.043,.012,.026,.009,.017,.011);
    s.lineTo(.024,0);s.lineTo(-.024,0);s.lineTo(-.017,.011);
    s.bezierCurveTo(-.026,.009,-.043,.012,-.046,.028);s.bezierCurveTo(-.05,.05,-.026,.044,-.01,.026);s.bezierCurveTo(-.024,.042,-.018,.064,0,.082);return s;};
  const crossStones=[G.red,G.blue,G.green,G.purple];
  for(let i=0;i<4;i++){const a=i*Math.PI/2;
    const c=flat(cross(1),.012,M.gold);at(c,a,R+.002,y0+.13+.038);g.add(c);
    const st=new T.Mesh(new T.BoxGeometry(.016,.012,.006),crossStones[i]);at(st,a,R+.011,y0+.13+.038);g.add(st);
    const f=flat(fleur(),.01,M.gold);at(f,a+Math.PI/4,R+.002,y0+.128);g.add(f);}

  // the velvet cap
  g.add(tLathe([[R-.012,y0+.13],[R-.004,y0+.2],[R-.006,y0+.27],[R-.022,y0+.33],[.145,y0+.372],[.09,y0+.398],[.04,y0+.41],[0,y0+.413]],velvet,40));

  // two arches crossing over the top, dipping in the middle, edged with pearls
  const pearl=new T.SphereGeometry(.0095,8,6),arcPts=[[R+.002,.205],[R+.034,.262],[R+.03,.318],[.19,.37],[.12,.412],[.055,.43],[0,.42]];
  for(let i=0;i<4;i++){const a=i*Math.PI/2,P=arcPts.map(([r,y])=>new T.Vector3(Math.sin(a)*r,y0+y,Math.cos(a)*r));
    const cu=new T.CatmullRomCurve3(P),tube=new T.Mesh(new T.TubeGeometry(cu,40,.0085,8,false),M.gold);tube.castShadow=true;g.add(tube);
    const n=26,inst=new T.InstancedMesh(pearl,M.gold,n),m4=new T.Matrix4();for(let k=0;k<n;k++){const p=cu.getPointAt((k+.5)/n);m4.makeTranslation(p.x,p.y+.006,p.z);inst.setMatrixAt(k,m4);}g.add(inst);}
  const front=new T.Mesh(new T.BoxGeometry(.018,.026,.006),G.green);front.position.set(0,y0+.3,R+.034);front.rotation.x=-.35;g.add(front);   // a stone on the front arch

  // the orb and cross on top
  const orb=new T.Mesh(new T.SphereGeometry(.04,24,16),M.gold);orb.position.y=y0+.458;orb.castShadow=true;g.add(orb);
  const ob=new T.Mesh(new T.TorusGeometry(.041,.005,6,40),M.gold);ob.rotation.x=Math.PI/2;ob.position.y=y0+.458;g.add(ob);
  const ob2=new T.Mesh(new T.TorusGeometry(.041,.005,6,40),M.gold);ob2.position.y=y0+.458;g.add(ob2);
  const tc=flat(cross(1.15),.014,M.gold);tc.position.y=y0+.498+.044;g.add(tc);
  const tcs=new T.Mesh(new T.BoxGeometry(.012,.012,.006),G.red);tcs.position.set(0,y0+.542,.011);g.add(tcs);
  g.userData.h=y0+.59;return g;}
