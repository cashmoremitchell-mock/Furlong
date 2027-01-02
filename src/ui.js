/* ================= UI ================= */
const $=(s,r=document)=>r.querySelector(s);
const UI={tab:'home',view:null,rid:null,raceHorse:null,raceSt:'all',showAll:false,more:'menu',tableSt:null,rd:{},rideIdx:{},opts:{intro:true,replay:true,record:false,caller:false,sound:true,royal:true,yard:true},
  start:{state:'NSW',silks:{c1:'#14532d',c2:'#f28c28',pat:'hoops'},trainer:'',stable:''}};
let dl=null,dbApi=null,userId=null,cloudTimer=0;
function toast(t){const el=$('#toast');el.textContent=t;el.classList.remove('hidden');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.add('hidden'),3200);}
function openSheet(html){$('#sheetHost').innerHTML=`<div class="sheet" data-act="sheetBg"><div role="dialog" aria-modal="true">${html}</div></div>`;const f=$('#sheetHost .sheet button, #sheetHost .sheet input');if(f&&matchMedia('(pointer:fine)').matches)f.focus();}
function closeSheet(){stopAuction();$('#sheetHost').innerHTML='';}
const sheetHead=t=>`<div class="sh"><h2>${t}</h2><button class="btn sm ghost" data-act="close" aria-label="Close">Close</button></div>`;
const myHorses=()=>G.horses.filter(h=>h.trainer==='me');
const hById=id=>G.horses.find(h=>h.id===id);
const stars=s=>'★'.repeat(Math.round(s*5))+'☆'.repeat(5-Math.round(s*5));
const word=(v,w=['Poor','Fair','Good','Very good','Elite'])=>w[Math.min(w.length-1,Math.floor(clamp(v,0,.999)*w.length))];

/* ---------- save ---------- */
function saveGame(){
  if(!G)return;G.savedAt=Date.now();let s='';try{s=packGame();localStorage.setItem(slotKey(G.slot||1),s);}catch(e){}
  const m={slot:G.slot||1,week:G.week,season:G.season,stable:G.stable};   // captured now: the game may have changed by the time the upload runs
  clearTimeout(cloudTimer);cloudTimer=setTimeout(()=>cloudSave(s,m),2500);
}
/* account saves: one upload at a time, and two alternating copies (a and b) so a whole earlier save is always there.
   The game only points at the new copy once every piece of it is in, and checks a save is whole before using it. */
let cloudBusy=false,cloudNext=null;
const bankName=(px,bank,k)=>bank==='b'?`${px}saveb${k}`:`${px}save${k}`;   // copy a keeps the original names, so older saves still load
async function cloudSave(s,m){
  if(!m&&G)m={slot:G.slot||1,week:G.week,season:G.season,stable:G.stable};
  if(!dbApi||!userId||!s||!m)return;
  if(cloudBusy){cloudNext={s,m};return;}   // an upload is still going: send this one straight after
  const sl=m.slot,cm=(UI.cloudMeta||{})[sl];
  if(cm&&saveProg(cm)>saveProg(m)&&!(UI.rollback&&UI.rollback[sl])){if(!UI.aheadWarned){UI.aheadWarned=true;toast(`Saved on this device only: your Claude account has ${cm.stable} further on (${saveWhen(cm)}).`);}return;}
  cloudBusy=true;
  try{const raw=s.length,z=await packZ(s);if(z)s=z;   // packed saves are about a seventh of the size: one piece instead of seven
    const n=Math.ceil(s.length/180000),ts=Date.now(),px=cloudPrefix(sl),bank=cm&&cm.bank!=='b'?'b':(cm?'a':'b');
    for(let k=0;k<n;k++)await dbApi.doc(`data/users/${userId}/${bankName(px,bank,k)}`).set({c:s.slice(k*180000,(k+1)*180000)});
    const meta={n,ts,bank,len:s.length,z:z?1:0,raw,week:m.week,season:m.season,stable:m.stable,prev:cm&&cm.n?{n:cm.n,bank:cm.bank||'a',len:cm.len||0,z:cm.z||0}:null};
    await dbApi.doc(`data/users/${userId}/${px}savemeta`).set(meta);UI.cloudMeta=UI.cloudMeta||{};UI.cloudMeta[sl]=meta;
  }catch(e){console.error('Account save failed',e);}
  cloudBusy=false;
  if(cloudNext){const x=cloudNext;cloudNext=null;cloudSave(x.s,x.m);}
}
async function cloudLoad(slot){
  if(!dbApi||!userId)return null;const px=cloudPrefix(slot);
  const read=async(n,bank,len,z)=>{let s='';for(let k=0;k<n;k++){const d=await dbApi.doc(`data/users/${userId}/${bankName(px,bank,k)}`).get();if(!d.exists)return null;s+=d.data().c;}
    if(len&&s.length!==len)return null;if(z){s=await unpackZ(s);if(!s)return null;}try{JSON.parse(s);}catch(e){return null;}return s;};   // only a whole, readable save counts
  try{const m=await dbApi.doc(`data/users/${userId}/${px}savemeta`).get();if(!m.exists)return null;const md=m.data();if(!md||!md.n)return null;
    let s=await read(md.n,md.bank||'a',md.len,md.z);if(s)return {s,meta:md};
    if(md.prev){s=await read(md.prev.n,md.prev.bank,md.prev.len,md.prev.z);if(s)return {s,meta:md,older:true};}   // the latest upload didn't finish: use the copy before it
    return null;}catch(e){return null;}
}
function localSave(){try{const s=localStorage.getItem(slotKey(1));if(!s)return null;const g=JSON.parse(s);return g&&g.v?g:null;}catch(e){return null;}}
function loadGame(g){G=migrate(g);
  const safe=(nm,f)=>{try{return f();}catch(e){console.error('Load step '+nm+' failed',e);UI.loadErr=(UI.loadErr||[]).concat(`${nm}: ${e&&e.message||e}`);return false;}};   // a problem in one step never stops a save opening
  UI.loadErr=null;safe('names',fixRunnerNames);const os28=safe('os28',os28Load)|safe('box28',box28Load)|safe('sale29',sale29Load);const n26=safe('nm26',names26Load);safe('miles',miles27Load);safe('grp19',grp19Load);   // renamed races first, before anything syncs this week's card
  safe('benchmarks',addHiBM);safe('apprentices',addApprentices);safe('journeymen',addJourneymen);safe('world',renameWorld);safe('targets',remapTargets);G.weekLog=G.weekLog||[];
  const once=n26|os28|safe('updates',oneOffs)|safe('features',addNewFeatures)|safe('wishes',cleanWishes)|safe('slots',slotTrim)|safe('gear',autoGearAll)|safe('rankings',wrSeed)|safe('stars',intlInit)|safe('stables',addSmallStables)|safe('real17',real17)|safe('grp19s',grp19Done)|safe('brd22',brdRealLoad)|safe('fam24',famous24Load)|safe('prem',premRescale)|safe('jprem',jPremSeed)|safe('look',lookInit)|safe('base16',load16)|safe('wn16',whatsNewCheck)|safe('camp30',campFix30)|safe('fam32',fam32Load)|safe('slot33',slot33Load)|safe('top35',top35Load)|safe('dupe38',dupe38Load)|safe('elite39',elite39Load)|safe('intl40',intl40Load);UI.rd={};UI.tab='home';UI.view=null;stopDemo();
  try{render();}catch(e){console.error('Render after load failed',e);UI.loadErr=(UI.loadErr||[]).concat(`screen: ${e&&e.message||e}`);UI.tab='more';UI.more='career';try{render();}catch(e2){}}
  if(once)saveGame();
  if(UI.loadErr)toast(`Loaded, but something needs a fix (${window.claude?'tell Claude':'please report it'}): ${UI.loadErr.join('; ').slice(0,160)}`);}

/* ---------- header / nav ---------- */
function header(){
  const on=!!G;$('#top').classList.toggle('hidden',!on);$('#tabs').classList.toggle('hidden',!on);if(!on)return;
  $('#tStable').innerHTML=esc(G.stable).replace(/(\S+)$/,'<span>$1</span>');
  $('#tWeek').textContent=`Week ${G.week} · ${fmtDate(weekDate(G.season,G.week))} · ${G.season}/${String(G.season+1).slice(2)} season`;
  $('#tMoney').textContent=moneyK(G.money);$('#tMoney').className=G.money<0?'bad':'';
  $('#tRep').textContent=Math.round(G.rep);{const li=levelInfo();$('#tLv').textContent=li.L;$('#tLvBar').style.width=li.pct+'%';}
  document.querySelectorAll('.nic[data-ic]').forEach(el=>{if(!el.firstChild)el.innerHTML=icon(el.dataset.ic,22);});
  document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.v===UI.tab&&!UI.view?'page':b.dataset.v===UI.tab?'page':'false'));try{tabDots();}catch(e){}
}
function render(){
  header();
  const app=$('#app');
  if(!G){app.innerHTML=startHtml();startDemo();return;}
  stopDemo();
  let h='';
  if(UI.view==='horse')h=profileHtml();else if(UI.view==='offer')h=offerView();else if(UI.view==='market')h=marketView();else if(UI.view==='raceday')h=racedayHtml();else if(UI.view==='form')h=formHtml();else if(UI.view==='result')h=resultSafe();
  else h={home:homeHtml,stable:stableHtml,calendar:calendarHtml,races:calendarHtml,sales:salesTab,travel:travelTab,more:moreHtml}[UI.tab]();
  if(typeof h!=='string')h='';
  app.innerHTML=`<main>${coachHtml(UI.view||UI.tab)}${h}</main>`;drawCharts();stickyTop();
  if(G.lastAwards&&!G.lastAwards.seen)awardsSheet();
  drainToasts();
}

/* ---------- start ---------- */
function startHtml(){
  const s=UI.start;if(s.slot==null)s.slot=freeSlot()||1;const taken=slotSave(s.slot)||(UI.cloudMeta&&UI.cloudMeta[s.slot]);
  return `<section class="poster"><div class="stage"><canvas id="demo" width="1280" height="720" aria-label="A race in progress"></canvas><div class="fade"></div>
  <div class="brand"><svg class="logo" width="58" height="58" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="var(--gold)"/><path d="M12.5 11v10.5a7.5 7.5 0 0 0 15 0V11" fill="none" stroke="var(--bg)" stroke-width="4.6" stroke-linecap="round"/><circle cx="12.5" cy="16" r="1.1" fill="var(--gold)"/><circle cx="27.5" cy="16" r="1.1" fill="var(--gold)"/><circle cx="13.6" cy="22.5" r="1.1" fill="var(--gold)"/><circle cx="26.4" cy="22.5" r="1.1" fill="var(--gold)"/></svg><div><h1>Furlong</h1><small>Horse racing trainer</small></div></div></div>
  <div class="panel">
  <p class="lead">Set up a stable, buy horses at the sales, travel them interstate and overseas, then watch every race in 3D or ride them yourself.</p>
  ${slotsHtml()}
  <h2 style="font-size:30px;margin:18px 0 10px">${SLOTS.some(n=>slotSave(n))?'Or start a new stable':'Start your stable'}</h2>
  <div class="grid2"><label class="field">Your name<input id="sTrainer" maxlength="30" placeholder="Trainer name" value="${esc(s.trainer)}"></label>
  <label class="field">Stable name<input id="sStable" maxlength="34" placeholder="e.g. Paddock Lane Racing" value="${esc(s.stable)}"></label></div>
  <h3 style="font-size:20px;margin:16px 0 4px">Home state</h3><p class="note" style="margin:0">Bigger states pay more but cost more, with tougher rivals.</p>
  <div class="states">${STATES.map(k=>{const S=CONFIG.states[k];return `<button class="stc" aria-pressed="${s.state===k}" data-act="pickState" data-v="${k}"><b>${k}</b><span>${S.city} · ${moneyK(S.startMoney)} to start</span><span>Prize ${S.prizeMult>=1.1?'high':S.prizeMult>=.9?'medium':'low'} · rivals ${S.strength>=2?'tough':S.strength>=0?'solid':'softer'}</span><span>Runs ${S.dir}</span></button>`;}).join('')}</div>
  ${baseStartHtml(s)}
  <h3 style="font-size:20px;margin:16px 0 8px">Difficulty</h3><div class="seg">${Object.entries(DIFFS).map(([k,d])=>`<button aria-pressed="${(s.diff||'normal')===k}" data-act="pickDiff" data-v="${k}">${d.nm}</button>`).join('')}</div><p class="note" style="margin:4px 0 0">${DIFFS[s.diff||'normal'].note}.</p>
  <h3 style="font-size:20px;margin:16px 0 8px">Racing colours</h3>
  ${silksEditor(s.silks,'start')}
  <h3 style="font-size:20px;margin:16px 0 8px">Save slot</h3><div class="seg">${SLOTS.map(n=>{const sv=slotSave(n)||(UI.cloudMeta&&UI.cloudMeta[n]);return `<button aria-pressed="${s.slot===n}" data-act="pickSlot" data-v="${n}">Slot ${n}${sv?' · in use':''}</button>`;}).join('')}</div>${taken?`<p class="note gold" style="margin:6px 0 0">This replaces ${esc(taken.stable)} in slot ${s.slot}.</p>`:''}
  <div class="row" style="margin-top:20px"><button class="btn pri" data-act="newGame" style="min-height:52px;font-size:18px;padding:0 28px">Start my stable</button></div>
  <p class="note" style="margin-top:14px">Horses, owners and slot holders are fictional. Jockeys and rival trainers carry real names, but their form and results here are simulated. Prize money, fees, travel costs and quarantine times are placeholders.</p>
  </div></section>`;
}

/* ---------- stable ---------- */
function statusPill(h){
  if(h.status==='farm')return '<span class="pill b">On the farm</span>';
  if(G.noms.some(n=>n.hid===h.id))return '<span class="pill y">Racing this week</span>';
  if(h.injury)return `<span class="pill r">Injured · ${h.injury.weeks}w</span>`;
  if(h.status==='breaking')return '<span class="pill b">Breaking in</span>';
  if(h.status==='spelling')return `<span class="pill b">${h.brk&&h.brk.kind==='letup'?'Let-up':'Spelling'}${h.brk?` · ${h.brk.left}w`:''}</span>`;
  if(h.status==='quarantine')return '<span class="pill b">Quarantine</span>';
  if(regionOf(h.loc)&&!(G.hk&&regionOf(h.loc)==='HK'))return `<span class="pill b">In ${esc(locName(h.loc))}</span>`;
  if(h.status==='foal')return '<span class="pill b">Foal</span>';
  if(h.age<2)return '<span class="pill b">Yearling</span>';
  if(h.fatigue>.4)return '<span class="pill y">Tired: needs a break</span>';
  if((h.load||0)>=85)return '<span class="pill r">Over the top</span>';
  return h.cond>=70?'<span class="pill g">Ready</span>':'<span class="pill">Building up</span>';
}
function horseCard(h){
  const own=h.share>=1?'':h.share>0?` · You own ${Math.round(h.share*100)}%`:` · ${esc(h.owner||'Owner')}'s`;
  return `<div class="card click" data-act="horse" data-id="${h.id}"><div class="hc">${silksSvg(h.silks,34)}<div class="nm">${esc(h.name)}</div>${statusPill(h)}
  <div class="sub">${h.status==='foal'?`Foal (${SEXN[h.sex]==='filly'?'filly':'colt'})`:`${h.age}yo ${SEXN[h.sex]}`} · ${h.rt?'Rated '+h.rt:h.rec.s?'Maiden':'Unraced'} · ${esc(locName(h.loc))}${own}</div></div>
  ${statStrip(h)}
  <div class="meta"><div><b>${Math.round(h.cond)}%</b>Fitness</div><div><b>${esc(h.form||'—')}</b>Form</div><div><b>${h.rec.w}-${h.rec.s}</b>Wins-starts</div></div>
  <div class="bar" style="margin-top:8px"><i style="width:${Math.round(h.cond)}%"></i></div>
  <div class="plan">${h.target?`<b>Target:</b> ${esc(h.target.nm)} · ${(()=>{const l=absWeek(h.target.season,h.target.wk)-nowAbs();return l===0?'this week':l===1?'next week':'in '+l+' weeks';})()}`:planOf(h)==='manual'?`<b>Training:</b> ${esc((CONFIG.training[h.training]||{}).nm||'—')} (your call)`:`<b>Training:</b> ${esc(TRK[trainingFor(h)||'rest']?.nm||'—')} (foreman)`}</div></div>`;
}

/* ---------- horse sheet ---------- */
/* ---------- stats: every trait as a 1–99 rating, higher is better ---------- */
const TIERS=[[85,'Elite','t5'],[70,'Very good','t4'],[55,'Good','t3'],[40,'Fair','t2'],[0,'Poor','t1']];
const tierOf=v=>TIERS.find(t=>v>=t[0]);
const r99=v=>Math.round(clamp(v,1,99));
const toClass=v=>20+(v-40)*.98;
const GRADES=[[109,'Group 1'],[104,'Group 2'],[99,'Group 3'],[93,'Listed'],[91.5,'Benchmark 100'],[90,'Benchmark 96'],[88.5,'Benchmark 94'],[86.5,'Benchmark 90'],[85,'Benchmark 88'],[81.5,'Benchmark 84'],[79.5,'Benchmark 82'],[77,'Benchmark 78'],[73.5,'Benchmark 75'],[70,'Benchmark 72'],[63,'Benchmark 64'],[57,'Benchmark 58'],[52.5,'Benchmark 55'],[50,'Maiden winner'],[0,'Maiden']];
const gradeOf=ab=>GRADES.find(g=>ab>=g[0])[1];
const styleWord=es=>es>=ES_CUT.L?'Leader':es>=ES_CUT.P?'On-pace':es>=ES_CUT.M?'Midfield':'Backmarker';
const tripOf=st=>Math.round((1000+clamp(st)*2000)/100)*100;
const STATS=[
  {k:'tal',nm:'Class',hint:'How good it is right now',get:h=>est(h,'tal'),map:toClass,note:(e)=>`${gradeOf(e.v)} standard`},
  {k:'tal',nm:'Potential',hint:'How good it can get at its peak',get:h=>est(h,'tal',effTal(h)),map:toClass,note:(e,h)=>h.age<h.peak?`Still improving · ${gradeOf(e.v)} at its best`:h.age>h.peak+2?'Past its best':'At its peak'},
  {k:'es',nm:'Early speed',hint:'Pace out of the gates',get:h=>est(h,'es'),map:v=>v*100,note:e=>`Natural ${styleWord(e.v).toLowerCase()}`},
  {k:'stam',nm:'Stamina',neutral:true,hint:'How far it can run',get:h=>est(h,'stam'),map:v=>v*100,note:e=>`Best trip ~${tripOf(e.v)}m`},
  {k:'tof',nm:'Finishing kick',hint:'Turn of foot in the straight',get:h=>est(h,'tof'),map:v=>v*100,note:()=>'Closing speed in the straight'},
  {k:'going',nm:'Wet tracks',hint:'Soft and heavy ground',get:h=>est(h,'going',(h.going[2]+h.going[3])/2),map:v=>v*100,note:e=>e.v>.6?'Likes the wet':e.v<.4?'Wants it dry':'Handles some give'},
  {k:'temper',nm:'Temperament',hint:'Higher is calmer',get:h=>{const e=est(h,'temper');return {...e,v:1-e.v};},map:v=>v*100,note:e=>e.v<.45?'Can over-race: find cover':'Settles well'},
  {k:'travel',nm:'Travel',hint:'How it handles a trip',get:h=>est(h,'travel'),map:v=>v*100,note:e=>e.v<.4?'Loses fitness on the road':'Travels well'},
  {k:'sound',nm:'Soundness',hint:'Higher means fewer injuries',get:h=>est(h,'sound'),map:v=>v*100,note:e=>e.v<.45?'Injury prone: go easy':'Stays sound'}
];
function statOf(h,S){
  const e=S.get(h),mid=r99(S.map(e.v)),lo=r99(S.map(e.v-e.spread)),hi=r99(S.map(e.v+e.spread)),kn=e.kn;
  const sure=kn>=.7,unknown=kn<.08;
  return {mid,lo,hi,kn,sure,unknown,tier:S.neutral?[0,'','t3']:tierOf(mid),txt:unknown?'?':sure||lo===hi?String(mid):`${lo}–${hi}`,note:unknown?'Not seen yet':S.note(e,h)+devNote(h,S.k)+(S.nm==='Class'?liftNote(h):''),e};
}
const dots=kn=>`<span class="dots" title="How sure the stable is">${[0,1,2,3,4].map(i=>`<i class="${kn>=(i+.5)/5?'on':''}"></i>`).join('')}</span>`;
function statTiles(h){
  return `<div class="stats">${STATS.map(S=>{const s=statOf(h,S),t=s.tier;
    return `<div class="st ${s.unknown?'unk':t[2]}"><div class="sth"><span>${S.nm}</span>${dots(s.kn)}</div>
    <div class="stv"><b>${s.txt}</b><span class="tw">${s.unknown?'Unknown':t[1]+(s.sure?'':'?')}</span></div>
    <div class="sbar"><i class="band" style="left:${s.lo}%;width:${Math.max(2,s.hi-s.lo)}%"></i><i class="fill" style="width:${s.unknown?0:s.mid}%"></i></div>
    <div class="stn">${esc(s.note)}</div></div>`;}).join('')}
    <div class="st"><div class="sth"><span>Way of going</span>${dots(h.known.dir??1)}</div><div class="stv"><b style="font-size:20px">${(()=>{const e=est(h,'dir',h.dir==='cw'?1:h.dir==='acw'?0:.5);return e.kn<.3?'Not sure yet':e.v>.66?'Clockwise':e.v<.33?'Anticlockwise':'Either way';})()}</b></div><div class="stn">Sydney &amp; Brisbane run clockwise</div></div></div>`;
}
function profileLine(h){
  const g=S=>statOf(h,STATS.find(x=>x.nm===S)),cl=g('Class'),po=g('Potential'),es=g('Early speed'),st=g('Stamina'),wt=g('Wet tracks'),tp=g('Temperament');
  const bits=[];
  if(cl.kn>=.25)bits.push(`${gradeOf(cl.e.v)} standard${h.age<h.peak&&po.mid-cl.mid>=6?' with more to come':''}.`);
  if(es.kn>=.25&&st.kn>=.25)bits.push(`A natural ${styleWord(es.e.v).toLowerCase()}, best around ${tripOf(st.e.v)}m.`);
  else if(st.kn>=.25)bits.push(`Best around ${tripOf(st.e.v)}m.`);
  if(wt.kn>=.3&&(wt.e.v>.6||wt.e.v<.4))bits.push(wt.e.v>.6?'Loves the wet.':'Wants a dry track.');
  if(tp.kn>=.3&&tp.e.v<.45)bits.push('Can be keen.');
  return bits.length?bits.join(' '):'Still learning about this one. Trackwork, jump-outs, trials and races fill in the ratings.';
}
function statStrip(h){
  const c=statOf(h,STATS[0]),st=statOf(h,STATS[3]),es=statOf(h,STATS[2]);
  return `<div class="strip"><span><b>${c.txt}</b> Class</span><span><b>${st.unknown?'?':tripOf(st.e.v)+'m'}</b> Best trip</span><span><b>${es.unknown?'?':styleWord(es.e.v)}</b> Style</span></div>`;
}

/* ---------- training ---------- */
const TRK={rest:{nm:'Rest (injured)'},away:{nm:'Quarantine and travel'},...CONFIG.training};
const wkLabel=a=>{const w=weekOfAbs(a);return `Wk ${w.wk}`;};
function riskWord(k){const r=(CONFIG.training[k]||{}).risk||0;return r===0?'No risk':r<.004?'Low risk':r<.009?'Some risk':'Higher risk';}
function trainingHtml(h){
  const p=planOf(h),can=['training','spelling'].includes(h.status)&&!h.injury&&h.age>=2;
  const modes=`<div class="seg" style="margin-bottom:10px">${[['target','Race program'],['auto','Keep race-fit'],['manual','Set it myself']].map(([k,l])=>`<button aria-pressed="${p===k}" data-act="plan" data-id="${h.id}" data-v="${k}">${l}</button>`).join('')}</div>`;
  if(!can)return `${modes}<p class="note">${h.injury?'Injured: resting until it heals.':h.status==='breaking'?'Being broken in. Training starts once it is ready.':h.age<2?'Too young to train yet.':'Away from the stable right now.'}</p>`;
  if(h.status==='spelling'&&(h.brk||h.age<2))return `${modes}${breakCard(h)}${loadCard(h)}`;
  const pc=loadCard(h)+patternCard(h,{work:p==='manual'?h.training:focusOf(h)});
  if(p==='manual'){
    return `${modes}${pc}<p class="note" style="margin:0 0 8px">Pick this week's work. Fitness now ${Math.round(h.cond)}%.</p>${manualTrainHtml(h)}`;
  }
  if(p==='auto'){const k=autoTraining(h,false),why=AUTO_WHY;
    return `${modes}${pc}<p class="note" style="margin:0">Your assistant keeps it ready to race and brings it on: gallops to build fitness, a trial before its first start, skill work and a better work mate once it's fit, sharpening for a target, a let-up when its race load builds, and a spell after a long prep.</p>
    <div class="li" style="margin-top:8px;grid-template-columns:1fr"><div><div class="t">This week: ${k?TRK[k].nm:'—'}</div>${why?`<div class="s">${esc(why[0].toUpperCase()+why.slice(1))}</div>`:''}<div class="s">Fitness ${Math.round(h.cond)}%${h.fatigue>.2?` · tired (${Math.round(h.fatigue*100)}%)`:''}</div></div><div class="row"><button class="btn sm" data-act="pickTarget" data-id="${h.id}">Set a target race</button><button class="btn sm" data-act="campaign" data-id="${h.id}">Plan a campaign</button></div></div>${focusHtml(h)}`;
  }
  // target program
  if(!h.target)return `${modes}${pc}<div class="empty">No target race yet. Pick one in the coming weeks and the stable will build its fitness to peak on the day, then enter it for you.<div class="row" style="justify-content:center;margin-top:10px"><button class="btn pri" data-act="pickTarget" data-id="${h.id}">Pick a target race</button><button class="btn" data-act="campaign" data-id="${h.id}">Plan a campaign</button></div></div>`;
  const t=h.target,pr=programFor(h),lead=absWeek(t.season,t.wk)-nowAbs();
  const travel=t.st!==h.loc&&!String(t.st).startsWith('OS:')?tripInfo(h.loc,t.st):null;
  const tjl=`<div class="row" style="justify-content:space-between;margin-top:8px"><span class="note" style="margin:0"></span></div>`;
  return `${modes}${pc}${campaignHtml(h)}<div class="card target"><div class="row" style="justify-content:space-between"><div><div class="note">Target race · ${lead===0?'this week':lead===1?'next week':`in ${lead} weeks`}</div><b style="font:700 22px 'Saira Condensed','Arial Narrow',sans-serif">${esc(t.nm)}</b><div class="note">${esc(t.tr)}, ${esc(t.st)} · ${t.d}m · ${moneyK(t.prize)} · week ${t.wk}</div></div><div class="row">${h.campaign?`<button class="btn sm ghost" data-act="clearTarget" data-id="${h.id}">Skip this run</button>`:`<button class="btn sm" data-act="pickTarget" data-id="${h.id}">Change</button><button class="btn sm" data-act="campaign" data-id="${h.id}">Campaign</button><button class="btn sm ghost" data-act="clearTarget" data-id="${h.id}">Clear</button>`}</div></div>
  ${campWaiting(h)?`<p class="note">Until 8 weeks out it stays race-fit and you can race it as normal. Then the build-up for the ${esc(t.nm)} starts.</p>`:pr&&pr.weeks.length?`<div class="prog">${pr.weeks.map((w,i)=>`<div class="pw${i===0?' now':''}"><span>${i===0?'This week':wkLabel(w.a)}</span><b>${TRK[w.k].nm}</b><span>→ ${w.cond}%</span></div>`).join('')}<div class="pw rday"><span>${lead===0?'This week':wkLabel(pr.raceA)}</span><b>Race day</b><span>${pr.ready}% fit</span></div></div>`:`<p class="note">It's race week: ${G.noms.some(n=>n.hid===h.id&&n.rid===t.rid)?'entered and ready to go.':'enter it on the Races tab.'}</p>`}
  ${pr&&pr.ready<85&&!campWaiting(h)?`<p class="note bad">Won't be fully fit by then (about ${pr.ready}%). A later race would suit better.</p>`:''}
  ${pr&&pr.N>0?`<p class="note">The stable enters it automatically in race week${travel?` and floats it to ${esc(t.st)} (${moneyK(travel.cost)})`:''}. Jump-outs and trials also tell you more about the horse.</p>`:''}${focusHtml(h)}</div>`;
}
function targetSheet(id){
  const h=hById(id);if(!h)return;const list=upcomingFor(h,10).filter(x=>x.r.feature||suitsHorse(h,x.r,'suits'));
  const byWk={};list.forEach(x=>(byWk[x.a]=byWk[x.a]||[]).push(x.r));
  for(const k of Object.keys(byWk))byWk[k]=byWk[k].sort((x,y)=>(y.feature-x.feature)||((x.st===h.loc?0:1)-(y.st===h.loc?0:1))).slice(0,8);
  const cur=h.target&&h.target.rid;
  openSheet(`${sheetHead('Target race for '+esc(h.name))}<p class="note" style="margin-top:0">Races that suit ${esc(h.name)} over the next 10 weeks, big races and ${esc(h.loc)} races first. Pick one and the stable plans its training to peak on the day.</p>
  ${Object.keys(byWk).length?Object.entries(byWk).map(([a,rs])=>{const w=weekOfAbs(+a);return `<h3 style="font-size:18px;margin:14px 0 6px">${fmtDate(weekDate(w.season,w.wk))} <span class="away">${weeksAway(+a-nowAbs())}</span></h3><div class="list">${rs.sort((x,y)=>(y.feature-x.feature)||((x.st===h.loc?0:1)-(y.st===h.loc?0:1))||classHint(h,y).d-classHint(h,x).d).slice(0,12).map(r=>{const ch=classHint(h,r);
    return `<div class="li"><div><div class="t">${r.feature?'<span class="gold">★</span> ':''}${esc(r.tr)} · ${esc(r.nm)}${gradeTag(r)}</div><div class="s">${r.st} ${r.tier} · ${r.d}m · ${moneyK(r.prize)} · ${[ch.t,fitHint(h,r)].filter(Boolean).join(' · ')}${r.st!==h.loc?` · travel ${moneyK(tripInfo(h.loc,r.st).cost)}`:''}</div></div>${r.id===cur?'<span class="pill y">Target</span>':`<button class="btn sm pri" data-act="setTarget" data-id="${h.id}" data-a="${a}" data-rid="${r.id}">Target</button>`}</div>`;}).join('')}</div>`;}).join(''):'<div class="empty">Nothing suitable in the next 10 weeks.</div>'}`);
}

function horseSheet(id){
  const h=hById(id);if(!h)return;const s=sireOf(h),val=valueOf(h);
  openSheet(`${sheetHead(`${chip(h.silks)} ${esc(h.name)}`)}
  <div class="mute">${h.age}yo ${SEXN[h.sex]} · by ${esc(s.name)} out of ${esc(h.dam)} · ${h.share>=1?'You own 100%':h.share>0?`You own ${Math.round(h.share*100)}%, owners the rest`:`Owned by ${esc(h.owner||'an owner')}${h.members?`, ${h.members.toLocaleString('en-AU')} members`:''}${h.owner?` (${OWNER_TYPES[ownerType(h.owner)].nm.toLowerCase()})`:''}`} · at ${esc(locName(h.loc))}</div>
  <div class="kpis"><div>${h.rt||'—'}<small>Official rating</small></div><div>${h.rec.s}: ${h.rec.w}-${h.rec.p}-${h.rec.t}<small>Record</small></div><div>${moneyK(h.earn)}<small>Earnings</small></div><div>${Math.round(h.cond)}%<small>Fitness</small></div><div>${h.lastRun==null?'—':daysSince(h)+'d'}<small>Since last run</small></div></div>
  <div class="row" style="margin-top:10px">${statusPill(h)}${h.injury?`<span class="note">${esc(h.injury.type)}</span>`:''}${h.trip?`<span class="note">Trip: ${esc(h.trip.race)} (week ${h.trip.wk})</span>`:''}</div>
  <h3 class="h3">Ratings</h3><p class="profile">${esc(profileLine(h))}</p>
  <p class="note" style="margin:0 0 8px">Out of 99. A range means the stable isn't sure yet: the dots fill in as trackwork, trials and races tell you more.</p>
  ${statTiles(h)}
  <h3 class="h3">Training</h3>${trainingHtml(h)}
  ${h.hist.length?`<h3 class="h3">Recent starts</h3><div class="scroll"><table><thead><tr><th>Wk</th><th>Race</th><th class="n">Pos</th><th class="n">Mgn</th><th class="n">Prize</th></tr></thead><tbody>${h.hist.slice(0,10).map(x=>`<tr><td>${x.w}</td><td>${esc(x.nm)}<div class="note">${esc(x.tr)} · ${x.d}m · ${esc(x.going)}</div>${x.db?`<div class="note dbq">“${esc(x.db)}”</div>`:''}</td><td class="n">${x.pos}/${x.n}</td><td class="n">${x.pos===1?'+'+fmtM(x.mg):fmtM(x.mg)}</td><td class="n">${moneyK(x.prize)}</td></tr>`).join('')}</tbody></table></div>`:''}
  <div class="row" style="margin-top:16px">${canRaceNow(h)?`<button class="btn pri" data-act="raceFor" data-id="${h.id}">Find a race this week</button>`:''}
  ${!regionOf(h.loc)&&!h.trip?`<button class="btn" data-act="moveSheet" data-id="${h.id}">Move interstate</button>`:''}
  ${h.share>0?`<button class="btn" data-act="sell" data-id="${h.id}">Sell${h.share<1?' your share':''} (${moneyK(val*h.share*.9)})</button>`:`<button class="btn" data-act="sell" data-id="${h.id}">Return to owner</button>`}
  <button class="btn ghost bad" data-act="retire" data-id="${h.id}">Retire</button></div>`);
}

/* ---------- races ---------- */
function fitHint(h,r){
  const tf=tripFit(h,r.d),dist=tf.k==='unknown'?'Trip unknown':tf.k==='suits'?'Trip suits':tf.k==='ok'?'Trip OK':'Wrong trip';
  const wet=['Soft','Heavy'].includes(r.going)?(est(h,'going').kn<.15?'wet: unknown':est(h,'going',(h.going[2]+h.going[3])/2).v>.55?'handles the wet':'wet a worry'):'';
  return [dist,wet].filter(Boolean).join(' · ');
}
function wtEdge(h,r){if(r.overseas||!h.rt)return 0;const C=CONFIG.classes[r.cls]||{};const avg=C.band&&C.band<115?58:r.cup?55:C.maxW?56:null;return avg==null?0:clamp(avg-weightFor(h,r),-3,3);}
function classHint(h,r){const a=est(h,'tal');if(a.kn<.08)return {d:0,t:''};const C=CONFIG.classes[r.cls]||{},ref=C.band&&C.band<115?Math.min(r.par,C.band-1):r.par,d=a.v-ref+wtEdge(h,r)+(r.feature?2:0);
  const sp=a.spread*.8,q=a.kn<.35?'?':'';
  // calibrated on the race model: 0 ≈ a 10% chance in 12 runners, +4 ≈ 15%, -5 ≈ 5%, -10 ≈ 2%
  return {d,t:d-sp>=4?`<span class="good">Looks well placed${q}</span>`:d>=-5?`<span class="cmpt">Competitive${q}</span>`:d+sp>=-10?`<span class="gold">Tough grade${q}</span>`:'<span class="bad">Out of its depth</span>'};}
function racesHtml(){
  const avail=myHorses().filter(h=>h.status==='training'&&!h.injury&&h.age>=2);
  if(!avail.length)return `<section class="sec"><h2>Races</h2><div class="empty">No horses can race this week. Horses need to be in work, sound and 35%+ fit.</div></section>${upcomingHtml()}`;
  if(!UI.raceHorse||!avail.some(h=>h.id===UI.raceHorse)){UI.raceHorse=avail[0].id;UI.raceSt=regionOf(avail[0].loc)?'OS':avail[0].loc;}
  const h=hById(UI.raceHorse),entered=G.noms.find(n=>n.hid===h.id);
  let list=G.card.filter(r=>!G.done[r.id]&&(UI.raceSt==='all'||(UI.raceSt==='OS'?r.overseas&&(!G.hk||r.st==='OS:HK'):r.st===UI.raceSt))).map(r=>({r,why:eligible(h,r),ch:classHint(h,r)}));
  if(!UI.showAll)list=list.filter(x=>!x.why||x.r.feature);
  const deep=x=>!x.why&&!x.r.feature&&/Out of its depth/.test(x.ch.t),nDeep=list.filter(deep).length;if(!UI.showAll&&!UI.showDeep)list=list.filter(x=>!deep(x));
  list.sort((a,b)=>(!!a.why-!!b.why)||((a.r.st===h.loc?0:1)-(b.r.st===h.loc?0:1))||(Math.min(b.ch.d,6)-Math.min(a.ch.d,6))||b.r.prize-a.r.prize);
  return `<section class="sec"><h2>Enter races <small>week ${G.week}</small></h2>
  <div class="row" style="margin-bottom:10px">${avail.map(x=>`<button class="btn sm ${x.id===h.id?'pri':''}" data-act="rhorse" data-id="${x.id}">${chip(x.silks)} ${esc(x.name)}${G.noms.some(n=>n.hid===x.id)?' ✓':''}</button>`).join('')}</div>
  <div class="card" style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><div><b>${esc(h.name)}</b> <span class="mute">· ${h.rt?'Rated '+h.rt:'Maiden'} · ${Math.round(h.cond)}% fit · at ${esc(locName(h.loc))} · ${h.lastRun==null?'first-up':daysSince(h)+' days since last run'}</span></div><div class="row">${entered?`<span class="pill y">Entered: ${esc(raceById(entered.rid)?.nm||'')}</span>`:''}<button class="btn sm" data-act="pickTarget" data-id="${h.id}">${h.target?'Target: '+esc(h.target.nm):'Plan a target race'}</button></div></div>${statStrip(h)}</div>
  <div class="row" style="margin-bottom:10px"><div class="seg">${['all',...STATES,'OS'].map(s=>`<button aria-pressed="${UI.raceSt===s}" data-act="rst" data-v="${s}">${s==='all'?'All':s==='OS'?(G.hk?'Hong Kong':'Overseas'):s}</button>`).join('')}</div>
  <label class="row note" style="cursor:pointer"><input type="checkbox" data-act="showAll" ${UI.showAll?'checked':''} style="width:20px;height:20px;accent-color:var(--gold)"> Show races it can't run in</label></div>
  ${nDeep&&!UI.showAll?`<button class="btn sm ghost" data-act="showDeep" style="margin-bottom:8px">${UI.showDeep?'Hide':'Show'} ${nDeep} race${nDeep>1?'s':''} it would be out of its depth in</button>`:''}
  <div class="list">${list.length?list.map(x=>{const {r,why}=x;const away=!r.overseas&&r.st!==h.loc,t=away?tripInfo(h.loc,r.st):null,isIn=G.noms.some(n=>n.rid===r.id&&n.hid===h.id);
    return `<div class="li ${why?'off':''}"><div><div class="t">${r.feature?'<span class="gold">★</span> ':''}${esc(r.tr)} · ${esc(r.nm)}${gradeTag(r)}</div><div class="s">${r.overseas?esc(CONFIG.regions[r.st.slice(3)].name):r.st+' '+r.tier} · ${r.d}m · ${esc(goingTxt(r))} · ${r.dir} · ${moneyK(r.prize)}${r.local?` (${r.local.cur} ${r.local.p.toLocaleString()})`:''} · ~${r.field} runners</div>
      <div class="s">${why?esc(why):[x.ch.t,fitHint(h,r),isBallot(r)?'Ballot: '+ballotStatus(h,r).t:''].filter(Boolean).join(' · ')}${away&&!why?` · <span class="gold">travel: ${moneyK(t.cost)}, ${t.days} day${t.days>1?'s':''}</span>`:''}${r.slot&&!why?` · slot fee ${moneyK(r.slot)}`:''}</div></div>
      ${isIn?`<button class="btn sm ghost" data-act="withdraw" data-rid="${r.id}" data-hid="${h.id}">Withdraw</button>`:why||entered?'':`<button class="btn sm pri" data-act="enter" data-rid="${r.id}" data-hid="${h.id}">Enter</button>`}</div>`;}).join(''):'<div class="empty">No races here for this horse this week. Try another state, or tick "Show races it can\'t run in".</div>'}</div></section>${upcomingHtml()}`;
}
function upcomingHtml(){
  const up=CONFIG.features.filter(f=>f.wk>G.week&&f.wk<=G.week+6&&(!f.cup||myStables().includes(f.st))).map(f=>`<div class="li"><div><div class="t">${esc(f.nm)}</div><div class="s">Week ${f.wk} · ${esc(f.tr)}, ${f.st} · ${f.cup?(f.c==='CUP'?'Country cup':f.c+' country cup'):f.c} · ${f.d}m${f.age?` · ${f.age}YO`:''}${f.sex?' · fillies':''}</div></div><span class="gold">${moneyK(f.p)}</span></div>`);
  return (up.length?`<section class="sec"><h2>Big races coming up</h2><div class="list">${up.join('')}</div></section>`:'')+(G.home==='NSW'||myHorses().some(h=>h.loc==='NSW')?`<section class="sec"><h2>Championships</h2><p class="note" style="margin-top:0">Run 1st or 2nd in a qualifier to earn a start in the final (the Big Dance wild card takes its first two too). Country Championships qualifiers are for horses rated 84 or less with 20 starts or fewer.</p><div class="list">${champsHtml()}</div></section>`:'');
}
function entrySheet(rid,hid){
  const r=raceById(rid),h=hById(hid);if(!r||!h)return;
  UI.entry={rid,hid,jid:((G.jockeys[r.st]||[])[4]||{}).id,tac:'auto'};
  const away=!r.overseas&&r.st!==h.loc,t=away?tripInfo(h.loc,r.st):null,fat=away?travelFatigue(h,t.days):0;
  const pv0=entryPreview(h,r,UI.entry.jid),nat=pv0?pv0.st:esZone(est(h,'es').v);
  openSheet(`${sheetHead('Enter '+esc(h.name))}
  <div class="card"><b>${esc(r.nm)}</b><div class="mute">${esc(r.tr)} · ${r.d}m · ${esc(goingTxt(r))} · ${moneyK(r.prize)} to the winner pool</div>${fcHtml(r)}
  ${away?`<div class="note" style="margin-top:6px">${esc(h.name)} travels ${h.loc} → ${r.st} (${esc(t.mode)}): <b class="gold">${moneyK(t.cost)}</b>, ${t.days} day${t.days>1?'s':''} on the road. Fitness hit about ${Math.round(fat*50)}%. It stays in ${r.st} until you move it.</div>`:''}
  ${r.slot?`<div class="note" style="margin-top:6px">Slot fee: <b class="gold">${moneyK(r.slot)}</b>, paid on entry.</div>`:''}</div>
  ${(()=>{const pv=pv0;return pv?`<div class="kpis"><div>${pv.wt}kg<small>Weight</small></div><div>~$${pv.odds}<small>Early market</small></div><div>${SNAME[pv.st]}<small>Likely run style</small></div><div>~${pv.n}<small>Runners</small></div></div><p class="note">Early market from a likely field. The final field, barriers and odds are set on race day.</p>`:'';})()}
  <div class="jbk none" style="margin-top:12px"><span>Jockey</span><em style="color:var(--ink);font-weight:500">Booked on race day, once the field and odds are known.${retained()?' Your stable jockey gets first call.':''}</em></div>
  <p class="note" style="margin:10px 0 0"><b>Where it likes to run:</b> ${esc(patternLine(h))}</p>
  <h3 style="margin:14px 0 6px;font-size:20px">Tactics</h3><div class="seg" id="tOpts">${[['auto',`Natural (${SNAME[nat]})`],['L','Lead'],['P','On-pace'],['M','Midfield'],['B','Get back']].map(([k,l])=>`<button aria-pressed="${k==='auto'}" data-act="pickT" data-v="${k}">${l}</button>`).join('')}</div>
  <p class="note">You can change tactics on race day too.</p>
  <div class="row" style="margin-top:12px"><button class="btn pri" data-act="confirmEntry">Confirm entry</button><button class="btn ghost" data-act="close">Cancel</button></div>`);
}
function confirmEntry(){
  const e=UI.entry,r=raceById(e.rid),h=hById(e.hid);if(!r||!h)return;
  if(eligible(h,r)){toast(eligible(h,r));return;}
  enterRace(h,r,null,e.tac);delete UI.rd[e.rid];
  tutStep(2);closeSheet();saveGame();toast(`${h.name} is entered in the ${r.nm}.`);render();
}

/* ---------- race day ---------- */
function myRaces(){const ids=[...new Set(G.noms.map(n=>n.rid))];return ids.map(raceById).filter(Boolean).sort((a,b)=>a.order-b.order);}
function racedayHtml(){
  const rs=myRaces(),left=rs.filter(r=>!G.done[r.id]);
  const wx=G.card.filter(r=>r.was&&rs.some(x=>x.tr===r.tr&&x.dow===r.dow)).reduce((a,r)=>{a[r.tr]=`${r.tr}: now ${goingTxt(r)} (was ${r.was})`;return a;},{});
  return `<section class="sec"><div class="row" style="justify-content:space-between"><h2 style="font-size:30px">Race day <small>week ${G.week}</small></h2><button class="btn sm ghost" data-act="back">Back to stable</button></div>
  ${Object.values(wx).map(t=>`<div class="wx">Track change at ${esc(t)}. You can scratch a runner for ${money(CONFIG.costs.scratch)} if the new ground won't suit it.</div>`).join('')}
  <div class="list" style="margin-top:12px">${rs.map(r=>{const mine=G.noms.filter(n=>n.rid===r.id).map(n=>hById(n.hid)).filter(Boolean),res=UI.rd[r.id]&&UI.rd[r.id].lines;
    return `<div class="li"><div><div class="t">${esc(r.tr)} · ${esc(r.nm)}</div><div class="s">${r.d}m · ${esc(r.going)} · ${moneyK(r.prize)} · ${mine.map(h=>`${chip(h.silks)} ${esc(h.name)}${res?` <b class="${res.find(l=>l.h.id===h.id)?.k===0?'gold':''}">${ordN(res.find(l=>l.h.id===h.id)?.k??0)}</b>`:''}`).join(', ')}</div></div>
    ${G.done[r.id]?`<button class="btn sm ghost" data-act="showResult" data-rid="${r.id}">Result</button>`:`<div class="row"><button class="btn sm ghost" data-act="scratchPick" data-rid="${r.id}">Scratch</button><button class="btn sm pri" data-act="form" data-rid="${r.id}">Form guide</button></div>`}</div>`;}).join('')}</div>
  <div class="row" style="margin-top:16px">${left.length>1?`<button class="btn" data-act="simAll">Instant results for the rest</button>`:''}${!left.length?`<button class="btn pri" data-act="finishWeek" style="min-height:52px">Finish week</button>`:''}</div></section>`;
}
function prepRace(rid){
  if(UI.rd[rid]&&UI.rd[rid].field)return UI.rd[rid];
  stableJockeyFirst(rid);const r=raceById(rid);ballotMine(r);const mine=G.noms.filter(n=>n.rid===rid);
  const field=fieldFor(r,mine),an=analyseRace(r,field);openingOdds(r,field);
  return UI.rd[rid]={field,an,tips:tipsFor(r,an,field)};
}
function reanalyse(rid){const d=UI.rd[rid],r=raceById(rid);d.an=analyseRace(r,d.field);d.tips=tipsFor(r,d.an,d.field);}
function speedMapHtml(an,field){
  const rows=an.rows,maxB=Math.max(...rows.map(h=>h.sB),1),maxL=Math.max(...rows.map(h=>h.sLane),0);
  return `<div class="smap" style="height:${30+(maxL+1)*32}px"><span class="lab" style="left:8px">Rail</span><span class="lab" style="right:8px">Running this way →</span>${rows.map((h,i)=>`<span class="chip${field[i].mine?' me':''}" title="${esc(field[i].h.name)}" style="background:${chipCss(field[i].h.silks)};left:calc(${(1-h.sB/maxB).toFixed(3)} * (100% - 44px) + 6px);top:${24+h.sLane*32}px">${field[i].n}</span>`).join('')}</div>`;
}
const PACEV={Hot:n=>`${n} natural leaders. Expect a genuine to hot tempo, which sets it up for horses coming from midfield and back.`,Even:()=>'One or two will lead without much pressure. An even tempo should suit horses on the speed and just behind it.',Soft:()=>'Not much early speed. Whoever leads can dictate a soft tempo, so being up near the front is a big advantage.'};
function formHtml(){
  const r=raceById(UI.rid),d=prepRace(UI.rid),{field,an,tips}=d;
  const mineIdx=field.map((e,i)=>e.mine?i:-1).filter(i=>i>=0);
  if(UI.rideIdx[r.id]==null)UI.rideIdx[r.id]=mineIdx[0];
  const o=UI.opts;
  return `<section class="sec"><div class="row" style="justify-content:space-between"><button class="btn sm ghost" data-act="raceday">‹ Race day</button><span class="mute">${r.overseas?esc(CONFIG.regions[r.st.slice(3)].name):r.st} · ${CONFIG.classes[r.cls].name}</span></div>
  <h2 style="font-size:clamp(30px,5vw,44px);margin:10px 0 4px">${esc(r.nm)}</h2>${raceCondLine(r)}${drawBanner(r)}
  ${r.was?`<div class="wx">Track change: now ${esc(goingTxt(r))} (was ${esc(r.was)}).</div>`:fcHtml(r)}<div class="mute">${r.night?'Night meeting under lights · ':''}${esc(r.tr)} · ${r.d}m · ${esc(r.going)} ${r.goingN} · runs ${r.dir}${r.overseas?'':` · ${trackLine(r,true)}`} · ${moneyK(r.prize)}${r.local?` (${r.local.cur} ${r.local.p.toLocaleString()})`:''} · ${field.length} runners</div>${r.overseas?'':(()=>{const R=recordOf(r);return `<div class="mute" style="margin-top:4px">Course: ${esc(layoutNote(r))} · track record ${fmtT(R.track.t)} (${esc(R.track.nm)}, ${R.track.s})${R.race?` · race record ${fmtT(R.race.t)} (${esc(R.race.nm)}, ${R.race.s})`:''}</div>`;})()}</section>
  <section class="sec card" style="border-color:#5a4a22"><h2 style="font-size:24px;margin-bottom:8px">Your runner${mineIdx.length>1?'s':''}</h2>
  ${mineIdx.map(i=>{const e=field[i];return `<div style="margin-bottom:10px"><div class="row">${chip(e.h.silks,e.n)} <b style="font-size:18px">${esc(e.h.name)}</b> <span class="mute">B${e.b} · ${e.wt}kg${e.over?` (${e.over}kg over)`:''} · $${e.odds} · win ${Math.round(e.row.win)}%</span></div>
    <div class="jbk${e.j.id?'':' none'}" style="justify-content:space-between"><div><span>${e.j.id?'Jockey':'No jockey yet'}</span> ${e.j.id?`<b>${esc(e.j.name)}</b>${isRetained(e.j)?' <span class="pill y">Stable jockey</span>':''}`:''}</div><button class="btn sm ${e.j.id?'':'pri'}" data-act="jChange" data-hid="${e.h.id}" data-rid="${r.id}">${e.j.id?'Change':'Book a jockey'}</button></div>
    ${patternCard(e.h,{e,n:field.length,r})}<div class="lbl" style="margin:10px 0 4px">How to ride it</div>${tacsHtml(r,d,i)}
    ${mineIdx.length>1?`<label class="row note" style="margin-top:6px;cursor:pointer"><input type="radio" name="ride" data-act="rideIdx" data-i="${i}" ${UI.rideIdx[r.id]===i?'checked':''} style="width:20px;height:20px;accent-color:var(--gold)"> Ride this one in Jockey mode</label>`:''}</div>`;}).join('')}
  <div class="row" style="margin-top:6px"><button class="btn pri" data-act="go" data-v="watch" style="min-height:52px;font-size:17px">Watch the race</button><button class="btn pri" data-act="go" data-v="jockey" style="min-height:52px;font-size:17px">Jockey it yourself</button><button class="btn" data-act="go" data-v="instant">Instant result</button></div>
  <div class="row" style="margin-top:8px">${[['intro','Tips intro'],['replay','Auto replay'],['sound','Race sounds'],['record','Record video'],...(TTS?[['caller','Race caller (voice)']]:[]),...(isRoyalAscot(r)?[['royal','Royal procession first']]:[]),...(STAKES.includes(r.cls)||r.feature?[['yard','Mounting yard first']]:[])].map(([k,l])=>`<label class="row note" style="cursor:pointer;min-height:36px"><input type="checkbox" data-act="opt" data-k="${k}" ${o[k]?'checked':''} style="width:20px;height:20px;accent-color:var(--gold)"> ${l}</label>`).join('')}</div>
  <p class="note" style="margin:6px 0 0">Jockey it: settle into your spot, find cover, steer for a gap and press <b>Sprint home</b> when your energy will last to the line (the white line on the energy bar shows when). Keys: ← in, → out, ↑ push, ↓ go back, Space sprint.</p></section>
  <section class="sec"><h2>Furlong tips</h2><div class="tipcards">${tips.map(([k,e,why])=>`<div class="tip${e.mine?' me':''}"><span class="k">${k}</span>${chip(e.h.silks,e.n)}<span class="nm">${esc(e.h.name)}</span><span class="p">$${e.odds}</span><span class="why">${esc(why)}</span></div>`).join('')}</div></section>
  <section class="sec"><h2>Speed map <small>Pace: ${an.scenario}</small></h2><p class="note" style="margin:0 0 6px">${PACEV[an.scenario](an.nL)}</p>${speedMapHtml(an,field)}</section>
  <section class="sec"><h2>Field</h2>${r.slot?`<p class="note" style="margin:0 0 8px">A slot race: ${field.length} slots, each held by an owner, syndicate or stable that picks the horse to run in it.</p>`:''}<div class="scroll"><table><thead><tr><th>No</th><th>Horse</th><th class="n">Rt</th><th class="n">Win</th><th class="n">$</th></tr></thead><tbody>
  ${(()=>{const SH=slotHolders(r,field);return [...field.keys()].sort((a,b)=>field[a].n-field[b].n).map(i=>{const e=field[i];return `<tr class="${e.mine?'me':''}"><td>${chip(e.h.silks,e.n)}</td><td>${e.h.elite?`<button class="lnk" data-act="rival" data-id="${e.h.id}"><b>${esc(e.h.name)}</b></button> <span class="gold" title="Star rival">★</span>`:`<b>${esc(e.h.name)}</b>`}${e.flag||e.h.flag?` <span class="pill b">${e.flag||e.h.flag}</span>`:''}<div class="note">B${e.b} · ${e.wt}kg · ${esc(e.j.name)} · ${SNAME[e.row.st]}</div><div class="note">${esc(e.trName)} · form ${esc(e.h.form||'—')}</div>${SH[e.h.id]?`<div class="note gold">Slot: ${esc(SH[e.h.id])}</div>`:''}</td><td class="n">${e.h.rt||'—'}</td><td class="n">${e.row.win>=1?Math.round(e.row.win)+'%':'<1%'}</td><td class="n gold">${e.odds}${e.op&&e.op!==e.odds?`<div class="note">${e.odds<e.op?'▼':'▲'} op ${e.op}</div>`:''}</td></tr>`;}).join('');})()}</tbody></table></div>
  <p class="note">Win % from 1,000 simulated runs of the race model. Odds are built from it.</p></section>`;
}
function resultHtml(){
  const r=raceById(UI.rid);let d=UI.rd[UI.rid];if(!d||!d.res)d=resRestore(UI.rid);if(!r||!d||!d.res)return racedayHtml();
  const {field,res,lines}=d,cum=[];let c=0;res.order.forEach((i,k)=>{if(k>0)c+=res.margins[k];cum[i]=c;});
  const next=myRaces().find(x=>!G.done[x.id]);
  return `<section class="sec"><h2 style="font-size:clamp(30px,5vw,44px)">${esc(r.nm)}: result</h2><div class="mute">${esc(r.tr)} · ${r.d}m · ${esc(r.going)} · pace ${res.scenario}${res.time&&res.sec?` · time ${fmtT(res.time)} · winner's last 600 ${res.sec[res.order[0]].toFixed(2)}`:''}</div>${(res.recs||[]).map(t=>`<div class="banner" style="margin-top:8px"><i></i>${esc(t)} ${fmtT(res.time)}</div>`).join('')}
  ${lines.map(l=>`<div class="card" style="margin-top:12px;border-color:${l.k===0?'var(--gold)':'var(--line)'}"><div class="row">${chip(l.h.silks)} <b style="font:700 22px 'Saira Condensed','Arial Narrow',sans-serif">${esc(l.h.name)}: ${ordN(l.k)}</b>${l.k===0?'<span class="pill y">Winner</span>':''}${l.k<3?`<button class="btn sm ghost" style="margin-left:auto" data-act="shareCard" data-rid="${r.id}" data-id="${l.h.id}">Share card</button>`:''}</div>
    <div class="mute" style="margin-top:4px">${l.prize?`Prize ${moneyK(l.prize)} · your cut ${moneyK(l.myCut)}`:'No prize money'} ${l.note&&l.note.rt0?'':` · new rating ${l.h.rt||'maiden'}`}</div>${reportHtml(l)}</div>`).join('')}
  ${stewHtml(res,field)}${interviewHtml(UI.rid)}
  <div class="scroll" style="margin-top:14px"><table><thead><tr><th>Pos</th><th>Horse</th><th class="n">Margin</th><th class="n">L600</th><th>Jockey</th><th class="n">$</th></tr></thead><tbody>
  ${res.order.map((i,k)=>{const e=field[i],best=res.sec?Math.min(...res.sec):0;return `<tr class="${e.mine?'me':''}"><td>${ordN(k)}</td><td>${chip(e.h.silks,e.n)} ${e.mine||d.restored?esc(e.h.name):`<button class="lnk" data-act="offer" data-id="${e.h.id}">${esc(e.h.name)}</button>`}<div class="note">${esc(e.trName)}</div></td><td class="n">${k?fmtM(cum[i]):'—'}</td><td class="n">${res.sec?`${res.sec[i]===best?'<b class="gold">':''}${res.sec[i].toFixed(2)}${res.sec[i]===best?'</b>':''}`:'—'}</td><td>${esc((e.j&&e.j.name)||'')}</td><td class="n">${e.odds??''}</td></tr>`;}).join('')}</tbody></table></div>
  <div class="row" style="margin-top:16px">${d.frames?`<button class="btn" data-act="rewatch" data-rid="${r.id}">Watch the replay</button>`:''}${next?`<button class="btn pri" data-act="form" data-rid="${next.id}">Next race</button>`:`<button class="btn pri" data-act="finishWeek">Finish week</button>`}<button class="btn ghost" data-act="raceday">Race day</button></div></section>`;
}
/* ---- the jockey's post-race report: green = went right, red = cost us, grey = how it was run ---- */
const STYLEV={L:'in front',P:'on the speed',M:'in midfield',B:'at the back'};
const laneW=l=>l<=0?'on the fence':l===1?'one off the fence':`${['','','three','four','five','six','seven'][Math.min(6,l)]} wide`;
function postRaceNote(e,k,R,i,race){
  const h=e.h,nm=`<b>${esc(h.name)}</b>`,out=[],add=(tone,tag,t)=>out.push({tone,tag,t});
  const row=R?R.rows[i]:null,t=R&&R.track?R.track.find(x=>x.i===i):null,c=R&&R.player===i?R.ctrl:null;
  const hi=h.hist&&h.hist[0],mg=hi?hi.mg:0,su=e.su||suitScore(h,race),gi=GOINGS.indexOf(race.going);
  const ins=isRetained(e.j)?1.5:1,rv=(k2,a2)=>reveal(h,k2,a2*ins);
  const md=R&&R.mods?R.mods[i]:null;
  if(md)for(const ev of md.ev){const Q=QUIRKS[ev.k];if(!Q)continue;const fx=Q.fix?(gearOn(h,Q.fix)?` Even with the ${GEAR[Q.fix].nm.toLowerCase()} on.`:` ${GEAR[Q.fix].nm} might fix that.`):'';
    if(ev.k==='gates')add('bad','Start',`Played up in the barriers and missed the start by about ${Math.max(2,Math.round(ev.L))} lengths.${fx}`);
    else if(ev.k==='slow')add('bad','Start',`Slow to begin as usual, and gave them ${ev.L>1.2?'a length and a half':'a length'} start.`);
    else if(ev.k==='pulls')add('bad','Manners',`Over-raced early and fought me for its head.${fx}`);
    else if(ev.k==='hangs')add('bad','Straight',`Hung out badly in the straight and lost ground.${fx}`);
    else if(ev.k==='lazy')add('bad','Attitude',`Hit the front and idled, like it thought it had done enough.${fx}`);
    else if(ev.k==='fresh')add(ev.up===1?'good':'bad','Freshness',ev.up===1?'It goes well fresh. Bring it back first-up again.':`Flat at its ${ordN(ev.up-1)} run back. It's better fresh, so a spell would help.`);
    else if(ev.k==='crowd')add('bad','Traffic',"Didn't like being crowded on the fence. Ride it wide with clear air.");
    seeQuirk(h,ev.k);}
  // straight run
  if(t&&t.turn!=null){const passed=t.turn-(k+1);
    if(k===0&&t.turn===1)add('good','Timing','Led them into the straight and kept finding.');
    else if(passed>=3)add('good','Timing',`We were ${ordN(t.turn-1)} turning for home and ran past ${passed} of them.`);
    else if(passed<=-3)add('bad','Timing',`We were ${ordN(t.turn-1)} on the turn but it couldn't hold on in the straight.`);}
  // ground
  if(gi>=2){
    if(su.gf>=.7){const more=gi===2&&h.going[3]>h.going[2]+.04;add('good','Going',`It loved the give in the ground${more?', and I reckon a heavy track would suit it even more':''}.${h.going[3]>=.8?' A heavy track specialist.':''}`);rv('going',.08);}
    else if(su.gf<.45){add('bad','Going',`Didn't handle the ${race.going.toLowerCase()} ground. It wants it drier.`);rv('going',.08);}
  }else if(gi>=0){const wet=(h.going[2]+h.going[3])/2;
    if(wet>h.going[gi]+.15){add('mid','Going','Went fine, but I think it would appreciate some give in the ground.');rv('going',.06);}
    else if(su.gf<.45){add('bad','Going',`Didn't enjoy the ${race.going.toLowerCase()} surface.`);rv('going',.06);}}
  // trip
  const bd=h.bestDist;
  if(su.dist<.55){add('bad','Distance',race.d>bd?`The trip found it out late. I'd bring it back to around ${bd}m.`:`Too sharp for it. It wants further, ${bd}m or so.`);rv('stam',.08);}
  else if(su.dist>=.9&&k<4){add('good','Distance',`${race.d}m is right up its alley.`);rv('stam',.05);}
  // way of going
  if(su.df<=.4){add('bad','Track',`Never comfortable going ${race.dir}. It's a better horse the other way round.`);rv('dir',.3);}
  // run style and pace
  if(row){const st=c?c.s1:row.st,nat=e.nat||row.st,forced=!c&&e.tac&&e.tac!=='auto'&&e.tac!==nat;
    if(c&&c.s1!==c.s0)add(k<3?'mid':'bad','Style',`We raced ${STYLEV[c.s1]} instead of ${STYLEV[c.s0]}, where it likes to be.`);
    else if(forced)add(k<3?'good':'bad','Style',k<3?`Your plan to ride it ${STYLEV[e.tac]} worked.`:`It didn't like being ridden ${STYLEV[e.tac]}. Better off ridden to its pattern.`);
    else if(k<4)add('good','Style',`Ridden to its pattern, ${nm} was happy all the way.`);
    const pf=PF[R.scenario][st];
    if(pf>=.8&&k<4)add('good','Pace',R.scenario==='Hot'?'They went hard up front and it set the race up for us.':'A soft speed in front suited us being handy.');
    else if(pf<=.3)add('bad','Pace',R.scenario==='Hot'?'They went too hard up front and we got caught up in it.':'They dawdled in front and we were too far back to make it up.');}
  // the run: width and cover on the turns
  if(t&&t.bn>5){const avg=t.bl/t.bn,cov=t.cov/t.bn,ln=Math.round(avg);
    if(avg>=1.6&&cov<.45)add('bad','Run',`We were ${laneW(ln)} on the turns with no cover, and that cost a lot of energy.`);
    else if(avg>=1.6)add('mid','Run',`Raced ${laneW(ln)} on the turns, but had a bit of cover.`);
    else if(cov>=.55)add('good','Run',`Got the perfect run, ${laneW(ln)} with cover.`);}
  if(t&&t.debit>1.5)add('bad','Traffic','Got held up badly in the straight. We never got to let it down properly.');
  else if(t&&t.debit>.5)add('bad','Traffic','Got held up for a moment when I wanted to go.');
  if(t&&t.keen>2.5)add('bad','Manners','It pulled hard when I held it back without cover, and that wasted energy.');
  // your ride: when you pressed GO
  if(c&&c.goAt!=null&&t){
    if(t.outAt!=null&&t.outAt>=40)add('bad','Timing',`${nm} ran out of gas about ${t.outAt} m out. Going a little later might have found more.`);
    else if(t.Efin!=null&&t.Efin>.12)add('bad','Timing','Still had plenty left at the line. We could have gone earlier.');
    else add('good','Timing','Timed it right: it emptied out right on the line.');
    add('mid','Timing',`You called it ${Math.round(c.goAt/10)*10} m out with ${Math.round(c.Epre*100)}% energy left, and we went for home.`);}
  // racing luck when the jockey rode it
  if(!c&&R){const lk=R.luck[i];if(lk>.09&&k<3)add('good','Luck','Everything went right today.');
    else if(lk<-.09)add('bad','Luck',pick(['Got bumped at the start and never found a rhythm.','Got checked at the 600 and lost momentum.','Never got clear running when it mattered.']));}
  // fitness, weight, claim
  if(row&&row.f.fit<.5&&k>2)add('bad','Fitness','Blew out late. It needed the run and will be fitter for it.');
  else if(h.prep===1&&k<3)add('good','Fitness','Fresh and ready first-up.');
  if(e.wt>=59&&k>2)add('bad','Weight',`Felt the ${e.wt}kg late.`);
  if(e.j.claim&&!STAKES.includes(race.cls))add('mid','Claim',`My ${e.j.claim}kg claim took weight off it.`);
  // verdict and confidence
  let v;
  if(k===0)v=['good',mg>=2?"Won easily. It's ready for a step up in class.":mg>=.5?'Won it well. Plenty to like.':'Dug deep to win a tight one.'];
  else if(k<3&&mg<.5)v=['good','Only just beaten. Ran a big race.'];
  else if(k<3)v=['good',`Ran well for ${ordN(k)}.`];
  else if(mg<=3)v=['mid','Not far away. It can win one of these.'];
  else if(abilityOf(h)<race.par-4)v=['bad','Well beaten. This class is a bit above it right now.'];
  else v=['bad',"Well beaten. Something wasn't right today."];
  add(v[0],'Verdict',v[1]);if(hi)hi.jr=v[1];
  if(!c&&e.j&&e.j.id){const TP={lead:'at my best from the front',pace:'strong on the pace',mid:'good at timing a run from midfield',back:'patient from the back',wet:'at home on a wet track',big:'at my best on the big days',stay:'strong on stayers',sprint:'a sprint specialist',young:'good with young horses',calm:'good at settling keen ones',gate:'quick out of the gates'};
    const ft=traitFits(e.j,h,race,e);if(ft.length)add('good','Jockey',`This one suited me: I'm ${TP[ft[0]]}.`);}
  if(e.confBefore!=null){const now=confOf(h),dl=now-e.confBefore;add(dl>0?'good':dl<0?'bad':'mid','Confidence',dl?`Confidence ${dl>0?'up':'down'} ${Math.abs(dl)}, to ${now}.`:`Confidence steady at ${now}.`);}
  if(t&&t.settle!=null)add('mid','Settled',`Settled ${ordN(t.settle-1)}, ${laneW(t.sLane)}.`);
  const ordT={good:0,bad:1,mid:2};
  return {sj:isRetained(e.j),rows:out.map((x,k)=>[x,k]).sort((a,b)=>ordT[a[0].tone]-ordT[b[0].tone]||a[1]-b[1]).map(x=>x[0]),jn:e.j.name,kn0:e.kn0,rt0:e.rt0};
}
function learnedRows(h,kn0){
  if(!kn0)return '';const hb={...h,known:kn0};
  return ['Class','Early speed','Stamina','Finishing kick','Wet tracks','Direction','Temperament','Soundness'].map(nm=>{const S=STATS.find(x=>x.nm===nm);if(!S)return '';
    const a=statOf(hb,S),b=statOf(h,S);if(a.txt===b.txt)return '';const t=b.tier;
    return `<div class="ar ${b.unknown?'unk':t[2]}"><span class="an">${S.nm}<small>Was ${a.txt}</small></span>${segBar(b)}<b class="badge">${b.txt}</b><span class="dl"></span></div>`;}).join('');
}
function reportHtml(l){
  const n=l.note;if(!n||!n.rows)return '';
  const rd=l.h.rt-(n.rt0||0),learned=learnedRows(l.h,n.kn0);
  return `${l.db?`<blockquote class="dbq big ${l.db.tone}">“${esc(l.db.t)}”<cite>${esc(l.db.by)}</cite></blockquote>`:''}<div class="jrep"><h3>${esc(n.jn)}'s report${n.sj?' <span class="pill y">Stable jockey</span>':''}</h3>${n.rows.map(x=>`<div class="jr"><i class="${x.tone}"></i><span class="tg">${x.tag}</span><span class="tx">${x.t}</span></div>`).join('')}</div>
  ${n.rt0?`<div class="rtch">Rating ${n.rt0} → <b>${l.h.rt}</b> <span class="${rd>0?'good':rd<0?'bad':'mute'}">${rd>0?'+':''}${rd||'no change'}</span></div>`:''}
  ${learned?`<h3 class="jh">What the run showed</h3><p class="note" style="margin:0 0 6px">The stable has a clearer read on these now.</p><div class="ars">${learned}</div>`:''}`;
}
const r_d=h=>est(h,'stam').v>.55?'Wants further than this.':'Found the trip too far.';
