/* ================= CAREER 16: where you train (metro, provincial or country), NSW restricted races,
   reputation and levels, a Hong Kong licence, and private contracts with elite breeding operations ================= */

/* ---- new race classes ---- */
Object.assign(CONFIG.classes,{
  HWY:{name:'Highway',par:66,band:70},          // NSW country-trained horses, Saturday metro meetings
  MWY:{name:'Midway',par:71,band:74},           // NSW provincial-trained horses, Saturday metro meetings
  RST:{name:'Restricted',par:80,minRt:58},      // The Kosciuszko and the Four Pillars
  HK5:{name:'Class 5',par:59,band:62,lo:0,hk:true},
  HK4:{name:'Class 4',par:66,band:70,lo:56,hk:true},
  HK3:{name:'Class 3',par:73,band:80,lo:64,hk:true},
  HK2:{name:'Class 2',par:81,band:90,lo:74,hk:true},
  HK1:{name:'Class 1',par:89,band:130,lo:84,hk:true},
  HKC:{name:'4YO Classic',par:95,minRt:78}
});
// the Kosciuszko (Everest day, Randwick) and the Four Pillars (Golden Eagle day, Randwick)
CONFIG.features.push(
  {wk:12,st:'NSW',tr:'Royal Randwick',nm:'The Kosciuszko',d:1200,c:'RST',p:2000000,pa:-1,hcp:true,field:14,rest:'country',slot:60000},   // a slot race, but only NSW country-trained horses can fill the slots
  {wk:14,st:'NSW',tr:'Royal Randwick',nm:'Four Pillars',d:1500,c:'RST',p:500000,pa:-7,hcp:true,field:20,rest:'provincial'});
// restricted finals in the other states, put on the big days they're run on
CONFIG.features.push(
  {wk:15,dow:4,st:'VIC',tr:'Flemington',nm:'Country Series Final',d:1400,c:'RST',p:200000,pa:-8,hcp:true,field:16,rest:'nonmetro',restSt:'VIC'},
  {wk:47,st:'QLD',tr:'Eagle Farm',nm:'Battle of the Bush Final',d:1200,c:'RST',p:200000,pa:-10,hcp:true,field:20,rest:'country',restSt:'QLD'},
  {wk:47,st:'QLD',tr:'Eagle Farm',nm:'Battle of the Bush 1500 Final',d:1500,c:'RST',p:100000,pa:-12,hcp:true,field:16,rest:'country',restSt:'QLD',from:2027},
  {wk:18,st:'WA',tr:'Ascot',nm:'Regional Championship Final',d:1200,c:'RST',p:100000,pa:-14,hcp:true,field:16,rest:'country',restSt:'WA'},
  {wk:44,st:'WA',tr:'Belmont Park',nm:'Provincial Championship Final',d:1400,c:'RST',p:100000,pa:-10,hcp:true,field:16,rest:'provincial',restSt:'WA'},
  {wk:17,st:'SA',tr:'Morphettville',nm:'Country Sprint Final',d:1200,c:'RST',p:65000,pa:-16,hcp:true,field:14,rest:'country',restSt:'SA'},
  {wk:17,st:'SA',tr:'Morphettville',nm:'Country Mile Final',d:1600,c:'RST',p:65000,pa:-16,hcp:true,field:14,rest:'country',restSt:'SA'});
// Hong Kong: this season's values, and Champions Day for anyone who travels
for(const o of CONFIG.overseas){if(o.nm==='Hong Kong Sprint')o.p=28000000;if(o.nm==='Hong Kong Vase')o.p=26000000;}
CONFIG.overseas.push(
  {wk:39,rg:'HK',tr:'Sha Tin',nm:'Queen Elizabeth II Cup',d:2000,cur:'HKD',p:30000000,dir:'clockwise',dow:0},
  {wk:39,rg:'HK',tr:'Sha Tin',nm:'Champions Mile',d:1600,cur:'HKD',p:24000000,dir:'clockwise',dow:0},
  {wk:39,rg:'HK',tr:'Sha Tin',nm:'Chairman’s Sprint Prize',d:1200,cur:'HKD',p:20000000,dir:'clockwise',dow:0});
CONFIG.trackDir['Happy Valley']='clockwise';CONFIG.trackDir['Sha Tin']='clockwise';
// Hong Kong's own racing, for stables based there: class prize money (HK$) and the local big races
CONFIG.hkPrize={HK5:875000,HK4:1170000,HK3:1860000,HK2:2840000,HK1:3720000};
CONFIG.hkFeatures=[
  {wk:23,dow:3,tr:'Happy Valley',nm:'Chinese Club Challenge Cup',d:1400,c:'G3',p:4200000,hcp:true},
  {wk:23,dow:0,tr:'Sha Tin',nm:'Bauhinia Sprint Trophy',d:1000,c:'G3',p:4200000,hcp:true},
  {wk:25,dow:0,tr:'Sha Tin',nm:'Centenary Sprint Cup',d:1200,c:'G1',p:13000000},
  {wk:26,dow:0,tr:'Sha Tin',nm:'Stewards’ Cup',d:1600,c:'G1',p:13000000},
  {wk:27,dow:3,tr:'Happy Valley',nm:'January Cup',d:1800,c:'G3',p:4200000,hcp:true},
  {wk:27,dow:0,tr:'Sha Tin',nm:'Hong Kong Classic Mile',d:1600,c:'HKC',p:13000000,age:4},
  {wk:28,dow:0,tr:'Sha Tin',nm:'Centenary Vase',d:1800,c:'G3',p:4200000,hcp:true},
  {wk:30,dow:0,tr:'Sha Tin',nm:'Queen’s Silver Jubilee Cup',d:1400,c:'G1',p:13000000},
  {wk:31,dow:0,tr:'Sha Tin',nm:'Hong Kong Gold Cup',d:2000,c:'G1',p:13000000},
  {wk:31,dow:0,tr:'Sha Tin',nm:'Hong Kong Classic Cup',d:1800,c:'HKC',p:13000000,age:4},
  {wk:33,dow:3,tr:'Happy Valley',nm:'Happy Valley Vase',d:1800,c:'HK1',p:3720000,hcp:true},
  {wk:33,dow:0,tr:'Sha Tin',nm:'Hong Kong Derby',d:2000,c:'HKC',p:26000000,age:4},
  {wk:41,dow:0,tr:'Sha Tin',nm:'Sha Tin Vase',d:1200,c:'G3',p:4200000,hcp:true},
  {wk:43,dow:0,tr:'Sha Tin',nm:'Champions & Chater Cup',d:2400,c:'G1',p:13000000}];
const HK_FIRST=6,HK_LAST=50,HK_GRIFFIN=60,hId16=id=>G.horses.find(h=>h.id===id);

/* ---- where you train: a metro, provincial or country track ---- */
const BASE_T={
  metro:{nm:'Metro',money:1,rep:6,cost:1,line:'Full prize money and the best owners, but the dearest to run and the toughest rivals.'},
  provincial:{nm:'Provincial',money:.6,rep:4,cost:.85,line:'Cheaper to run. NSW provincial stables can run in Midways and the $500k Four Pillars.'},
  country:{nm:'Country',money:.4,rep:2,cost:.72,line:'Cheapest to run. NSW country stables can run in Highways and the $2m Kosciuszko.'}};
const BASE_MOVE={metro:400000,provincial:150000,country:60000};
function baseOf(){if(!G.base||!CONFIG.states[G.base.st]){const st=CONFIG.states[G.home]?G.home:'NSW';G.base={st,tier:'metro',tr:CONFIG.states[st].tracks.metro[0]};}return G.base;}
function baseLabel(){if(G.hk)return 'Sha Tin, Hong Kong';const b=baseOf();return `${b.tr} · ${BASE_T[b.tier].nm.toLowerCase()}, ${b.st}`;}
const locMult=h=>regionOf(h.loc)==='HK'&&G.hk?1.6:(h.loc===G.home?BASE_T[baseOf().tier].cost:1);
const REST_NM={country:'country',provincial:'provincial',nonmetro:'country and provincial'};
function restWhy(r){
  if(!r.rest)return null;if(G.hk)return 'Not open to Hong Kong stables';
  const b=baseOf(),st=r.restSt||'NSW',ok=r.rest==='nonmetro'?b.tier!=='metro':b.tier===r.rest;
  if(b.st!==st||!ok)return `${st} ${REST_NM[r.rest]||r.rest}-trained horses only (you train at ${b.tr})`;return null;}
// which restricted races a base can run in
function restFor(st,tier){ // the weekly races first, then each series once (its heats aren't listed one by one), then single races
  const feats=CONFIG.features.filter(f=>f.rest&&(f.restSt||'NSW')===st&&(f.rest===tier||(f.rest==='nonmetro'&&tier!=='metro'))&&(!f.from||G&&G.season>=f.from||!G));
  const city=CONFIG.states[st].city,wk=tier==='country'?[st==='NSW'?'Highways (most Saturdays in Sydney)':`Country Showcase races (most Saturdays in ${city})`]:tier==='provincial'?[st==='NSW'?'Midways (every second Saturday in Sydney)':`Provincial Showcase races (every second Saturday in ${city})`]:[];
  const out=[];for(const f of feats){const sr=seriesOf({nm:f.nm});if(sr&&!sr.final)continue;
    out.push(sr?`the ${sr.S.nm} (heats, then a ${moneyK(f.p)} final at ${f.tr})`:`the ${f.nm.replace(/^The /,'')} (${moneyK(f.p)}, ${f.tr})`);}
  return [...wk,...out];}
function moveBase(tier,tr){
  const b=baseOf(),S=CONFIG.states[b.st];if(G.hk)return 'You train in Hong Kong';
  if(!S.tracks[tier]||!S.tracks[tier].includes(tr))return 'No such track';if(b.tier===tier&&b.tr===tr)return 'You are already there';
  if(tier==='metro'&&G.rep<20)return 'Metro clubs want a reputation of 20+ before they give you boxes';
  const fee=BASE_MOVE[tier];if(G.money<fee)return `Moving costs ${moneyK(fee)}`;
  book(`Moved the stable to ${tr}`,-fee);const was=b.tr;G.base={st:b.st,tier,tr};
  {const rl=restFor(b.st,tier);news(`${G.stable} moves from ${was} to ${tr} (${BASE_T[tier].nm.toLowerCase()}).${rl.length?` Its horses can now run in ${rl.join(', ')}.`:''}`);}
  return null;}
// Highways and Midways: on the Sydney Saturday metro card most weeks
const HWY_P={9:160000,30:160000,36:160000},MWY_P={10:125000,31:125000};
function restCard(season,wk,races,metroM){
  const m=metroM['NSW:metro:6'];if(!m)return;const prev=rndSrc;rndSrc=mulberry(hash(G.seed+':rst:'+season+':'+wk));
  try{const S=CONFIG.states.NSW,{M,tr,gg}=m;let i=0;
    const add=(cls,d,p,rest)=>{const C=CONFIG.classes[cls];races.push({id:`${season}-${wk}-x${i++}`,season,wk,dow:M.dow,st:'NSW',tier:'metro',tr,mid:false,nm:`${C.name} ${d}m`,cls,d,...gg,dir:trackDir('NSW',tr),
      prize:Math.round(p*DF().prize/500)*500,par:racePar(bmCap(cls,C.par+CONFIG.tierPar.metro+S.strength),{},wk),age:null,field:ri(12,16),hcp:true,rest,restSt:'NSW',order:M.dow*1000+300+40+i});};
    if(wk<=46&&wk!==12)add('HWY',pick([1000,1100,1200,1200,1300,1400,1600]),HWY_P[wk]||100000,'country');
    if(wk<=46&&wk%2===0&&wk!==14)add('MWY',pick([1100,1200,1400,1500,1600]),MWY_P[wk]||100000,'provincial');
  }finally{rndSrc=prev;}}

/* ---- reputation: earned by results, fades slowly towards what your record has earned ---- */
const REP_T=[[0,'Unknown'],[15,'Local name'],[30,'Respected'],[45,'Leading'],[60,'Top flight'],[75,'Elite'],[90,'Legend']];
const repTier=r=>{let t=REP_T[0];for(const x of REP_T)if((r??G.rep)>=x[0])t=x;return t[1];};
const repNext=()=>REP_T.find(x=>x[0]>G.rep);
function repFloor(){const c=G.careerStats||{};return Math.round(Math.min(72,(c.g1||0)*2.2+(c.w||0)/30+level()*.5));}
function repAdj(d,why,raw){
  if(!d||!G)return 0;const was=G.rep||0;
  if(d>0&&!raw)d*=Math.pow(Math.max(.03,1-was/112),1.15);   // harder to climb the higher you are
  G.rep=clamp(was+d,0,100);const real=G.rep-was;if(Math.abs(real)<1e-4)return 0;
  const L=G.repLog=G.repLog||[],k=nowAbs(),e=L.find(x=>x.why===why&&(x.t===k||(why==='Out of the headlines'&&k-x.t<13)));
  if(e)e.d+=real;else{L.unshift({t:k,s:G.season,w:G.week,why,d:real});if(L.length>40)L.length=40;}
  return real;}
function repWeekly(){
  const f=repFloor();if(G.rep>f)repAdj(-(G.rep-f)*.0025,'Out of the headlines');
  if(!G.flags.rep2){G.flags.rep2=1;news(`Reputation now runs in tiers, from Unknown to Legend. Wins lift it (by less the higher you are) and it fades slowly if the results stop. You're ${repTier()} (${Math.round(G.rep)}).`);}
}

/* ---- levels: titles, more perks, and skills that go to 10 ---- */
const LV_T=[[1,'Hobby trainer'],[5,'Permit trainer'],[10,'Licensed trainer'],[15,'Stakes trainer'],[20,'Group trainer'],[25,'Premier trainer'],[30,'Champion trainer'],[40,'Master trainer'],[50,'Hall of Famer']];
const lvTitle=L=>{let t=LV_T[0];for(const x of LV_T)if((L??level())>=x[0])t=x;return t[1];};
PERKS.push({lv:18,k:'boxes2',txt:'Six extra stable boxes'},{lv:22,k:'hk',txt:'Hong Kong licence offers (with an Elite reputation, 75+)'},
  {lv:30,k:'stud',txt:'Private trainer offers from elite breeding operations (with 80+ reputation)'},{lv:35,k:'boxes3',txt:'Ten more stable boxes'});
PERKS.sort((a,b)=>a.lv-b.lv);

/* ---- Hong Kong ---- */
const HK_SUR=['Chan','Wong','Lee','Lau','Cheung','Ho','Ng','Leung','Tang','Yip','Kwok','Lam','Chow','Fung','Tsang','Yeung','Poon','Mak','Szeto','Lui'];
const HK_GIV=['Ka','Wai','Chi','Man','Kin','Yiu','Siu','Hon','Tak','Ming','Kwan','Fai','Lok','Hei','Chun','Pak','Sze','Wing','Kit','Yan'];
function hkOwnerName(){const r=rnd();if(r<.18)return `The ${pick(['Golden','Lucky','Happy','Jade','Dragon','Rising','Victory','Fortune'])} ${pick(['Syndicate','Partnership','Friends','Racing Club'])}`;
  const a=pick(HK_GIV),b=pick(HK_GIV.filter(x=>x!==a)).toLowerCase();return `${r<.6?'Mr':r<.85?'Mrs':'Dr'} ${pick(HK_SUR)} ${a}-${b}`;}
function hkSilks(name){const M=G.hkSilk=G.hkSilk||{};if(!M[name])M[name]=randSilks();return M[name];}
function hkSetup(){
  const have=G.rivals.filter(x=>x.st==='OS:HK').length;for(let i=have;i<22;i++)G.rivals.push({id:'rHKx'+i,name:personName(),st:'OS:HK',str:clamp(.28+rnd()*.62),silks:randSilks()});
  const J=G.jockeys['OS:HK']=G.jockeys['OS:HK']||[];for(let i=J.length;i<20;i++)J.push({id:'jHKx'+i,name:personName(),skill:+clamp(.9-i*.02-rnd()*.05,.5,.95).toFixed(2),st:'OS:HK'});real17();}
function hkWhy(h,r){
  if(!G.hk)return 'Hong Kong-trained horses only';if(regionOf(h.loc)!=='HK')return 'Not in Hong Kong';
  if(h.age<3)return 'Too young';if(r.age&&h.age!==r.age)return `${r.age}YOs only`;
  const C=CONFIG.classes[r.cls],rt=h.rt||HK_GRIFFIN;
  if(C.hk){if(rt>C.band)return `Rated ${rt}: too high for ${C.name}`;if(rt<C.lo-4)return `Rated ${rt}: not up to ${C.name} yet`;}
  else if(C.minRt&&rt<C.minRt)return `Needs a rating of ${C.minRt}+ (has ${rt})`;
  return null;}
function hkCard(season,wk,races){
  if(!G.hk||wk<HK_FIRST||wk>HK_LAST)return;const prev=rndSrc;rndSrc=mulberry(hash(G.seed+':hk:'+season+':'+wk));let n=0;
  try{
    const meet=(tr,dow,list,dists,fld)=>{const gg=genGoing(wk),fx=CONFIG.hkFeatures.filter(f=>f.wk===wk&&f.tr===tr),night=tr==='Happy Valley';
      list.forEach((cls,k)=>{const C=CONFIG.classes[cls],d=wpick(dists),p=CONFIG.hkPrize[cls];
        races.push({id:`${season}-${wk}-hk${n++}`,season,wk,dow,st:'OS:HK',tier:'metro',tr,nm:`${C.name} ${d}m`,cls,d,...gg,dir:'clockwise',prize:Math.round(p*CONFIG.currencies.HKD),local:{cur:'HKD',p},
          par:racePar(C.par+2,{},wk),age:null,field:fld,hcp:true,overseas:true,hkDom:true,night,order:8000+dow*100+k});});
      fx.forEach((f,k)=>{const C=CONFIG.classes[f.c];races.push({id:`${season}-${wk}-hkf${n++}`,season,wk,dow,st:'OS:HK',tier:'metro',tr,nm:f.nm,cls:f.c,d:f.d,...gg,dir:'clockwise',prize:Math.round(f.p*CONFIG.currencies.HKD),local:{cur:'HKD',p:f.p},
          par:racePar(C.par+(f.c==='G1'?0:1),f,wk),age:f.age||null,field:fld,hcp:!!f.hcp,wfa:!f.hcp,overseas:true,hkDom:true,feature:true,night,order:8000+dow*100+50+k});});};
    meet('Happy Valley',3,['HK5','HK5','HK4','HK4','HK4','HK3','HK3','HK2',chance(.5)?'HK1':'HK3'],[[1000,2],[1200,4],[1650,3],[1800,2],[2200,.6]],12);
    meet('Sha Tin',0,['HK5','HK5','HK4','HK4','HK4','HK3','HK3','HK3','HK2','HK2','HK1'],[[1000,1.5],[1200,4],[1400,3],[1600,2.5],[1650,1],[1800,2],[2000,1.2],[2400,.3]],14);
  }finally{rndSrc=prev;}}
function hkCanApply(){return !G.hk&&!G.brd&&hasPerk('hk')&&G.rep>=75;}
function hkOfferMake(){G.hkOffer={until:nowAbs()+6,boxes:Math.max(boxes(),ri(40,48)),fee:ri(16,24)*10000};
  news(`The Hong Kong Jockey Club offers ${G.trainer} a licence to train at Sha Tin. ${G.hkOffer.boxes} boxes, a ${moneyK(G.hkOffer.fee)} relocation allowance, and owners lining up. Decide on the Career page.`);
  (G.toasts||(G.toasts=[])).push('Hong Kong licence offer! See More, then Career.');}
function hkOfferCheck(){
  if(G.hkOffer&&G.hkOffer.until<nowAbs()){G.hkOffer=null;news('The Hong Kong licence offer lapsed.');}
  if(G.hkOffer||!hkCanApply()||(G.hkNo||0)>nowAbs())return;
  if((G.week>=40||G.week<=4)&&chance(.25))hkOfferMake();}
function hkAccept(keep){
  const o=G.hkOffer;if(!o||G.hk)return 'No offer to accept';keep=(keep||[]).slice(0,4);
  G.hk={since:nowAbs(),s:G.season,boxes:o.boxes};G.hkOffer=null;hkSetup();G.ownerReqs=[];G.offers=[];book('HKJC relocation allowance',o.fee);
  let sold=0,cash=0,left=0,farm=0,sent=0;
  for(const h of [...G.horses]){if(h.trainer!=='me'||h.status==='foal')continue;
    if(keep.includes(h.id)&&h.share>0&&h.age>=3){h.loc='OS:HK';h.trip=null;if(['quarantine','overseas'].includes(h.status))h.status='training';h.target=null;h.campaign=null;hbook(h,`${h.name}: export to Hong Kong`,-importCost('HK'));sent++;continue;}
    if(h.share<1&&h.owner){if(h.share>0){const v=Math.round(valueOf(h)*h.share*.9);hbook(h,`Sold your ${Math.round(h.share*100)}% of ${h.name}`,v);cash+=v;}farewell(h,'moved');G.horses=G.horses.filter(x=>x!==h);left++;continue;}
    if(h.age<=2&&(h.bred||h.share>=1)){h.farm={st:h.status};h.status='farm';h.target=null;h.campaign=null;farm++;continue;}
    const v=Math.round(valueOf(h)*(h.share||1)*.9);hbook(h,`Sold ${h.name} before leaving for Hong Kong`,v);cash+=v;sold++;farewell(h,'sold');G.horses=G.horses.filter(x=>x!==h);}
  G.noms=G.noms.filter(n=>{const h=hId16(n.hid);return h&&regionOf(h.loc)==='HK';});
  for(let i=0;i<12;i++)hkNewHorse();
  cardHK(true);
  news(`${G.stable} moves to Hong Kong. ${left?`${left} owners' horse${left>1?'s':''} went to other stables, `:''}${sold?`${sold} sold for ${moneyK(cash)}, `:''}${sent?`${sent} exported with you, `:''}${farm?`${farm} young horse${farm>1?'s':''} kept at the farm, `:''}and 12 horses arrive from Hong Kong owners.`);
  return null;}
function hkNewHorse(){
  const h=genHorse({age:ri(3,5),talent:offerTalent('new')+4,loc:'OS:HK',cond:55});
  if(chance(.35)){h.rt=0;h.rec={s:0,w:0,p:0,t:0};h.form='';h.griffin=true;}else offerForm(h);
  h.trainer='me';h.share=0;h.owner=hkOwnerName();h.silks=hkSilks(h.owner);h.status='training';h.temp=false;h.quirks=h.quirks||rollQuirks();
  for(const [k,v] of Object.entries({tal:.3,stam:.25,es:.25,sound:.2}))h.known[k]=Math.max(h.known[k]||0,v);
  G.horses.push(h);reserveName(h.name);mood(h.owner,0);return h;}
function hkWeekly(){
  if(!G.hk)return;
  if(G.week===HK_FIRST)news(`The Hong Kong season opens at Sha Tin. Wednesday nights at Happy Valley, weekends at Sha Tin.`);
  if(G.week===HK_LAST+1)news(`The Hong Kong season is over. Racing resumes in September (week ${HK_FIRST}).`);
  // owners keep a Hong Kong yard full: new imports through the season
  if(G.week>=2&&G.week<=44&&hasRoom()&&chance(.22)){const h=genHorse({age:ri(3,5),talent:offerTalent('new')+4,loc:'OS:HK',cond:50});if(chance(.35)){h.rt=0;h.rec={s:0,w:0,p:0,t:0};h.form='';}else offerForm(h);offerHorse(hkOwnerName(),h,'new');}
}
function hkLeave(){
  if(!G.hk)return 'You are not in Hong Kong';let left=0,back=0;
  for(const h of [...G.horses]){if(h.trainer!=='me')continue;
    if(regionOf(h.loc)==='HK'){if(h.share>0){h.loc=G.home;h.status='training';h.target=null;h.campaign=null;hbook(h,`${h.name}: flight home from Hong Kong`,-importCost('HK'));back++;}
      else{farewell(h,'moved');G.horses=G.horses.filter(x=>x!==h);left++;}}
    else if(h.status==='farm'){h.status=h.farm&&h.farm.st&&h.farm.st!=='farm'?h.farm.st:'training';delete h.farm;}}
  G.noms=G.noms.filter(n=>{const h=hId16(n.hid);return h&&!regionOf(h.loc);});
  G.hk=null;G.hkNo=nowAbs()+52;cardHK(false);
  news(`${G.stable} comes home from Hong Kong to ${baseOf().tr}. ${left} horse${left===1?'':'s'} stayed with Hong Kong trainers${back?`, ${back} of your own flew home`:''}.`);return null;}

/* ---- elite breeding operations: exclusive private-trainer contracts ---- */
const BREEDERS=[
  {k:'kingsmere',nm:'Kingsmere Bloodstock',where:'Hunter Valley, NSW',boss:'Celia Marchbank',silks:{c1:'#1b2a6b',c2:'#d4a72c',pat:'sash'},focus:'speed',
    blurb:'Sprinters and early two-year-olds. They live for the Golden Slipper and The Everest.',goal:'Win a Group 1 at 1400m or shorter'},
  {k:'ardenvale',nm:'Ardenvale Thoroughbreds',where:'Goulburn Valley, VIC',boss:'Tom Ardley',silks:{c1:'#14532d',c2:'#ffffff',pat:'hoops'},focus:'stay',
    blurb:'Stayers bred for the spring: the Caulfield Cup, the Cox Plate and the Melbourne Cup.',goal:'Win a Group 1 at 2000m or further'},
  {k:'halcyon',nm:'Halcyon Ridge Stud',where:'Darling Downs, QLD',boss:'Priya Halloran',silks:{c1:'#5b2a86',c2:'#f2d230',pat:'quarters'},focus:'mile',
    blurb:'Milers and middle-distance horses, with a habit of taking the best ones overseas.',goal:'Win two Group races at 1500–1800m'}];
const brdOf=k=>BREEDERS.find(s=>s.k===k);
function brdCanOffer(){return !G.brd&&!G.hk&&hasPerk('stud')&&G.rep>=80;}
function brdOfferCheck(){
  if(G.brdOffer&&G.brdOffer.until<nowAbs()){news(`${brdOf(G.brdOffer.k).nm}'s offer lapsed.`);G.brdOffer=null;}
  if(G.brdOffer||!brdCanOffer()||(G.brdNo||0)>nowAbs()||!chance(.1))return;
  const no=G.brdDeclined||{},opts=BREEDERS.filter(s=>(no[s.k]||0)<=nowAbs());if(!opts.length)return;
  const s=pick(opts),ret=Math.round((1.2+G.rep/100*.8+level()/100)*1e6/50000)*50000;
  G.brdOffer={k:s.k,until:nowAbs()+5,ret,bonus:250000,yrs:3};
  news(`${s.nm} (${s.where}) wants ${G.trainer} as its private trainer: ${moneyK(ret)} a season, their horses only. Decide on the Career page.`);
  (G.toasts||(G.toasts=[])).push(`${s.nm} wants you as its private trainer! See More, then Career.`);}
function brdTalent(){return clamp(offerTalent('new')+8+rnd()*8,70,128);}
function brdHorse(S,age){
  const top=[...G.sires].sort((a,b)=>b.q-a.q).slice(0,12),fit=top.filter(s=>S.focus==='speed'?s.stam<.45:S.focus==='stay'?s.stam>=.6:s.stam>=.35&&s.stam<.7),sire=pick(fit.length?fit:top);
  const h=genHorse({age,talent:brdTalent(),loc:G.home,cond:age===2?35:50,sire,q:.75});
  if(S.focus==='stay'){h.stam=clamp(h.stam+.12);h.bestDist=Math.round((1000+h.stam*2000)/100)*100;}if(S.focus==='speed'){h.stam=clamp(h.stam-.1);h.bestDist=Math.round((1000+h.stam*2000)/100)*100;}
  if(age>=3&&chance(.6))offerForm(h);else{h.rt=0;h.rec={s:0,w:0,p:0,t:0};h.form='';}
  h.trainer='me';h.share=0;h.owner=S.nm;h.silks=brdSilks(S);h.temp=false;h.quirks=h.quirks||rollQuirks();h.brd=S.k;
  if(age===2&&!h.rec.s)h.status='breaking';else h.status='training';
  for(const [k,v] of Object.entries({tal:.3,stam:.3,es:.25,sound:.25}))h.known[k]=Math.max(h.known[k]||0,v);
  G.horses.push(h);reserveName(h.name);return h;}
function brdMakeRoom(S){ // a delivery always comes in: the operation moves its weakest horse out to make room
  while(!hasRoom()){const out=G.horses.filter(h=>h.trainer==='me'&&h.owner===S.nm&&!G.noms.some(n=>n.hid===h.id)).sort((a,b)=>(abilityOf(a)-abilityOf(b)))[0];if(!out)break;
    news(`${S.nm} moves ${out.name} out of the stable to make room.`);farewell(out,'moved');G.horses=G.horses.filter(x=>x!==out);}}
function brdSend(n,why){const S=brdOf(G.brd.k),got=[];for(let i=0;i<n;i++){brdMakeRoom(S);const age=why==='draft'?2:pick([2,3,3,4]);got.push(brdHorse(S,age));}
  news(`${S.nm} sends ${got.map(h=>`${h.name} (${h.age}yo by ${sireOf(h).name})`).join(', ')}${why==='draft'?': the new crop of two-year-olds goes into work':''}. They're in the stable now.`);return got;}
function brdBuyOut(h,S){const v=Math.round(valueOf(h)*(h.share||1));if(v)hbook(h,`${S.nm} buys ${h.name}`,v);h.share=0;h.owner=S.nm;h.silks=brdSilks(S);h.brd=S.k;return v;}
function brdAccept(){
  const o=G.brdOffer;if(!o||G.brd)return 'No offer to accept';const S=brdOf(o.k);
  G.brd={k:o.k,since:nowAbs(),s:G.season,ends:G.season+o.yrs,ret:o.ret,bonus:o.bonus,met:0,g1:0};G.brdOffer=null;
  let left=0,bought=0,cash=0;
  for(const h of [...G.horses]){if(h.trainer!=='me'||h.status==='foal')continue;
    if(h.share<1&&h.owner&&h.owner!==S.nm){if(h.share>0){const v=Math.round(valueOf(h)*h.share*.9);hbook(h,`Sold your ${Math.round(h.share*100)}% of ${h.name}`,v);cash+=v;}farewell(h,'moved');G.horses=G.horses.filter(x=>x!==h);left++;continue;}
    cash+=brdBuyOut(h,S);bought++;}
  G.noms=G.noms.filter(n=>hId16(n.hid));G.ownerReqs=[];G.offers=[];
  news(`${G.stable} signs with ${S.nm}. ${left?`${left} owners' horse${left>1?'s':''} went to other stables. `:''}${bought?`${S.nm} bought your ${bought} racehorse${bought>1?'s':''} for ${moneyK(cash)}; they stay with you in ${S.nm} colours. `:''}`);
  brdSend(6,'start');return null;}
function brdWeekly(){
  if(!G.brd)return;const S=brdOf(G.brd.k);
  book(`Retainer: ${S.nm}`,Math.round(G.brd.ret/52));
  for(const h of G.horses)if(h.trainer==='me'&&h.share>0&&h.status!=='foal'&&h.age>=1){const v=brdBuyOut(h,S);news(`${S.nm} buys ${h.name} from you for ${moneyK(v)} under the contract.`);}
  if(G.week===2)brdSend(ri(4,6),'draft');else if(G.week%6===3&&chance(.7))brdSend(1,'mid');
}
function brdGoalMet(r){const S=brdOf(G.brd.k);if(S.focus==='speed')return r.cls==='G1'&&r.d<=1400;if(S.focus==='stay')return r.cls==='G1'&&r.d>=2000;return ['G1','G2','G3'].includes(r.cls)&&r.d>=1500&&r.d<=1800;}
function brdWin(r,h){
  if(!G.brd||h.owner!==brdOf(G.brd.k).nm)return;
  if(r.cls==='G1'){G.brd.g1++;book(`${brdOf(G.brd.k).nm}: Group 1 bonus (${r.nm})`,G.brd.bonus);}
  if(brdGoalMet(r))G.brd.met++;}
function brdSeasonEnd(){
  if(!G.brd)return;const S=brdOf(G.brd.k),ok=S.focus==='mile'?G.brd.met>=2:G.brd.met>=1;
  if(G.season+1>=G.brd.ends){if(ok||G.brd.g1>=2){G.brd.ends+=3;G.brd.ret=Math.round(G.brd.ret*1.15/50000)*50000;news(`${S.nm} renews your contract for three more seasons at ${moneyK(G.brd.ret)} a season.`);}
    else{news(`${S.nm} doesn't renew your contract. Its horses leave the stable.`);brdEnd(true);return;}}
  else news(`${S.nm}'s season review: ${ok?'target met':'target missed'} (${S.goal.toLowerCase()}). ${G.brd.g1} Group 1 win${G.brd.g1===1?'':'s'} for them so far.`);
  G.brd.met=0;}
function brdEnd(quiet){
  if(!G.brd)return 'No contract';const S=brdOf(G.brd.k);let n=0;
  for(const h of [...G.horses])if(h.trainer==='me'&&h.owner===S.nm){farewell(h,'moved');G.horses=G.horses.filter(x=>x!==h);n++;}
  G.noms=G.noms.filter(x=>hId16(x.hid));if(!quiet){repAdj(-4,'Walked out on a contract',true);news(`${G.stable} hands back the ${S.nm} contract. ${n} horses go back to them.`);}
  (G.brdDeclined=G.brdDeclined||{})[S.k]=nowAbs()+104;G.brd=null;G.brdNo=nowAbs()+26;return null;}

/* ---- barrier draws for the big trophy races: the draw is random, and you can watch the names and gates come out ---- */
const drawMine=r=>G.noms.filter(n=>n.rid===r.id);
function drawDue(r){if(!r||typeof isMajorTrophy==='undefined'||!isMajorTrophy(r)||(G.done&&G.done[r.id]))return false;const m=drawMine(r);if(!m.length)return false;
  const st=G.ff&&G.ff[r.id],sig=m.map(x=>x.hid).sort().join(',');return !(st&&st.sig===sig&&st.drawn);}
function drawHorse(x){return x.h||G.horses.find(h=>h.id===x.id)||(G.elite||[]).find(h=>h.id===x.id)||null;}
function drawBegin(r){ // the gates are already decided at random; watching reveals them one name at a time
  fieldFor(r,drawMine(r));const st=G.ff&&G.ff[r.id];if(!st)return null;
  const order=st.hs.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
  G.drawing={rid:r.id,order,pos:0,log:[]};return G.drawing;}
function drawStep(){
  const D=G.drawing;if(!D)return 'none';const st=G.ff&&G.ff[D.rid];if(!st){G.drawing=null;return 'none';}
  if(D.pos>=D.order.length)return 'done';const k=D.order[D.pos],x=st.hs[k];D.log.push({k,g:x.b,mine:x.t==='m'});D.pos++;
  return D.pos>=D.order.length?'done':x.t==='m'?'mine':'next';}
function drawFinish(){
  const D=G.drawing;if(!D)return null;const st=G.ff[D.rid],r=G.card.find(x=>x.id===D.rid);st.drawn=true;G.drawing=null;
  const mine=st.hs.filter(x=>x.t==='m').map(x=>`${(G.horses.find(h=>h.id===x.id)||{}).name} drew barrier ${x.b}`);
  if(r)news(`Barrier draw for ${theR(r.nm)}: ${mine.join(', ')}.`);return r;}

/* ---- closing a satellite stable: rent stops; horses there go home or stay on temporary stabling ---- */
function closeSat(st,sendHome){
  if(!G.sats.includes(st))return 'No satellite there';const here=G.horses.filter(h=>h.trainer==='me'&&h.loc===st&&h.status!=='foal');let moved=0,cost=0;
  if(sendHome)for(const h of here){if(h.trip)continue;const t=tripInfo(h.loc,G.home);hbook(h,`${h.name}: travel ${h.loc} → ${G.home}`,-t.cost);cost+=t.cost;h.fatigue=clamp(h.fatigue+travelFatigue(h,t.days));G.noms=G.noms.filter(n=>n.hid!==h.id||G.done[n.rid]);h.loc=G.home;moved++;}
  G.sats=G.sats.filter(x=>x!==st);
  news(`${G.stable} closes its ${CONFIG.states[st].city} satellite stable.${moved?` ${moved} horse${moved>1?'s':''} head${moved>1?'':'s'} home to ${G.home} (${moneyK(cost)} in travel).`:here.length?` ${here.length} horse${here.length>1?'s stay':' stays'} there on temporary stabling.`:''}`);
  return null;}

/* ---- slot holders who want your horse: they offer their slot for a share of the prize money, and you can haggle ---- */
const r5=x=>Math.round(x*20)/20;
function slotDealFor(h,r){return h&&r&&(G.slotDeals||[]).find(d=>d.k===raceSlotKey(r)&&d.hid===h.id&&d.st==='agreed')||null;}
const slotDealOpen=()=>(G.slotDeals||[]).filter(d=>d.st==='offer');
function slotDealsWeekly(){
  const L=G.slotDeals=(G.slotDeals||[]).filter(d=>d.season>=G.season-1);
  for(const d of L){const h=G.horses.find(x=>x.id===d.hid&&x.trainer==='me');
    if(d.st==='offer'&&(d.until<nowAbs()||!h)){d.st='lapsed';news(`${d.who}'s offer for ${d.hn} in ${theR(d.nm)} has lapsed.`);}
    if(d.st==='agreed'&&!h)d.st='void';}
  if(G.hk)return;
  for(const f of slotFeatures()){
    const dw=f.wk-G.week,k=`${G.season}|${f.nm}`;if(dw<2||dw>8)continue;
    const live=L.filter(d=>d.k===k&&['offer','agreed'].includes(d.st));if(live.length>=2||!chance(.4))continue;
    const r=genCardFor(G.season,f.wk).find(x=>x.nm===f.nm);if(!r||restWhy(r))continue;   // restricted slot races only come calling for the right kind of stable
    const need=r.par-6,mineSlot=(G.noms||[]).filter(n=>n.rid===r.id).map(n=>n.hid);
    const cand=G.horses.filter(h=>h.trainer==='me').filter(h=>['training','spelling'].includes(h.status)&&h.rt>=need&&(!r.age||h.age===r.age)&&h.age>=2&&(r.sex!=='F'||['F','M'].includes(h.sex))&&!L.some(d=>d.k===k&&d.hid===h.id)&&!mineSlot.includes(h.id)&&((G.slots||{})[k]||{}).pick!==h.id)
      .sort((a,b)=>b.rt-a.rt);
    if(!cand.length)continue;const h=cand[0],des=h.rt-r.par,used=new Set(L.filter(d=>d.k===k).map(d=>d.who));
    const who=pick(SLOT_HOLDERS.filter(x=>!used.has(x)));if(!who)continue;
    const hold=clamp(r5(.5-des*.018+(rnd()-.5)*.08),.25,.6);
    L.push({id:'sd'+nowAbs()+'_'+Math.floor(rnd()*1e5),k,season:G.season,nm:f.nm,wk:f.wk,hid:h.id,hn:h.name,who,hold,first:hold,rounds:0,st:'offer',until:nowAbs()+Math.min(3,dw-1),des,note:''});
    news(`${who} holds a slot in ${theR(f.nm)} (week ${f.wk}, ${moneyK(f.p)}) and wants ${h.name} to run in it. They'd take ${Math.round(hold*100)}% of any prize money. Answer from Home or More, then Slot races.`);
    (G.toasts||(G.toasts=[])).push(`Slot offer: ${who} wants ${h.name} for ${theR(f.nm)}.`);}
}
function slotDealSay(id,how,want){ // how: 'yes' | 'no' | 'counter'
  const d=(G.slotDeals||[]).find(x=>x.id===id);if(!d||d.st!=='offer')return 'That offer is no longer open';
  if(how==='yes'){d.st='agreed';slotPickFree(d);news(`Deal done: ${d.hn} runs in ${d.who}'s slot in ${theR(d.nm)}. They take ${Math.round(d.hold*100)}% of the prize money, your side keeps ${Math.round((1-d.hold)*100)}%.`);return null;}
  if(how==='no'){d.st='declined';news(`You turn down ${d.who}'s slot offer for ${d.hn}.`);return null;}
  want=clamp(r5(want),.1,d.hold);if(want>=d.hold)return slotDealSay(id,'yes');
  const gap=d.hold-want,p=clamp(.85-gap*4.5+d.des*.03-d.rounds*.18,.04,.95);d.rounds++;
  if(rnd()<p){d.hold=want;d.st='agreed';d.note='accepted';slotPickFree(d);news(`${d.who} agrees: ${d.hn} runs in their slot in ${theR(d.nm)} and they take only ${Math.round(want*100)}% of the prize money.`);return null;}
  if(d.rounds>=3||rnd()<.25+d.rounds*.1){d.st='walked';d.note='walked';news(`${d.who} won't go that low and gives the slot to another stable. No deal for ${d.hn}.`);return null;}
  d.hold=clamp(r5((d.hold+want)/2+.025),want+.05,d.hold);d.note='counter';return null;}

/* ---- on load: a base for older saves; Hong Kong's riders and rivals */
function load16(){baseOf();if(G.hk){hkSetup();if(!G.card.some(r=>r.hkDom)){const x=[];hkCard(G.season,G.week,x);G.card.push(...x);}}
  G.flags=G.flags||{};if(!G.flags.osc16){G.flags.osc16=1;for(const h of G.horses)if(h.trainer==='me'&&h.trip&&h.trip.stage==='booked'&&h.trip.depart>G.week&&!h.target&&!h.campaign){const o=overseasRaces().find(x=>x.nm===h.trip.race&&x.wk===h.trip.wk);if(o)osCampaign(h,o);}}   // trips booked before trip campaigns
  return false;}
/* ---- a trip abroad gets its own campaign: lead-up runs at home, the last the week before it flies, then the big race ---- */
function osCampaign(h,o){
  const goalA=absWeek(G.season,o.wk),goal=cardAt(goalA).find(x=>x.overseas&&x.nm===o.nm);if(!goal)return null;
  const now=nowAbs(),depA=absWeek(G.season,o.depart),c=h.campaign;
  const done=c?c.steps.slice(0,c.i):[],res=c?(c.res||[]).slice(0,c.i):[];
  const fut=c?c.steps.slice(c.i):h.target?[{...h.target,a:absWeek(h.target.season,h.target.wk),kind:'lead'}]:[];
  let lead=fut.filter(x=>x.a>=now&&x.a<depA&&x.nm!==o.nm).map(x=>({...x,kind:'lead'}));   // what was already planned before it flies stays as the lead-up
  const lastA=lead.length?lead[lead.length-1].a:now;
  if(!lead.length||depA-1-lastA>=4){let pc=[];try{pc=planCampaign(h,depA+1,goal);}catch(e){console.warn('osCampaign',e);}
    pc=pc.filter(x=>x.kind==='lead'&&x.a<depA&&x.a>lastA+(lead.length?2:0)&&!lead.some(y=>y.rid===x.rid));lead=lead.length?lead.concat(pc.slice(-1)):pc;}
  const steps=[...done,...lead,stepOf(goalA,goal,'goal')],cur=steps[done.length];
  h.campaign={steps,i:done.length,res};h.target={rid:cur.rid,season:cur.season,wk:cur.wk,nm:cur.nm,tr:cur.tr,st:cur.st,d:cur.d,cls:cur.cls,prize:cur.prize,dow:cur.dow};h.plan='target';
  const gone=[...new Set(fut.filter(x=>!steps.some(y=>y.rid===x.rid||y.nm===x.nm&&y.wk===x.wk)).map(x=>x.nm))];
  news(`${h.name}'s campaign for the ${o.nm}: ${lead.length?`${lead.map(x=>`${x.nm} (week ${x.wk})`).join(', ')}, then`:'no time for a run first, so'} into quarantine in week ${o.depart}, timed to peak on race day.${gone.length?` It drops the ${gone.join(' and the ')}.`:''}`);
  return steps;}

function cardHK(on){G.card=G.card.filter(r=>!r.hkDom);if(on){const x=[];hkCard(G.season,G.week,x);G.card.push(...x);}}
/* ---- weekly hook (from weeklyExtras) and the result hook (from applyResult) ---- */
function weekly16(){
  baseOf();hkOfferCheck();brdOfferCheck();hkWeekly();brdWeekly();repWeekly();slotDealsWeekly();slotPicksWeekly();
  if(G.week===52)brdSeasonEnd();}
function win16(r,h){try{brdWin(r,h);}catch(e){console.warn('win16',e);}}
// the new skill tree: ranks past 5 still help, each a little less than the one before
const rkE=k=>{const r=rk(k);return r?7.5*Math.pow(r/10,.8):0;};

/* ---- your slot runner, picked early: kept for that horse, entered for it in race week ---- */
function slotRace(nm,season=G.season){const f=slotFeatures().find(x=>x.nm===nm);if(!f)return null;const a=absWeek(season,f.wk);if(a<nowAbs())return null;return {a,r:cardAt(a).find(x=>x.slot&&x.nm===nm)||null};}
function slotPickOf(r){const s=slotOf(r);if(!s||s.lease||!s.pick)return null;const h=G.horses.find(x=>x.id===s.pick&&x.trainer==='me');return h||null;}
function slotLocked(r){return !!(r&&((G.done&&G.done[r.id])||(G.ff&&G.ff[r.id]&&G.ff[r.id].drawn)));}   // set once the race is run or you've watched the barrier draw
function slotPickWhy(h,r){const s=slotOf(r);if(!s)return 'You need a slot first';if(s.lease)return 'Your slot is leased';
  if(slotDealFor(h,r))return `Already running in ${slotDealFor(h,r).who}'s slot`;
  const keep=s.pick;s.pick=h.id;let why;try{why=targetWhy(h,r);}finally{s.pick=keep;}
  if(!why&&h.injury&&nowAbs()+h.injury.weeks>=absWeek(r.season,r.wk))why=`Injured: not right in time`;
  if(!why&&h.trip&&h.trip.depart<=r.wk+(r.season-G.season)*52&&h.trip.back>=r.wk)why='Away on its overseas trip then';
  return why;}
function slotPickSet(nm,hid){
  const R=slotRace(nm);if(!R||!R.r)return 'That race has been run';const r=R.r,s=slotOf(r),h=G.horses.find(x=>x.id===hid&&x.trainer==='me');
  if(!s)return 'You need a slot first';if(s.lease)return 'Your slot is leased';if(!h)return 'Horse not found';
  if(slotLocked(r))return 'The final field is out: your runner is set';
  const why=slotPickWhy(h,r);if(why)return why;
  const old=slotPickOf(r);s.pick=h.id;
  if(old&&old.id!==h.id){if(old.target&&old.target.nm===r.nm&&old.target.season===r.season){if(old.campaign)old.campaign=null;old.target=null;if(old.plan==='target')old.plan='auto';}
    G.noms=G.noms.filter(n=>!(n.hid===old.id&&n.rid===r.id));}
  const inCamp=h.campaign&&h.campaign.steps.some((x,i)=>i>=h.campaign.i&&x.nm===r.nm&&x.season===r.season);
  if(!inCamp){if(h.campaign){news(`${h.name}'s campaign is set aside: your slot in ${theR(r.nm)} comes first.`);h.campaign=null;}
    if(!(h.target&&h.target.nm===r.nm&&h.target.season===r.season))setRaceTarget(h,R.a,r);}
  if(R.a===nowAbs()){G.noms=G.noms.filter(n=>!(n.rid===r.id&&n.hid!==h.id&&!slotDealFor({id:n.hid},r)));   // whoever had the slot this week steps out
    if(!G.noms.some(n=>n.hid===h.id&&n.rid===r.id)){G.noms=G.noms.filter(n=>n.hid!==h.id);if(!eligible(h,r))enterRace(h,r,null,'auto');}
    if(typeof UI!=='undefined'&&UI.rd)delete UI.rd[r.id];}
  news(`${h.name} will run in your slot in ${theR(r.nm)}${old&&old.id!==h.id?`, in place of ${old.name}`:''}.`);return null;}
function slotPickClear(nm){const R=slotRace(nm);if(!R||!R.r)return 'That race has been run';const r=R.r,s=slotOf(r);if(!s||!s.pick)return null;
  if(slotLocked(r))return 'The final field is out: your runner is set';
  const h=slotPickOf(r);delete s.pick;
  if(h){if(h.target&&h.target.nm===r.nm&&h.target.season===r.season&&!h.campaign){h.target=null;if(h.plan==='target')h.plan='auto';}
    if(R.a===nowAbs())G.noms=G.noms.filter(n=>!(n.hid===h.id&&n.rid===r.id));
    news(`Your slot in ${theR(r.nm)} is open again: ${h.name} is no longer your pick.`);}
  return null;}
/* each week: drop a pick that can't make it, and tell you why */
function slotPicksWeekly(){
  for(const [k,s] of Object.entries(G.slots||{})){if(!s.pick)continue;const [se,nm]=[+k.split('|')[0],k.slice(k.indexOf('|')+1)];if(se!==G.season){continue;}
    const R=slotRace(nm,se);if(!R||!R.r)continue;const r=R.r,h=G.horses.find(x=>x.id===s.pick&&x.trainer==='me');
    if(s.lease){delete s.pick;continue;}
    if(!h){delete s.pick;news(`Your slot in ${theR(nm)} is open again: your pick has left the stable.`);continue;}
    if(slotLocked(r))continue;
    const why=slotPickWhy(h,r);if(why&&!/Already running/.test(why)){delete s.pick;news(`${h.name} can't take your slot in ${theR(nm)} (${why.toLowerCase()}). Pick another runner in More, then Slot races.`);}}
}
/* race week: the pick goes in the slot, ahead of any other runner of yours */
function slotPickEntries(){
  for(const r of G.card||[]){if(!r.slot||(G.done&&G.done[r.id]))continue;const h=slotPickOf(r);if(!h)continue;
    if(G.noms.some(n=>n.hid===h.id&&n.rid===r.id))continue;
    const was=G.noms.find(n=>n.hid===h.id);
    if(was){G.noms=G.noms.filter(n=>n!==was);}
    const why2=eligible(h,r);if(why2){if(was)G.noms.push(was);news(`${h.name} can't take your slot in ${theR(r.nm)} this week: ${why2.toLowerCase()}.`);continue;}
    enterRace(h,r,null,'auto');news(`${h.name} is entered in your slot in ${theR(r.nm)}${was?` (out of the ${(G.card.find(x=>x.id===was.rid)||{nm:'other race'}).nm})`:''}. Book its jockey on race day.`);}
}
function slotPickFree(d){const s=(G.slots||{})[d.k];if(s&&s.pick===d.hid){delete s.pick;news(`${d.hn} moves to ${d.who}'s slot, so your own slot in ${theR(d.nm)} is open for another runner.`);}}

/* ---- the track rating as shown: dirt tracks use the American terms ---- */
function goingTxt(r){if(!r)return '';if(r.dirt){const n=r.goingN||4;return `Dirt · ${n<=4?'Fast':n<=5?'Good':n<=7?'Muddy':'Sloppy'}`;}return `${r.going}${r.going==='Synthetic'?'':' '+r.goingN}`;}
