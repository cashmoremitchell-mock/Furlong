/* ================= View 19: the New Zealand Derby trophy ================= */
// A silver two-handled covered cup, its body chased with scrolls round an oval cartouche, a horse standing on the lid, on a
// short knopped stem; it stands on a two-tier dark timber plinth set with silver honour-roll plates. The game's own take.
function trophyNZDerby(M,yr){
  const T=THREE,g=new T.Group(),env=trophyEnv(),silver=M.silver;
  const wood=new T.MeshStandardMaterial({color:'#331509',metalness:.08,roughness:.38,envMap:env,envMapIntensity:.25,emissive:'#070201'});
  const plate=new T.MeshStandardMaterial({map:texCanvas(256,320,(c,W,H)=>{c.fillStyle='#d9dde1';c.fillRect(0,0,W,H);c.fillStyle='rgba(40,44,52,.75)';for(let y=22;y<H-10;y+=17){c.fillRect(14,y,70+((y*37)%40),5);c.fillRect(150,y,60+((y*53)%30),5);}}),metalness:.7,roughness:.22,envMap:env,envMapIntensity:.9});
  // the plinth: a broad lower tier with four plates a side, a smaller upper tier with the title plate
  const tier=(w,h,y)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,w),wood);b.position.y=y+h/2;b.castShadow=true;g.add(b);
    const lip=new T.Mesh(new T.BoxGeometry(w+.03,.02,w+.03),wood);lip.position.y=y+.01;g.add(lip);const top=new T.Mesh(new T.BoxGeometry(w+.016,.014,w+.016),wood);top.position.y=y+h;g.add(top);};
  tier(.5,.2,0);tier(.34,.12,.2);
  for(let side=0;side<4;side++){const a=side*Math.PI/2;for(let k=0;k<4;k++){const p=new T.Mesh(new T.PlaneGeometry(.1,.14),plate),x=-.165+k*.11;p.position.set(Math.sin(a)*.2515+Math.cos(a)*x,.1,Math.cos(a)*.2515-Math.sin(a)*x);p.rotation.y=a;g.add(p);}}
  const tt=texCanvas(512,160,(c,W,H)=>{c.fillStyle='#dfe3e6';c.fillRect(0,0,W,H);c.fillStyle='rgba(36,40,48,.88)';c.textAlign='center';c.textBaseline='middle';c.font='700 50px Georgia,serif';c.fillText('New Zealand Derby',W/2,H*.36,W*.9);c.font='600 38px Georgia,serif';c.fillText(`Roll of Honour · ${yr}`,W/2,H*.72,W*.9);});
  const tp=new T.Mesh(new T.PlaneGeometry(.29,.09),new T.MeshStandardMaterial({map:tt,metalness:.6,roughness:.25,envMap:env,envMapIntensity:.8}));tp.position.set(0,.26,.1715);g.add(tp);
  // the stem with its knops
  const y0=.334;g.add(tLathe([[0,y0],[.075,y0],[.07,y0+.012],[.045,y0+.03],[.03,y0+.06],[.024,y0+.11],[0,y0+.11]],silver,40));
  for(const [dy,r] of [[.045,.032],[.085,.036],[.12,.03]]){const k=new T.Mesh(new T.SphereGeometry(r,18,12),silver);k.scale.y=.5;k.position.y=y0+dy;g.add(k);}
  // the bowl: a deep cup swelling to the shoulder, chased with scrolls, an oval cartouche on the front
  const yb=y0+.13;g.add(tLathe([[0,yb],[.04,yb],[.09,yb+.03],[.125,yb+.08],[.14,yb+.15],[.145,yb+.22],[.14,yb+.26],[.146,yb+.275],[.15,yb+.285],[0,yb+.28]],silver,64));
  const ch=texCanvas(512,256,(c,W,H)=>{c.clearRect(0,0,W,H);c.strokeStyle='rgba(70,76,86,.55)';c.lineWidth=5;
    for(let i=0;i<9;i++){const x=i*W/8;c.beginPath();c.moveTo(x,H*.95);c.bezierCurveTo(x+30,H*.6,x-40,H*.4,x+10,H*.08);c.stroke();c.beginPath();c.arc(x+18,H*.3,16,0,Math.PI*1.5);c.stroke();}
    c.fillStyle='rgba(225,230,236,.95)';c.beginPath();c.ellipse(W/2,H*.5,62,84,0,0,7);c.fill();c.strokeStyle='rgba(60,66,76,.7)';c.lineWidth=6;c.beginPath();c.ellipse(W/2,H*.5,66,88,0,0,7);c.stroke();});
  const bp=[[.125,yb+.08],[.14,yb+.15],[.145,yb+.22],[.14,yb+.25]],cb=[];for(let k=0;k<=16;k++){const y=yb+.08+k*.17/16;let i=0;while(i<bp.length-2&&bp[i+1][1]<y)i++;const [x0,a]=bp[i],[x1,b]=bp[i+1],t=(y-a)/(b-a);cb.push(new T.Vector2(x0+(x1-x0)*t+.003,y));}   // follows the bowl's own curve
  const cm=new T.Mesh(new T.LatheGeometry(cb,48,-1.4,2.8),new T.MeshStandardMaterial({map:ch,transparent:true,depthWrite:false,metalness:.3,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2}));g.add(cm);
  const rim=new T.Mesh(new T.TorusGeometry(.148,.005,6,64),silver);rim.rotation.x=Math.PI/2;rim.position.y=yb+.282;g.add(rim);
  // tall slim handles from the shoulder down to the waist
  for(const ry of [0,Math.PI]){const p=new T.Group();p.add(tTube([[.14,yb+.24],[.185,yb+.27],[.205,yb+.23],[.19,yb+.13],[.15,yb+.05],[.11,yb+.035]],.008,silver));p.rotation.y=ry;g.add(p);}
  // the lid: a stepped dome, a collar, and a horse standing on top
  const yl=yb+.285;g.add(tLathe([[0,yl],[.15,yl],[.14,yl+.015],[.115,yl+.04],[.085,yl+.07],[.06,yl+.09],[.055,yl+.11],[.065,yl+.12],[.05,yl+.135],[.04,yl+.15],[0,yl+.15]],silver,56));
  const hr=royalHorse(980,false);hr.g.traverse(m=>{if(m.isMesh&&m.visible)m.material=silver;});hr.g.scale.setScalar(.06);hr.g.position.set(0,yl+.15,0);hr.g.rotation.y=.4;g.add(hr.g);
  g.userData.h=yl+.24;return g;}
