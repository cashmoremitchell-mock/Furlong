/* ================= CAREER 24: late-career estates, more New Zealand Group 1s, the big owners' horses in rival stables,
   legacy goals, Owner of the Year, the owners' record, falling out, and the big owners at the breeding barn ================= */
/* ---- estates: big-ticket projects for rich late careers ---- */
const ESTATES={
  hospital:{nm:'Equine hospital',cost:8e6,upkeep:12000,lv:15,note:'Vets on site: injured horses at home get over injuries about a third faster.'},
  foundation:{nm:'Charity foundation',cost:5e6,upkeep:50000,lv:15,note:'Looks after retired racehorses and racing families. Your reputation grows a little every couple of months.'},
  studfarm:{nm:'Stud farm',cost:15e6,upkeep:25000,lv:18,note:'Your own farm: broodmares and foals live there with no agistment bills, and foals raised there have a touch more class.'},
  track:{nm:'Private training track',cost:20e6,upkeep:20000,lv:20,note:'A full course proper at home: gallops and hard work build more fitness with fewer injuries.'},
  stallion:{nm:'Champion stallion',cost:25e6,upkeep:0,lv:20,note:'Buy a proven champion sire outright. He stands at your stud: your mares go to him free and he earns stud fees every season.'},
  museum:{nm:'Racing museum',cost:10e6,upkeep:8000,lv:22,note:'Your trophies and history on show: +5 reputation now and +1 every season.'},
  jet:{nm:'Private jet',cost:40e6,upkeep:30000,lv:25,note:'Fly your own horses overseas: no more flight costs on overseas trips.'}};
const hasEst=(k,h)=>!!(G.est&&G.est[k])&&(!h||h.loc===G.home);
function buyEstate(k){const E=ESTATES[k];if(!E||hasEst(k))return 'Already yours.';if(level()<E.lv)return `Needs trainer level ${E.lv}.`;if(G.money<E.cost)return 'Not enough money.';
  book(`Bought: ${E.nm}`,-E.cost);(G.est=G.est||{})[k]=G.season;addXp(200);
  if(k==='museum')repAdj(5,'Racing museum');
  if(k==='stallion')champStallion();
  news(k==='stallion'?`${G.stable} buys a champion stallion to stand at its own stud.`:`${G.stable} opens its own ${E.nm.toLowerCase()}.`);return null;}
const CHAMP_N=['Sovereign Crown','Imperial Echo','Golden Meridian','Starlight Regent','Thunder Monarch','Grand Admiral','Silver Dynasty','Royal Vanguard'];
function champStallion(){
  let nm=CHAMP_N.find(n=>!G.sires.some(s=>s.name===n))||'Champion Sire';const id='champ'+(G.sires.length+1);
  const s={share:1,id,name:nm,q:.9+rnd()*.06,stam:clamp(.3+rnd()*.5),es:clamp(.4+rnd()*.3),fee:330000,run:40,win:22,sw:9,owned:true,horse:{tof:.6,temper:.3,sound:.75,going:[.6,.7,.6,.5]}};
  G.sires.push(s);(G.studs=G.studs||[]).push(id);news(`${nm}, a multiple Group 1-winning champion, now stands at your stud. Service fee ${moneyK(s.fee)}.`);}
function estWeekly(){
  for(const [k,E] of Object.entries(ESTATES))if(hasEst(k)&&E.upkeep)book(`Upkeep: ${E.nm.toLowerCase()}`,-E.upkeep);
  if(hasEst('foundation')&&G.week%8===0)repAdj(1,'Charity foundation');
  if(hasEst('museum')&&G.week===1)repAdj(1,'Racing museum');}
const estInjStep=h=>h.trainer==='me'&&hasEst('hospital',h)&&chance(.4)?2:1;   // the hospital: some weeks count double
const estFly=()=>hasEst('jet')?0:1;
/* ---- more New Zealand Group 1s at Ellerslie (prize money approximate, like the rest of the game's placeholders) ---- */
for(const f of [{wk:21,rg:'NZ',tr:'Ellerslie',nm:'Zabeel Classic',d:2000,cur:'NZD',p:400000,dir:'clockwise'},{wk:22,rg:'NZ',tr:'Ellerslie',nm:'Railway Stakes (NZ)',d:1200,cur:'NZD',p:500000,dir:'clockwise'},
  {wk:31,rg:'NZ',tr:'Ellerslie',nm:'New Zealand Stakes',d:2000,cur:'NZD',p:400000,dir:'clockwise'},{wk:32,rg:'NZ',tr:'Ellerslie',nm:'Auckland Cup',d:3200,cur:'NZD',p:750000,dir:'clockwise',hcp:true}])
  if(!CONFIG.overseas.some(x=>x.nm===f.nm))CONFIG.overseas.push(f);
WISH.nz.fit=h=>h.rt>=85;WISH.nz.wks=h=>wksTo(h.age===2?[26]:h.age===3?[21,22,31,32]:[21,22,31,32],4);
/* ---- the big owners' horses in rival stables: their colours turn up in the big fields ---- */
const RIVAL_OWNERS=['MyRacehorse','Bob Peters','Ingham family','Tony Ottobre','Ozzie Kheir','Messara family','Australian Bloodstock','Gerry Harvey','Star Thoroughbred Syndications','R and C Leigh Racing','Te Akau Racing'];
function famousRivals(){
  G.famous=G.famous||{};if(G.famous.rv===G.season||!G.elite)return false;G.famous.rv=G.season;
  const have={};for(const h of G.elite)if(FAMOUS[h.owner])have[h.owner]=(have[h.owner]||0)+1;
  const pool=G.elite.filter(h=>!FAMOUS[h.owner]&&STATES.includes(h.loc));
  for(const name of RIVAL_OWNERS){let need=(name==='Ingham family'||name==='Gerry Harvey'||name==='Te Akau Racing'?2:1)-(have[name]||0);
    while(need-->0&&pool.length){const h=pool.splice(Math.floor(rnd()*pool.length),1)[0];h.owner=name;h.silks=famousSilks(name);
      if(FAMOUS[name].jenni&&!/\bJenni/.test(h.name))h.name=jenniName();}}
  return true;}
/* ---- the owners' record: what you've won for each big owner ---- */
function famousRecord(h,r,k){const st=(G.famous=G.famous||{})[h.owner]=(G.famous[h.owner]||{}),R=st.rec=st.rec||{s:0,w:0,prize:0,g1:[]};
  R.s++;if(k===0){R.w++;if(r.cls==='G1'&&R.g1.length<20)R.g1.push(`${r.nm} (${h.name}, ${G.season})`);}R.prize+=k<CONFIG.prizeSplit.length?Math.round(r.prize*CONFIG.prizeSplit[k]):0;}
/* ---- falling out: a big owner who takes their horses away stays away for two seasons ---- */
function famousFallout(name){if(!FAMOUS[name])return;const st=(G.famous=G.famous||{})[name]=(G.famous[name]||{});st.out=G.season+2;
  news(`${name} won't be sending you horses for the next two seasons.`);}
const famousOut=name=>((G.famous||{})[name]||{}).out>G.season;
/* ---- the breeding barn: the big breeders send mares to your stallions, and offer homebred yearlings before the sales ---- */
const BARN=['Ingham family','Messara family','Gerry Harvey','Bob Peters','Te Akau Racing'];
function famousBarn(){
  if(G.week!==COVER.from)return;
  for(const id of G.studs||[]){const s=G.sires.find(x=>x.id===id);if(!s||s.q<.55||!chance(.5))continue;
    const name=pick(BARN.filter(n=>!famousOut(n))),n=ri(2,5),fee=Math.round(s.fee*n*.55*(s.share??1)*econPrize());if(!name)continue;
    book(`Stud fees: ${n} mares from ${name} to ${s.name}`,fee);news(`${name} sends ${n} mares to ${s.name} (${moneyK(fee)} in fees for you).`);}}
function famousYearling(){
  if(!G.sale||G.sale.type!=='yearling'||G.hk||G.brd||G.ownerOffers==='off')return;G.famous=G.famous||{};if(G.famous.yr===G.season||!hasRoom())return;
  const ok=BARN.filter(n=>FAMOUS[n]&&!famousOut(n)&&level()>=FAMOUS[n].lvl&&G.rep>=FAMOUS[n].rep&&(!FAMOUS[n].unlock||((G.famous[n]||{}).met)));if(!ok.length||!chance(.5))return;
  const name=pick(ok),h=genHorse({age:1,talent:offerTalent('new')+FAMOUS[name].talent+4,status:'breaking',loc:G.home,cond:20});
  G.famous.yr=G.season;news(`${name} offers you one of their homebred yearlings to train, before the sales.`);offerHorse(name,h,'new');}
/* ---- legacy goals: the long chases for late careers ---- */
const AUS_G1=()=>[...new Set(CONFIG.features.filter(f=>f.c==='G1'&&STATES.includes(f.st)).map(f=>f.nm))];
const g1Left=()=>{const w=new Set(G.honours.map(x=>x.nm));return AUS_G1().filter(n=>!w.has(n));};
const sameHorse=(names)=>{const by={};for(const x of G.honours)if(names.includes(x.nm))(by[x.s+'|'+x.h]=by[x.s+'|'+x.h]||new Set()).add(x.nm);return Object.values(by).some(S=>S.size===names.length);};
const TRIPLE=['Randwick Guineas','Rosehill Guineas','AJC Australian Derby'],TREBLE=['Caulfield Cup','W.S. Cox Plate','Melbourne Cup'];
const trainedFor=()=>Object.keys(FAMOUS).filter(famTrained).length;   // only owners whose horses you've had in the yard (an offer alone doesn't count)
GOALS.push(
  {id:'lg_triple',nm:'Legacy: the Sydney Triple Crown (one horse wins the Randwick Guineas, Rosehill Guineas and Australian Derby in a season)',xp:3000,cash:1e6,legacy:true,ok:()=>sameHorse(TRIPLE)},
  {id:'lg_treble',nm:'Legacy: the spring treble (one horse wins the Caulfield Cup, Cox Plate and Melbourne Cup in a season)',xp:4000,cash:2e6,legacy:true,ok:()=>sameHorse(TREBLE)},
  {id:'lg_prem',nm:'Legacy: win the premiership in all six states',xp:4000,cash:2e6,legacy:true,ok:()=>STATES.every(s=>((G.flags||{}).premSt||{})[s]),prog:()=>`${STATES.filter(s=>((G.flags||{}).premSt||{})[s]).length} of 6`},
  {id:'lg_owners',nm:'Legacy: train for every well-known owner',xp:2500,cash:1e6,legacy:true,ok:()=>trainedFor()>=Object.keys(FAMOUS).length,prog:()=>`${trainedFor()} of ${Object.keys(FAMOUS).length}`},
  {id:'lg_allg1',nm:'Legacy: win every Australian Group 1',xp:10000,cash:5e6,legacy:true,ok:()=>g1Left().length===0,prog:()=>`${AUS_G1().length-g1Left().length} of ${AUS_G1().length}`});
function legacySeasonEnd(tables,s){G.flags=G.flags||{};for(const st of STATES){const t=tables[st];if(t&&t[0]&&t[0].key==='me'&&t[0].w>0)(G.flags.premSt=G.flags.premSt||{})[st]=s;}}
/* ---- Owner of the Year: the owner whose horses had your best season ---- */
function ownerOfYear(runs){const by={};for(const {h,x} of runs){if(!h.owner||(h.share??1)>=1)continue;const o=by[h.owner]||(by[h.owner]={name:h.owner,prize:0,w:0});o.prize+=x.prize||0;if(x.pos===1)o.w++;}
  const top=Object.values(by).sort((a,b)=>b.prize-a.prize)[0];if(!top||!top.prize)return null;
  mood(top.name,10,'raw');news(`Owner of the Year: ${top.name}, with ${top.w} win${top.w===1?'':'s'} and ${moneyK(top.prize)} for your stable.`);return top;}
function weekly24(){estWeekly();if(G.week===1)famousRivals();famousBarn();famousYearling();}
function famous24Load(){return famousRivals();}
