/* ================= CAREER 7: stable facilities, post-race interviews, stable stats ================= */

/* ---- facilities at your home stable ---- */
const FACILITIES={
  walker:{nm:'Horse walker',cost:60000,upkeep:250,lv:2,note:'Keeps horses supple between gallops: a few less injuries and quicker recovery after races.'},
  beach:{nm:'Beach float',cost:90000,upkeep:350,lv:3,note:'Your own float to the beach: beach work costs a third as much and freshens horses up more. The foreman uses it more often.'},
  pool:{nm:'Swimming pool',cost:180000,upkeep:800,lv:4,note:'Swimming at home is free, builds a little more fitness, and every horse in work recovers a bit faster.'},
  hill:{nm:'Uphill gallop',cost:260000,upkeep:1100,lv:6,note:'Hill work builds fitness with less pounding: gallops and hard work gain more fitness and are a little safer.'}
};
const hasFac=(k,h)=>!!(G.fac&&G.fac[k])&&(!h||h.loc===G.home);
function facCostMult(h,k){if(k==='swim'&&hasFac('pool',h))return 0;if(k==='beach'&&hasFac('beach',h))return .33;return 1;}
function facCondBonus(h,k){let b=0;if(k==='swim'&&hasFac('pool',h))b+=1;if((k==='gallop'||k==='hard')&&hasFac('hill',h))b+=2;if((k==='gallop'||k==='hard')&&hasEst('track',h))b+=1;return b;}
function facRisk(h,k){let m=1;if(hasFac('walker',h))m*=.88;if((k==='gallop'||k==='hard')&&hasFac('hill',h))m*=.85;if((k==='gallop'||k==='hard')&&hasEst('track',h))m*=.85;return m;}
function facFresh(h,k){let f=0;if(hasFac('walker',h))f+=.03;if(hasFac('pool',h))f+=.02;if(k==='beach'&&hasFac('beach',h))f+=.04;if(k==='swim'&&hasFac('pool',h))f+=.03;return f;}
function buyFacility(k){const F=FACILITIES[k];if(!F||hasFac(k))return 'Already built.';if(level()<F.lv)return `Needs trainer level ${F.lv}.`;if(G.money<F.cost)return 'Not enough money.';
  book(`Built: ${F.nm}`,-F.cost);(G.fac=G.fac||{})[k]=true;news(`${G.stable} has a new ${F.nm.toLowerCase()} at the home stable.`);addXp(40);return null;}
function facWeekly(){for(const k of Object.keys(G.fac||{}))if(G.fac[k]&&FACILITIES[k])book(`Upkeep: ${FACILITIES[k].nm.toLowerCase()}`,-FACILITIES[k].upkeep*DF().cost);}

/* ---- money in and out for each horse ---- */
function hbook(h,label,amt){book(label,amt);if(h&&amt){const p=h.pl||(h.pl={i:0,o:0});if(amt>0)p.i+=amt;else p.o-=amt;}}

/* ---- post-race interviews ---- */
const IV={
  win:{q:h=>`A big win for ${h.name}. What does it mean for the horse?`,a:[
    {k:'team',l:'Credit the team',quote:(h,j)=>`Full credit to the team at home and to ${j}. They've done a great job with ${h.name}.`,own:3,rep:1,jr:true},
    {k:'hype',l:'Talk up its future',quote:h=>`There's a lot more to come. We think ${h.name} can go to the next level.`,own:6,rep:1,hype:true},
    {k:'calm',l:'Keep it low-key',quote:h=>`Nice to get the win. We'll see how ${h.name} pulls up and go from there.`,own:1,rep:0}]},
  place:{q:h=>`${h.name} ran a big race in a good one. Happy with that?`,a:[
    {k:'proud',l:'Proud of the run',quote:h=>`Really proud of ${h.name}. That's as good a run as it's put in.`,own:3,rep:1},
    {k:'unlucky',l:'It should have won',quote:h=>`Unlucky. With a clear run ${h.name} wins that.`,own:5,rep:-1,luck:true},
    {k:'aim',l:'Aim higher',quote:h=>`That tells us ${h.name} belongs at this level. We'll aim higher.`,own:4,rep:0,hype:true}]},
  flop:{q:h=>`${h.name} was well fancied but never threatened. What went wrong?`,a:[
    {k:'own',l:'Own the mistake',quote:h=>`That's on us. We got something wrong with ${h.name} and we'll work out what.`,own:-2,rep:2},
    {k:'excuse',l:'Blame the run it got',quote:()=>`It just didn't get the run. Forget that one.`,own:2,rep:-1,luck:true},
    {k:'bounce',l:'It will bounce back',quote:h=>`I wouldn't be judging ${h.name} on that. It'll bounce back.`,own:1,rep:0,hype:true}]}
};
function interviewFor(d,r){
  if(!d||!d.lines)return null;let best=null;
  for(const l of d.lines){const e=d.field.find(x=>x.h===l.h);if(!e)continue;
    const kind=l.k===0?'win':(STAKES.includes(r.cls)&&l.k<3)?'place':(e.odds<=4&&l.k>=4)?'flop':null;
    if(kind&&(!best||['win','place','flop'].indexOf(kind)<['win','place','flop'].indexOf(best.kind)))best={hid:l.h.id,kind,unlucky:!!(l.note&&l.note.rows&&l.note.rows.some(x=>x.tone==='bad'&&['Traffic','Luck','Start','Run','Straight'].includes(x.tag)))};}
  return best;
}
function answerInterview(d,r,k){
  const iv=d.iv;if(!iv||iv.done)return;const h=hById(iv.hid);if(!h)return;const A=IV[iv.kind].a.find(x=>x.k===k);if(!A)return;
  const e=d.field.find(x=>x.h===h),jn=e&&e.j?e.j.name:'the jockey';
  let rep=A.rep;if(A.luck&&iv.unlucky)rep=Math.max(rep,A.k==='unlucky'?1:0);
  if(h.owner&&h.share<1)mood(h.owner,A.own);repAdj(rep,'Interviews');if(A.hype)h.hype=true;
  if(A.jr&&e&&e.j&&e.j.id){G.jrel=G.jrel||{};const x=G.jrel[e.j.id]||(G.jrel[e.j.id]={r:0,w:0,n:0});x.r++;}
  const q=A.quote(h,jn);news(`${G.trainer} on ${h.name}: "${q}"`);
  iv.done={k,q,own:h.owner&&h.share<1?A.own:0,rep,hype:!!A.hype};
}
function hypeCheck(h,k){ // what you said last time is remembered
  if(!h.hype)return;h.hype=false;
  if(k===0){repAdj(2,'Backed up the talk');news(`${h.name} backed up the big talk with a win.`);}
  else if(k>=3){if(h.owner&&h.share<1)mood(h.owner,-6);repAdj(-1.5,'Talked up a horse that flopped');news(`${h.name} didn't live up to the talk, finishing ${ordN(k)}.`);}
}

/* ---- stable stats: starts, wins, placings and prize money by track, trip, going, grade and jockey ---- */
function statKeys(r,e){
  const d=r.d,db=d<=1100?'1000–1100m':d<=1300?'1200–1300m':d<=1500?'1400–1500m':d<=1800?'1600–1800m':d<=2200?'2000–2200m':'2400m and up';
  const c=r.cls,cl=c==='MDN'?'Maidens':['BM50','BM55','BM58','BM64'].includes(c)?'Benchmark 50–64':['BM68','BM72','BM75','BM78'].includes(c)?'Benchmark 68–78':['BM80','BM82','BM84','BM88'].includes(c)?'Benchmark 80–88':['BM90','BM94','BM96','BM100'].includes(c)?'Benchmark 90–100':c==='OPEN'?'Open Handicap':c==='CUP'?'Country cups':['C1','C2','C3'].includes(c)?'Class races':c==='L'?'Listed':'Group';
  return {tr:r.tr,db,go:r.going,cl,j:e&&e.j&&e.j.id?e.j.id:null};
}
function statAdd(scope,K,k,prize,jn){
  G.agg=G.agg||{};const A=G.agg[scope]||(G.agg[scope]={tot:[0,0,0,0],tr:{},db:{},go:{},cl:{},j:{}});
  const add=o=>{o[0]++;if(k===0)o[1]++;if(k<3)o[2]++;o[3]+=Math.round(prize||0);};
  add(A.tot);for(const f of ['tr','db','go','cl','j']){const v=K[f];if(v==null)continue;add(A[f][v]||(A[f][v]=[0,0,0,0]));}
  if(K.j&&jn)(G.agg.jn=G.agg.jn||{})[K.j]=jn;
}
function statRecord(r,e,k,prize){
  const K=statKeys(r,e),jn=e.j&&e.j.name;statAdd('all',K,k,prize,jn);statAdd('s'+r.season,K,k,prize,jn);
  for(const s of Object.keys(G.agg))if(/^s\d+$/.test(s)&&+s.slice(1)<G.season-1)delete G.agg[s];
}
function statBackfill(){ // older saves: build what we can from each horse's recent runs
  for(const A of Object.values(G.agg||{}))if(A&&A.cl)for(const old of ['Benchmark 84 and Open','Benchmark 84–88'])if(A.cl[old]){const o=A.cl[old],n=A.cl['Benchmark 80–88']||(A.cl['Benchmark 80–88']=[0,0,0,0]);o.forEach((v,i)=>n[i]+=v);delete A.cl[old];}
  if(G.aggFilled)return;G.aggFilled=1;if(G.agg&&G.agg.all)return;
  for(const h of G.horses)if(h.trainer==='me')for(const x of h.hist||[]){const r={tr:x.tr,d:x.d,cls:x.cls,going:x.going||'Good',season:x.s};const K=statKeys(r,null);statAdd('all',K,x.pos-1,x.prize);statAdd('s'+x.s,K,x.pos-1,x.prize);}
}
