/* ================= ENGINE: predictor model + live race simulation =================
   Pure JS, no DOM. Shared by the game and the headless calibration test. */
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const sm=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function gaussOf(rnd){let u=0;while(!u)u=rnd();const v=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}

/* ---- the predictor's model, unchanged ---- */
const FACTORS=[['form','Recent form'],['cls','Class'],['suit','Distance / track / going'],['wt','Weight'],['bar','Barrier'],['fit','Fitness'],['conn','Jockey / trainer'],['mkt','Market'],['pace','Pace scenario']];
const DEFW={form:24,cls:14,suit:14,wt:7,bar:8,fit:7,conn:8,mkt:12,pace:16};
const GAMEW={...DEFW,mkt:0}; // in the game the market is built FROM the model, so it isn't counted twice
const PF={Hot:{L:.25,P:.45,M:.75,B:.9},Even:{L:.7,P:.75,M:.6,B:.45},Soft:{L:.95,P:.8,M:.45,B:.25}};
const SR={L:0,P:1,M:2,B:3},SNAME={L:'Leader',P:'On-pace',M:'Midfield',B:'Backmarker'};
const SIGMA=0.08;
const styleOf=avg=>avg<=1.8?'L':avg<=4?'P':avg<=7?'M':'B';
function rec(s){const m=String(s).match(/(\d+)\s*[:\s]\s*(\d+)\s*-\s*(\d+)\s*-\s*(\d+)/);return m?{s:+m[1],w:+m[2],p:+m[3],t:+m[4]}:{s:0,w:0,p:0,t:0};}
function formRuns(str){const ch=String(str).toLowerCase().replace(/[^0-9x]/g,'').split('');const runs=[];for(let i=ch.length-1;i>=0&&runs.length<5;i--){if(ch[i]!=='x')runs.push(+ch[i]);}return {runs,firstUp:ch.length>0&&ch[ch.length-1]==='x'};}
const FPOS=[0.05,1,.8,.65,.5,.4,.3,.2,.15,.1],RW=[1,.8,.65,.5,.4];
function formScore(str){const fr=formRuns(str);let a=0,b=0;fr.runs.forEach((p,k)=>{a+=FPOS[p]*RW[k];b+=RW[k];});return b?a/b:.4;}
function recScore(o,target){if(!o||!o.s)return .5;const v=(o.w+.5*o.p+.3*o.t)/o.s;return .5+(clamp(v/target)-.5)*Math.min(1,o.s/3);}
function nameIn(list,name){const nm=String(name).trim().toLowerCase();if(!nm)return -1;return list.findIndex(x=>x&&(nm.includes(x)||x.includes(nm)));}
const weightFactor=(wt,wMax,wMin)=>.3+.7*(wMax===wMin?.5:(wMax-wt)/(wMax-wMin));
const barrierFactor=(b,maxBar,D)=>lerp(1-(b-1)/Math.max(1,maxBar-1),.6,clamp((D-1200)/2000));

/* analyse(): speed map, pace, ratings and Monte Carlo — the predictor's analyse() with the
   factor scores passed in. input: [{f:{form,cls,suit,wt,bar,fit,conn,mkt}, avg, st, b}] */
function analyse(input,W,opt={}){
  const n=input.length,sims=opt.sims||1000,sig=opt.sigma??SIGMA;
  const rows=input.map((x,i)=>({...x,i,st:x.st||styleOf(x.avg)}));
  const key=h=>SR[h.st]*20+h.avg+h.b*0.12;
  const ord=[...rows].sort((a,b)=>key(a)-key(b));
  let B=0;const placed=[];
  ord.forEach((h,k)=>{
    if(k>0)B+=(ord[k-1].st!==h.st?1.3:0.55)+((k*7)%3)*0.1;
    let lane=(h.b>n*0.65&&(h.st==='P'||h.st==='M'))?1:0;
    while(placed.some(p=>p.lane===lane&&Math.abs(p.B-B)<1.0))lane++;
    h.sB=B;h.sLane=lane;h.sRank=k;placed.push({lane,B});
  });
  const nL=rows.filter(h=>h.st==='L').length,nP=rows.filter(h=>h.st==='P').length;
  const pressure=nL+0.35*nP;
  const scenario=(nL>=3||pressure>=3.4)?'Hot':(nL<=1&&pressure<2.2)?'Soft':'Even';
  rows.forEach(h=>{h.pf={};for(const sc of ['Hot','Even','Soft'])h.pf[sc]=clamp(PF[sc][h.st]-(h.sLane>=2?.15:0));h.f={...h.f,pace:h.pf[scenario]};});
  const wsum=FACTORS.reduce((a,[k])=>a+(+W[k]||0),0)||1,wp=(+W.pace||0)/wsum;
  rows.forEach(h=>{h.R=FACTORS.reduce((a,[k])=>a+(+W[k]||0)*h.f[k],0)/wsum-(h.pen||0);h.Rnp=h.R-wp*h.pf[scenario];});
  const avgF={};FACTORS.forEach(([k])=>avgF[k]=rows.reduce((a,h)=>a+h.f[k],0)/n);
  const rnd=mulberry((opt.seed||1)*7919+13),gauss=()=>gaussOf(rnd);
  const others=['Hot','Even','Soft'].filter(s=>s!==scenario);
  const win=new Array(n).fill(0),plc=new Array(n).fill(0),posSum=new Array(n).fill(0),perfSum=new Array(n).fill(0),perf=new Array(n),idx=[...Array(n).keys()];
  for(let s=0;s<sims;s++){
    const u=rnd(),sc=u<.7?scenario:u<.85?others[0]:others[1];
    for(let i=0;i<n;i++){perf[i]=rows[i].R+wp*(rows[i].pf[sc]-rows[i].pf[scenario])+gauss()*sig;perfSum[i]+=perf[i];}
    idx.sort((a,b)=>perf[b]-perf[a]);
    win[idx[0]]++;for(let k=0;k<n;k++){posSum[idx[k]]+=k;if(k<3)plc[idx[k]]++;}
  }
  rows.forEach((h,i)=>{h.win=win[i]/sims*100;h.place=plc[i]/sims*100;h.mp=perfSum[i]/sims;h.pos=posSum[i]/sims;});
  const pred=[...rows.keys()].sort((a,b)=>rows[a].pos-rows[b].pos);
  return {rows,scenario,nL,nP,pressure,pred,avgF,wsum,wp,W};
}

/* ---- track geometry (shared with the 3D view) ----
   A course is the belt around its turns: circles [x,z,r] in running order with the infield on the right (clockwise
   tracks are mirrored for display). The home straight runs from the last circle (the home turn) to the first (the turn
   out of the straight). Each shape is fitted to the real circumference and the home straight (run to the post, plus
   the run-on past it). u=0 is the top of the home straight; the post is `run` metres down it. */
let STRAIGHT=false,CIRC=2000,POSTU=400,TKEY='oval:2000:400',TNAME='',TPATH=null,CH0=null,CHUTE=null,TGAP=null;const TW=27;   // TGAP: the unseen stretch that closes an open course (Epsom), see openPath   // CH0: the course's starting chute, if it has one; CHUTE: this race starts in it
const OVAL=[[1,0,1],[0,0,1]];
const VENUES={
  'Flemington':{c:2312,run:450,on:110,straight:1200,turns:[[1,0,1],[0,0,1.45]]},              // pear: a long sweeping home turn from the 1200m
  'Royal Randwick':{c:2224,run:410,on:90,turns:[[2.2,0,1.25],[2.2,-1.7,1.25],[0,-1.7,1.25],[0,0,.9]]}, // big and sweeping, tighter home turn
  'Rosehill Gardens':{c:2048,run:408,on:60,turns:[[1.9,0,.85],[1.05,-1.9,1],[0,0,1.5]]},       // mainly triangular, sweeping home turn
  'Canterbury Park':{c:1567,run:308,on:50,turns:[[1,0,1.15],[0,0,.85]]},                       // small and tight, sharp home turn
  'Warwick Farm':{c:1937,run:326,on:60,turns:[[1.7,0,1.15],[1.85,-1.2,1.1],[0,0,.7]]},          // triangular, long back straight, sharp home turn
  'Caulfield':{c:2080,run:367,on:100,turns:[[1.7,0,.95],[1.45,-1.35,.95],[0,0,.85]]},           // triangular with sharp corners
  'Moonee Valley':{c:1805,run:173,on:25,turns:[[1,0,.75],[1,-2.4,.8],[-.45,-2.4,.8],[0,0,.85]]}, // rectangular, diagonal top straight, 173m home straight
  'Sandown':{c:2087,run:491,on:110,turns:[[1,0,.75],[0,0,1.2]]},                               // Hillside: egg-shaped, a tight turn after the post, the broad home turn into a 491m straight; the lake in the middle
  'Cranbourne':{c:1700,run:300,on:110,turns:OVAL},                                             // a 1700m oval, a 300m straight that climbs from the 600m
  'Pakenham':{c:2400,run:480,on:140,turns:[[1,0,1.05],[0,0,1.05]]},                             // Tynong: big and open, two long straights and long sweeping turns
  'Eagle Farm':{c:2027,run:434,on:30,turns:OVAL},                                               // even oval, sweeping bends
  'Doomben':{c:1715,run:350,on:40,turns:[[1,0,.9],[0,0,1.15]]},                                 // tight, long home turn
  'Gold Coast':{c:1885,run:400,on:50,turns:OVAL},
  'Morphettville':{c:2307,run:340,on:80,turns:[[2,0,1.1],[2,-1.3,1.1],[0,-1.3,1.1],[0,0,1.1]]}, // long and flat, four open turns
  'Ascot':{c:2022,run:294,on:60,turns:[[1.6,0,1],[.8,-1.7,1.5],[0,0,1]]},                       // tri-oval
  'Belmont Park':{c:1699,run:333,on:40,turns:OVAL},
  'Hobart':{c:1990,run:350,on:50,turns:[[1,0,1],[0,0,1.35]]},                                   // egg-shaped
  'Launceston':{c:1830,run:230,on:40,turns:[[1.6,0,.8],[1.6,-1.15,.8],[0,-1.15,.8],[0,0,.8]]},          // short straight, tight turns
  'Sha Tin':{c:1900,run:430,on:60,straight:1000,turns:[[1,0,1],[0,0,1.05]]},
  'Happy Valley':{c:1450,run:312,on:40,turns:[[1,0,1],[0,0,1]]},                                // tight right-handed loop, a short straight, city all round                   // right-handed oval, 1000m straight course
  'Tokyo':{c:2083,run:525,on:70,turns:[[1,0,1],[0,0,1.12]]},                                  // left-handed, a 525m straight
  'ParisLongchamp':{c:2750,run:533,on:80,turns:[[-1.3,3.15,.83],[-5,1.9,1.1],[-5.3,3,.98]]},   // the Grande Piste: a tight turn after the post, the long climbing back straight, the big far turn and false straight, then the final turn
  'Meydan':{c:2400,run:450,on:150,turns:OVAL},                                                // big, flat, left-handed oval with long straights, the dirt course inside
  'Ellerslie':{c:1890,run:380,on:60,turns:[[2.2,0,1],[0,0,1.2]]},   // right-handed, just under 1900m: a long near-oval, the wide end the sweeping turn into the straight
  'Leopardstown':{c:2816,run:500,on:90,turns:[[2.7,-.2,1.25],[4.2,-.75,.85],[0,-.15,1.25]]},   // a wide left-handed oval of 1m6f: the straight bends up after the post, a tighter far end, a round home turn and 2.5f to the post
  'Chukyo':{c:1705,run:413,on:60,turns:[[1,0,1],[0,0,1.05]]},'Churchill Downs':{c:1609,run:376,on:60,turns:OVAL},'Churchill Downs (Turf)':{c:1408,run:360,on:60,turns:OVAL},   // the one-mile dirt oval, and the 7f turf course inside it
  'Breeders\u2019 Cup':{c:1800,run:330},'Ascot (UK)':{c:2816,run:480,on:60,straight:1600,turns:[[1.7,0,1],[1.05,-1.65,1.25],[0,0,1]]}}; // triangular round course, straight mile
const TIERTRACK={metro:{c:2000,run:400},provincial:{c:1900,run:360},country:{c:1750,run:320}};
const venueKey=r=>r.st==='OS:UK'&&r.tr==='Ascot'?'Ascot (UK)':r.tr;   // (America's Belmont Park is 'Belmont Park (USA)' in the data, apart from Perth's)
function trackFor(r){const v=VENUES[venueKey(r)]||TIERTRACK[r.tier]||TIERTRACK.metro;return {...v,straight:!!(v.straight&&r.d<=v.straight&&!r.round),name:VENUES[venueKey(r)]?venueKey(r):'',d:r.d};}
function beltPath(cs){ // segments around the circles: line into each circle, then its arc (clockwise in these coords)
  const n=cs.length,T=[];
  for(let i=0;i<n;i++){const A=cs[(i-1+n)%n],B=cs[i],dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L,c=(A[2]-B[2])/L,s=Math.sqrt(Math.max(0,1-c*c)),nx=c*ux-s*uz,nz=c*uz+s*ux;
    T.push({x0:A[0]+A[2]*nx,z0:A[1]+A[2]*nz,x1:B[0]+B[2]*nx,z1:B[1]+B[2]*nz,nx,nz});}
  const segs=[];let C=0;
  for(let i=0;i<n;i++){const t=T[i],len=Math.hypot(t.x1-t.x0,t.z1-t.z0);segs.push({k:'l',u0:C,len,x:t.x0,z:t.z0,tx:(t.x1-t.x0)/len,tz:(t.z1-t.z0)/len,nx:t.nx,nz:t.nz});C+=len;
    const B=cs[i],a0=Math.atan2(t.nz,t.nx),o=T[(i+1)%n],a1=Math.atan2(o.nz,o.nx);let da=a0-a1;while(da<=0)da+=2*Math.PI;while(da>2*Math.PI)da-=2*Math.PI;
    segs.push({k:'a',u0:C,len:B[2]*da,cx:B[0],cz:B[1],r:B[2],a0});C+=B[2]*da;}
  return {segs,C,S:segs[0].len};
}
const PATHS={};
function trackPath(t){ // stretch the template along the straight and scale it so the circumference and home straight match
  const key=`${t.name}:${t.c}:${t.run}`;if(PATHS[key])return PATHS[key];
  if(t.path)return PATHS[key]=openPath(t);   // a course that isn't a loop, laid out line by line (career42)
  const tpl=t.turns||OVAL,want=(t.run+(t.on??t.run*.18))/t.c,ratio=sx=>{const p=beltPath(tpl.map(([x,z,r])=>[x*sx,z,r]));return p.S/p.C;};
  let lo=Math.log(.02),hi=Math.log(40);for(let k=0;k<50;k++){const m=(lo+hi)/2;if(ratio(Math.exp(m))<want)lo=m;else hi=m;}
  const sx=Math.exp((lo+hi)/2),p0=beltPath(tpl.map(([x,z,r])=>[x*sx,z,r])),k=t.c/p0.C,cs=tpl.map(([x,z,r])=>[x*sx*k,z*k,r*k]);
  const mx=cs.reduce((a,c)=>a+c[0],0)/cs.length,mz=cs.reduce((a,c)=>a+c[1],0)/cs.length; // centre the infield on the origin
  return PATHS[key]=beltPath(cs.map(([x,z,r])=>[x-mx,z-mz,r]));
}
function setTrackShape(t){STRAIGHT=!!t.straight;TNAME=t.name||'';TKEY=STRAIGHT?`straight:${TNAME}`:`${TNAME||'oval'}:${t.c}:${t.run}`;
  CH0=CHUTE=TGAP=null;if(STRAIGHT){TPATH=null;CIRC=1900;POSTU=1650;return;}TPATH=trackPath(t);CIRC=TPATH.C;POSTU=t.run;TGAP=TPATH.gap||null;
  if(t.chute){   // a chute runs straight back off the start of a straight (the back straight by default): races longer than the run from there start out in it
    const k=t.chute.seg??2,sg=TPATH.segs[k],pr=TPATH.segs[k-1],uJ=sg.u0,Dj=((POSTU-uJ)%CIRC+CIRC)%CIRC,a=pr&&pr.r?pr.r:120;
    CH0={uJ,len:t.chute.len,P:railRaw(uJ),gap:Math.acos(1-TW/(a+TW))*a+8};
    if(t.d>Dj+1&&t.d-Dj<=t.chute.len+5)CHUTE={uS:POSTU-t.d,uJ:POSTU-Dj,P:CH0.P};}}
function railRaw(u){
  if(!STRAIGHT&&!TPATH){TPATH=trackPath({...TIERTRACK.metro,name:''});CIRC=TPATH.C;} // the default metro oval until a venue is set
  if(STRAIGHT)return {x:u-POSTU,z:0,tx:1,tz:0,nx:0,nz:1,bend:false};
  u=((u%CIRC)+CIRC)%CIRC;const S=TPATH.segs;let i=S.length-1;while(i>0&&S[i].u0>u)i--;const g=S[i],s=u-g.u0;
  if(g.k==='l')return {x:g.x+g.tx*s,z:g.z+g.tz*s,tx:g.tx,tz:g.tz,nx:g.nx,nz:g.nz,bend:false};
  if(g.rev){const a=g.a0+s/g.r,ca=Math.cos(a),sa=Math.sin(a);return {x:g.cx+g.r*ca,z:g.cz+g.r*sa,tx:-sa,tz:ca,nx:-ca,nz:-sa,bend:false,r:g.r};}   // a bend away from the infield (Epsom's kink up the hill)
  const a=g.a0-s/g.r,ca=Math.cos(a),sa=Math.sin(a);return {x:g.cx+g.r*ca,z:g.cz+g.r*sa,tx:sa,tz:-ca,nx:ca,nz:sa,bend:!g.soft,r:g.r};
}
function railRun(u){   // where a runner is: out in the chute before it joins the course, on the course after
  if(CHUTE&&u<CHUTE.uJ&&u>=CHUTE.uS-80){const P=CHUTE.P,s=CHUTE.uJ-u;return {x:P.x-P.tx*s,z:P.z-P.tz*s,tx:P.tx,tz:P.tz,nx:P.nx,nz:P.nz,bend:false};}
  return railRaw(u);}
const onBend=(d,D)=>railRun(POSTU-D+d).bend;

/* ---- live race ----
   Every horse gets a race-day performance P = rating (without pace) + pace fit for the pace
   that actually happens + one luck roll. AI horses ride to their run style through the
   predictor's settle → 800m → 400m → line shape, finishing in P order with margins of
   ΔP × 45 lengths, so AI-only races reproduce the predictor's Monte Carlo odds.
   The player's horse is ridden live: effort moves it through the field and burns energy,
   lanes cost ground on the bends, cover saves energy, horses ahead block it, its live
   position decides its run style and the pace, and the Go timing decides its finish. */
const raceTime=D=>16+D/62;
const K={pos:1.0,kE:.2,kW:.15,kF:.0005,rsBase:.5/300,maxUp:.05,maxDown:-.16,laneW:1.5,laneSpeed:2.4,fbRate:1.6};
function leaderPos(rt,T){
  const a=1.2,f=t=>t-a*(1-Math.exp(-t/a)),fT=f(T);
  if(rt<=T)return Math.max(0,f(rt))/fT;
  const v=(1-Math.exp(-T/a))/fT,x=Math.min(rt-T,4);
  return 1+v*x-0.5*v*0.2*x*x;
}
function timeAt(pt,T){let lo=0,hi=T;for(let k=0;k<40;k++){const m=(lo+hi)/2;if(leaderPos(m,T)<pt)lo=m;else hi=m;}return lo;}
const REP={Soft:{nL:1,pr:1.6},Even:{nL:2,pr:2.7},Hot:{nL:3,pr:3.8}};
const scenarioOf=(nL,pr)=>(nL>=3||pr>=3.4)?'Hot':(nL<=1&&pr<2.2)?'Soft':'Even';
const contrib=s=>s==='L'?1:s==='P'?.35:0;

function makeRace(an,D,opt={}){
  const rows=an.rows,n=rows.length,T=raceTime(D),wp=an.wp;
  const rnd=mulberry((opt.seed||1)*104729+7),u=rnd(),others=['Hot','Even','Soft'].filter(s=>s!==an.scenario);
  const rolled=u<.7?an.scenario:u<.85?others[0]:others[1];
  const luck=rows.map(()=>gaussOf(rnd)*(opt.sigma??SIGMA)),mods=opt.mods||[];
  mods.forEach((m,i)=>{if(m)luck[i]+=m.dP;});
  const base=rolled===an.scenario?{nL:an.nL,pr:an.pressure}:REP[rolled];
  const pS=Math.min(.22,320/D),p8=D>1100?(D-800)/D:.5,p4=Math.max(p8+.1,(D-400)/D),p2=Math.max(p4+.04,Math.min(.985,(D-200)/D));
  const maxBar=Math.max(n,...rows.map(h=>h.b)),bw=Math.min(1.5,24/maxBar);
  const R={D,T,n,rows,an,rolled,scenario:rolled,luck,pS,p8,p4,p2,rt:0,done:false,finished:[],
    tPre:timeAt((D-400)/D,T),player:-1,ctrl:null,events:[],mods,
    track:(opt.track||[]).map(i=>({i,settle:null,sLane:null,turn:null,bl:0,bn:0,cov:0,keen:0,debit:0,outAt:null,Efin:null}))};
  // initial performance & final positions
  const P0=rows.map((h,i)=>h.Rnp+wp*h.pf[rolled]+luck[i]);
  const ord0=[...rows.keys()].sort((a,b)=>P0[b]-P0[a]),fR=[];ord0.forEach((i,k)=>fR[i]=k);
  R.horses=rows.map((h,i)=>{
    const imp=fR[i]<h.sRank-2,l4=h.sLane+(imp?2:0);
    const md=mods[i];
    return {i,P:P0[i],adj:0,fBt:0,fB:0,sl:md?md.startL:0,hang:!!(md&&md.hang),
      L0:.9+(h.b-1)*bw,Ls:.9+h.sLane*1.5,L8:.9+(h.sLane+(imp?1:0))*1.5,L4:.9+l4*1.5,Lf:.9+l4*1.5,
      avoid:0,d:0,L:.9+(h.b-1)*bw,B:0,fin:null,ctl:false};
  });
  // each horse runs its own race home: when it makes its move, and whether it surges and flattens or gets headed and fights back.
  // only the path changes: every horse still reaches the line in the order and margins the model decided
  const rr=mulberry((opt.seed||1)*7307+29),U=(a,b)=>a+(b-a)*rr(),fb0=margins(P0);
  R.horses.forEach((h,i)=>{const r=rows[i],kick=r.k??.5,mv=r.sB-fb0[i],fr=fR[i],front=r.st==='L'||r.st==='P';
    if(mv>1){if(kick>=.55){h.w8=U(.05,.14);h.w4=U(.22,.38);h.w2=U(.5,.68);}else{h.w8=U(.18,.3);h.w4=U(.5,.66);h.w2=U(.8,.92);}}
    else if(mv<-1){h.w8=U(.08,.28);h.w4=U(.3,.6);h.w2=U(.62,.86);}
    else{h.w8=U(.12,.28);h.w4=U(.42,.66);h.w2=U(.7,.86);}
    const x=rr();h.hc=U(.35,.6);h.amp=0;
    if(front&&fr<=2&&x<.35)h.amp=U(.6,1.3);                 // headed, then fights back
    else if(front&&mv<-.5&&x<.5)h.amp=-U(.6,1.4);           // kicks clear, then gets run down
    else if(!front&&kick<.5&&mv>0&&x<.3)h.amp=U(.4,.9);    // flat spot, then rallies
    else if(x<.25)h.amp=U(-.6,.6);});
  const fan=[...rows.keys()].sort((a,b)=>R.horses[a].L4-R.horses[b].L4||fR[a]-fR[b]);
  fan.forEach((i,k)=>R.horses[i].Lf=Math.min(R.horses[i].L4+1.5,.9+k*1.45));
  recomputeTargets(R,true);
  return R;
}
function margins(P){ // P sorted desc -> cumulative lengths behind winner
  const o=[...P.keys()].sort((a,b)=>P[b]-P[a]),out=new Array(P.length);let c=0;
  o.forEach((i,k)=>{if(k>0)c+=clamp((P[o[k-1]]-P[i])*45,.05,8);out[i]=c;});return out;
}
function recomputeTargets(R,snap){
  const H=R.horses,P=H.map(h=>h.P+h.adj),fb=margins(P);
  H.forEach((h,i)=>{h.fBt=fb[i];if(snap)h.fB=fb[i];});
}
function startX(R,h,p){if(!h.sl)return 0;return h.sl*sm(p/(R.pS*.35))*(1-sm((p-R.pS)/(R.p4-R.pS)));}
function planB(R,h,p){
  const r=R.rows[h.i],p2=R.p2??Math.min(.985,R.p4+(1-R.p4)*.5),cp=[[0,0],[R.pS,r.sB],[R.p8,lerp(r.sB,h.fB,h.w8??.2)],[R.p4,lerp(r.sB,h.fB,h.w4??.55)],[p2,lerp(r.sB,h.fB,h.w2??.78)],[1,h.fB]];
  if(p<=0)return 0;if(p>=1)return h.fB;
  let k=0;while(k<cp.length-2&&p>cp[k+1][0])k++;const a=cp[k],b=cp[k+1];let B=lerp(a[1],b[1],sm((p-a[0])/(b[0]-a[0])));
  if(h.amp&&p>R.p4){const t=(p-R.p4)/(1-R.p4)/.9;if(t<1){const c=h.hc||.5,s=t<c?.5*t/c:.5+.5*(t-c)/(1-c),v=Math.sin(Math.PI*s);B+=h.amp*v*v;}} // the surge or the flat spot is over 40m before the line
  return B;
}
function planL(R,h,p){
  const cp=[[0,h.L0],[R.pS,h.Ls],[R.p8,h.L8],[R.p4,h.L4],[1,h.Lf]];
  if(p<=0)return h.L0;if(p>=1)return h.Lf;
  let k=0;while(k<cp.length-2&&p>cp[k+1][0])k++;const a=cp[k],b=cp[k+1];return lerp(a[1],b[1],sm((p-a[0])/(b[0]-a[0])));
}

/* take control of one horse (start of race, or "Take the reins" mid-race) */
function takeControl(R,i,temper=.5,tof=.5){
  const h=R.horses[i];h.ctl=true;R.player=i;h.w8=.2;h.w4=.55;h.w2=.78;h.amp=0;
  const used=Math.min(R.rt,R.tPre)/R.tPre*.5;
  R.ctrl={effort:.5,laneOff:0,lane:null,drift:0,posT:null,mode:'hold',rank:null,E:1-used,offset:0,debit:0,gone:false,Epre:null,temper,tof,
    rankSum:0,rankN:0,effSum:0,effN:0,bendLane:0,bendN:0,s0:R.rows[i].st,s1:R.rows[i].st,takeOn:0,
    go:false,keen:false,cover:false,blocked:false,inside:'clear',outside:'clear',goReady:false,range:0,lastNote:'',
    sit:false,sitL:null,sitGap:null,relaxT:0,relaxCD:0,relaxOk:true,gapReq:null,gapT:0,gapCD:0,kick:0,note:'',noteT:0,jsk:.6,timing:null};
}

function stepRace(R,dt){
  if(R.done)return;
  R.rt+=dt;const T=R.T,D=R.D,p=leaderPos(R.rt,T),H=R.horses,c=R.ctrl,pl=R.player;
  // smooth final targets
  for(const h of H){const dlt=h.fBt-h.fB,mx=K.fbRate*dt;h.fB+=Math.abs(dlt)<mx?dlt:Math.sign(dlt)*mx;}
  // AI horses: plan positions
  for(const h of H){
    if(h.ctl)continue;
    h.B=planB(R,h,p)+startX(R,h,p);h.d=Math.max(0,p*D-h.B*2.4);h.L=planL(R,h,p)+h.avoid+(h.hang?3*sm((p-R.p4)/(1-R.p4)):0);
  }
  if(c&&pl>=0){
    const h=H[pl],pp=clamp(h.d/D,0,1.2),rem=Math.max(0,D-p*D);c.rem=rem;c.toGo=Math.max(0,D-h.d);
    // neighbours
    let ahead=null,aheadGap=1e9;c.cover=false;let inOcc=false,outOcc=false;
    for(const o of H){if(o===h)continue;const dd=o.d-h.d,dl=o.L-h.L;
      if(Math.abs(dl)<1.0&&dd>0&&dd<aheadGap){aheadGap=dd;ahead=o;}
      if(Math.abs(dd)<2.7){if(dl<-.5&&dl>-2.2)inOcc=true;if(dl>.5&&dl<2.2)outOcc=true;}}
    const blockedAhead=ahead&&aheadGap<2.8&&!(c.gapT>0);c.cover=!!(ahead&&aheadGap<6.5);
    c.inside=h.L<1.4?'rail':inOcc?'taken':'room';c.outside=outOcc?'taken':'room';
    // the rider's moves: take a sit behind a horse, switch the horse off, go for a gap
    c.gapT=Math.max(0,c.gapT-dt);c.gapCD=Math.max(0,c.gapCD-dt);c.relaxCD=Math.max(0,c.relaxCD-dt);c.noteT=Math.max(0,c.noteT-dt);c.boxed=!!(blockedAhead||(c.cover&&aheadGap<3.5&&outOcc&&(inOcc||h.L<1.4)));
    if(c.gapReq){const dir=c.gapReq==='in'?-1:c.gapReq==='out'?1:(outOcc&&!inOcc&&h.L>1.4?-1:1),room=dir<0?(!inOcc&&h.L>1.4):!outOcc;
      const pOk=clamp(.28+c.jsk*.45+(room?.35:0)-(c.boxed&&!room?.05:0),.15,.95);
      if(Math.random()<pOk){h.L=clamp(h.L+dir*1.5,.9,13);c.lane=null;c.laneOff=h.L-planL(R,h,p);c.drift=0;c.gapT=2.4;c.note=room?'Out into the clear':'Through the gap!';R.events.push({t:R.rt,k:'gap',ok:true});}
      else{c.debit+=.7;c.E=Math.max(0,c.E-.015);c.note='Checked! The gap shut';R.events.push({t:R.rt,k:'gap',ok:false});}
      c.noteT=2.4;c.gapReq=null;c.gapCD=2.5;}
    if(c.sit&&!c.gone){let best=null,bd=1e9;for(const o of H){if(o===h)continue;const dd=o.d-h.d,dl=o.L-h.L;if(dd>.5&&dd<14&&Math.abs(dl)<3.2&&dd+Math.abs(dl)*2<bd){bd=dd+Math.abs(dl)*2;best=o;}}c.sitL=best?best.L:null;c.sitGap=best?best.d-h.d:null;}
    else{c.sitL=null;c.sitGap=null;}
    // lane: the run-style line plus the rider's in/out offset, moving only into room
    // lane: an aimed lane (rail, 2, 3, 4 wide...) or the run-style line plus the rider's in/out offset, moving only into room
    const tgt=(c.sitL!=null&&!(c.gapT>0)?c.sitL:c.lane!=null?.9+c.lane*1.5:Math.max(.9,planL(R,h,p)+c.laneOff))+(c.drift||0),want=tgt-h.L;
    if(Math.abs(want)>.05){const dir=Math.sign(want),occ=dir<0?inOcc:outOcc;
      if(!occ)h.L+=dir*Math.min(Math.abs(want),K.laneSpeed*dt);else if(c.lane==null&&Math.abs(c.laneOff)>.1)c.laneOff=h.L-planL(R,h,p);}
    c.waitLane=Math.abs(want)>.6;
    h.L=clamp(h.L,.9,.9+8*1.5);
    // effort, energy, position
    const pre=R.rt<R.tPre&&!c.gone,r0=.5/R.tPre;
    // aim for a spot in the running: the rider pushes forward, holds or eases back until it gets there
    let rank=1;for(const o of H)if(o!==h&&o.d>h.d)rank++;c.rank=rank;
    if(c.posT&&pre&&pp<Math.min(R.p4,.5)){const n=H.length,band={L:[1,1],P:[2,Math.max(2,Math.round(n*.3))],M:[Math.round(n*.35)+1,Math.max(Math.round(n*.35)+1,Math.round(n*.65))],B:[Math.round(n*.7)+1,n]}[c.posT];
      const want2=rank>band[1]?(c.posT==='L'?.8:.72):rank<band[0]?.25:.5;c.effort+=clamp(want2-c.effort,-dt*1.5,dt*1.5);c.posOk=rank>=band[0]&&rank<=band[1];}
    else if(c.posT&&pre){c.effort+=clamp(.5-c.effort,-dt*1.5,dt*1.5);c.posOk=null;}
    else c.posOk=null;
    if(pre&&!c.posT){
      if(c.relaxT>0){c.relaxT=Math.max(0,c.relaxT-dt);c.effort+=clamp(.3-c.effort,-dt*1.5,dt*1.5);if(c.relaxT===0)c.effort={push:.85,hold:.5,back:.2}[c.mode]??.5;}
      else if(c.sit&&c.sitGap!=null){const w3=c.sitGap>4?.62:c.sitGap<1.8?.4:.5;c.effort+=clamp(w3-c.effort,-dt*1.5,dt*1.5);}}
    let e=c.gone?1:c.effort;
    if(pre){
      let drain=r0*(.6+1.6*e*e);
      const bend=onBend(Math.max(0,h.d),D);
      if(bend&&p>=R.pS){const ex=(h.L-planL(R,h,p))/1.5;drain+=r0*.35*Math.max(0,ex-.25);c.bendLane+=ex;c.bendN++;}
      if(c.cover)drain*=c.sit?.8:.85;
      const settled=c.relaxT>0&&c.relaxOk;if(settled)drain*=.82;
      c.keen=e<.35&&!c.cover&&c.temper>.35&&!settled;if(c.keen)drain+=r0*c.temper*(c.relaxT>0?1.4:1.1);
      c.E=Math.max(0,c.E-drain*dt);
      // position change relative to the plan
      let dOff=-(e-.5)*2*K.pos*dt;if(dOff<0&&blockedAhead)dOff=0;
      if(pp>=R.p4)dOff=0;
      c.offset=clamp(c.offset+dOff,-8,14);
    }else c.keen=false;
    c.blocked=!!blockedAhead&&(e>.55||c.gone);
    // live run style + pace contribution (settling window)
    if(p>=.12&&p<=.6){const bp=planB(R,h,p);let rank=1,prank=1;for(const o of H)if(o!==h){if(o.d>h.d)rank++;if(o.B<bp)prank++;}
      c.rankSum+=rank-prank;c.rankN++;c.effSum+=e;c.effN++;
      const st=['L','P','M','B'],k0=st.indexOf(c.s0),dl=c.rankSum/c.rankN;c.s1=st[clamp(k0+Math.round(dl/2.5),0,3)];
      const ae=c.effSum/c.effN;c.takeOn=c.s1==='L'?(ae>.85?1:ae>.7?.6:0):0;}
    // sprint / go
    const rs=K.rsBase*(1.2-.4*c.tof);
    if(!c.gone&&rem<=400&&R.rt>=R.tPre*.98){c.goReady=true;}
    if(!c.gone&&c.goReady&&rem<=100)c.go=true;
    // the rider can sprint home at any moment; too early and the horse runs out of energy before the line
    if(c.go&&!c.gone&&R.rt>0){c.gone=true;c.goReady=true;c.sit=false;c.relaxT=0;c.Epre=c.E;c.Eq=pre?Math.max(0,c.E-r0*Math.max(0,R.tPre-R.rt)):c.E;c.goAt=rem;
      const miss=rem-c.Epre/rs;c.timing=Math.abs(miss)<=15?'perfect':miss>25?'early':miss<-25?'late':'good';c.kick=c.timing==='perfect'?.022:c.timing==='good'?.008:0;
      c.note={perfect:'Perfect timing! Big finish',good:'Good timing',early:'Gone too early',late:'Left it late'}[c.timing];c.noteT=2.6;R.events.push({t:R.rt,k:'go',timing:c.timing});}
    const lp=p*D;if(c.gone&&h.fin==null){c.E=Math.max(0,c.E-rs*Math.max(0,c.lpLast!=null?lp-c.lpLast:0));}
    c.lpLast=lp;
    // projected ride adjustment
    const Eproj=c.gone?(c.Eq??c.Epre):pre?Math.max(0,c.E-r0*Math.max(0,R.tPre-R.rt)):c.E;
    let adj=K.kE*(Eproj-.5);
    c.range=c.E/rs;
    // once the sprint starts, how well it was timed is settled: energy that runs out before the line, or energy left unused at it
    if(c.gone){adj-=K.kF*Math.max(0,c.goAt-c.Epre/rs-25)+K.kW*Math.max(0,c.Epre-(c.goAt+25)*rs);adj+=c.kick||0;}
    else if(c.goReady&&rem<c.range){adj-=K.kW*Math.max(0,c.E-(rem+25)*rs);}
    // wide: live lane penalty on the bends (0-based lane ≥2 = full predictor penalty)
    const ex=c.bendN?c.bendLane/c.bendN:0;
    const widePen=(R.rows[pl].sLane>=2?.15:0)+.12*clamp(ex-.25,-.5,1.5);
    // pace that is actually happening
    const nL=(R.rolled===R.an.scenario?R.an.nL:REP[R.rolled].nL)+(c.s1==='L')-(c.s0==='L')+(c.takeOn>=1?1:0);
    const pr=(R.rolled===R.an.scenario?R.an.pressure:REP[R.rolled].pr)+contrib(c.s1)-contrib(c.s0)+c.takeOn;
    const sc=scenarioOf(nL,pr);
    if(sc!==R.scenario){R.scenario=sc;R.events.push({t:R.rt,k:'pace',sc});}
    // performances
    const wp=R.an.wp;
    H.forEach((o,i)=>{const r=R.rows[i];o.P=r.Rnp+wp*(o.ctl?clamp(PF[sc][c.s1]-widePen):r.pf[sc])+R.luck[i];});
    h.adj=clamp(adj,K.maxDown,K.maxUp+(c.kick||0));
    recomputeTargets(R,false);
    // position of the ridden horse
    const late=sm((p-R.p8)/(1-R.p8));
    if(h.hang&&p>=R.p4&&h.fin==null)c.drift=(c.drift||0)+1.1*dt;
    let B=planB(R,h,p)+startX(R,h,p)+c.offset*(1-late)+c.debit;
    if(!K.noBlock&&blockedAhead&&p>=R.p8){const minB=ahead.B+.9;if(B<minB){c.debit+=minB-B;B=minB;}}
    else if(c.debit>0)c.debit=Math.max(0,c.debit-c.debit*.5*dt);
    h.B=B;h.d=p*D-B*2.4;
    // AI horses step around the ridden horse (visual only)
    for(const o of H){if(o===h)continue;const dd=Math.abs(o.d-h.d),base=o.L-o.avoid,dl=base-h.L;
      let want=0;if(dd<3.2&&Math.abs(dl)<1.3){want=dl>=0?1.35-dl:-(1.35+dl);if(base+want<.9)want=1.35-dl;}
      o.avoid+=(want-o.avoid)*Math.min(1,dt*3);}
  }
  // jockey's-report tracking for the runners you train (read-only: never changes the race)
  for(const t of R.track){const h=H[t.i];if(h.fin!=null){if(t.Efin==null&&h.ctl&&c)t.Efin=c.E;continue;}
    let rank=1;for(const o of H)if(o!==h&&o.d>h.d)rank++;
    if(t.settle==null&&p>=Math.min(.45,R.pS+.12)){t.settle=rank;t.sLane=Math.max(0,Math.round((h.L-.9)/1.5));}
    if(t.turn==null&&p>=R.p4)t.turn=rank;
    if(p>=R.pS&&p<R.p4&&onBend(Math.max(0,h.d),D)){let cv=0;for(const o of H){if(o===h)continue;const dd=o.d-h.d;if(dd>0&&dd<6.5&&Math.abs(o.L-h.L)<1){cv=1;break;}}t.bl+=Math.max(0,(h.L-.9)/1.5);t.bn++;t.cov+=cv;}
    if(h.ctl&&c){t.debit=Math.max(t.debit,c.debit);if(c.keen)t.keen+=dt;if(c.gone&&c.E<=.005&&t.outAt==null)t.outAt=Math.max(0,Math.round((D-h.d)/10)*10);}}
  if(!R.s600&&D>600){let lead=0;for(const h of H)lead=Math.max(lead,h.d);if(lead>=D-600)R.s600=H.map(h=>Math.max(0,(lead-h.d)/2.4));}
  // finishes
  for(const h of H){if(h.fin==null&&h.d>=D){h.fin=R.rt;R.finished.push(h.i);}}
  if(R.finished.length===R.n&&R.rt>R.T+3.5)R.done=true;
  if(R.rt>R.T+30)R.done=true;
}
/* official result: crossing order and margins in lengths */
function raceResult(R){
  const H=R.horses,ord=[...H.keys()].sort((a,b)=>(H[a].fin??1e9)-(H[b].fin??1e9)||H[b].d-H[a].d);
  const v=R.D*(leaderPos(R.T,R.T)-leaderPos(R.T-.1,R.T))/.1;
  const mg=ord.map((i,k)=>k===0?0:Math.max(.05,((H[i].fin??R.rt)-(H[ord[k-1]].fin??R.rt))*v/2.4));
  return {order:ord,margins:mg,scenario:R.scenario,s600:R.s600||null};
}
/* headless AI-only race (also used for races you aren't watching) */
function quickRace(an,D,seed){const R=makeRace(an,D,{seed});while(!R.done)stepRace(R,1/15);return raceResult(R);}
function fmtM(L){if(L<=.06)return'Nose';if(L<=.12)return'Sht head';if(L<=.22)return'Head';if(L<=.32)return'Sht neck';if(L<=.45)return'Neck';if(L<=.62)return'½ len';if(L<=.87)return'¾ len';const q=Math.round(L*4)/4,w=Math.floor(q),f=q-w;return `${w}${f===.25?'¼':f===.5?'½':f===.75?'¾':''} len`;}
