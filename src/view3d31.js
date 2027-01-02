/* ================= View 31: the Hong Kong Sprint and Hong Kong Cup trophies ================= */
// Hong Kong Sprint: a gold covered urn in the classical campana shape, gadrooned below and fluted above, with leafy scroll
// handles low on its sides, a domed lid with a flame finial, on a knopped foot over a square gold plinth and a black base.
// Hong Kong Cup: a wide silver bowl with a lobed rim and scroll handles, on a baluster column ringed by three standing horses,
// over a black plinth framed in silver with honour plates. The game's own takes on both, not copies, and no logos.
function trophyHKSprint(M,yr){
  const T=THREE,g=new T.Group(),G=M.gold,add=(geo,mat,x,y,z)=>{const m=new T.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);m.castShadow=true;g.add(m);return m;};
  // the black base, then the square gold plinth with its plate
  add(new T.BoxGeometry(.25,.055,.225),M.black,0,.0275,0);add(new T.BoxGeometry(.236,.008,.212),M.black,0,.059,0);
  add(new T.BoxGeometry(.172,.078,.152),G,0,.102,0);add(new T.BoxGeometry(.182,.01,.162),G,0,.068,0);add(new T.BoxGeometry(.18,.012,.16),G,0,.147,0);
  const pt=engraveTex([['HONG KONG SPRINT',74,.36],[String(yr),64,.72,'serif']],ENGRAVE,512,180);
  const pl=new T.Mesh(new T.PlaneGeometry(.15,.054),new T.MeshBasicMaterial({map:pt,transparent:true,depthWrite:false}));pl.position.set(0,.103,.0765);g.add(pl);
  // the knopped foot
  g.add(tLathe([[0,.153],[.074,.153],[.074,.162],[.064,.17],[.046,.182],[.03,.198],[.026,.21],[.038,.218],[.04,.226],[.028,.234],[.024,.244],[.034,.252],[.05,.258],[0,.258]],G,48));
  // the body: a gadrooned lower bowl, a waist with a garland band, the fluted bell rising to a rolled rim
  const prof=[[0,.258],[.05,.258],[.078,.266],[.1,.282],[.108,.298],[.104,.314],[.092,.326],[.088,.336],[.092,.35],[.1,.372],[.11,.396],[.12,.418],[.128,.434],[0,.434]];
  g.add(tLathe(prof,G,72));
  const rim=new T.Mesh(new T.TorusGeometry(.13,.008,8,72),G);rim.rotation.x=Math.PI/2;rim.position.y=.436;g.add(rim);
  for(const [r,y,t] of [[.09,.333,.006],[.104,.3,.004]]){const b=new T.Mesh(new T.TorusGeometry(r,t,6,64),G);b.rotation.x=Math.PI/2;b.position.y=y;g.add(b);}
  const NG=24,gd=new T.InstancedMesh(new T.SphereGeometry(1,10,8),G,NG),o=new T.Object3D();   // gadroons round the lower bowl
  for(let i=0;i<NG;i++){const a=i/NG*Math.PI*2;o.position.set(Math.cos(a)*.094,.29,Math.sin(a)*.094);o.rotation.set(0,-a,.35,'YZX');o.scale.set(.012,.026,.01);o.updateMatrix();gd.setMatrixAt(i,o.matrix);}g.add(gd);
  const NF=32,fl=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,6),G,NF);   // flutes up the bell
  for(let i=0;i<NF;i++){const a=(i+.5)/NF*Math.PI*2;o.position.set(Math.cos(a)*.108,.39,Math.sin(a)*.108);o.rotation.set(0,-a,-.32,'YZX');o.scale.set(.0032,.07,.0032);o.updateMatrix();fl.setMatrixAt(i,o.matrix);}g.add(fl);
  // leafy scroll handles, low on each side, curling back down
  for(const sd of [1,-1]){
    g.add(tTube([[sd*.098,.34,0],[sd*.13,.352,0],[sd*.158,.37,0],[sd*.166,.392,0],[sd*.152,.404,0],[sd*.138,.394,0],[sd*.142,.382,0]],.0085,G));
    g.add(tTube([[sd*.1,.312,0],[sd*.128,.31,0],[sd*.146,.322,0],[sd*.15,.34,0],[sd*.14,.35,0]],.007,G));
    const lf=new T.InstancedMesh(new T.ConeGeometry(1,1,4),G,5);for(let i=0;i<5;i++){o.position.set(sd*(.11+i*.011),.33+i*.012,0);o.rotation.set(0,0,sd*(-.9+i*.15));o.scale.set(.012,.034,.006);o.updateMatrix();lf.setMatrixAt(i,o.matrix);}g.add(lf);}
  // the domed lid and its flame finial
  g.add(tLathe([[0,.44],[.124,.44],[.12,.448],[.11,.458],[.094,.474],[.074,.488],[.052,.498],[.044,.506],[.05,.512],[.04,.522],[.024,.53],[0,.532]],G,64));
  const lb=new T.Mesh(new T.TorusGeometry(.115,.005,6,64),G);lb.rotation.x=Math.PI/2;lb.position.y=.452;g.add(lb);
  g.add(tLathe([[0,.53],[.014,.53],[.018,.538],[.012,.546],[.016,.556],[.022,.568],[.02,.582],[.012,.596],[.006,.606],[0,.614]],G,32));
  const NL=6,fi=new T.InstancedMesh(new T.ConeGeometry(1,1,4),G,NL);for(let i=0;i<NL;i++){const a=i/NL*Math.PI*2;o.position.set(Math.cos(a)*.016,.566,Math.sin(a)*.016);o.rotation.set(0,-a,-.35,'YZX');o.scale.set(.008,.03,.004);o.updateMatrix();fi.setMatrixAt(i,o.matrix);}g.add(fi);
  g.userData.h=.62;return g;}

function trophyHKCup(M,yr){
  const T=THREE,g=new T.Group(),S=M.silver,add=(geo,mat,x,y,z)=>{const m=new T.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);m.castShadow=true;g.add(m);return m;};
  // the plinth: black, framed in silver, a plate on each face and a square post at each corner
  add(new T.BoxGeometry(.3,.024,.3),S,0,.012,0);add(new T.BoxGeometry(.262,.13,.262),M.black,0,.089,0);add(new T.BoxGeometry(.284,.018,.284),S,0,.163,0);add(new T.BoxGeometry(.27,.01,.27),S,0,.028,0);
  for(const sx of [-1,1])for(const sz of [-1,1])add(new T.BoxGeometry(.024,.13,.024),S,sx*.131,.089,sz*.131);
  const pt=engraveTex([['HONG KONG CUP',84,.34],[String(yr),68,.7,'serif']],'rgba(36,40,48,.9)',512,180);
  for(let f=0;f<4;f++){const a=f*Math.PI/2,p=new T.Group();p.rotation.y=a;
    const b=new T.Mesh(new T.BoxGeometry(.19,.082,.004),S);b.position.set(0,.09,.132);p.add(b);
    if(f===0){const pl=new T.Mesh(new T.PlaneGeometry(.18,.072),new T.MeshBasicMaterial({map:pt,transparent:true,depthWrite:false}));pl.position.set(0,.09,.1345);p.add(pl);}
    g.add(p);}
  // a mound with three horses standing round the column, heads out
  g.add(tLathe([[0,.172],[.13,.172],[.13,.18],[.124,.19],[.11,.2],[.09,.208],[0,.21]],S,56));
  for(let i=0;i<3;i++){const a=i/3*Math.PI*2+Math.PI/6,h=tHorse(1100+i,false,S,.08);h.position.set(Math.sin(a)*.082,.208,Math.cos(a)*.082);h.rotation.y=a-Math.PI/2+.55;g.add(h);}
  // the baluster column
  g.add(tLathe([[0,.208],[.05,.208],[.046,.222],[.036,.25],[.032,.29],[.04,.318],[.046,.33],[.038,.342],[.03,.352],[.034,.362],[.054,.372],[0,.372]],S,48));
  // the bowl, deep and wide, a beaded foot ring and a lobed rim turned out
  const prof=[[0,.372],[.054,.372],[.088,.382],[.126,.402],[.158,.428],[.18,.456],[.192,.478],[.2,.492],[.21,.5],[0,.5]];
  g.add(tLathe(prof,S,80));
  const fr=new T.Mesh(new T.TorusGeometry(.056,.007,6,40),S);fr.rotation.x=Math.PI/2;fr.position.y=.376;g.add(fr);
  const NR=150,rp=[];for(let i=0;i<=NR;i++){const a=i/NR*Math.PI*2,r=.218+.008*Math.cos(a*12);rp.push(new T.Vector3(Math.cos(a)*r,.503+.005*Math.cos(a*12),Math.sin(a)*r));}
  const rim=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(rp,true),NR,.008,8,true),S);rim.castShadow=true;g.add(rim);
  for(const [r,y] of [[.132,.406],[.186,.466]]){const b=new T.Mesh(new T.TorusGeometry(r,.0045,6,72),S);b.rotation.x=Math.PI/2;b.position.y=y;g.add(b);}
  const NL=16,lv=new T.InstancedMesh(new T.ConeGeometry(1,1,4),S,NL),o=new T.Object3D();   // leaves cupping the foot of the bowl
  for(let i=0;i<NL;i++){const a=i/NL*Math.PI*2;o.position.set(Math.cos(a)*.1,.392,Math.sin(a)*.1);o.rotation.set(0,-a,-.9,'YZX');o.scale.set(.02,.05,.007);o.updateMatrix();lv.setMatrixAt(i,o.matrix);}g.add(lv);
  g.add(tBand(.18,.138,.034,.434,1.25,engraveTex([['HONG KONG CUP',84,.55]],'rgba(36,40,48,.85)',512,110)));
  // scroll handles either side, rising from the bowl and rolling over the rim
  for(const sd of [1,-1]){
    g.add(tTube([[sd*.17,.44,0],[sd*.214,.448,0],[sd*.244,.47,0],[sd*.254,.5,0],[sd*.242,.522,0],[sd*.22,.518,0],[sd*.216,.502,0],[sd*.228,.494,0]],.009,S));
    for(const zz of [1,-1])g.add(tTube([[sd*.178,.452,zz*.014],[sd*.206,.424,zz*.018],[sd*.216,.404,zz*.013],[sd*.206,.392,zz*.006]],.006,S));}
  g.userData.h=.53;return g;}
