/* ================= CAREER 42: open courses — Epsom's horseshoe ================= */
/* Most courses are a loop: a belt round circles (engine.js, trackPath). Epsom isn't. The Derby course starts on its own at
   the 1m4f, runs up the hill with a kink to the right at the 1m2f, swings left across the top and down to Tattenham Corner,
   then comes up the straight past the post and hooks left into the pull-up. Nothing joins the pull-up back to the start.
   So an open course is laid out as the real running line, piece by piece from behind the start, and then closed by an
   unseen link (the quickest turn-line-turn back to where it began) so u still wraps as it does on any course. TGAP is that
   link: the 3D view draws only the rest. u=0 is the top of the home straight and the post is `run` down it, as everywhere.
   A piece: ['l',metres] a straight; ['a',degrees,radius] a bend, less than 0 to the left (towards the infield), more than
   0 to the right; ['home'] marks the top of the home straight. Headings are in the view's plan (x across, z down the page). */
function openPath(t){
  const P=t.path,RAD=Math.PI/180,segs=[];let x=0,z=0,h=P.h0*RAD,C=0,uHome=0,uEnd=0,turned=0;
  const line=(len,hid)=>{if(len<.01)return;const tx=Math.cos(h),tz=Math.sin(h);segs.push({k:'l',u0:C,len,x,z,tx,tz,nx:-tz,nz:tx,hid});x+=tx*len;z+=tz*len;C+=len;};
  const arc=(deg,r,hid)=>{const th=Math.abs(deg)*RAD;if(th<1e-6)return;
    if(deg<0){const cx=x+r*Math.sin(h),cz=z-r*Math.cos(h),a0=h+Math.PI/2,a=a0-th;segs.push({k:'a',u0:C,len:r*th,cx,cz,r,a0,soft:r>=300,hid});x=cx+r*Math.cos(a);z=cz+r*Math.sin(a);h-=th;}
    else{const cx=x-r*Math.sin(h),cz=z+r*Math.cos(h),a0=h-Math.PI/2,a=a0+th;segs.push({k:'a',u0:C,len:r*th,cx,cz,r,a0,rev:true,soft:true,hid});x=cx+r*Math.cos(a);z=cz+r*Math.sin(a);h+=th;}
    C+=r*th;turned+=deg<0?-th:th;};
  const h0=h;
  for(const p of P.pieces){if(p[0]==='home')uHome=C;else if(p[0]==='l')line(p[1]);else arc(p[1],p[2]);}
  uEnd=C;
  // the unseen link back to the start: it turns whatever is left of a full circle to the left
  const L=dubinsCSC([x,z],h,[0,0],h0,P.link||60,-2*Math.PI-turned);
  if(L){arc(L.s1*L.d1/RAD,P.link||60,true);line(L.L,true);arc(L.s2*L.d2/RAD,P.link||60,true);}
  for(const g of segs)g.u0=((g.u0-uHome)%C+C)%C;segs.sort((a,b)=>a.u0-b.u0);
  // centre the real running line on the origin
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const g of segs){if(g.hid)continue;for(let s=0;s<=g.len;s+=20){const q=pathAt(g,s);x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);z0=Math.min(z0,q.z);z1=Math.max(z1,q.z);}}
  const mx=(x0+x1)/2,mz=(z0+z1)/2;for(const g of segs){if(g.k==='l'){g.x-=mx;g.z-=mz;}else{g.cx-=mx;g.cz-=mz;}}
  return {segs,C,S:segs[0].len,gap:[((uEnd-uHome)%C+C)%C,C-uHome]};
}
function pathAt(g,s){if(g.k==='l')return {x:g.x+g.tx*s,z:g.z+g.tz*s};const a=g.rev?g.a0+s/g.r:g.a0-s/g.r;return {x:g.cx+g.r*Math.cos(a),z:g.cz+g.r*Math.sin(a)};}
function dubinsCSC(p0,h0,p1,h1,rho,want){   // the shortest turn, straight, turn from one heading to another whose turns add up to `want`
  const m=a=>((a%(2*Math.PI))+2*Math.PI)%(2*Math.PI);let best=null;
  for(const s1 of [-1,1])for(const s2 of [-1,1]){   // -1 a left turn, 1 a right turn
    const c1=[p0[0]-rho*s1*Math.sin(h0),p0[1]+rho*s1*Math.cos(h0)],c2=[p1[0]-rho*s2*Math.sin(h1),p1[1]+rho*s2*Math.cos(h1)];
    const dx=c2[0]-c1[0],dz=c2[1]-c1[1],d=Math.hypot(dx,dz),phi=Math.atan2(dz,dx);let th=phi;
    if(s1!==s2){const v=-rho*(s2-s1)/d;if(!(Math.abs(v)<=1))continue;th=phi+Math.asin(v);}
    const Ln=dx*Math.cos(th)+dz*Math.sin(th);if(Ln<0)continue;
    const d1=m(s1*(th-h0)),d2=m(s2*(h1-th));if(Math.abs(s1*d1+s2*d2-want)>1e-3)continue;
    const len=rho*(d1+d2)+Ln;if(!best||len<best.len)best={s1,s2,d1,d2,L:Ln,len};}
  return best;
}
/* Epsom, from the map: the 1m4f start on its own at the far end of the top stretch, heading away from the stands; up the hill
   with the kink right at the 1m2f; across the top, the long left-hander down the hill to Tattenham Corner; a straight of
   just under four furlongs; past the post to the hook of the pull-up. 2420m from the start to the post (the Derby's 1m4f
   and 6 yards), the 5f straight course as before. */
VENUES.Epsom={c:2420,run:737,on:300,straight:1000,path:{h0:174,link:70,pieces:[
  ['l',60],                       // behind the 1m4f start
  ['l',280],['a',27,320],['l',330],['a',-17,400],['l',60],   // up the hill, the kink at the 1m2f, across the top
  ['a',-80,170],['l',290],        // the long swing left and down the hill
  ['a',-103,120],                 // Tattenham Corner
  ['home'],['l',737+300],         // the straight, past the post
  ['a',-125,70],['l',20]]}};      // the hook of the pull-up
