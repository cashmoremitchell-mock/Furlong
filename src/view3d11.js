/* ================= View 11: the Japan Cup trophy ================= */
// A tall gold covered cup: a laurel wreath and "WINNER" on the front, a fringe of leaves under the lip, a domed lid with a
// gold horse standing on top, a ringed stem, and a round gold drum on a crimson ring. The game's own take, no logos.
function trophyJCup(M,yr){
  const T=THREE,g=new T.Group(),env=trophyEnv();
  const red=new T.MeshStandardMaterial({color:'#a8173f',metalness:.25,roughness:.38,envMap:env,envMapIntensity:.6,emissive:'#1c020a'});
  const gold=M.gold;
  // crimson ring, then the gold drum with the race name on the front
  g.add(tLathe([[0,0],[.215,0],[.222,.01],[.222,.032],[.212,.04],[0,.04]],red,56));
  g.add(tLathe([[0,.04],[.2,.04],[.206,.048],[.2,.056],[.196,.06],[.196,.17],[.202,.176],[.196,.184],[.17,.19],[0,.19]],gold,56));
  g.add(tBand(.1975,.1975,.1,.115,1.7,engraveTex([['JAPAN CUP',84,.34,'serif'],[`TOKYO · ${yr}`,52,.74,'serif']],ENGRAVE,640,180)));
  // a stepped foot and a ringed stem
  g.add(tLathe([[0,.19],[.15,.19],[.152,.2],[.13,.212],[.1,.228],[.075,.25],[.06,.275],[.052,.3],[.05,.33],[0,.33]],gold,56));
  for(const [y,r] of [[.335,.062],[.36,.07],[.385,.058],[.405,.066]]){const k=new T.Mesh(new T.TorusGeometry(r,.011,8,40),gold);k.rotation.x=Math.PI/2;k.position.y=y;g.add(k);}
  g.add(tLathe([[0,.33],[.05,.33],[.048,.42],[.056,.44],[0,.44]],gold,40));
  // the cup: narrow at the foot, swelling to the shoulder, a little waist under the lip
  const Rc=y=>{const t=(y-.44)/.56;return .058+.118*Math.sin(Math.min(1,t*1.12)*Math.PI*.5)-.012*Math.max(0,(t-.88)/.12);};
  const out=[];for(let i=0;i<=26;i++){const y=.44+i/26*.56;out.push([Rc(y),y]);}
  g.add(tLathe([[0,.44],...out,[out[26][0]+.012,1.0],[out[26][0]+.016,1.012],[out[26][0]+.004,1.02],[0,1.02]],gold,64));
  // engraved front: a laurel wreath round "WINNER" and the year
  const wt=texCanvas(512,512,(c,W,H)=>{c.clearRect(0,0,W,H);c.strokeStyle=ENGRAVE;c.fillStyle=ENGRAVE;c.lineWidth=5;
    for(const s of [-1,1]){c.beginPath();c.arc(W/2,H*.58,150,Math.PI/2+s*.25,Math.PI/2+s*2.55,s<0);c.stroke();
      for(let i=0;i<11;i++){const a=Math.PI/2+s*(.4+i*.2),x=W/2+Math.cos(a)*150,y=H*.58+Math.sin(a)*150;c.save();c.translate(x,y);c.rotate(a+s*.9);c.beginPath();c.ellipse(0,0,26,9,0,0,Math.PI*2);c.fill();c.restore();}}
    c.textAlign='center';c.textBaseline='middle';c.font='italic 700 92px Georgia,"Times New Roman",serif';c.fillText('WINNER',W/2,H*.2,W*.9);
    c.font='700 64px Georgia,serif';c.fillText(String(yr),W/2,H*.6);});
  const wy=.74,bp=[];for(let k=0;k<=16;k++){const y=wy-.15+k*.3/16;bp.push(new T.Vector2(Rc(y)+.003,y));}   // the engraving follows the cup's own curve
  const wm=new T.Mesh(new T.LatheGeometry(bp,40,-.8,1.6),new T.MeshStandardMaterial({map:wt,transparent:true,depthWrite:false,metalness:.1,roughness:.75,polygonOffset:true,polygonOffsetFactor:-2}));g.add(wm);
  // a fringe of leaves hanging under the lip, and a beaded band round the shoulder
  const N=22,lf=new T.InstancedMesh(new T.ConeGeometry(1,1,4),gold,N),o=new T.Object3D(),lr=out[23][0]+.008;
  for(let i=0;i<N;i++){const a=i/N*Math.PI*2;o.position.set(Math.cos(a)*lr,.955,Math.sin(a)*lr);o.rotation.set(Math.PI,-a,0,'YXZ');o.scale.set(.016,.05,.008);o.updateMatrix();lf.setMatrixAt(i,o.matrix);}g.add(lf);
  const bd=new T.Mesh(new T.TorusGeometry(out[23][0]+.004,.008,8,64),gold);bd.rotation.x=Math.PI/2;bd.position.y=.975;g.add(bd);
  // the domed lid with a finial and the horse
  const L0=1.02,R0=out[26][0]+.012;
  g.add(tLathe([[0,L0],[R0,L0],[R0+.004,L0+.012],[R0-.01,L0+.025],[.13,L0+.05],[.1,L0+.08],[.07,L0+.105],[.05,L0+.125],[.04,L0+.15],[.05,L0+.165],[.052,L0+.18],[.04,L0+.19],[0,L0+.19]],gold,56));
  const hr=royalHorse(961,false);hr.g.traverse(m=>{if(m.isMesh&&m.visible)m.material=gold;});hr.g.scale.setScalar(.07);hr.g.position.set(0,L0+.19,0);hr.g.rotation.y=-Math.PI/2+.5;g.add(hr.g);
  g.userData.h=1.32;return g;}
