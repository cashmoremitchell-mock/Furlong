/* ================= View 14: the Saudi Cup trophy ================= */
// A gold two-handled cup with a jewelled band and a crowned lid, on a ringed stem, standing on three stepped gold drums
// with rosewood rims. The game's own take on it.
function trophySCup(M,yr){
  const T=THREE,g=new T.Group(),env=trophyEnv(),gold=M.gold;
  const rose=new T.MeshStandardMaterial({color:'#4e1a10',metalness:.15,roughness:.32,envMap:env,envMapIntensity:.4,emissive:'#0a0201'});
  const gem=c=>new T.MeshStandardMaterial({color:c,metalness:.25,roughness:.08,envMap:env,envMapIntensity:1.5,emissive:new T.Color(c).multiplyScalar(.25)});
  const green=gem('#1f9a4a'),red=gem('#c0142e');
  // three stepped drums, gold faces with a fine band at the foot, each topped by a rounded rosewood rim
  let y=0;[[.27,.13],[.225,.12],[.18,.11]].forEach(([r,h],i)=>{
    g.add(tLathe([[0,y],[r,y],[r+.004,y+.006],[r,y+.012],[r,y+h],[0,y+h]],gold,64));
    const fil=new T.Mesh(new T.TorusGeometry(r+.002,.004,6,64),gold);fil.rotation.x=Math.PI/2;fil.position.y=y+.02;g.add(fil);
    g.add(tLathe([[0,y+h],[r+.012,y+h],[r+.02,y+h+.008],[r+.02,y+h+.016],[r+.01,y+h+.024],[0,y+h+.024]],rose,64));
    if(i===0)g.add(tBand(r+.0015,r+.0015,.08,y+.07,1.4,engraveTex([['SAUDI CUP',84,.36,'serif'],[`RIYADH · ${yr}`,52,.76,'serif']],ENGRAVE,640,180)));
    y+=h+.024;});
  // the stem: a foot, knops and a long waist up to the bowl
  g.add(tLathe([[0,y],[.11,y],[.1,y+.015],[.07,y+.03],[.05,y+.05],[.04,y+.08],[0,y+.08]],gold,48));
  const ys=y+.08;for(const [dy,r] of [[0,.05],[.035,.062],[.07,.045],[.15,.055],[.19,.042]]){const k=new T.Mesh(new T.SphereGeometry(r,20,12),gold);k.scale.y=.55;k.position.y=ys+dy;g.add(k);}
  g.add(tLathe([[0,ys],[.03,ys],[.026,ys+.12],[.032,ys+.2],[.04,ys+.23],[0,ys+.23]],gold,40));
  // the bowl: swelling out from the stem, a jewelled band low down, a flared crown of a rim
  const yb=ys+.22;g.add(tLathe([[0,yb],[.05,yb],[.1,yb+.02],[.14,yb+.05],[.16,yb+.09],[.158,yb+.15],[.15,yb+.2],[.152,yb+.24],[.17,yb+.265],[.176,yb+.275],[.16,yb+.272],[.14,yb+.25],[0,yb+.24]],gold,64));
  const bandY=yb+.085,N=18;for(let i=0;i<N;i++){const a=i/N*Math.PI*2,s=new T.Mesh(new T.SphereGeometry(i%2?.011:.014,12,8),i%3===1?red:green);s.position.set(Math.cos(a)*.161,bandY,Math.sin(a)*.161);s.scale.set(1,1.3,.7);s.lookAt(0,bandY,0);g.add(s);}
  for(const dy of [-.024,.024]){const b=new T.Mesh(new T.TorusGeometry(.161,.005,6,64),gold);b.rotation.x=Math.PI/2;b.position.y=bandY+dy;g.add(b);}
  const N2=16;for(let i=0;i<N2;i++){const a=i/N2*Math.PI*2,c=new T.Mesh(new T.ConeGeometry(.012,.03,4),gold);c.position.set(Math.cos(a)*.17,yb+.29,Math.sin(a)*.17);g.add(c);}   // the crown points round the rim
  // two scrolled handles
  for(const ry of [0,Math.PI]){const p=new T.Group();p.add(tTube([[.15,yb+.05],[.2,yb+.06],[.235,yb+.13],[.228,yb+.22],[.2,yb+.27],[.17,yb+.27],[.165,yb+.245],[.185,yb+.24]],.011,gold));p.rotation.y=ry;g.add(p);}
  // the lid: a stepped dome with a pierced crown and a finial
  const yl=yb+.25;g.add(tLathe([[0,yl],[.15,yl],[.14,yl+.02],[.12,yl+.05],[.09,yl+.08],[.06,yl+.1],[.05,yl+.12],[.06,yl+.13],[.04,yl+.15],[.025,yl+.17],[0,yl+.17]],gold,56));
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2,c=new T.Mesh(new T.SphereGeometry(.009,8,6),i%2?red:green);c.position.set(Math.cos(a)*.105,yl+.065,Math.sin(a)*.105);g.add(c);}
  const fin=new T.Mesh(new T.SphereGeometry(.022,16,12),gold);fin.position.y=yl+.19;g.add(fin);const tip=new T.Mesh(new T.ConeGeometry(.012,.05,12),gold);tip.position.y=yl+.23;g.add(tip);
  g.userData.h=yl+.26;return g;}
