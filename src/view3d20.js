/* ================= View 20: the Preakness Stakes and Belmont Stakes trophies ================= */
// Preakness: a tall tiered silver vase on a square plinth with small horses either side of its foot, a knopped stem, a wide
// saucer, a drum with oval medallions and four winged figures for handles, smaller tiers above and a horse and rider on the spire.
// Belmont: a squat covered silver bowl, net-chased under an oak garland, carried on three standing horses over an oval base heaped
// with oak leaves, a horse standing on the lid. The game's own takes on both, not copies.
function tSeed(s){return ()=>(s=s*16807%2147483647)/2147483647;}
function tHorse(k,ridden,mat,s){const hr=royalHorse(k,ridden);hr.g.traverse(m=>{if(m.isMesh&&m.visible)m.material=mat;});hr.g.scale.setScalar(s);
  const p=new THREE.Group();hr.g.position.x=-.075*s;p.add(hr.g);return p;}   // centred, head along +x
function trophyPreak(M,yr){
  const T=THREE,g=new T.Group(),S=M.silver,add=(geo,x,y,z)=>{const m=new T.Mesh(geo,S);m.position.set(x||0,y||0,z||0);m.castShadow=true;g.add(m);return m;};
  // the square plinth, blocks at the corners, a small horse either side of the foot
  add(new T.BoxGeometry(.34,.035,.3),0,.0175,0);add(new T.BoxGeometry(.352,.008,.312),0,.039,0);add(new T.BoxGeometry(.31,.024,.27),0,.055,0);
  for(const sx of [-1,1])for(const sz of [-1,1]){add(new T.BoxGeometry(.046,.062,.046),sx*.152,.031,sz*.132);const k=add(new T.SphereGeometry(.014,12,8),sx*.152,.068,sz*.132);k.scale.y=.6;}
  for(const sz of [1,-1]){const h=tHorse(1020+sz,false,S,.026);h.position.set(0,.067,sz*.112);h.rotation.y=sz>0?0:Math.PI;g.add(h);}
  // foot, stem and knop, then the wide saucer
  g.add(tLathe([[0,.067],[.092,.067],[.092,.076],[.08,.086],[.066,.1],[.044,.12],[.03,.14],[0,.14]],S,48));
  g.add(tLathe([[0,.14],[.03,.14],[.026,.16],[.05,.19],[.052,.2],[.04,.215],[.022,.23],[.02,.25],[0,.25]],S,40));
  g.add(tLathe([[0,.25],[.03,.25],[.07,.262],[.13,.275],[.165,.29],[.172,.302],[.165,.306],[.12,.292],[.06,.285],[.025,.29],[0,.29]],S,56));
  g.add(tLathe([[0,.29],[.025,.29],[.022,.31],[.036,.325],[.03,.34],[0,.34]],S,32));
  // the drum, with an oval medallion each quarter
  g.add(tLathe([[0,.34],[.04,.34],[.09,.352],[.13,.37],[.148,.395],[.152,.43],[.15,.47],[.142,.495],[.12,.51],[.07,.52],[0,.52]],S,64));
  const bead=new T.Mesh(new T.TorusGeometry(.151,.005,6,64),S);bead.rotation.x=Math.PI/2;bead.position.y=.47;g.add(bead);
  const medT=(front)=>texCanvas(160,200,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle='rgba(228,232,236,.96)';c.beginPath();c.ellipse(W/2,H/2,W*.44,H*.44,0,0,7);c.fill();
    c.strokeStyle='rgba(70,76,86,.75)';c.lineWidth=9;c.beginPath();c.ellipse(W/2,H/2,W*.42,H*.42,0,0,7);c.stroke();c.fillStyle='rgba(36,40,48,.85)';c.textAlign='center';c.textBaseline='middle';
    if(front){c.font='700 30px Georgia,serif';c.fillText('PREAKNESS',W/2,H*.44,W*.7);c.font='600 26px Georgia,serif';c.fillText(String(yr),W/2,H*.62);}
    else{c.strokeStyle='rgba(60,66,76,.6)';c.lineWidth=4;for(let i=0;i<7;i++){const a=-1.2+i*.4;c.beginPath();c.ellipse(W/2+Math.sin(a)*W*.24,H/2-Math.cos(a)*H*.2,7,13,a,0,7);c.stroke();}}});
  const dp=[[.13,.37],[.148,.395],[.152,.43],[.15,.47],[.142,.495]],mc=[];for(let k=0;k<=12;k++){const y=.376+k*.098/12;let i=0;while(i<dp.length-2&&dp[i+1][1]<y)i++;const [x0,a]=dp[i],[x1,b]=dp[i+1],t=(y-a)/(b-a);mc.push(new T.Vector2(x0+(x1-x0)*t+.0015,y));}   // the medallions follow the drum's curve
  for(let q=0;q<4;q++){const a=q*Math.PI/2;g.add(new T.Mesh(new T.LatheGeometry(mc,16,a-.34,.68),new T.MeshStandardMaterial({map:medT(q===0),transparent:true,depthWrite:false,metalness:.5,roughness:.3,envMap:trophyEnv(),envMapIntensity:1,polygonOffset:true,polygonOffsetFactor:-2})));}
  // four winged figures between the medallions, each on a scroll handle
  for(let q=0;q<4;q++){const p=new T.Group();
    p.add(tTube([[0,.49,.145],[0,.512,.19],[0,.48,.214],[0,.42,.205],[0,.38,.172],[0,.364,.145]],.007,S));
    const bd=new T.Mesh(new T.CylinderGeometry(.007,.015,.06,10),S);bd.position.set(0,.542,.2);bd.rotation.x=.25;p.add(bd);const hd=new T.Mesh(new T.SphereGeometry(.0105,12,8),S);hd.position.set(0,.581,.21);p.add(hd);
    for(const sx of [-1,1]){const w=new T.Mesh(new T.SphereGeometry(1,12,8),S);w.scale.set(.004,.036,.014);w.position.set(sx*.017,.567,.19);w.rotation.z=-sx*.35;p.add(w);}
    p.rotation.y=Math.PI/4+q*Math.PI/2;g.add(p);}
  // the upper tiers: a knop, a smaller saucer, a little vase with a band of ovals, a last dish and the spire
  g.add(tLathe([[0,.52],[.06,.52],[.045,.535],[.035,.555],[.05,.575],[.04,.59],[0,.59]],S,40));
  g.add(tLathe([[0,.59],[.03,.59],[.08,.6],[.11,.612],[.116,.622],[.108,.626],[.07,.616],[.03,.615],[0,.615]],S,48));
  g.add(tLathe([[0,.615],[.035,.615],[.06,.625],[.08,.645],[.085,.67],[.08,.695],[.06,.71],[.035,.715],[0,.715]],S,48));
  const ov=texCanvas(512,64,(c,W,H)=>{c.clearRect(0,0,W,H);c.strokeStyle='rgba(60,66,76,.6)';c.lineWidth=4;for(let i=0;i<8;i++){c.beginPath();c.ellipse((i+.5)*W/8,H/2,18,24,0,0,7);c.stroke();}});
  g.add(tBand(.0862,.0862,.032,.67,Math.PI*2,ov));
  g.add(tLathe([[0,.715],[.025,.715],[.06,.722],[.07,.73],[.062,.734],[.025,.732],[0,.735]],S,40));
  g.add(tLathe([[0,.735],[.02,.735],[.016,.755],[.03,.775],[.028,.79],[.014,.8],[.012,.83],[.026,.84],[.022,.85],[0,.85]],S,32));
  const top=tHorse(990,true,S,.04);top.position.y=.85;top.rotation.y=-.5;g.add(top);
  g.userData.h=.97;return g;}
function trophyBelmont(M,yr){
  const T=THREE,g=new T.Group(),S=M.silver,rnd=tSeed(4711),OV=.84;
  const leafG=new T.SphereGeometry(1,8,6),leaves=(pts)=>{const m=new T.InstancedMesh(leafG,S,pts.length),o=new T.Object3D();pts.forEach(([x,y,z,s],i)=>{o.position.set(x,y,z);o.rotation.set(rnd()*3,rnd()*3,rnd()*3);o.scale.set(s,s*.32,s*.65);o.updateMatrix();m.setMatrixAt(i,o.matrix);});m.castShadow=true;return m;};
  // the oval base, heaped with oak leaves and acorns
  const base=new T.Group();base.scale.z=OV;g.add(base);
  base.add(tLathe([[0,0],[.26,0],[.268,.012],[.265,.03],[.248,.046],[.21,.056],[0,.056]],S,64));
  const lp=[];for(let i=0;i<170;i++){const a=rnd()*Math.PI*2,r=.06+Math.sqrt(rnd())*.19;lp.push([Math.cos(a)*r,(r<.21?.058:.058-(r-.21)*.3)+rnd()*.012,Math.sin(a)*r,.014+rnd()*.008]);}base.add(leaves(lp));
  const ac=[];for(let i=0;i<40;i++){const a=rnd()*Math.PI*2,r=.07+rnd()*.15;ac.push([Math.cos(a)*r,.068,Math.sin(a)*r,.008]);}const am=new T.InstancedMesh(new T.SphereGeometry(1,10,8),S,ac.length),o=new T.Object3D();ac.forEach(([x,y,z,s],i)=>{o.position.set(x,y,z);o.scale.set(s,s*1.3,s);o.updateMatrix();am.setMatrixAt(i,o.matrix);});base.add(am);
  // the trunk the horses stand round
  g.add(tLathe([[0,.056],[.05,.056],[.036,.08],[.03,.14],[.034,.18],[.05,.2],[0,.205]],S,24));
  const tp=[];for(let i=0;i<26;i++){const a=rnd()*Math.PI*2,y=.08+rnd()*.11;tp.push([Math.cos(a)*.035,y,Math.sin(a)*.035,.013]);}g.add(leaves(tp));
  // three horses carrying the bowl, heads out, one to the front
  const HS=.08;for(let i=0;i<3;i++){const a=i*Math.PI*2/3,h=tHorse(1000+i,false,S,HS);h.children[0].position.x+=.13;h.rotation.y=a-Math.PI/2;h.position.y=.056;g.add(h);}
  // the bowl, oval like the base: narrow where it sits on the horses, swelling wide, in to an oak-garland rim
  const bw=new T.Group();bw.scale.z=OV;g.add(bw);const y0=.19;
  const prof=[[0,y0],[.07,y0],[.13,y0+.03],[.2,y0+.07],[.25,y0+.11],[.27,y0+.15],[.268,y0+.18],[.255,y0+.205],[.24,y0+.22],[0,y0+.22]];
  bw.add(tLathe(prof,S,72));
  const net=texCanvas(1024,256,(c,W,H)=>{c.clearRect(0,0,W,H);c.strokeStyle='rgba(66,72,82,.5)';c.lineWidth=2.5;for(let x=-H;x<W+H;x+=34){c.beginPath();c.moveTo(x,0);c.lineTo(x+H,H);c.stroke();c.beginPath();c.moveTo(x+H,0);c.lineTo(x,H);c.stroke();}
    c.fillStyle='rgba(44,48,56,.85)';c.textAlign='center';c.textBaseline='middle';c.font='italic 700 52px Georgia,"Times New Roman",serif';c.fillText(`Belmont Stakes ${yr}`,W*.25,H*.56,W*.25);});
  const bp=prof.slice(3,8),cb=[];for(let k=0;k<=20;k++){const y=y0+.07+k*.135/20;let i=0;while(i<bp.length-2&&bp[i+1][1]<y)i++;const [x0,a]=bp[i],[x1,b]=bp[i+1],t=(y-a)/(b-a);cb.push(new T.Vector2(x0+(x1-x0)*t+.002,y));}   // follows the bowl's own curve
  const nm=new T.Mesh(new T.LatheGeometry(cb,96,-Math.PI/2,Math.PI*2),new T.MeshStandardMaterial({map:net,transparent:true,depthWrite:false,metalness:.3,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2}));bw.add(nm);   // the writing faces the front
  const yr0=y0+.22,rim=new T.Mesh(new T.TorusGeometry(.244,.011,8,72),S);rim.rotation.x=Math.PI/2;rim.position.y=yr0;bw.add(rim);
  const gp=[];for(let i=0;i<110;i++){const a=i/110*Math.PI*2+rnd()*.05;gp.push([Math.cos(a)*(.244+(rnd()-.5)*.02),yr0+(rnd()-.3)*.02,Math.sin(a)*(.244+(rnd()-.5)*.02),.013+rnd()*.006]);}bw.add(leaves(gp));
  // the lid: a low dome, a mound of leaves, a horse standing on top
  bw.add(tLathe([[0,yr0],[.236,yr0],[.226,yr0+.012],[.2,yr0+.03],[.15,yr0+.048],[.1,yr0+.058],[.06,yr0+.062],[0,yr0+.064]],S,64));
  bw.add(tLathe([[0,yr0+.06],[.075,yr0+.06],[.058,yr0+.074],[.03,yr0+.086],[0,yr0+.09]],S,32));
  const mp=[];for(let i=0;i<34;i++){const a=rnd()*Math.PI*2,r=rnd()*.07;mp.push([Math.cos(a)*r,yr0+.07+(.07-r)*.25+rnd()*.008,Math.sin(a)*r,.012+rnd()*.005]);}bw.add(leaves(mp));
  const top=tHorse(1010,false,S,.056);top.position.y=yr0+.088;top.rotation.y=-.3;g.add(top);
  g.userData.h=yr0+.25;return g;}
