/* ================= View 13: the Irish Derby and Epsom Derby trophies ================= */
// Irish Derby: a horse and rider at full stretch in green-patinated bronze, held up on a slim rod over a slate block with a brass plate.
// Epsom Derby: a wide silver dish with a dark timber well, three horses galloping round its rim, on a mirrored drum with a black band.
// The game's own takes on both, no sponsor names.
function trophyIDerby(M,yr){
  const T=THREE,g=new T.Group(),env=trophyEnv();
  const slate=new T.MeshStandardMaterial({color:'#4a4d52',metalness:.3,roughness:.35,envMap:env,envMapIntensity:.6});
  const verd=new T.MeshStandardMaterial({color:'#3f6b52',metalness:.4,roughness:.7,envMap:env,envMapIntensity:.45,emissive:'#06120a',flatShading:true});
  const brass=new T.MeshStandardMaterial({color:'#c9a45a',metalness:.9,roughness:.25,envMap:env,envMapIntensity:1.1});
  // the slate block, bevelled, with the brass plate on the front
  const blk=new T.Mesh(new T.ExtrudeGeometry(rRect(.56,.3,.03),{depth:.13,bevelEnabled:true,bevelThickness:.008,bevelSize:.008,bevelSegments:2}),slate);blk.rotation.x=-Math.PI/2;blk.position.y=0;blk.castShadow=true;g.add(blk);
  const plT=texCanvas(512,128,(c,W,H)=>{c.fillStyle='#d3b06a';c.fillRect(0,0,W,H);c.strokeStyle='rgba(90,62,18,.7)';c.lineWidth=4;c.strokeRect(6,6,W-12,H-12);c.fillStyle='rgba(60,40,10,.9)';c.textAlign='center';c.textBaseline='middle';
    c.font='700 44px Georgia,"Times New Roman",serif';c.fillText('IRISH DERBY',W/2,H*.38,W*.86);c.font='600 30px Georgia,serif';c.fillText(`THE CURRAGH · ${yr}`,W/2,H*.72,W*.86);});
  const pl=new T.Mesh(new T.PlaneGeometry(.26,.065),new T.MeshStandardMaterial({map:plT,metalness:.6,roughness:.3,envMap:env,envMapIntensity:.8}));pl.position.set(0,.07,.159);g.add(pl);
  // the rod, with a small collar where it meets the block
  const col=new T.Mesh(new T.CylinderGeometry(.03,.036,.02,20),verd);col.position.set(-.04,.148,0);g.add(col);
  const rod=new T.Mesh(new T.CylinderGeometry(.008,.01,.32,10),verd);rod.position.set(-.04,.3,0);rod.castShadow=true;g.add(rod);
  // horse and rider at full stretch, all in patinated bronze
  const hr=royalHorse(962,true);hr.anim(1.1,true);hr.g.traverse(m=>{if(m.isMesh&&m.visible)m.material=verd;});hr.g.scale.setScalar(.165);hr.g.position.set(0,.45,0);hr.g.rotation.z=.08;g.add(hr.g);
  g.userData.h=1.0;return g;}
function trophyEDerby(M,yr){
  const T=THREE,g=new T.Group(),env=trophyEnv();
  const wood=new T.MeshStandardMaterial({color:'#2a170e',metalness:.05,roughness:.5,envMap:env,envMapIntensity:.12});
  // the mirrored drum with a black band round its top and the race name engraved
  g.add(tLathe([[0,0],[.33,0],[.335,.008],[.33,.016],[.33,.11],[0,.11]],M.chrome,64));
  g.add(tLathe([[0,.11],[.336,.11],[.338,.128],[.33,.134],[0,.134]],M.black,64));
  g.add(tBand(.3315,.3315,.07,.06,1.5,engraveTex([['THE DERBY',86,.36,'serif'],[`EPSOM · ${yr}`,56,.76,'serif']],'rgba(40,44,52,.85)',640,180)));
  // the dish: a broad silver rim sloping down into a timber-lined well
  g.add(tLathe([[.17,.2],[.2,.205],[.25,.2],[.3,.19],[.322,.178],[.326,.162],[.318,.146],[.3,.138],[.1,.136],[.1,.142],[.17,.15],[.17,.2]],M.silver,72));
  g.add(tLathe([[0,.148],[.168,.148],[.168,.198],[.162,.198],[.162,.156],[0,.156]],wood,64));
  const fl=new T.Mesh(new T.CircleGeometry(.162,48),new T.MeshStandardMaterial({map:texCanvas(256,256,(c,W,H)=>{c.fillStyle='#3b2418';c.fillRect(0,0,W,H);c.strokeStyle='rgba(20,10,6,.5)';c.lineWidth=2;for(let r=10;r<128;r+=9){c.beginPath();c.arc(W/2,H/2,r,0,7);c.stroke();}}),roughness:.45}));
  fl.rotation.x=-Math.PI/2;fl.position.y=.157;g.add(fl);
  // three horses galloping round the rim, each at a different point of its stride
  [[.2,0],[2.25,1.9],[4.3,3.6]].forEach(([a,ph],k)=>{const hr=royalHorse(970+k,false);hr.anim(ph,true);hr.g.traverse(m=>{if(m.isMesh&&m.visible)m.material=M.silver;});
    hr.g.scale.setScalar(.088+k*.004);const rad=.25;hr.g.position.set(Math.cos(a)*rad,.2,Math.sin(a)*rad);hr.g.rotation.y=-a-Math.PI/2;g.add(hr.g);});
  g.userData.h=.46;return g;}
