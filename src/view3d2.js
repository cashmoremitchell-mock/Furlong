/* ================= 3D extras: starting stalls, Group 1 presentation, highlight-reel cards ================= */
function sideSign(P){return Math.sign(-P.tz*P.nx+P.tx*P.nz)||1;}
function buildGate(){
  R3.gate=null;if(!RV||!RV.field||!RV.field.length)return;
  const T=THREE,F=RV.field,n=F.length,maxBar=Math.max(n,...F.map(e=>e.b||0)),bw=Math.min(1.5,24/maxBar);
  const u0=uOfD(0),P=rail(u0),g=new T.Group();place(g,u0,0,0);g.rotation.y=Math.atan2(-P.tz,P.tx);const s=sideSign(P);
  const frameM=new T.MeshLambertMaterial({color:'#e8efe9'}),padM=new T.MeshLambertMaterial({color:'#155e46'}),doorM=new T.MeshLambertMaterial({color:'#ff6a3d'});
  const x0=-1.7,x1=1.6,len=x1-x0,H=2.15,zOf=k=>s*(.9+(k-.5)*bw);
  const partG=new T.BoxGeometry(len,1.3,.07),postG=new T.BoxGeometry(.12,H,.12);
  for(let k=0;k<=maxBar;k++){const z=zOf(k);const part=new T.Mesh(partG,padM);part.position.set((x0+x1)/2,.95,z);part.castShadow=true;g.add(part);
    for(const x of [x0,x1]){const post=new T.Mesh(postG,frameM);post.position.set(x,H/2,z);g.add(post);}}
  const zA=zOf(0),zB=zOf(maxBar),wz=Math.abs(zB-zA);
  for(const x of [x0,x1]){const beam=new T.Mesh(new T.BoxGeometry(.2,.3,wz+.24),x===x1?doorM:frameM);beam.position.set(x,H,(zA+zB)/2);beam.castShadow=true;g.add(beam);}
  for(const z of [zA,zB]){const rl=new T.Mesh(new T.BoxGeometry(len,.1,.1),frameM);rl.position.set((x0+x1)/2,H,z);g.add(rl);}
  const hw=bw/2-.04,doorG=new T.BoxGeometry(.05,1.2,hw),doors=[];
  for(let k=1;k<=maxBar;k++){const zc=s*(.9+(k-1)*bw);
    for(const side of [-1,1]){const pv=new T.Group();pv.position.set(x1+.05,0,zc+side*hw);const d=new T.Mesh(doorG,doorM);d.position.set(0,.95,-side*hw/2);pv.add(d);g.add(pv);doors.push({p:pv,sgn:-side*s});}}
  R3.dyn.add(g);R3.gate={g,doors,open:0};
}
function gateTick(fs,dt,dMax){
  const GT=R3.gate;if(!GT)return;const ph=fs.phase;
  const shut=ph==='intro'||ph==='count'||ph==='title'||dMax<=.02;
  GT.open+=((shut?0:1)-GT.open)*Math.min(1,dt*10);const a=GT.open*1.5;for(const d of GT.doors)d.p.rotation.y=d.sgn*a;
  GT.g.visible=dMax<320&&ph!=='present';
}
/* ---- Group 1 trophy presentation ---- */
/* ---- highlight reel cards ---- */
function reelCard(g,fs){
  const u=Math.min(W3,H3)/720,a=clamp(fs.pt/.4)*clamp((3.2-fs.pt)/.4),c=RV.clip,w=c.field[c.winner],cw=Math.min(W3-40*u,680*u),ch=210*u,x=(W3-cw)/2,y=(H3-ch)/2;
  g.globalAlpha=a;g.fillStyle='rgba(7,26,20,.94)';rr(g,x,y,cw,ch,14*u);g.fill();g.lineWidth=2.5*u;g.strokeStyle='#ff6a3d';g.stroke();
  g.fillStyle='#ff6a3d';g.font=font(700,19*u);g.fillText(`HIGHLIGHT ${RV.ci+1} OF ${RV.clips.length} · WEEK ${c.w}`,x+26*u,y+42*u);
  g.fillStyle='#fff';g.font=font(700,44*u);g.fillText(c.nm,x+26*u,y+92*u,cw-52*u);
  g.fillStyle='#9fbcae';g.font=font(500,20*u);g.fillText(`${c.tr} · ${c.d}m · ${c.going} · ${clsName(c.cls)} · ${moneyK(c.prize)}`,x+26*u,y+124*u,cw-52*u);
  chip2d(g,w.silks,w.n,x+26*u,y+144*u,46*u,true);g.fillStyle='#ff9a72';g.font=font(700,28*u);g.fillText(w.name,x+86*u,y+177*u,cw-110*u);
  g.globalAlpha=1;
}
function reelEnd(g,fs){
  const u=Math.min(W3,H3)/720,a=clamp(fs.pt/.5),s=RV.clips[0].s,ar=(G.awards||[]).find(x=>x.s===s),cur=s===G.season,cw=Math.min(W3-40*u,640*u),ch=230*u,x=(W3-cw)/2,y=(H3-ch)/2;
  const wins=cur?G.stats.w:ar?ar.wins:RV.clips.length,starts=cur?G.stats.s:ar?ar.starts:0,prize=cur?G.stats.prize:ar?ar.prize:0;
  g.globalAlpha=a;g.fillStyle='rgba(7,26,20,.95)';rr(g,x,y,cw,ch,14*u);g.fill();g.lineWidth=2.5*u;g.strokeStyle='#ff6a3d';g.stroke();
  g.textAlign='center';g.fillStyle='#ff6a3d';g.font=font(700,20*u);g.fillText(`SEASON ${s}/${String(s+1).slice(2)}${cur?' SO FAR':''}`,W3/2,y+46*u);
  g.fillStyle='#fff';g.font=font(700,48*u);g.fillText(G.stable,W3/2,y+104*u,cw-40*u);
  g.fillStyle='#ff9a72';g.font=font(700,30*u);g.fillText(`${wins} wins${starts?` from ${starts} starts`:''} · ${moneyK(prize)}`,W3/2,y+152*u,cw-40*u);
  g.fillStyle='#9fbcae';g.font=font(500,19*u);g.fillText(`Trained by ${G.trainer} · Furlong`,W3/2,y+192*u,cw-40*u);g.textAlign='left';g.globalAlpha=1;
}
