/* ================= View 26: the course kit ================= */
// Most courses are described rather than hand-built: a spec of stand sections, roofs, colours, extras, backdrop and winning post,
// put together from the same parts so each track has a look of its own. Stands are laid out as seen from the track: xp is metres
// to the right in a photo taken from the course, z metres towards the track from the stand's base line (local x = F*xp, z = F*z).
// Specs live in view3d27 (abroad) and view3d28-29 (Australia); kitVenue(name,spec) registers one.
const KIT_POST={};   // special winning posts by type (a horseshoe arch, a finish pole...), added by the venue modules
const KIT_DEF={wall:'#efede6',trim:'#2f5a3a',roof:'#b9bdb8',glass:'#5d7586',brick:'#9a4a32',post:'#f4f4f0',accent:'#c8202f'};
function kitVenue(name,S){
  VENUE3D[name]={post:g=>kitPost(g,S),stand:g=>kitStand(g,S),world:(g,U0,span)=>kitWorld(g,U0,span,S),front:TW+(S.front||38),su:S.su||kitSu(S),judge:S.judge||[-30,-9],noPines:!!S.noPines,openInfield:!!S.openInfield};
  if(S.post&&S.post.disc)POSTS[name]={pole:S.post.pole||'#ffffff',disc:S.post.disc,rim:S.post.rim||'#ffffff'};}
function kitSu(S){let a=-60,b=60;for(const s of S.stands||[]){a=Math.min(a,s.xp-s.w/2);b=Math.max(b,s.xp+s.w/2);}const u=S.u??-60;return [Math.round(u+Math.min(a,-b))-20,Math.round(u+Math.max(b,-a))+20];}   // xp maps to ±u depending on the running direction, so cover both
const kitM=(c,e)=>LM(c,e||'#000000');
function kitTex(kind,a,b){   // small repeating textures for walls, roofs and seats
  return texCanvas(128,128,(c,w,h)=>{c.fillStyle=a;c.fillRect(0,0,w,h);c.fillStyle=b;
    if(kind==='brick'){for(let y=0;y<h;y+=10){c.fillRect(0,y,w,1.5);for(let x=(y/10%2)*12;x<w;x+=24)c.fillRect(x,y,1.5,10);}}
    else if(kind==='iron'){for(let x=0;x<w;x+=8)c.fillRect(x,0,3,h);}                     // corrugated iron
    else if(kind==='tile'){for(let y=0;y<h;y+=12){c.fillRect(0,y,w,2);for(let x=(y/12%2)*10;x<w;x+=20)c.fillRect(x,y,1.5,12);}}
    else if(kind==='timber'){for(let y=0;y<h;y+=9)c.fillRect(0,y,w,1.5);}
    else if(kind==='seats'){for(let y=0;y<h;y+=8){c.fillRect(0,y+6,w,2);}}
    else if(kind==='half'){c.lineWidth=6;c.strokeStyle=b;c.strokeRect(3,3,w-6,h-6);c.beginPath();c.moveTo(0,0);c.lineTo(w,h);c.moveTo(w,0);c.lineTo(0,h);c.stroke();}   // half-timbering
    else if(kind==='glass'){for(let x=0;x<w;x+=16)c.fillRect(x,0,2,h);c.fillRect(0,h/2,w,2);}
    else if(kind==='stone'){const rr=mulberry(3);for(let y=0;y<h;y+=14){let x=-rr()*20;while(x<w){const bw=14+rr()*22;c.fillStyle=`rgba(0,0,0,${.06+rr()*.12})`;c.fillRect(x+1,y+1,bw-2,12);c.fillStyle=b;c.fillRect(x,y,bw,1.5);c.fillRect(x,y,1.5,14);x+=bw;}}}   // random ashlar
    else if(kind==='arch'){for(let x=0;x<w;x+=32){c.fillStyle=b;c.beginPath();c.moveTo(x+6,h);c.lineTo(x+6,h*.45);c.arc(x+16,h*.45,10,Math.PI,0);c.lineTo(x+26,h);c.fill();}}   // an arcade
    else if(kind==='stucco'){const rr=mulberry(9);for(let i=0;i<220;i++){c.fillStyle=`rgba(0,0,0,${rr()*.05})`;c.fillRect(rr()*w,rr()*h,3,3);}}});}
function kitMat(kind,a,b,rx,ry){const t=kitTex(kind,a,b);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx||1,ry||1);return new THREE.MeshLambertMaterial({map:t});}
/* ---- stands ---- */
function kitStand(g,S){
  const T=THREE,u=POSTU+(S.u??-60),Ps=rail(u),st=new T.Group(),F=-sideSign(Ps),X=xp=>F*xp,K=standKit(st),C={...KIT_DEF,...(S.col||{})},off=S.off||72,zf=off-(S.front||38);
  st.userData.sign=null;
  for(const sec of S.stands||[])(KIT_SEC[sec.k]||KIT_SEC.modern)(st,F,X,K,{zf,...sec},C,S);
  for(const e of S.extras||[])if(KIT_EX[e.k])KIT_EX[e.k](st,F,X,K,{zf,...e},C,S);
  let a=0,b=0;for(const s of S.stands||[]){a=Math.min(a,s.xp-s.w/2);b=Math.max(b,s.xp+s.w/2);}
  lawnCrowd(st,F,X((a+b)/2),Math.max(60,b-a+20),zf+6);
  const sg=st.userData.sign;if(sg&&!S.noSign)signOn(st,X(sg[0]),sg[1],F*sg[2],F,sg[3]);
  place(st,u,TW+off,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function kitRoof(st,F,X,K,p,C){   // p: {type,xp,w,y,z0 (back),z1 (front),col,trim}
  const T=THREE,{box}=K,w=p.w,d=p.z1-p.z0,zm=(p.z0+p.z1)/2,rm=p.mat||kitM(p.col||C.roof,'#1a1c1c'),tm=kitM(p.trim||C.trim);
  if(p.type==='none')return;
  if(p.type==='flat'||p.type==='cable'){box(w+6,1,d,X(p.xp),p.y,F*zm,rm);box(w+8,1.8,.6,X(p.xp),p.y,F*p.z1,tm);
    if(p.type==='cable')for(let x=p.xp-w/2+8;x<p.xp+w/2;x+=Math.max(24,w/6)){box(.6,7,.6,X(x),p.y+4,F*(p.z0+2),tm);const L=Math.hypot(d-2,7),c=new T.Mesh(new T.CylinderGeometry(.06,.06,L,4),tm);c.position.set(X(x),p.y+3.8,F*(zm+1));c.rotation.x=Math.atan2(F*(d-2),-7);st.add(c);}return;}
  if(p.type==='shed'){const r=box(w+6,1,d,X(p.xp),p.y+d*.06,F*zm,rm);r.rotation.x=-F*.12;box(w+8,1.8,.6,X(p.xp),p.y+d*.12,F*p.z1,tm);return;}
  if(p.type==='gable'||p.type==='hip'){const hh=p.rise||Math.min(9,d*.32);roofRidge(st,F,p.xp,w+4,[[p.z1,p.y],[(p.z0+p.z1)/2,p.y+hh],[p.z0,p.y],[p.z0,p.y-.4]],rm);
    if(p.type==='hip')for(const sx of [-1,1]){const m=new T.Mesh(new T.ConeGeometry(d*.72,hh,4,1),rm);m.rotation.y=Math.PI/4;m.scale.set(.62,1,1);m.position.set(X(p.xp+sx*(w/2+2)),p.y+hh/2,F*zm);st.add(m);}
    box(w+4,.6,.4,X(p.xp),p.y-.2,F*(p.z1+.2),tm);return;}
  if(p.type==='curve'||p.type==='wave'||p.type==='barrel'){   // a sheet: rising to the front (curve), scalloped along its length (wave), or vaulted front to back (barrel)
    const NI=p.type==='wave'?Math.max(8,Math.round(w/4)):8,NJ=8,pos=[],ix=[],nb=p.bays||Math.max(3,Math.round(w/28));
    for(let i=0;i<=NI;i++)for(let j=0;j<=NJ;j++){const t=i/NI,s=j/NJ,x=p.xp+(t-.5)*(w+6),z=p.z0+s*d;
      const y=p.type==='curve'?p.y+Math.pow(s,1.6)*(p.rise||4):p.type==='wave'?p.y+s*2.4+Math.abs(Math.sin(Math.PI*t*nb))*(p.rise||3.2)*(.4+.6*s):p.y+Math.sin(Math.PI*s)*(p.rise||5);pos.push(F*x,y,F*z);}
    for(let i=0;i<NI;i++)for(let j=0;j<NJ;j++){const a=i*(NJ+1)+j,c=a+NJ+1;ix.push(a,c,a+1,a+1,c,c+1);}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(ix);geo.computeVertexNormals();const mm=rm.clone();mm.side=T.DoubleSide;const m=new T.Mesh(geo,mm);m.castShadow=true;st.add(m);return;}
  if(p.type==='sawtooth'){const n=p.bays||Math.max(4,Math.round(w/14)),bw=(w+6)/n;for(let i=0;i<n;i++){const r=box(bw-.4,.8,d,X(p.xp-(w+6)/2+bw*(i+.5)),p.y+1.2,F*zm,rm);r.rotation.z=F*.16;}box(w+8,1.4,.6,X(p.xp),p.y,F*p.z1,tm);return;}
  if(p.type==='butterfly'){for(const sx of [-1,1]){const r=box(w/2+3,1,d,X(p.xp+sx*(w/4+1.5)),p.y+w*.05,F*zm,rm);r.rotation.z=F*sx*.12;}box(w+8,1.4,.6,X(p.xp),p.y,F*p.z1,tm);return;}   // two wings rising to the ends
  if(p.type==='pagoda'){for(let k=0;k<2;k++){const r=box(w+6-k*10,.8,d-k*6,X(p.xp),p.y+k*2.2,F*zm,rm);r.rotation.x=0;box(w+8-k*10,1.2,.5,X(p.xp),p.y+k*2.2,F*(p.z1-k*3),tm);}return;}
}
const KIT_SEC={
  // a modern stand: terraces in front, floors of glass with fascia bands, a roof
  modern(st,F,X,K,s,C){const {box,terr}=K,w=s.w,th=s.th??8,td=s.td??16,fh=s.fh||4.6,n=s.floors??3,zb=s.zf-td,bd=s.depth||16,H=th+n*fh+1.5;
    const wall=s.wallKind?kitMat(s.wallKind,s.wall||C.wall,s.wall2||'rgba(255,255,255,.35)',w/10,H/8):kitM(s.wall||C.wall,'#2a2a28'),glass=kitM(s.glass||C.glass,s.lit?'#6a5020':'#0a1016'),trim=kitM(s.trim||C.trim);
    if(td>0)terr(w,X(s.xp),.8,th,F*s.zf,F*zb);
    box(w,H,bd,X(s.xp),H/2,F*(zb-bd/2),wall);
    for(let i=0;i<n;i++){const y=th+.8+i*fh;box(w-4,fh-1.5,.3,X(s.xp),y+fh/2,F*(zb+.2),glass);box(w,1,s.balc?3.2:.7,X(s.xp),y,F*(zb+(s.balc?1.6:.35)),s.balcCol?kitM(s.balcCol):trim);}
    if(s.seats)box(w,.5,td*.9,X(s.xp),th*.55,F*(s.zf-td/2),kitMat('seats',s.seats,'#3a3c3e',w/6,td/1.5)).rotation.x=F*Math.atan2(th,td);
    kitRoof(st,F,X,K,{type:s.roof||'flat',xp:s.xp,w,y:H+.6,z0:zb-bd,z1:s.zf-td*(s.cover??.3),col:s.roofCol,mat:s.roofKind?kitMat(s.roofKind,s.roofCol||C.roof,'rgba(0,0,0,.25)',w/8,3):null,trim:s.roofTrim||s.trim,rise:s.rise,bays:s.bays},C);
    if(s.props)for(let x=s.xp-w/2;x<=s.xp+w/2+.1;x+=w/Math.max(2,Math.round(w/(s.props))))box(.5,H+2,.5,X(x),(H+2)/2,F*(s.zf-td*(s.cover??.3)-.5),trim);   // a roof held up at its tip
    if(!st.userData.sign)st.userData.sign=[s.xp,th+.8,zb+(s.balc?3.4:.8),Math.min(50,w*.4)];},
  // a Victorian or Edwardian stand: seats under a pitched roof on a row of posts, a lace valance, maybe a cupola or clock
  heritage(st,F,X,K,s,C){const T=THREE,{box,terr}=K,w=s.w,h=s.h||12,zf=s.zf,d=s.d||16;
    terr(w,X(s.xp),1,h-3.5,F*zf,F*(zf-d+2));box(w,h,2,X(s.xp),h/2,F*(zf-d),s.wallKind?kitMat(s.wallKind,s.wall||C.wall,s.wall2||'rgba(0,0,0,.3)',w/8,h/6):kitM(s.wall||C.wall,'#262622'));
    const np=Math.max(2,Math.floor(w/5.5)),pm=kitM(s.posts||C.trim),pi=new T.InstancedMesh(new T.CylinderGeometry(.18,.22,h,8),pm,np),o=new T.Object3D();for(let i=0;i<np;i++){o.position.set(X(s.xp-w/2+(i+.5)*w/np),h/2,F*(zf+1));o.updateMatrix();pi.setMatrixAt(i,o.matrix);}st.add(pi);
    const vt=texCanvas(128,32,(c,W,H)=>{c.fillStyle=s.valance||C.trim;c.fillRect(0,0,W,H*.45);for(let x=0;x<W;x+=16){c.beginPath();c.arc(x+8,H*.45,8,0,Math.PI);c.fill();}});vt.wrapS=T.RepeatWrapping;vt.repeat.set(w/4,1);
    const vm=new T.MeshLambertMaterial({map:vt,transparent:true,side:T.DoubleSide});const v=new T.Mesh(new T.PlaneGeometry(w,1.3),vm);v.position.set(X(s.xp),h-.7,F*(zf+2.15));if(F<0)v.rotation.y=Math.PI;st.add(v);
    const roofMat=s.roofKind?kitMat(s.roofKind,s.roofCol||C.roof,'rgba(0,0,0,.25)',w/8,3):kitM(s.roofCol||C.roof,'#1a1a1a');
    kitRoof(st,F,X,K,{type:s.roof||'hip',xp:s.xp,w,y:h,z0:zf-d,z1:zf+2.2,mat:roofMat,trim:s.posts||C.trim,rise:s.rise||Math.min(7,d*.4)},C);
    if(s.cupola)KIT_EX.cupola(st,F,X,K,{xp:s.xp,y:h+(s.rise||Math.min(7,d*.4)),z:zf-d/2,col:s.cupolaCol||s.roofCol||C.roof,trim:s.posts||C.trim},C);
    if(s.clock)KIT_EX.clock(st,F,X,K,{xp:s.xp,y:h+1.6,z:zf+2.4,r:1.4},C);
    if(!st.userData.sign)st.userData.sign=[s.xp,3.2,zf+2.6,Math.min(36,w*.4)];},
  // a members' stand: two floors of brick or render with a verandah and balcony, a corrugated hip roof
  members(st,F,X,K,s,C){const T=THREE,{box}=K,w=s.w,zf=s.zf-(s.back||4),h1=4.2,h2=4;
    const wall=s.brick?kitMat('brick',s.brick,'rgba(240,230,210,.55)',w/6,2):kitM(s.wall||C.wall,'#262622');
    box(w,h1+h2,12,X(s.xp),(h1+h2)/2,F*(zf-6),wall);box(w-2,2.6,.3,X(s.xp),2,F*(zf+.1),kitM(C.glass));box(w-2,2.4,.3,X(s.xp),h1+1.8,F*(zf+.1),kitM(C.glass));
    box(w+2,.4,3.4,X(s.xp),h1,F*(zf+1.6),kitM(s.trim||C.trim));const lt=texCanvas(64,32,(c,W,H)=>{c.strokeStyle=s.lace||'#f4f4f0';c.lineWidth=2;for(let x=-H;x<W;x+=8){c.beginPath();c.moveTo(x,H);c.lineTo(x+H,0);c.stroke();c.beginPath();c.moveTo(x,0);c.lineTo(x+H,H);c.stroke();}});lt.wrapS=T.RepeatWrapping;lt.repeat.set(w/3,1);
    const lace=new T.Mesh(new T.PlaneGeometry(w+2,1.1),new T.MeshLambertMaterial({map:lt,transparent:true,side:T.DoubleSide}));lace.position.set(X(s.xp),h1+.75,F*(zf+3.3));st.add(lace);
    for(let x=s.xp-w/2;x<=s.xp+w/2+.1;x+=w/Math.max(2,Math.round(w/4)))box(.22,h1+h2,.22,X(x),(h1+h2)/2,F*(zf+3.2),kitM(s.trim||C.trim));
    const vr=box(w+3,.25,4,X(s.xp),h1+h2+.3,F*(zf+1.6),kitMat('iron',s.roofCol||C.roof,'rgba(0,0,0,.2)',w/6,1));vr.rotation.x=-F*.14;
    kitRoof(st,F,X,K,{type:'hip',xp:s.xp,w,y:h1+h2+.2,z0:zf-12,z1:zf,mat:kitMat('iron',s.roofCol||C.roof,'rgba(0,0,0,.2)',w/6,2),trim:s.trim||C.trim,rise:4.5},C);
    if(!st.userData.sign)st.userData.sign=[s.xp,h1,zf+3.4,Math.min(30,w*.6)];},
  // open terraces or bleachers, with or without a light roof on posts
  bleacher(st,F,X,K,s,C){const {box,terr}=K,w=s.w,bh=s.h||6,bd=s.d||12;terr(w,X(s.xp),.8,bh,F*s.zf,F*(s.zf-bd));box(w,bh+1,1,X(s.xp),(bh+1)/2,F*(s.zf-bd-.5),kitM(s.wall||C.wall));
    if(s.roof){for(let x=s.xp-w/2+2;x<s.xp+w/2;x+=Math.max(8,w/6))box(.3,bh+4,.3,X(x),(bh+4)/2,F*(s.zf-1),kitM(s.trim||C.trim));kitRoof(st,F,X,K,{type:s.roof,xp:s.xp,w,y:bh+4.2,z0:s.zf-bd-1,z1:s.zf,col:s.roofCol,trim:s.trim},C);}},
  // a long low pavilion: bars, dining, betting ring
  pavilion(st,F,X,K,s,C){const {box}=K,w=s.w,h=s.h||5,zf=s.zf-(s.back||6);box(w,h,s.d||14,X(s.xp),h/2,F*(zf-(s.d||14)/2),s.wallKind?kitMat(s.wallKind,s.wall||C.wall,s.wall2||'rgba(0,0,0,.3)',w/8,h/5):kitM(s.wall||C.wall));box(w-2,h-1.6,.3,X(s.xp),h/2,F*(zf+.1),kitM(s.glass||C.glass,s.lit?'#6a5020':'#0a1016'));
    kitRoof(st,F,X,K,{type:s.roof||'flat',xp:s.xp,w,y:h+.4,z0:zf-(s.d||14),z1:zf+(s.over||3),col:s.roofCol,mat:s.roofKind?kitMat(s.roofKind,s.roofCol||C.roof,'rgba(0,0,0,.25)',w/8,3):null,trim:s.trim,rise:s.rise},C);},
  // marquees: white peaked tents in a row
  tents(st,F,X,K,s,C){const T=THREE,n=s.n||Math.max(2,Math.round(s.w/16)),tw=s.w/n,cols=s.cols||['#f6f6f2'];for(let i=0;i<n;i++){const x=s.xp-s.w/2+tw*(i+.5),m=kitM(cols[i%cols.length],'#2a2a28');K.box(tw-2,3,10,X(x),1.5,F*(s.zf-4),m);const c=new T.Mesh(new T.ConeGeometry(tw*.68,4,4),m);c.rotation.y=Math.PI/4;c.scale.z=.7;c.position.set(X(x),5,F*(s.zf-4));st.add(c);}},
  // a grassy rise people stand and picnic on
  mound(st,F,X,K,s,C){const T=THREE,h=s.h||5,d=s.d||24,m=new T.Mesh(new T.CylinderGeometry(1,1,1,24,1,false,0,Math.PI),kitM(s.col||'#4f8a3a'));m.rotation.z=Math.PI/2;m.scale.set(h,s.w,d/2);m.position.set(X(s.xp),0,F*(s.zf-d/2));st.add(m);
    K.terr(s.w*.8,X(s.xp),.6,h*.8,F*(s.zf-2),F*(s.zf-d/2));},
  // a judges' or broadcast tower
  tower(st,F,X,K,s,C){const {box}=K,h=s.h||14,w=s.wd||5;box(w,h,w,X(s.xp),h/2,F*s.zf,kitM(s.wall||C.wall));box(w+.4,2.6,.3,X(s.xp),h-1.8,F*(s.zf+w/2+.1),kitM(C.glass));box(w+1,.6,w+1,X(s.xp),h+.3,F*s.zf,kitM(s.roofCol||C.trim));},
};
/* ---- extras on or around the stands ---- */
const KIT_EX={
  cupola(st,F,X,K,e,C){const T=THREE,y=e.y||14,z=e.z??(e.zf-8),m=kitM(e.col||C.roof),t=kitM(e.trim||C.trim);K.box(3,3,3,X(e.xp),y+1.5,F*z,kitM(C.wall));K.box(3.4,.3,3.4,X(e.xp),y+3.1,F*z,t);
    const p=pyramid(2.6,4,m);p.position.set(X(e.xp),y+5.2,F*z);st.add(p);K.box(.08,3,.08,X(e.xp),y+8.6,F*z,t);const fl=new T.Mesh(new T.PlaneGeometry(1.4,.9),new T.MeshLambertMaterial({color:e.flag||C.accent,side:T.DoubleSide}));fl.position.set(X(e.xp)+F*.75,y+9.6,F*z);st.add(fl);},
  clock(st,F,X,K,e,C){const T=THREE,r=e.r||1.4,ct=texCanvas(128,128,(c,w,h)=>{c.fillStyle='#f8f6ee';c.beginPath();c.arc(64,64,62,0,7);c.fill();c.strokeStyle='#1a1a1a';c.lineWidth=6;c.stroke();c.lineWidth=3;for(let i=0;i<12;i++){const a=i*Math.PI/6;c.beginPath();c.moveTo(64+Math.sin(a)*48,64-Math.cos(a)*48);c.lineTo(64+Math.sin(a)*56,64-Math.cos(a)*56);c.stroke();}c.lineWidth=5;c.beginPath();c.moveTo(64,64);c.lineTo(64,26);c.moveTo(64,64);c.lineTo(92,70);c.stroke();});
    const m=new T.Mesh(new T.CircleGeometry(r,32),new T.MeshLambertMaterial({map:ct}));m.position.set(X(e.xp),e.y||14,F*(e.z??e.zf+.5));if(F<0)m.rotation.y=Math.PI;st.add(m);},
  clocktower(st,F,X,K,e,C){const h=e.h||22,w=e.wd||5,z=e.z??(e.zf-6);K.box(w,h,w,X(e.xp),h/2,F*z,e.brick?kitMat('brick',e.brick,'rgba(240,230,210,.5)',w/3,h/4):kitM(e.col||C.wall));KIT_EX.clock(st,F,X,K,{xp:e.xp,y:h-3,z:z+w/2+.05,r:w*.32},C);
    const p=pyramid(w*.8,e.spire||7,kitM(e.roofCol||C.roof));p.position.set(X(e.xp),h+(e.spire||7)/2,F*z);st.add(p);},
  flags(st,F,X,K,e,C){const T=THREE,cols=e.cols||[C.accent,'#ffffff'];for(let i=0;i<(e.n||6);i++){const x=e.xp-((e.n||6)-1)*(e.gap||6)/2+i*(e.gap||6),y=e.y||16,z=e.z??e.zf-4;K.box(.12,6,.12,X(x),y+3,F*z,kitM('#e8e8e4'));const fl=new T.Mesh(new T.PlaneGeometry(2.2,1.4),new T.MeshLambertMaterial({color:cols[i%cols.length],side:T.DoubleSide}));fl.position.set(X(x)+F*1.15,y+5.2,F*z);st.add(fl);}},
  tote(st,F,X,K,e,C){const T=THREE,w=e.w||16,h=e.h||7,tt=texCanvas(256,112,(c,W,H)=>{c.fillStyle='#14181c';c.fillRect(0,0,W,H);const rr=mulberry(5);for(let y=8;y<H-6;y+=12)for(let x=8;x<W-6;x+=10)if(rr()<.55){c.fillStyle=rr()<.8?'#f2c94c':'#ff6a3d';c.fillRect(x,y,6,8);}});
    K.box(w,h,1,X(e.xp),(e.y||4)+h/2,F*(e.z??e.zf+2),new T.MeshLambertMaterial({map:tt,emissive:'#20180a'}));K.box(.5,e.y||4,.5,X(e.xp-w/3),(e.y||4)/2,F*(e.z??e.zf+2),kitM('#555'));K.box(.5,e.y||4,.5,X(e.xp+w/3),(e.y||4)/2,F*(e.z??e.zf+2),kitM('#555'));},
  trees(st,F,X,K,e,C){const T=THREE,rr=mulberry(e.seed||7),n=e.n||10,kind=e.kind||'gum';
    const L=[];for(let i=0;i<n;i++){const x=e.xp-e.w/2+rr()*e.w,z=(e.z??-20)-rr()*(e.d||20);L.push({kind,x:X(x),z:F*z,s:(e.s||1)*(.8+rr()*.5)});}kitForest(st,L,rr);},
  sign(st,F,X,K,e,C){const T=THREE,w=e.w||30,tx=faceTex(1024,Math.round(1024*(e.h||3)/w),(c,W,H)=>{c.fillStyle=e.bg||'#1f3a30';c.fillRect(0,0,W,H);c.fillStyle=e.fg||'#f4f1e8';c.textAlign='center';c.textBaseline='middle';c.font=`${e.font==='sans'?'700':'600'} ${Math.round(H*.6)}px ${e.font==='sans'?'"Saira Condensed",Arial,sans-serif':'Georgia,"Times New Roman",serif'}`;c.fillText(e.text,W/2,H/2+H*.04,W*.92);});
    const m=new T.Mesh(new T.PlaneGeometry(w,e.h||3),new T.MeshBasicMaterial({map:tx}));m.position.set(X(e.xp),e.y,F*(e.z??e.zf));if(F<0)m.rotation.y=Math.PI;st.add(m);},
  block(st,F,X,K,e,C){K.box(e.w,e.h,e.d||12,X(e.xp),(e.y||0)+e.h/2,F*(e.z??e.zf-e.d/2),e.kind?kitMat(e.kind,e.col||C.wall,e.col2||'rgba(0,0,0,.25)',e.w/8,e.h/6):kitM(e.col||C.wall,e.glow||'#202020'));},
  roofOn(st,F,X,K,e,C){kitRoof(st,F,X,K,{type:e.type,xp:e.xp,w:e.w,y:e.y,z0:e.z0,z1:e.z1,col:e.col,trim:e.trim,rise:e.rise,bays:e.bays},C);},
  spire(st,F,X,K,e,C){const h=e.h||10;K.box(e.wd||3,h,e.wd||3,X(e.xp),(e.y||0)+h/2,F*(e.z??e.zf-8),kitM(e.col||C.wall));const p=pyramid((e.wd||3)*.75,e.sp||8,kitM(e.roofCol||C.roof));p.position.set(X(e.xp),(e.y||0)+h+(e.sp||8)/2,F*(e.z??e.zf-8));st.add(p);},
};
function kitForest(par,items,rr){   // many trees as a few instanced meshes: one draw per part per kind
  const T=THREE,by={};for(const t of items)(by[t.kind]=by[t.kind]||[]).push(t);const o=new T.Object3D(),col=new T.Color();
  const inst=(geo,mat,list,fn,colFn)=>{const m=new T.InstancedMesh(geo,mat,list.length);list.forEach((t,i)=>{fn(t,o);o.updateMatrix();m.setMatrixAt(i,o.matrix);if(colFn){col.set(colFn(t,i));m.setColorAt(i,col);}});if(m.instanceColor)m.instanceColor.needsUpdate=true;m.castShadow=true;par.add(m);};
  for(const [kind,L] of Object.entries(by)){
    if(kind==='palm'){inst(new T.CylinderGeometry(.25,.4,12,6),kitM('#7a6a52'),L,(t,o)=>{o.position.set(t.x,6*t.s,t.z);o.rotation.set(0,0,0);o.scale.setScalar(t.s);});
      const F=[];for(const t of L)for(let k=0;k<6;k++)F.push({...t,k});inst(new T.SphereGeometry(1,6,4),kitM('#ffffff'),F,(t,o)=>{const a=t.k*Math.PI/3;o.position.set(t.x+Math.cos(a)*2.6*t.s,12*t.s-.6*t.s,t.z+Math.sin(a)*2.6*t.s);o.rotation.set(0,-a,-.35);o.scale.set(4*t.s,.35*t.s,1.1*t.s);},()=>'#3f7a3a');continue;}
    if(kind==='pine'){inst(new T.ConeGeometry(3.6,12,7),kitM('#24451d'),L,(t,o)=>{o.position.set(t.x,8*t.s,t.z);o.rotation.set(0,0,0);o.scale.setScalar(t.s);});continue;}
    if(kind==='poplar'){inst(new T.SphereGeometry(1,8,6),kitM('#ffffff'),L,(t,o)=>{o.position.set(t.x,9*t.s,t.z);o.rotation.set(0,0,0);o.scale.set(2.2*t.s,8*t.s,2.2*t.s);},()=>'#4a7a32');continue;}
    const gum=kind==='gum',th=gum?9:5;
    inst(new T.CylinderGeometry(.3,.5,1,6),kitM(gum?'#d8d2c2':'#4a3626'),L,(t,o)=>{o.position.set(t.x,th*t.s/2,t.z);o.rotation.set(0,0,0);o.scale.set(t.s,th*t.s,t.s);});
    const C=[];for(const t of L)for(let k=0;k<(gum?2:1);k++)C.push({...t,k,dx:k?(rr()-.5)*5:0,dz:k?(rr()-.5)*5:0,c:rr()});
    inst(new T.SphereGeometry(1,8,6),kitM('#ffffff'),C,(t,o)=>{const r=(gum?3.4:5.5)*t.s;o.position.set(t.x+t.dx*t.s,(gum?9.5+t.k*1.6:7.5)*t.s,t.z+t.dz*t.s);o.rotation.set(0,0,0);o.scale.set(r,r*(gum?.7:.85),r);},
      t=>kind==='jacaranda'?(t.c<.8?'#8a6ad0':'#6a8a3a'):gum?(t.c<.5?'#6f8a5a':'#5a7a4a'):kind==='oak'?'#3f6b2e':kind==='autumn'?(t.c<.5?'#c8742a':'#a85a24'):'#46773a');}}
function kitTree(par,kind,x,z,s,rr){const T=THREE;
  if(kind==='palm'){const tr=new T.Mesh(new T.CylinderGeometry(.25*s,.4*s,12*s,6),kitM('#7a6a52'));tr.position.set(x,6*s,z);tr.rotation.z=(rr()-.5)*.16;par.add(tr);for(let k=0;k<7;k++){const f=new T.Mesh(new T.SphereGeometry(1,6,4),kitM('#3f7a3a'));f.scale.set(4.2*s,.35*s,1.1*s);f.position.set(x,12*s,z);f.rotation.set(0,k*Math.PI*2/7,-.35);f.translateX(2.8*s);par.add(f);}return;}
  if(kind==='pine'){const c=new T.Mesh(new T.ConeGeometry(3.6*s,12*s,7),kitM('#24451d'));c.position.set(x,8*s,z);par.add(c);const tr=new T.Mesh(new T.CylinderGeometry(.3*s,.4*s,3*s,5),kitM('#4a3626'));tr.position.set(x,1.5*s,z);par.add(tr);return;}
  if(kind==='poplar'){const c=new T.Mesh(new T.SphereGeometry(1,8,6),kitM('#4a7a32'));c.scale.set(2.2*s,8*s,2.2*s);c.position.set(x,9*s,z);par.add(c);return;}
  const col=kind==='jacaranda'?(rr()<.8?'#8a6ad0':'#6a8a3a'):kind==='gum'?(rr()<.5?'#6f8a5a':'#5a7a4a'):kind==='oak'?'#3f6b2e':kind==='autumn'?(rr()<.5?'#c8742a':'#a85a24'):'#46773a';
  const tr=new T.Mesh(new T.CylinderGeometry(.3*s,.5*s,(kind==='gum'?9:5)*s,6),kitM(kind==='gum'?'#d8d2c2':'#4a3626'));tr.position.set(x,(kind==='gum'?4.5:2.5)*s,z);par.add(tr);
  const n=kind==='gum'?3:1;for(let k=0;k<n;k++){const c=new T.Mesh(new T.SphereGeometry(1,8,6),kitM(col));const r=(kind==='gum'?3.4:5.5)*s;c.scale.set(r,r*(kind==='gum'?.7:.85),r);c.position.set(x+(k?(rr()-.5)*5*s:0),(kind==='gum'?9.5+k*1.6:7.5)*s,z+(k?(rr()-.5)*5*s:0));par.add(c);}}
/* ---- the winning post and the boards round it ---- */
function kitPost(g,S){
  const T=THREE,P=rail(POSTU),p=S.post||{},ty=p.type||'au';
  const pg=new T.Group();pAt(pg,P,0,-(p.across||1.7),0);faceOut(pg,P);g.add(pg);const add=(geo,m,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x||0,y,z||0);o.castShadow=true;pg.add(o);return o;};
  const disc=(r,cols,y,z)=>{const t=texCanvas(128,128,(c,w,h)=>{c.clearRect(0,0,w,h);const n=cols.length;cols.forEach((col,i)=>{c.fillStyle=col;c.beginPath();c.arc(64,64,62*(1-i/n),0,7);c.fill();});});return add(new T.CircleGeometry(r,32),new T.MeshLambertMaterial({map:t,transparent:true,side:T.DoubleSide}),0,y,z||0);};
  if(ty==='uk'){add(new T.BoxGeometry(.22,5.4,.22),kitM(p.pole||'#f4f4f0'),0,2.7);add(new T.BoxGeometry(.5,2,.12),kitM(p.panel||'#2f5a3a'),0,1.3,-.17);disc(.55,p.ring||['#c8202f','#f6f4ef'],4.4);if(p.hoop!==false)add(new T.TorusGeometry(.42,.05,8,28),kitM(p.pole||'#f4f4f0'),0,5.4);}
  else if(ty==='fr'){add(new T.CylinderGeometry(.12,.14,5,10),kitM(p.pole||'#f4f4f0'),0,2.5);disc(.6,p.ring||['#c8202f','#ffffff','#c8202f'],5.2);add(new T.BoxGeometry(1.4,.5,.12),kitM(p.panel||'#1c2a4e'),0,3.4,-.12);}
  else if(ty==='jp'){add(new T.BoxGeometry(.3,4.2,.3),kitM(p.pole||'#f4f4f0'),0,2.1);add(new T.BoxGeometry(1.8,1.3,.2),kitM(p.panel||'#2f7a5a'),0,4.6);disc(.5,p.ring||['#ffffff','#2f7a5a'],4.6,.12);}
  else if(ty==='us'){const bt=texCanvas(32,256,(c,w,h)=>{const n=p.bands||8,cl=p.stripes||['#1a1a1a','#f4f4f0'];for(let i=0;i<n;i++){c.fillStyle=cl[i%cl.length];c.fillRect(0,i*h/n,w,h/n+1);}});add(new T.CylinderGeometry(.18,.2,4.2,12),new T.MeshLambertMaterial({map:bt}),0,2.1);
    add(new T.SphereGeometry(.32,14,10),new T.MeshStandardMaterial({color:p.top||'#d9a943',metalness:.5,roughness:.3}),0,4.4);}
  else if(KIT_POST[ty])KIT_POST[ty](g,pg,p,S,P);
  else{add(new T.BoxGeometry(.24,4.6,.24),kitM(p.pole||'#f4f4f0'),0,2.3);disc(.62,p.disc?[p.rim||'#ffffff',...p.disc]:['#ffffff','#c8202f','#ffffff','#c8202f'],4.9);if(p.box){add(new T.BoxGeometry(1.6,1.4,1.4),kitM(p.box),0,1,-1.4);}}
  if(p.board){const b=p.board,tx=faceTex(512,Math.round(512*(b.h||3)/(b.w||5)),(c,w,h)=>{c.fillStyle=b.bg||'#1c2a4e';c.fillRect(0,0,w,h);if(b.border){c.strokeStyle=b.border;c.lineWidth=12;c.strokeRect(10,10,w-20,h-20);}c.fillStyle=b.fg||'#f4f1e8';c.textAlign='center';c.textBaseline='middle';const lines=String(b.text||S.short||'').split('\n');const fs=Math.min(h/(lines.length+.6),w/Math.max(...lines.map(l=>l.length))*1.6);c.font=`700 ${fs}px ${b.font==='sans'?'"Saira Condensed",Arial,sans-serif':'Georgia,"Times New Roman",serif'}`;lines.forEach((l,i)=>c.fillText(l,w/2,h/2+(i-(lines.length-1)/2)*fs*1.05,w*.88));});
    const bg=new T.Group();pAt(bg,P,b.along||-4,-(b.across||7),0);faceOut(bg,P);g.add(bg);const bm=kitM(b.bg||'#1c2a4e'),fm=new T.MeshLambertMaterial({map:tx});const m=new T.Mesh(new T.BoxGeometry(b.w||5,b.h||3,.25),[bm,bm,bm,bm,fm,fm]);m.position.y=(b.y||1.2)+(b.h||3)/2;m.castShadow=true;bg.add(m);
    for(const sx of [-1,1]){const l=new T.Mesh(new T.BoxGeometry(.18,b.y||1.2,.18),bm);l.position.set(sx*(b.w||5)*.35,(b.y||1.2)/2,0);bg.add(l);}}
  const R=S.rail;if(R){const tx=faceTex(1024,96,(c,w,h)=>{c.fillStyle=R.bg;c.fillRect(0,0,w,h);if(R.stripe){c.fillStyle=R.stripe;c.fillRect(0,0,w,10);c.fillRect(0,h-10,w,10);}c.fillStyle=R.fg;c.textAlign='center';c.textBaseline='middle';c.font=`${R.italic?'italic ':''}700 ${R.font==='sans'?62:54}px ${R.font==='sans'?'"Saira Condensed",Arial,sans-serif':'Georgia,"Times New Roman",serif'}`;c.fillText(R.text||S.short||'',w/2,h/2+3,w*.86);});
    const bm=new T.MeshBasicMaterial({map:tx}),L=R.len||10;for(let du=R.from??-150;du<=(R.to??120);du+=L+1){if(Math.abs(du)<L/2+2)continue;const Q=rail(POSTU+du),b=new T.Mesh(new T.PlaneGeometry(L,R.h||1),bm);
      if(R.side==='out'){pAt(b,Q,0,TW+.35,(R.h||1)/2+.12);faceOut(b,Q);b.rotation.y+=Math.PI;}else{pAt(b,Q,0,-(R.off||1.1),(R.h||1)/2+.15);faceOut(b,Q);}g.add(b);}}
  const sp=S.post&&S.post.disc?POSTS[TNAME]||CLASSIC_POST:CLASSIC_POST;postOf(g,{...sp,...(S.farPost||{})},TW+1.5,4.4,.85);
  if(S.screen!==false)venueScreen(g,S.screenAt?S.screenAt[0]:-60,S.screenAt?S.screenAt[1]:-56,(S.short||TNAME).toUpperCase());
  return true;}
/* ---- the world round the course ---- */
function kitWorld(g,U0,span,S){
  const T=THREE,W=S.world||{};
  for(const b of W.bands||[]){bandRibbon(g,U0,span,b[0],b[1],b[2]==='dirt'?dirtTex(0):b[2]==='sand'?dirtTex(1):turfTex());if(b[3]!==false)bandRail(g,U0,span,b[1]-.4);}
  let cx=0,cz=0;const N=60;for(let i=0;i<N;i++){const P=rail(i*CIRC/N);cx+=P.x/N;cz+=P.z/N;}const P0=rail(POSTU),ang=Math.atan2(-P0.tz,P0.tx),rr=mulberry(S.seed||11);
  if(W.lake){const L=W.lake,m=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshLambertMaterial({color:L.col||'#3f6f8c',emissive:'#08141c'}));m.scale.set(L.rx||60,L.rz||28,1);m.rotation.set(-Math.PI/2,0,ang+(L.rot||0));m.position.set(cx+(L.dx||0)*P0.tx-(L.dn||0)*P0.nx,.05,cz+(L.dx||0)*P0.tz-(L.dn||0)*P0.nz);g.add(m);
    if(L.island){const is=new T.Mesh(new T.CircleGeometry(1,20),kitM('#4f8a3a'));is.scale.set(L.island,L.island*.7,1);is.rotation.set(-Math.PI/2,0,0);is.position.set(m.position.x,.07,m.position.z);g.add(is);kitTree(g,'oak',m.position.x,m.position.z,.8,rr);}}
  // backdrops: ranges and hills behind the far side (or behind the stands), the sea, a city
  const behind=(o,along,side)=>{const s=side==='stands'?1:-1;return [P0.x+P0.tx*along+P0.nx*o*s,P0.z+P0.tz*along+P0.nz*o*s];};
  let far=0;for(let i=0;i<80;i++){const Q=rail(i*CIRC/80),d=-((Q.x-P0.x)*P0.nx+(Q.z-P0.z)*P0.nz);if(d>far)far=d;}
  for(const H of W.hills||[]){const n=H.n||6,side=H.side||'far',base=(side==='stands'?TW+160:far+120)+(H.dist||200);
    for(let i=0;i<n;i++){const along=(H.at||0)+(i-(n-1)/2)*(H.spread||260)+(rr()-.5)*120,d=base+rr()*(H.depth||300),R=(H.r||260)*(.7+rr()*.6),h=(H.h||60)*(.6+rr()*.7),[x,z]=behind(d,along,side);
      const m=new T.Mesh(new T.SphereGeometry(1,24,10,0,Math.PI*2,0,Math.PI/2),new T.MeshLambertMaterial({color:H.col||'#5e7f4a'}));m.scale.set(R,h,R*(.5+rr()*.3));m.position.set(x,-2,z);m.rotation.y=ang+(rr()-.5)*.6;g.add(m);
      if(H.snow){const c=new T.Mesh(new T.SphereGeometry(1,16,8,0,Math.PI*2,0,Math.PI/5),kitM('#f4f6f8'));c.scale.set(R*.55,h*1.002,R*(.3));c.position.copy(m.position);c.rotation.y=m.rotation.y;g.add(c);}}}
  for(const M of W.peaks||[]){const side=M.side||'far',[x,z]=behind((side==='stands'?TW+160:far+120)+(M.dist||600),M.at||0,side);const m=new T.Mesh(new T.ConeGeometry(M.r||300,M.h||220,M.seg||7),new T.MeshLambertMaterial({color:M.col||'#4a5a6a'}));m.position.set(x,(M.h||220)/2-4,z);m.rotation.y=rr()*3;g.add(m);
    if(M.snow){const c=new T.Mesh(new T.ConeGeometry((M.r||300)*.32,(M.h||220)*.32,M.seg||7),kitM('#f4f6f8'));c.position.set(x,(M.h||220)*.84-4,z);c.rotation.y=m.rotation.y;g.add(c);}}
  if(W.sea){const s=W.sea,side=s.side||'far',[x,z]=behind((side==='stands'?TW+140:far+60)+(s.dist||200)+900,s.at||0,side);const m=new T.Mesh(new T.PlaneGeometry(4000,1800),new T.MeshLambertMaterial({color:s.col||'#3f7aa0',emissive:'#0a1a24'}));m.rotation.set(-Math.PI/2,0,ang);m.position.set(x,.2,z);g.add(m);}
  if(W.city){const c=W.city,n=c.n||24,side=c.side||'far';for(let i=0;i<n;i++){const along=(c.at||0)+(rr()-.5)*(c.spread||1200),d=(side==='stands'?TW+200:far+120)+(c.dist||300)+rr()*300,h=(c.h||60)*(.4+Math.pow(rr(),1.6)*1.6),w=14+rr()*22,[x,z]=behind(d,along,side);
    const b=new T.Mesh(new T.BoxGeometry(w,h,w),kitMat('glass',['#9aa6b2','#8796a4','#b4bcc4','#a8a296'][i%4],'rgba(40,50,60,.35)',w/12,h/14));b.position.set(x,h/2,z);g.add(b);}}
  const TL=[];for(const t of W.trees||[]){const n=t.n||40,side=t.side||'both';for(let i=0;i<n;i++){const u=rr()*CIRC,du=((u-POSTU)%CIRC+CIRC*1.5)%CIRC-CIRC/2;if(du>(t.skip?t.skip[0]:-250)&&du<(t.skip?t.skip[1]:140)&&side!=='far')continue;const Q=rail(u);
    const o=side==='far'||(side==='both'&&rr()<.4)?-(t.inOff||60)-rr()*(t.inDepth||40):TW+(t.off||90)+rr()*(t.depth||160);TL.push({kind:t.kind||'gum',x:Q.x+Q.nx*o,z:Q.z+Q.nz*o,s:(t.s||1)*(.8+rr()*.5)});}}if(TL.length)kitForest(g,TL,rr);
  for(const e of W.extras||[])if(KIT_WX[e.k])KIT_WX[e.k](g,e,{P0,ang,far,behind,rr,cx,cz});
  if(W.clumps)treeClumps(g,W.clumps,(S.seed||11)*7+3,outside(-260,140,90,320));}
const KIT_WX={};   // special landmarks (a château, a mine headframe, a bell tower...), added by the venue modules
