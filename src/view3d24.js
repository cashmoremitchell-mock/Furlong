/* ================= View 24: Ohi (Tokyo City Keiba) ================= */
// The big stand under a thin floating roof with a row of floodlights blazing along its front edge, three lit glass floors
// between grey bands, two tiers of red seats packed with people, a lit glass stair tower at the end and a long low lit stand
// to the left; at the post a dark arch with a rainbow edge round its opening and the track's name across the top, and the
// lights of Tokyo behind the far side. The Tokyo Daishoten is run under the lights.
function ohiPost(g){
  const T=THREE,P=rail(POSTU),dg=new T.Group(),night=!!(RV.r&&RV.r.night);pAt(dg,P,0,-3.6,0);dg.rotation.y=Math.atan2(P.nx,P.nz);g.add(dg);
  const W=4.8,H=6.4,R0=W/2,iw=2.7,ih=4.5,ri=iw/2,D=.4;
  const sh=new T.Shape();sh.moveTo(-R0,0);sh.lineTo(-R0,H-R0);sh.absarc(0,H-R0,R0,Math.PI,0,true);sh.lineTo(R0,0);sh.lineTo(-R0,0);
  const hole=new T.Path();hole.moveTo(-ri,0);hole.lineTo(ri,0);hole.lineTo(ri,ih-ri);hole.absarc(0,ih-ri,ri,0,Math.PI,false);hole.lineTo(-ri,0);sh.holes.push(hole);
  const S=512,k=S/W,tex=faceTex(S,Math.round(H*k),(c,w,h)=>{const X=x=>w/2+x*k,Y=y=>h-y*k;c.fillStyle='#161a26';c.fillRect(0,0,w,h);
    const gr=c.createLinearGradient(0,Y(ih),0,Y(0));['#e8484a','#f0a03a','#f2e24a','#4ac86a','#3a8ae8','#8a4ae8'].forEach((col,i,a)=>gr.addColorStop(i/(a.length-1),col));
    c.strokeStyle=gr;c.lineWidth=20;c.beginPath();c.moveTo(X(-ri),Y(0));c.lineTo(X(-ri),Y(ih-ri));c.arc(X(0),Y(ih-ri),ri*k,Math.PI,0);c.lineTo(X(ri),Y(0));c.stroke();
    c.fillStyle='#e8ecf4';c.textAlign='center';c.textBaseline='middle';c.font='700 46px Georgia,"Times New Roman",serif';c.fillText('OHI',w/2,Y(H-.62),w*.5);c.font='600 22px Georgia,serif';c.fillText('TOKYO',w/2,Y(H-1.08),w*.4);
    c.font='600 20px "Saira Condensed",Arial,sans-serif';for(const [t,y] of [['FINISH',2.2],['LINE',1.8]])c.fillText(t,X(-(R0+ri)/2),Y(y));});
  const fm=new T.MeshStandardMaterial({map:tex,roughness:.5});if(night){fm.emissive=new T.Color('#ffffff');fm.emissiveMap=tex;fm.emissiveIntensity=.45;}
  const geo=new T.ExtrudeGeometry(sh,{depth:D,bevelEnabled:false,curveSegments:24});geo.translate(0,0,-D/2);
  const uv=geo.attributes.uv,pp=geo.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(pp.getX(i)+R0)/W,pp.getY(i)/H);
  const arch=new T.Mesh(geo,[fm,LM('#161a26')]);arch.castShadow=true;dg.add(arch);
  const pole=new T.Mesh(new T.BoxGeometry(.24,4.2,.24),LM('#2f8a7a','#0a2a24'));pole.position.set(0,2.1,-.8);dg.add(pole);   // the line post seen through the arch
  const lamp=night?new T.MeshBasicMaterial({color:'#fff6dc'}):LM('#dfe3e6','#555555');for(const sd of [-1,1]){const l=new T.Mesh(new T.BoxGeometry(.5,.3,.35),lamp);l.position.set(sd*1.6,H-.2,.3);dg.add(l);}
  postOf(g,POSTS.Ohi,TW+1.5,4.4,.85);venueScreen(g,-60,-60,'OHI');return true;}
function ohiStand(g){
  const T=THREE,u=POSTU-60,Ps=rail(u),st=new T.Group(),s=sideSign(Ps),F=-s,X=xp=>F*xp,{box,terr}=standKit(st),night=!!(RV.r&&RV.r.night);
  const grey=LM('#8d9196','#1c1e20'),dark=LM('#3a3e44','#0c0d0f'),roof=LM('#4a4f56','#101114');
  const warm=night?new T.MeshBasicMaterial({color:'#f2cf86'}):LM('#c9b48a','#4a3a18'),bright=night?new T.MeshBasicMaterial({color:'#fff1c8'}):LM('#d8cfb8','#4a4228');
  const lamp=night?new T.MeshBasicMaterial({color:'#ffffff'}):LM('#e8eaec','#6a6a6a'),tower=night?new T.MeshBasicMaterial({color:'#9ed0b8'}):LM('#7fa696','#1a3028');
  const red=new T.MeshLambertMaterial({map:texCanvas(256,64,(c,w,h)=>{const rr=mulberry(9);c.fillStyle='#b8322c';c.fillRect(0,0,w,h);for(let i=0;i<500;i++){c.fillStyle=['#e8d8c8','#2a2a3a','#c8a080','#5a6a8a','#f0f0f0'][i%5];c.fillRect(rr()*w,rr()*h,2,3);}}),emissive:night?'#3a1410':'#000000'});
  red.map.wrapS=T.RepeatWrapping;red.map.repeat.set(16,1);
  // two tiers of red seats with the crowd, grey bands between, three lit glass floors above
  const seats=(x,y0,y1,z0,z1)=>{const L=Math.hypot(y1-y0,z1-z0),m=new T.Mesh(new T.BoxGeometry(172,.4,L),red);m.position.set(x,(y0+y1)/2,(z0+z1)/2);m.rotation.x=-Math.atan2(y1-y0,(z1-z0)*1);st.add(m);};
  box(176,5,.3,X(30),2.6,F*32.2,warm);box(176,5.4,10,X(30),2.7,F*27,dark);seats(X(30),5.6,11.4,F*32,F*22);box(180,1.6,4,X(30),12.2,F*22,grey);seats(X(30),13.2,20.2,F*23,F*12.5);box(180,2,5,X(30),21.4,F*13.5,grey);
  box(176,3.8,.3,X(30),24.8,F*10.6,warm);box(180,1.8,3,X(30),27.6,F*12,grey);box(176,3.8,.3,X(30),30.8,F*9,warm);box(180,1.5,3,X(30),33.4,F*10.5,grey);box(170,3.6,.3,X(30),36,F*6,bright);
  box(176,38,16,X(30),19,F*-3,dark);
  // the floating roof, its masts and ties, and the floodlights along its front edge
  const rf=box(236,1,46,X(14),42.2,F*6,roof);rf.rotation.x=-F*.03;box(238,1.4,.6,X(14),42.7,F*29,grey);
  for(let xp=-90;xp<=120;xp+=42){box(.7,7,.7,X(xp),46.2,F*-8,grey);const L=Math.hypot(36,6.4),c=new T.Mesh(new T.CylinderGeometry(.06,.06,L,4),grey);c.position.set(X(xp),46.2,F*10);c.rotation.x=Math.atan2(F*36,-6.4);st.add(c);}
  for(let xp=-36;xp<=96;xp+=5.5){const l=new T.Mesh(new T.BoxGeometry(2.2,.9,1.2),lamp);l.position.set(X(xp),41,F*26);l.rotation.x=F*.5;st.add(l);}
  // the lit glass stair tower at the end, and the long low stand to the left
  box(14,40,14,X(127),20,F*4,tower);for(let y=6;y<40;y+=6)box(14.4,.5,14.4,X(127),y,F*4,dark);
  box(190,9,18,X(-166),4.5,F*6,grey);box(186,2.4,.3,X(-166),3,F*15.2,warm);box(186,2.2,.3,X(-166),7,F*15.2,warm);box(194,.8,22,X(-166),9.4,F*6,grey);box(194,.5,.3,X(-166),9.1,F*17.1,bright);
  lawnCrowd(st,F,X(-20),300,42);signOn(st,X(30),12.2,F*24.1,F,40);
  place(st,u,TW+72,0);st.rotation.y=Math.atan2(-Ps.tz,Ps.tx);g.add(st);return true;}
function ohiWorld(g,U0,span){
  const T=THREE,night=!!(RV.r&&RV.r.night);treeClumps(g,90,2911,outside(-260,140,90,260));
  // Tokyo's towers behind the far side, windows lit at night
  const wt=texCanvas(64,256,(c,w,h)=>{const rr=mulberry(77);c.fillStyle='#1a2230';c.fillRect(0,0,w,h);for(let y=4;y<h;y+=8)for(let x=4;x<w;x+=8)if(rr()<.55){c.fillStyle=rr()<.7?'#f2d68a':'#cfe0f2';c.fillRect(x,y,4,4);}});
  wt.wrapS=wt.wrapT=T.RepeatWrapping;const P0=rail(POSTU-80),rr=mulberry(1862);
  for(let i=0;i<34;i++){const along=-700+rr()*1400,o=-(560+rr()*380),h=40+Math.pow(rr(),1.5)*200,w=16+rr()*26,m=night?new T.MeshBasicMaterial({map:wt.clone()}):LM(i%2?'#9aa6b2':'#8796a4');
    if(night){m.map.needsUpdate=true;m.map.repeat.set(w/16,h/30);}const b=new T.Mesh(new T.BoxGeometry(w,h,w),m);b.position.set(P0.x+P0.tx*along+P0.nx*o,h/2,P0.z+P0.tz*along+P0.nz*o);g.add(b);}}
VENUE3D.Ohi={post:ohiPost,stand:ohiStand,world:ohiWorld,front:TW+40,su:[-260,110],judge:[-30,-9],noPines:true};
POSTS.Ohi={pole:'#ffffff',disc:['#2f8a7a','#ffffff','#2f8a7a'],rim:'#ffffff'};
