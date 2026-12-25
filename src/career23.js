/* ================= CAREER 23: the well-known owners' goals and race days, famous bidders, fuller feature meetings =================
   Each well-known owner asks for what they care about (through the owner-wish system): meet it for a bonus and more horses,
   ignore it and they sour like any owner. MyRacehorse members come and go with results. */
const STAKESG=['G1','G2','G3'];
const carnWks=()=>{const mc=(CONFIG.features.find(f=>f.nm==='Melbourne Cup')||{wk:15}).wk;return [mc-1,mc];};
const wksTo=(wks,lead=2)=>{const d=Math.min(...wks.map(w=>(w-G.week+52)%52));return d>=lead&&d<=30?d+1:null;};   // weeks until the next of these weeks, if it's in reach
Object.assign(WISH,{
  ascot:{t:h=>`Take ${h.name} to Royal Ascot`,fit:h=>h.rt>=100,wks:()=>wksTo([47],4),ok:r=>atRoyalAscot(r)},
  nz:{t:h=>`Run ${h.name} in New Zealand`,fit:h=>h.rt>=85&&h.age<=3,wks:h=>wksTo(h.age===2?[26]:[32],4),ok:r=>r.st==='OS:NZ'},
  hk:{t:(h,w)=>w&&w.win?`Win a race in Hong Kong with ${h.name}`:`Run ${h.name} in Hong Kong`,fit:h=>G.hk?h.loc==='OS:HK':h.rt>=100,wks:()=>G.hk?ri(10,16):wksTo([20],4),init:w=>{if(G.hk)w.win=1;},ok:(r,k,w)=>r.st==='OS:HK'&&(!w.win||k===0)},
  mcc:{t:h=>`Run ${h.name} at the Melbourne Cup carnival`,fit:h=>h.rt>=80,wks:()=>wksTo(carnWks(),3),ok:r=>r.tr==='Flemington'&&carnWks().includes(r.wk)},
  twoyo:{t:h=>`Win with ${h.name} as a two-year-old`,fit:h=>h.age===2&&h.status!=='breaking',wks:()=>{const n=52-G.week;return n>=8?Math.min(n,30):null;},ok:(r,k)=>k===0},
  group:{t:h=>`Win a Group race with ${h.name}`,fit:h=>h.rt>=96,ok:(r,k)=>k===0&&STAKESG.includes(r.cls)},
  g1:{t:h=>`Win a Group 1 with ${h.name}`,fit:h=>h.rt>=106,ok:(r,k)=>k===0&&r.cls==='G1'},
  sydgroup:{t:h=>`Win a Group race in Sydney with ${h.name}`,fit:h=>h.rt>=95,ok:(r,k)=>k===0&&STAKESG.includes(r.cls)&&r.st==='NSW'&&r.tier==='metro'},
  melbgroup:{t:h=>`Win a Group race in Melbourne with ${h.name}`,fit:h=>h.rt>=95,ok:(r,k)=>k===0&&STAKESG.includes(r.cls)&&r.st==='VIC'&&r.tier==='metro'},
  fillies:{t:h=>`Win black type with ${h.name} to lift her value as a broodmare`,fit:h=>['F','M'].includes(h.sex)&&h.rt>=86,ok:(r,k)=>k===0&&STAKES.includes(r.cls)},
  overseas:{t:h=>`Run ${h.name} overseas`,fit:h=>h.rt>=104,ok:r=>!!r.overseas}});
const OWNER_GOALS={   // what each well-known owner asks for first, and the one-line summary on the owners page
  'MyRacehorse':[['mcc','feature'],'Wants runners at the Melbourne Cup carnival for the members'],
  'Bob Peters':[['sydgroup','stakes'],'Wants Group winners in Sydney'],
  'Ingham family':[['g1','sydgroup'],'Wants Group 1 winners'],
  'Tony Ottobre':[['melbgroup','g1'],'Wants Group winners in Melbourne'],
  'Ozzie Kheir':[['mcc','melbgroup'],'Wants runners in the Melbourne spring'],
  'Messara family':[['fillies','group'],'Wants black type for their fillies and mares'],
  'Australian Bloodstock':[['overseas','group'],'Wants Group winners, here or overseas'],
  'Gerry Harvey':[['twoyo','stakes'],'Wants winning two-year-olds'],
  'Star Thoroughbred Syndications':[['g1','group'],'Wants Group 1 glory'],
  'R and C Leigh Racing':[['cupwin','double','city'],'Wants plenty of winners: country cups, doubles, city wins'],
  'Te Akau Racing':[['nz','group'],'Wants runs in New Zealand'],
  'Danny Shum':[['hk'],'Wants runs in Hong Kong'],
  'His Majesty The King':[['ascot','group'],'Wants runners at Royal Ascot']};
for(const [n,[g,txt]] of Object.entries(OWNER_GOALS))if(FAMOUS[n])Object.assign(FAMOUS[n],{goals:g,goalTxt:txt});
const GOAL_BONUS={ascot:250000,nz:100000,hk:150000,mcc:100000,twoyo:60000,group:120000,g1:300000,sydgroup:120000,melbgroup:120000,fillies:90000,overseas:150000,cupwin:40000,double:30000,city:25000,stakes:70000,feature:30000};
function famousGoalMet(name,w){   // a well-known owner's own goal: a bonus on top of the usual delight
  const b=GOAL_BONUS[w.k]||30000;book(`${name}: goal bonus`,b);repAdj(1,'Owner goals');news(`${name} pays a ${moneyK(b)} bonus for meeting their goal.`);}
/* ---- race days ---- */
function famousRun(h,r,k){   // every run of a well-known owner's horse in your yard
  const F=FAMOUS[h.owner];if(!F)return;famousRecord(h,r,k);
  if(h.members&&h.owner==='MyRacehorse'){
    if(k===0){h.mrhDry=0;const add=ri(40,180)*(STAKES.includes(r.cls)?4:1);
      news(`${h.members.toLocaleString('en-AU')} MyRacehorse members are celebrating ${h.name}'s win${STAKES.includes(r.cls)?` in ${theR(r.nm)}`:''}. ${add} more people bought a share this week.`);h.members+=add;}
    else{h.mrhDry=(h.mrhDry||0)+1;if(h.mrhDry%5===0){const lose=Math.min(h.members-200,ri(60,220));if(lose>0){h.members-=lose;news(`${lose} MyRacehorse members have sold their shares in ${h.name} after ${h.mrhDry} runs without a win.`);}}}
    if((r.feature||STAKES.includes(r.cls))&&!r.overseas)news(`Members' day: ${Math.round(h.members*(.06+rnd()*.06)).toLocaleString('en-AU')} MyRacehorse members are at ${r.tr} to cheer on ${h.name}.`);}
  if(k===0&&r.cls==='G1'){
    if(h.owner==='His Majesty The King'){repAdj(4,'Royal winner');news(`A royal winner! His Majesty The King's ${h.name} wins ${theR(r.nm)}, and the King leads his horse back in himself.`);}
    else news(`${h.owner} celebrates ${h.name}'s win in ${theR(r.nm)}.`);}
}
/* ---- the sales: the big owners bid against you on the best yearlings ---- */
const BIDDERS=['Gerry Harvey','Te Akau Racing','Ingham family','Messara family','Bob Peters','Ozzie Kheir','Australian Bloodstock','Star Thoroughbred Syndications','MyRacehorse','Tony Ottobre','R and C Leigh Racing'];
function famousBid(l,z,out){
  if(z<.9||!chance(.65))return;const name=pick(BIDDERS);
  out.push({id:'f:'+name,name,max:l.value*Math.exp(gauss()*.15+.14),keen:z>1.3});}
/* ---- feature meetings with only one or two races get a support card ---- */
const FS_CLS={metro:['MDN','BM72','BM78','BM84'],provincial:['MDN','BM64','BM68','BM72'],country:['MDN','BM58','BM64','BM72']};
function featureSupport(season,wk,races){
  rndSrc=mulberry(hash(G.seed+':fs:'+season+':'+wk));let si=0;const seen=new Set();
  for(const fr of races.filter(r=>r.feature&&!r.overseas&&!r.cup&&!r.st.startsWith('OS:'))){const key=fr.st+':'+fr.tr+':'+fr.dow;if(seen.has(key))continue;seen.add(key);
    const at=races.filter(x=>x.st===fr.st&&x.tr===fr.tr&&x.dow===fr.dow);if(at.length>=4)continue;
    const S=CONFIG.states[fr.st],tier=CONFIG.prize[fr.tier]?fr.tier:'metro',C=CONFIG.card[tier]||CONFIG.card.metro,mid=fr.dow!==6;
    FS_CLS[tier].slice(0,6-at.length).forEach((cls,k)=>{const K=CONFIG.classes[cls];let d=wpick(CONFIG.distBuckets[(k*3+wk)%CONFIG.distBuckets.length]);if(cls==='MDN')d=Math.min(d,2000);
      races.push({id:`${season}-${wk}-s${si++}`,season,wk,dow:fr.dow,st:fr.st,tier,tr:fr.tr,mid,nm:`${K.name} ${d}m`,cls,d,going:fr.going,goingN:fr.goingN,dir:fr.dir,night:!!fr.night,
        prize:Math.round(((CONFIG.prize[tier][cls]||30000)*(tier==='metro'?(mid?.6:1):.82)*S.prizeMult*DF().prize)/500)*500,par:racePar(bmCap(cls,K.par+CONFIG.tierPar[tier]+S.strength-(mid?1:0)),{},wk),age:null,
        field:ri(C.field[0],C.field[1]),hcp:cls!=='MDN',order:fr.order-.9+k*.1});});}
}
