/* ================= View 16: the Dubai World Cup trophy ================= */
// A gold covered cup whose two handles rise into horses' heads, a ball and spire on the lid, a long fluted stem, standing on
// stacked drums with arched panels glowing amber and dark bronze rims. The game's own take on it.
function trophyDWC(M,yr){
  const T=THREE,g=new T.Group(),env=trophyEnv(),gold=M.gold;
  const bronze=new T.MeshStandardMaterial({color:'#3a2418',metalness:.5,roughness:.3,envMap:env,envMapIntensity:.6});
  const amber=new T.MeshStandardMaterial({color:'#e0742a',metalness:.6,roughness:.18,envMap:env,envMapIntensity:1.1,emissive:'#3a1004'});
  // the stacked base: a dark foot, two panelled drums with bronze rims, a narrower gold drum on top
  g.add(tLathe([[0,0],[.3,0],[.306,.012],[.3,.03],[0,.03]],bronze,64));
  let y=.03;[[.27,.15],[.21,.13]].forEach(([r,h],i)=>{
    g.add(tLathe([[0,y],[r,y],[r,y+h],[0,y+h]],gold,10));   // ten flat faces
    const N=10;for(let k=0;k<N;k++){const a=(k+.5)/N*Math.PI*2,ap=r*Math.cos(Math.PI/N)+.002,w=2*r*Math.sin(Math.PI/N)*.62,ph=h*.62,sh=new T.Shape();
      sh.moveTo(-w/2,0);sh.lineTo(w/2,0);sh.lineTo(w/2,ph*.72);sh.quadraticCurveTo(w/2,ph,0,ph);sh.quadraticCurveTo(-w/2,ph,-w/2,ph*.72);sh.closePath();   // an arched window
      const p=new T.Mesh(new T.ShapeGeometry(sh),amber);p.position.set(Math.sin(a)*ap,y+h*.18,Math.cos(a)*ap);p.rotation.y=a;g.add(p);}
    y+=h;g.add(tLathe([[0,y],[r+.014,y],[r+.018,y+.012],[r+.008,y+.022],[0,y+.022]],bronze,64));y+=.022;
    if(i===0)g.add(tBand(r+.003,r+.003,.03,y-.16,1.1,engraveTex([['DUBAI WORLD CUP',70,.5,'serif']],GOLDTXT,640,120)));});
  g.add(tLathe([[0,y],[.15,y],[.15,y+.1],[.14,y+.105],[0,y+.105]],gold,48));y+=.105;
  // the fluted stem, a calyx where it meets the bowl
  g.add(tLathe([[0,y],[.1,y],[.08,y+.02],[.05,y+.04],[.04,y+.07],[0,y+.07]],gold,48));y+=.07;
  g.add(tLathe([[0,y],[.032,y],[.026,y+.1],[.03,y+.2],[.036,y+.24],[0,y+.24]],gold,24));
  const N2=12;for(let k=0;k<N2;k++){const a=k/N2*Math.PI*2,f=new T.Mesh(new T.CylinderGeometry(.004,.004,.2,4),gold);f.position.set(Math.cos(a)*.031,y+.12,Math.sin(a)*.031);g.add(f);}
  y+=.24;g.add(tLathe([[0,y],[.04,y],[.07,y+.03],[.09,y+.05],[0,y+.05]],gold,32));y+=.04;
  // the bowl, a band of panels round its middle, the lid with its ball and spire
  g.add(tLathe([[0,y],[.07,y],[.12,y+.03],[.15,y+.08],[.155,y+.13],[.145,y+.17],[.15,y+.19],[.16,y+.2],[0,y+.2]],gold,56));
  const by=y+.1;for(let k=0;k<8;k++){const a=k/8*Math.PI*2,p=new T.Mesh(new T.CircleGeometry(.03,20),amber);p.position.set(Math.sin(a)*.1545,by,Math.cos(a)*.1545);p.rotation.y=a;g.add(p);const rim=new T.Mesh(new T.TorusGeometry(.03,.004,6,24),gold);rim.position.copy(p.position);rim.rotation.y=a;g.add(rim);}
  const yl=y+.2;g.add(tLathe([[0,yl],[.16,yl],[.15,yl+.015],[.12,yl+.045],[.08,yl+.075],[.05,yl+.09],[.04,yl+.1],[0,yl+.1]],gold,48));
  const ball=new T.Mesh(new T.SphereGeometry(.035,20,14),gold);ball.position.y=yl+.13;g.add(ball);const sp=new T.Mesh(new T.ConeGeometry(.01,.06,10),gold);sp.position.y=yl+.19;g.add(sp);
  // handles that sweep up from the bowl into horses' heads looking out
  for(const sd of [1,-1]){const p=new T.Group();p.add(tTube([[.15,y+.05],[.2,y+.06],[.225,y+.12],[.22,y+.2],[.205,y+.25]],.011,gold));
    const hd=new T.Group();hd.position.set(.205,y+.26,0);const sk=new T.Mesh(new T.BoxGeometry(.03,.055,.024),gold);sk.rotation.z=-.5;hd.add(sk);const mz=new T.Mesh(new T.BoxGeometry(.045,.022,.02),gold);mz.position.set(.03,-.008,0);mz.rotation.z=-.25;hd.add(mz);
    for(const ez of [-.006,.006]){const ear=new T.Mesh(new T.ConeGeometry(.005,.02,4),gold);ear.position.set(-.005,.035,ez);hd.add(ear);}p.add(hd);if(sd<0)p.rotation.y=Math.PI;g.add(p);}
  g.userData.h=yl+.23;return g;}
