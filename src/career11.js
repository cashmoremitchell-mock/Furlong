/* ================= CAREER 11: course character, times and records ================= */
/* What each layout rewards. A short straight (the Valley's 173m) helps horses on the pace, a long one (Flemington,
   Sandown) gives backmarkers time; a tight track, or a start close to the first turn, costs wide draws ground. */
const LAYOUT={};
function layoutOf(r){
  const t=trackFor(r),key=`${t.name||r.tier}:${t.c}:${t.run}:${r.d}:${t.straight}`;if(LAYOUT[key])return LAYOUT[key];
  let startRun=9999;
  if(!t.straight){const p=trackPath(t),S=p.segs;let u=(((t.run-r.d)%p.C)+p.C)%p.C,acc=0;
    for(let k=0;k<30&&acc<2500;k++){let i=S.length-1;while(i>0&&S[i].u0>u)i--;const g=S[i];if(g.k==='a'&&!g.soft){startRun=k===0?120:acc;break;}const rem=g.u0+g.len-u;acc+=rem;u=(u+rem+.01)%p.C;}}
  const run=t.run;
  return LAYOUT[key]={run,startRun:Math.round(startRun),C:t.c,straight:!!t.straight,name:t.name||'',
    pace:t.straight?-.3:run<400?clamp((400-run)/230,0,1):-clamp((run-400)/120,0,1),                                   // + suits leaders, - suits backmarkers
    tight:t.straight?0:clamp((350-startRun)/350,0,1)*.6+clamp((1900-t.c)/450,0,1)*.4};
}
function layoutAdj(r,e,st,maxBar){
  const L=layoutOf(r);let a=({L:.13,P:.065,M:-.03,B:-.13}[st]||0)*L.pace;
  if(L.tight>0){const w=(e.b-1)/Math.max(1,maxBar-1);a+=L.tight*(.06-.15*w);}
  return a;
}
function layoutNote(r){
  const L=layoutOf(r),bits=[];
  if(L.straight)bits.push(`straight ${r.d}m: no turns, no draw advantage`);
  else{bits.push(`${L.run}m straight${L.pace>.35?': on-pace runners do best':L.pace<-.2?': time for backmarkers to come':''}`);
    if(L.tight>.35)bits.push(L.startRun<250?`starts close to a turn: inside draws help`:`tight turns: inside draws help`);}
  return bits.join(' · ');
}
function layoutFit(r,st,b,maxBar){const v=layoutAdj(r,{b},st,maxBar||14);return v>.008?'y':v<-.008?'n':'m';}

/* ---- race times, sectionals and records ----
   Times come from the winner's average speed for the trip (a Good 4 metro benchmark as the base), lifted for class and
   pace and slowed by rain-affected ground and tight tracks. Last-600m splits come from each runner's gap at the 600m mark
   and at the line: 0.17 seconds a length. */
const SPD=[[800,17.55],[1000,17.39],[1200,17.19],[1400,16.97],[1600,16.75],[2000,16.33],[2400,16.15],[3200,15.9]];
const KICK=[[800,.97],[1000,.98],[1200,.99],[1400,1.02],[1600,1.04],[2000,1.055],[2400,1.06],[3200,1.06]];
const interp=(T,x)=>{if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0]){const [a,va]=T[i-1],[b,vb]=T[i];return va+(vb-va)*(x-a)/(b-a);}return T[T.length-1][1];};
const GOINGV={1:1.009,2:1.006,3:1.003,4:1,5:.985,6:.978,7:.97,8:.955,9:.945,10:.935};
const SECL=.17;
function raceSpeed(r,scenario,noise){
  let v=interp(SPD,r.d)*(1+(r.par-78)*.0006)*(GOINGV[r.goingN]||1);
  if(r.going==='Synthetic')v*=.99;
  if(!r.overseas||VENUES[venueKey(r)])v*=1-.006*layoutOf(r).tight;
  v*=scenario==='Hot'?1.004:scenario==='Soft'?.994:1;
  return v*(1+noise);
}
const fmtT=t=>{const m=Math.floor(t/60),s=t-m*60;return m?`${m}:${s.toFixed(2).padStart(5,'0')}`:s.toFixed(2);};
function timeRace(r,res){
  if(res.time)return res;
  const noise=((hash(String(r.id)+':t')%1000)/1000-.5)*.008,v=raceSpeed(r,res.scenario,noise);
  res.time=+(r.d/v).toFixed(2);
  const kick=interp(KICK,r.d)*(res.scenario==='Soft'?1.025:res.scenario==='Hot'?.975:1),Sw=600/(v*kick);
  const cum=[];let c=0;res.order.forEach((i,k)=>{if(k>0)c+=res.margins[k];cum[i]=c;});
  const g6=res.s600||cum.map(()=>0),w=res.order[0],lead=Sw+(g6[w]||0)*SECL;
  res.sec=cum.map((m,i)=>+(lead+(m-(g6[i]||0))*SECL).toFixed(2));
  res.time=Math.min(res.time,+(res.time).toFixed(2));
  checkRecords(r,res);
  return res;
}
/* records: a track record for each course and trip, and a race record for every feature race. Each starts from a
   standing mark set in years gone by, so breaking one takes a fast horse on a fast track. */
function seedRecord(key,r,feat){ // a race record is never faster than the track record over the same course and trip
  const h=Math.abs(hash(key)),A=NAMEBANK.adj,N=NAMEBANK.noun,nm=A[h%A.length]+' '+N[(h>>>7)%N.length],s=CONFIG.startSeason-1-(h%18);
  if(feat){const tr=(G.recs&&G.recs.tr[`${r.tr}|${r.d}`])||seedRecord(`${r.tr}|${r.d}`,r,false);return {t:+(tr.t+.15+(h%100)/100).toFixed(2),nm,s,old:true};}
  const v=raceSpeed({...r,par:Math.max(r.par,98),goingN:3,going:'Good'},'Hot',.004+(h%40)/10000);
  return {t:+(r.d/v).toFixed(2),nm,s,old:true};
}
function checkRecords(r,res){
  if(r.overseas||!res.time)return;
  const R=G.recs||(G.recs={tr:{},race:{}}),w=res.order[0],e=res.field?res.field[w]:null;
  const tk=`${r.tr}|${r.d}`,rk=r.feature?r.nm:null;
  const holder=res.wName||'';
  const test=(store,key,label,feat)=>{if(!store[key])store[key]=seedRecord(key,r,feat);const old=store[key];
    if(res.time<old.t){store[key]={t:res.time,nm:holder,s:G.season,mine:!!res.wMine};res.recs=(res.recs||[]).concat(label);
      news(`${label} ${holder} ran ${fmtT(res.time)} in the ${r.nm}, breaking ${old.old?'the long-standing':`${old.nm}'s`} mark of ${fmtT(old.t)}${old.old?` set by ${old.nm} in ${old.s}`:''}.`);
      if(res.wMine)addXp(feat?80:40);}};
  test(R.tr,tk,`Track record at ${r.tr} over ${r.d}m!`,false);
  if(rk)test(R.race,rk,`Race record!`,true);
}
function recordOf(r){const R=G.recs||{tr:{},race:{}},tk=`${r.tr}|${r.d}`;return {track:R.tr[tk]||seedRecord(tk,r,false),race:r.feature?(R.race[r.nm]||seedRecord(r.nm,r,true)):null};}
