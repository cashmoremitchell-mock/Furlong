/* ================= View 10: the Victoria Derby trophy ================= */
// A tall, slim flute: silver, with racing-green enamel over the top of the bowl, a fluted gold collar where it narrows,
// a stepped silver foot and a black plinth with the race name in gold. The game's own take on a Derby cup, not a replica.
function trophyVDerby(M,yr){
  const T=THREE,g=new T.Group(),env=trophyEnv();
  const enamel=new T.MeshStandardMaterial({color:'#2a8a55',metalness:.85,roughness:.1,envMap:env,envMapIntensity:1.35,emissive:'#031009'});
  // black plinth, a thin silver band round its top, and the race name in gold on the front
  g.add(tLathe([[0,0],[.205,0],[.208,.01],[.2,.018],[.2,.14],[.205,.148],[0,.148]],M.black,48));
  const sb=new T.Mesh(new T.TorusGeometry(.203,.006,6,64),M.silver);sb.rotation.x=Math.PI/2;sb.position.y=.146;g.add(sb);
  g.add(tBand(.2015,.2015,.1,.078,1.9,engraveTex([['VICTORIA DERBY',74,.36],[`FLEMINGTON · ${yr}`,46,.76]],GOLDTXT,640,180)));
  // stepped silver foot and a slender stem
  g.add(tLathe([[0,.148],[.17,.148],[.172,.162],[.158,.17],[.156,.182],[.13,.19],[.128,.2],[.1,.212],[.075,.228],[.055,.25],[.042,.28],[.036,.32],[.034,.35],[0,.35]],M.silver,56));
  // the gold collar: a ribbed knop where the bowl narrows into the stem
  g.add(tLathe([[0,.35],[.036,.35],[.046,.356],[.056,.37],[.064,.39],[.068,.41],[.066,.43],[.06,.445],[.064,.452],[.064,.462],[0,.462]],M.gold,48));
  const N=16,rib=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,6),M.gold,N),o=new T.Object3D();
  for(let i=0;i<N;i++){const a=i/N*Math.PI*2;o.position.set(Math.cos(a)*.066,.405,Math.sin(a)*.066);o.rotation.set(0,0,0);o.scale.set(.0055,.075,.0055);o.updateMatrix();rib.setMatrixAt(i,o.matrix);}g.add(rib);
  // the bowl: a long tulip that flares at the lip, silver below and green enamel above a gold line
  const out=[];for(let i=0;i<=24;i++){const t=i/24,y=.462+t*.72,x=.064+.139*Math.pow(t,1.85)+.012*Math.sin(t*Math.PI);out.push([x,y]);}   // a tulip: slim and straight low down, flaring into the lip
  const prof=[[0,.462],...out,[.209,1.19],[.203,1.196],[.196,1.18],[.15,1.02],[.1,.9],[0,.86]];
  g.add(tLathe(prof,M.silver,64));
  const up=out.filter(([x,y])=>y>=.76).map(([x,y])=>[x+.0025,y]);
  g.add(tLathe([[up[0][0]-.003,up[0][1]],...up,[up[up.length-1][0]-.004,up[up.length-1][1]+.002]],enamel,64));
  const at=y=>{let b=out[0];for(const q of out)if(Math.abs(q[1]-y)<Math.abs(b[1]-y))b=q;return b[0];};
  for(const [rr,y,t] of [[up[0][0]+.0015,up[0][1],.0045],[.207,1.19,.006],[.0645,.464,.004]]){const b=new T.Mesh(new T.TorusGeometry(rr,t,6,64),M.gold);b.rotation.x=Math.PI/2;b.position.y=y;g.add(b);}
  g.userData.h=1.2;return g;}
