/* ================= CAREER 15: a real metro premiership, state jockey colonies who travel for the carnivals, stewards, debrief headlines, the mounting yard ================= */

/* ---- the premiership: metro wins only (the way the real ones are counted), spread over a long tail of smaller stables ---- */
const premCounts=r=>!!r&&(!!r.overseas||r.tier==='metro');
const rivalW=x=>x.str*x.str+.05;
const SMALL_STABLES=44;
function addSmallStables(){ // every state has dozens of small yards besides the big stables; they win their share of the races
  G.rivals=G.rivals||[];const used=new Set(G.rivals.map(x=>x.name));
  for(const st of STATES){if(G.rivals.some(x=>x.small&&x.st===st))continue;
    for(let i=0;i<SMALL_STABLES;i++){let nm=personName();for(let t=0;t<30&&used.has(nm);t++)nm=personName();used.add(nm);
      G.rivals.push({id:'s'+st+i,name:nm,st,str:+(.18+rnd()*.24).toFixed(2),silks:randSilks(),small:true});}}
}
function myMetroWins(st){ // your metro winners in a state this season, from the horses' own records
  let n=0;const cache={};
  for(const h of G.horses){if(h.trainer!=='me'||!h.hist)continue;
    for(const x of h.hist){if(x.s!==G.season||x.pos!==1)continue;
      const card=cache[x.w]||(cache[x.w]=x.w===G.week?G.card:genCardFor(G.season,x.w));const r=card.find(c=>c.nm===x.nm&&c.tr===x.tr);
      if(r&&r.st===st&&r.tier==='metro')n++;}}
  return n;
}
function premRescale(){ // older saves counted every race in the state for a handful of stables: bring this season's tables back to earth
  G.flags=G.flags||{};if(G.flags.prem2)return;G.flags.prem2=1;
  const weeks=Math.max(0,G.week-1);
  for(const st of STATES){const t=G.prem[st];if(!t)continue;
    const perWk=(G.card||[]).filter(r=>r.st===st&&r.tier==='metro').length||20,total=Math.round(weeks*perWk),mine=Math.min(t.me||0,myMetroWins(st));
    const rv=G.rivals.filter(x=>x.st===st),W=rv.reduce((a,x)=>a+rivalW(x),0)||1,bigR=rv.filter(x=>!x.small),bigW=bigR.reduce((a,x)=>a+rivalW(x),0);
    const big=Object.entries(t).filter(([k])=>bigR.some(x=>x.id===k)),sumOld=big.reduce((a,[,w])=>a+w,0)||1,bigT=Math.max(0,(total-mine)*bigW/W);
    const nt={};for(const [k,w] of big){const v=Math.round(w*bigT/sumOld);if(v)nt[k]=v;}
    const sm=rv.filter(x=>x.small);let rest=Math.max(0,total-mine-Object.values(nt).reduce((a,b)=>a+b,0));
    while(rest-->0&&sm.length){const x=wpick(sm.map(s=>[s,rivalW(s)]));nt[x.id]=(nt[x.id]||0)+1;}
    const mp=(G.card||[]).filter(r=>r.st===st&&r.tier==='metro'),avg=mp.length?mp.reduce((a,r)=>a+r.prize,0)/mp.length*.57:40000;
    for(const x of sm)if(nt[x.id])G.premP[x.id]=Math.round(nt[x.id]*avg*(.8+rnd()*.4));
    if(mine)nt.me=mine;G.prem[st]=nt;}
}
function jPremSeed(){ // the jockeys' premiership starts with this release: fill in the season so far
  G.flags=G.flags||{};if(G.flags.jprem1)return;G.flags.jprem1=1;jSeason();
  for(const st of STATES){if(Object.keys(G.jprem[st]||{}).length)continue;const perWk=(G.card||[]).filter(r=>r.st===st&&r.tier==='metro').length||20;
    for(let w=1;w<G.week;w++)for(let k=0;k<perWk;k++)jPremPick({st,wk:w,dow:k<perWk*.6?6:3,tier:'metro',overseas:false});}
}

/* ---- jockeys: every state has its own riders; the best fly interstate only for the big carnivals ---- */
const JCARN=[
  {k:'msp',st:'VIC',nm:'Melbourne Spring Carnival',from:7,to:15,pull:1.3},
  {k:'ssp',st:'NSW',nm:'Sydney Spring Carnival',from:7,to:14,pull:1.1},
  {k:'per',st:'WA',nm:'Perth Summer Carnival',from:16,to:23,pull:.55},
  {k:'mau',st:'VIC',nm:'Melbourne Autumn Carnival',from:28,to:33,pull:.8},
  {k:'sau',st:'NSW',nm:'Sydney Autumn Carnival',from:28,to:37,pull:1.25},
  {k:'adl',st:'SA',nm:'Adelaide Autumn Carnival',from:34,to:42,pull:.55},
  {k:'bne',st:'QLD',nm:'Brisbane Winter Carnival',from:41,to:47,pull:.85}];
const jcarnAt=(st,wk)=>JCARN.find(c=>c.st===st&&wk>=c.from&&wk<=c.to)||null;
const jcarnsIn=wk=>JCARN.filter(c=>wk>=c.from&&wk<=c.to);
const isSenior=j=>!!j&&!j.claim&&!j.jm&&j.skill>=.78;
const isOSj=j=>String(j.st).startsWith('OS:');
function travelsTo(j,c){ // which carnivals a top rider flies to: the very best go to most of them
  if(!c||!isSenior(j)||j.st===c.st)return false;
  if(isOSj(j))return ['msp','sau','ssp'].includes(c.k)&&(hash(j.id+'|'+c.k)%100)<Math.round((j.skill-.76)*200*c.pull);   // riders from abroad come for the biggest spring and autumn meetings
  return (hash(j.id+'|'+c.k)%100)<Math.round((j.skill-.72)*230*c.pull*(JTRAVEL[j.st]??.5));
}
const JTRAVEL={NSW:1,VIC:1,QLD:.75,SA:.45,WA:.45,TAS:.25};   // the big states' riders are the ones who get the interstate rides
function visitWeek(j,wk){ // where a travelling rider is this week: a carnival away, or home when their own state's carnival is on as well
  const away=jcarnsIn(wk).filter(c=>travelsTo(j,c)).sort((a,b)=>b.pull-a.pull);if(!away.length)return null;
  if(!isOSj(j)&&jcarnAt(j.st,wk)&&hash(j.id+'|w'+wk)%3!==0)return null;
  return away[(hash(j.id+'|v'+wk)>>>3)%away.length];
}
const bigDay=r=>r.dow===6||!!r.feature;
function visitorsFor(r){ // riders in town for a carnival: that state's Saturday and feature meetings, carnival weeks only
  if(!r||r.overseas||r.tier!=='metro'||!bigDay(r)||!jcarnAt(r.st,r.wk))return [];
  const out=[];for(const st of Object.keys(G.jockeys||{})){if(st===r.st)continue;for(const j of G.jockeys[st]){const v=visitWeek(j,r.wk);if(v&&v.st===r.st&&!j.out)out.push(j);}}
  return out.sort((a,b)=>b.skill-a.skill);
}
function awayAt(j,r){ // a rider away at another state's carnival that Saturday isn't riding at home
  if(!r||r.st!==j.st||r.dow!==6||!isSenior(j))return null;const v=visitWeek(j,r.wk);return v&&v.st!==r.st?v:null;
}
function jockeyPool(r){ // who's riding at this meeting: the locals who are home, plus any visitors
  const loc=(G.jockeys[r.st]||G.jockeys[G.home]||[]).filter(j=>!awayAt(j,r));return [...loc,...visitorsFor(r)];
}
function travelWhy(j,r){ // why a rider from elsewhere can't take this ride
  const c=jcarnAt(r.st,r.wk);
  if(!c)return `Rides in ${j.st}. Only travels for the carnivals`;
  if(r.tier!=='metro'||!bigDay(r))return `Only rides the big ${c.nm} meetings`;
  return `Not coming to the ${c.nm}`;
}
function jockeyHome(j){return isOSj(j)?(CONFIG.regions[j.st.slice(3)]||{}).name||'overseas':j.st;}
function jockeyTravels(j){if(!isSenior(j))return [];return JCARN.filter(c=>travelsTo(j,c));}

/* jockey seasons: rides and wins in every race run in full, and a metro premiership in each state */
function jSeason(){G.jst=G.jst||{};if(G.jst._s!==G.season){if(G.jst._s)G.jstLast=jTablesFrom(G.jprem||{},G.jst._s);G.jst={_s:G.season};G.jprem={};}G.jprem=G.jprem||{};}
function jStatRun(r,field,res){
  jSeason();
  res.order.forEach((i,k)=>{const e=field[i],j=e&&e.j;if(!j||!j.id)return;const x=G.jst[j.id]||(G.jst[j.id]={r:0,w:0,sw:0,g1:0});x.r++;
    if(k===0){x.w++;if(STAKES.includes(r.cls))x.sw++;if(r.cls==='G1')x.g1++;}});
  const w=field[res.order[0]],j=w&&w.j;if(j&&j.id&&premCounts(r)){const st=r.overseas?'OS':r.st,t=G.jprem[st]||(G.jprem[st]={});t[j.id]=(t[j.id]||0)+1;}
}
function jPremPick(r){ // a metro race nobody watched still has a winning rider
  if(r.overseas||r.tier!=='metro')return;jSeason();
  const pool=jockeyPool(r).filter(j=>!j.out);if(!pool.length)return;
  const j=wpick(pool.map(x=>[x,x.skill*x.skill*(1+.25*(x.form||0))]));
  const t=G.jprem[r.st]||(G.jprem[r.st]={});t[j.id]=(t[j.id]||0)+1;const x=G.jst[j.id]||(G.jst[j.id]={r:0,w:0,sw:0,g1:0});x.w++;
}
function jTablesFrom(P,season){const out={_s:season};for(const [st,t] of Object.entries(P)){out[st]=Object.entries(t).map(([jid,w])=>({jid,w})).sort((a,b)=>b.w-a.w).slice(0,15);}return out;}
function jTable(st){jSeason();const t=(G.jprem||{})[st]||{};return Object.entries(t).map(([jid,w])=>{const j=jockeyById(jid);return {jid,w,j,name:j?j.name:'Retired rider',home:j?j.st:''};}).sort((a,b)=>b.w-a.w);}

/* ---- stewards: protests and inquiries after the races you run in full ---- */
const STEW_FEE=1500;
function stewards(r,field,res,R,frames){
  if(!res||!res.order||res.order.length<3||res.stew)return null;
  const rr=mulberry(hash(r.id+'|stew')),D=r.d,w=res.order[0],s=res.order[1],mg=res.margins[1]||0;res.fpp=w;
  // did the winner shift ground across the runner-up's line in the run home? measured from the race itself
  let sev=0,at=null;
  if(frames&&frames.length>2){let prev=null;for(const f of frames){const dw=f.d[w];if(dw<D-330||dw>D+2){prev=f;continue;}
      if(prev){const dL=f.L[w]-prev.L[w],gap=f.d[w]-f.d[s],lat=f.L[s]-f.L[w];
        if(Math.abs(dL)>.004&&gap>-.4&&gap<3.4&&Math.abs(lat)<1.5&&Math.sign(dL)===Math.sign(lat||dL)){sev+=Math.abs(dL);if(at==null)at=Math.round((D-dw)/50)*50;}}
      prev=f;}}
  const md=R&&R.mods&&R.mods[w];if(md&&md.hang){sev+=.7;if(at==null)at=150;}
  const ew=field[w],es=field[s],jw=ew.j||{},js=es.j||{},stew={items:[],protest:null};
  const lodge=(sev>.62&&mg<1.3)||(mg<.35&&rr()<.035);
  if(lodge){
    const p=clamp(.12+sev*.32-mg*.55,.03,.78),up=rr()<p,where=at!=null?`near the ${Math.max(50,at)}m`:'in the run to the line';
    stew.protest={by:s,against:w,upheld:up,where,mine:!!(ew.mine||es.mine)};
    stew.items.push({k:'protest',t:`Protest: ${es.h.name} (2nd) against ${ew.h.name} (1st), for interference ${where}.`});
    if(up){res.order[0]=s;res.order[1]=w;stew.items.push({k:'upheld',t:`Upheld. ${es.h.name} is declared the winner and ${ew.h.name} is placed second.`});}
    else stew.items.push({k:'dismissed',t:`Dismissed. The stewards found the interference did not cost ${es.h.name} the race. Placings stand.`});
    if(sev>.85&&jw.id){const wks=sev>1.4?3:sev>1.1?2:1;stew.items.push({k:'sus',jid:jw.id,t:`${jw.name} (${ew.h.name}) is suspended for ${wks} week${wks>1?'s':''} for careless riding.`,w:wks});}
    else if(jw.id)stew.items.push({k:'rep',t:`${jw.name} (${ew.h.name}) is reprimanded for not riding straight.`});
  }else if(rr()<.07){ // an inquiry further back in the field
    const cand=res.order.slice(1,Math.min(10,res.order.length)),i=cand[Math.floor(rr()*cand.length)],e=field[i],j=e&&e.j;
    if(j&&j.id){const roll=rr(),near=pick([200,300,400,600,800]);
      if(roll<.45){const wks=roll<.15?2:1;stew.items.push({k:'sus',jid:j.id,w:wks,t:`Inquiry into crossing near the ${near}m: ${j.name} (${e.h.name}) suspended for ${wks} week${wks>1?'s':''} for careless riding.`});}
      else if(roll<.75)stew.items.push({k:'fine',t:`Inquiry into the run of ${e.h.name} near the ${near}m: ${j.name} fined ${money(500)} for shifting ground.`});
      else stew.items.push({k:'rep',t:`${e.h.name} was checked near the ${near}m. After an inquiry no action was taken.`});}}
  if(!stew.items.length)return null;
  for(const it of stew.items)if(it.k==='sus'){const j=jockeyById(it.jid);if(j){j.susPend=Math.max(j.susPend||0,it.w);if(isRetained(j)||field.some(e=>e.mine&&e.j&&e.j.id===j.id))news(`Stewards: ${it.t} It starts next week.`);}}
  if(stew.protest&&stew.protest.mine){const p=stew.protest,mineBy=field[p.by].mine;news(`Stewards, ${r.nm}: ${mineBy?`your protest with ${field[p.by].h.name} was ${p.upheld?'upheld: you get the race':'dismissed'}`:`a protest against ${field[p.against].h.name} was ${p.upheld?'upheld: you lose the race':'dismissed: you keep the race'}`}.`);
    if(mineBy&&!p.upheld)book(`${field[p.by].h.name}: protest fee forfeited`,-STEW_FEE);}
  res.stew=stew;return stew;
}
function stewWeekly(){ // suspensions handed out this week start now
  for(const st of Object.keys(G.jockeys||{}))for(const j of G.jockeys[st])if(j.susPend){const w=j.susPend;delete j.susPend;if(!j.out||j.out.k!=='inj')j.out={k:'sus',w:Math.max(w,(j.out&&j.out.w)||0)};}
}

/* ---- the jockey's one-line debrief: the thing to take away from the ride ---- */
const DB_ORDER=['Distance','Going','Track','Start','Manners','Straight','Freshness','Traffic','Fitness','Run','Pace','Style','Timing','Attitude','Luck'];
function debriefOf(note,j){
  note=Array.isArray(note)?note:note&&note.rows;if(!note||!note.length)return null;const strip=s=>String(s).replace(/<[^>]+>/g,'');
  const pickN=[...note].sort((a,b)=>{const ia=DB_ORDER.indexOf(a.tag),ib=DB_ORDER.indexOf(b.tag);return (a.tone==='mid')-(b.tone==='mid')||(ia<0?99:ia)-(ib<0?99:ib);})[0];
  let t=strip(pickN.t).split(/(?<=[.!?])\s/)[0];if(t.length>110)t=t.slice(0,107).replace(/\s\S*$/,'')+'…';
  return {t,tone:pickN.tone,tag:pickN.tag,by:j&&j.name?j.name:'The jockey'};
}
function attachDebriefs(r,field,lines){
  for(const l of lines){const e=field.find(x=>x.h===l.h);const db=debriefOf(l.note,e&&e.j);if(!db)continue;l.db=db;
    const hi=l.h.hist&&l.h.hist[0];if(hi&&hi.nm===r.nm)hi.db=db.t;
    news(`${db.by} on ${l.h.name} (${ordN(l.k)}, ${r.nm}): "${db.t}"`);}
}

/* ---- the mounting yard: what the horses look like before a big race (true hints, from fitness, temperament and freshness) ---- */
const yardOn=r=>!!r&&(STAKES.includes(r.cls)||!!r.feature)&&UI.opts.yard!==false;
function yardNote(e,row){
  const h=e.h,fit=row&&row.f?row.f.fit:fitScore(h),keen=h.temper>.66||hasQ(h,'pulls'),fresh=isFirstUp(h);
  if(h.fatigue>.32)return {t:'Dull in the coat and flat in the yard',tone:'bad'};
  if(keen&&fit>.8)return {t:'On its toes and sweating up between the legs',tone:'mid'};
  if(keen)return {t:'Fractious: pulling its strapper around the ring',tone:'bad'};
  if(fit>=.9)return {t:fresh?'Fresh and bright after its spell, looks a picture':'Hard and fit: looks an absolute picture',tone:'good'};
  if(fit<.62)return {t:'Carrying a bit of condition. Might need the run',tone:'bad'};
  if(fit<.74)return {t:'Looks well but not quite at its peak',tone:'mid'};
  return {t:pick(['Walking well and relaxed','Calm and settled in the ring','Bright eye, walking with purpose']),tone:'good'};
}
function yardPicks(field){ // who the cameras follow round the ring: your runners, the top of the market, anything that looks off
  const by=[...field.keys()].sort((a,b)=>parseFloat(field[a].odds)-parseFloat(field[b].odds));
  const out=[];for(const i of field.keys())if(field[i].mine)out.push(i);
  for(const i of by){if(out.length>=6)break;if(!out.includes(i))out.push(i);}
  return out;
}
