/* ================= CAREER 9: breaks & race load, preps, track bias, championships, yearling consignments, owner wishes, awards night ================= */

/* ---- breaks: a let-up is a week or two in the paddock; a spell is 6+ weeks and puts an x in the form ---- */
const BRK={letup:{nm:'Let-up',weeks:[1,2]},spell:{nm:'Spell',weeks:[6,8,10,12]},farm:{nm:'Pre-training farm',weeks:[6,8,10]}};
function startBreak(h,kind,weeks){
  if(!BRK[kind])return;const W=BRK[kind].weeks;weeks=Math.max(W[0],weeks||W[kind==='letup'?0:1]);
  h.status='spelling';h.training=kind;h.brk={kind,left:weeks,total:weeks,from:nowAbs()};
  G.noms=G.noms.filter(n=>n.hid!==h.id||G.done[n.rid]);
  if(kind!=='letup')wishSpell(h);
}
function breakWeek(h){
  const b=h.brk||(h.brk={kind:h.training==='letup'?'letup':h.training==='farm'?'farm':'spell',left:Math.max(1,6-(h.spellWk||0)),total:6,from:nowAbs()});
  if(b.kind==='farm'&&h.trainer==='me')farmWeek(h);
  else if(b.kind==='letup'){h.cond=Math.max(30,h.cond-5);h.fatigue=Math.max(0,h.fatigue-.35);}
  else{h.cond=Math.max(18,h.cond-12);h.fatigue=Math.max(0,h.fatigue-.3);}
  h.load=Math.max(0,(h.load||0)-(b.kind==='letup'?28:40));
  h.spellWk=(h.spellWk||0)+1;b.left--;
  if(b.left<=0&&h.age>=2)endBreak(h);
}
function endBreak(h,quiet){
  const b=h.brk||{kind:'spell',total:6};
  if(h.trainer==='me'&&h.brk)liftSpell(h,b);
  if(b.kind!=='letup'){h.load=0;if(h.rec.s)h.xPending=true;h.prep=0;}
  h.brk=null;h.status='training';h.training='easy';h.spellWk=0;
  if(h.trainer==='me'&&!quiet)news(`${h.name} is back in work after ${b.kind==='letup'?`a ${b.total}-week let-up`:`a ${b.total}-week ${b.kind==='farm'?'stint at the pre-training farm':'spell'}`}.`);
}
const canCutBreak=h=>!!h.brk&&(h.brk.kind==='letup'||h.brk.left===h.brk.total);
const isFirstUp=h=>h.lastRun==null||!!h.xPending||daysSince(h)>84;
const prepNext=h=>isFirstUp(h)?1:Math.min(4,(h.prep||0)+1);

/* ---- race load: racing close together builds it; training and breaks take it off ---- */
const loadWord=L=>L>=85?'Over the top':L>=60?'Heavy':L>=35?'In work':'Fresh';
function raceLoad(h,r){const d=daysSince(h),bk=h.lastRun==null?1:d<=7?1.5:d<=14?1.15:1;return (18+r.d/150)*bk;}
const loadGain=L=>1-clamp(((L||0)-45)/80,0,.7);
const loadRisk=L=>1+Math.max(0,(L||0)-50)/70;
function loadWeek(h,k){if(h.trainer!=='me')return;
  h.load=Math.max(0,(h.load||0)+(INTENSITY[k]||0)*.2-10*tskFresh());
  if(h.load>75)h.cond=Math.max(30,h.cond-(h.load-75)*.15);}
function loadAdvice(h){const L=h.load||0,p=h.prep||0;
  if(h.status==='spelling')return h.brk?.kind==='letup'?'Shedding load in the paddock.':'Spelling: race load is cleared when it comes back.';
  if(L>=85)return `Over the top after ${p} run${p===1?'':'s'} this prep: it won't hold its fitness. Time for a spell.`;
  if(L>=60)return `Heavy after ${p} run${p===1?'':'s'} this prep. A let-up of a week or two would freshen it.`;
  if(L>=35)return `${p?`${ordN(p-1)} run this prep. `:''}Carrying a normal load.`;
  return p?`Fresh, ${p} run${p===1?'':'s'} into its prep.`:'Fresh.';}

/* ---- preps: each horse has a run in the prep where it peaks ---- */
function peakOf(h){if(!h.ppk)h.ppk=[1,2,2,2,3,3,4][hash(String(h.id)+'pk')%7];return h.ppk;} // the run in a prep where it's at its best (h.peak is its peak age)
function prepAdj(h){if(h.elite||h.temp)return 0;const p=prepNext(h),pk=peakOf(h);return p===pk?.03:Math.abs(p-pk)>=2?-.025:0;}
function prepRec(h){const u=h.recU||{};return [1,2,3,4].map(k=>({k,r:u[String(k)]||{s:0,w:0,p:0,t:0}}));}
function prepRead(h){const rows=prepRec(h).filter(x=>x.r.s>=2);if(h.rec.s<3||!rows.length)return null;
  const sc=x=>(x.r.w*3+x.r.p*1.5+x.r.t)/x.r.s,b=rows.reduce((a,x)=>sc(x)>sc(a)?x:a,rows[0]);
  if(sc(b)<.6)return null;return b.k===1?'Goes well fresh: first-up is its best':b.k===4?'Needs racing: best 4th-up and later':`Best ${ordN(b.k-1)}-up: improves with a run`;}

/* ---- track bias and rail position, per meeting ---- */
const BIAS={neutral:{nm:'No real bias',d:'A fair track'},leaders:{nm:'Leaders favoured',d:'On-pace runners are holding up'},swoopers:{nm:'Swoopers favoured',d:'Backmarkers are flying home'},
  inside:{nm:'Inside favoured',d:'The fence is the place to be'},outside:{nm:'Outside favoured',d:'The middle of the track is quickest'}};
const meetKey=r=>`${r.season}|${r.wk}|${r.tr}|${r.dow}`;
function railOf(r){if(r.overseas)return 'True';const k=hash(meetKey(r)+'|rail')%100;return k<45?'True':k<70?'+3m':k<88?'+6m':'+9m';}
function biasOf(r){if(r.overseas)return 'neutral';const wet=['Soft','Heavy'].includes(r.going),rail=railOf(r),wide=rail==='+6m'||rail==='+9m';
  const w=[['neutral',46],['leaders',20+(rail==='True'?0:6)],['swoopers',12+(wet?6:0)],['inside',10+(wide?6:0)],['outside',12+(wet?10:0)]];
  let x=(hash(meetKey(r)+'|bias')%1000)/1000*w.reduce((a,b)=>a+b[1],0);for(const [b,p] of w){if(x<p)return b;x-=p;}return 'neutral';}
function biasAdj(r,e,st){const b=biasOf(r);
  if(b==='leaders')return {L:.03,P:.02,M:0,B:-.03}[st]||0;
  if(b==='swoopers')return {L:-.03,P:-.015,M:.012,B:.03}[st]||0;
  if(b==='inside')return e.b<=4?.025:e.b<=8?0:-.02;
  if(b==='outside')return e.b<=4?-.02:e.b>=9?.02:0;
  return 0;}
function biasFits(r,st,b){const k=biasOf(r);
  if(k==='leaders')return st==='L'||st==='P'?'y':st==='B'?'n':'m';
  if(k==='swoopers')return st==='B'||st==='M'?'y':st==='L'?'n':'m';
  if(k==='inside')return b<=4?'y':b>=9?'n':'m';
  if(k==='outside')return b>=9?'y':b<=4?'n':'m';
  return null;}

/* ---- championships: The Big Dance and the Country Championships ---- */
function seriesOf(r){for(const [k,S] of Object.entries(CONFIG.champs)){if(S.final===r.nm)return {k,S,final:true};if(S.qual.includes(r.nm)||S.wild===r.nm)return {k,S,final:false};}return null;}
function finalSeason(k,r){const f=CONFIG.features.find(x=>x.nm===CONFIG.champs[k].final);return r.wk<f.wk?r.season:r.season+1;}
const qualified=(h,k,season=G.season)=>!!((G.qual||{})[k]||{})[h.id]&&G.qual[k][h.id].s===season;
function champResult(r,e,k){
  const sr=seriesOf(r);if(!sr||sr.final||!e.mine)return;const {k:key,S}=sr,h=e.h,wild=S.wild===r.nm;
  if(k===0||(k===1&&(!wild||S.wild2))){G.qual=G.qual||{};(G.qual[key]=G.qual[key]||{})[h.id]={s:finalSeason(key,r),via:r.nm};
    news(`${h.name} has qualified for ${S.final} by running ${k===0?'first':'second'} in the ${r.nm}.`);}
}
function champWhy(h,r){
  if(r.qual&&!qualified(h,r.qual,r.season))return `Not qualified: run 1st or 2nd in a ${CONFIG.champs[r.qual].nm} qualifier`;
  if(r.maxRt&&h.rt>r.maxRt)return `Rated ${h.rt}: qualifiers are for horses rated ${r.maxRt} or less`;
  if(r.maxStarts&&h.rec.s>r.maxStarts)return `${h.rec.s} starts: qualifiers are for horses with ${r.maxStarts} or fewer`;
  return null;}

/* ---- selling homebred yearlings at the sales ---- */
function damScore(h){const m=(G.maresGone||[]).find(x=>x.name===h.dam)||G.mares.find(x=>x.name===h.dam);if(!m)return .35;return clamp(.15+(m.stakes||0)*.25+(m.wins||0)*.04);}
function confOfFoal(h){if(h.conf==null)h.conf=clamp(.3+(hash(String(h.id)+'cf')%60)/100+(h.talent-70)/200);return h.conf;}
function yearlingValue(h,sale){const s=sireOf(h);return Math.round(sale.mult*(20000+(s.fee||10000)*1.6+damScore(h)*90000+confOfFoal(h)*110000)/1000)*1000;}
const consignSales=h=>CONFIG.sales.filter(s=>s.type==='yearling'&&!s.rg&&s.wk>G.week);
const canConsign=h=>h.trainer==='me'&&h.bred&&h.age===1&&h.share>=1&&!h.consign;
function consign(h,saleId,reserve,keep){const s=CONFIG.sales.find(x=>x.id===saleId);if(!s)return;h.consign={sale:saleId,wk:s.wk,reserve,keep};
  news(`${h.name} is catalogued for the ${s.nm} in week ${s.wk}${reserve?`, reserve ${moneyK(reserve)}`:', no reserve'}.`);}
function consignClose(sale){
  for(const h of G.horses.filter(x=>x.consign&&x.consign.sale===sale.id&&x.trainer==='me')){
    const c=h.consign,price=Math.round(yearlingValue(h,sale)*(.7+rnd()*.75)/1000)*1000;h.consign=null;
    if(price<(c.reserve||0)){hbook(h,`${h.name}: sale entry and fees (passed in)`,-1500);news(`${h.name} was passed in at the ${sale.nm}: top bid ${moneyK(price)}, short of the ${moneyK(c.reserve)} reserve.`);continue;}
    const buyer=pick(['A Sydney syndicate','A Hong Kong buyer','A Queensland breeder','A Melbourne owner','A bloodstock agent','A big racing partnership']);
    if(c.keep){h.share=c.keep;h.owner=`${buyer.replace(/^A /,'The ')}`;mood(h.owner,70);hbook(h,`${h.name}: sold ${Math.round((1-c.keep)*100)}% at the ${sale.nm} (less 7% fees)`,price*(1-c.keep)*.93);
      news(`${h.name} sold for ${moneyK(price)} at the ${sale.nm}. You keep ${Math.round(c.keep*100)}% and train it for the new owners.`);}
    else{hbook(h,`${h.name}: sold at the ${sale.nm} (less 7% fees)`,price*.93);news(`${h.name} sold for ${moneyK(price)} at the ${sale.nm} to ${buyer.toLowerCase()}.`);
      farewell(h,'sold');G.horses=G.horses.filter(x=>x!==h);}
    (G.flags=G.flags||{}).soldYearling=1;
  }
}

/* ---- owner wishes ---- */
const WISH={
  maiden:{t:h=>`Break ${h.name}'s maiden`,fit:h=>h.rt===0&&h.age>=2,ok:(r,k)=>k===0},
  city:{t:h=>`Win a city race with ${h.name}`,fit:h=>h.rt>=62&&h.rt<100,ok:(r,k)=>k===0&&r.tier==='metro'&&!r.overseas},
  cup:{t:h=>`Run ${h.name} in a country cup`,fit:h=>h.rt>=58&&h.rt<95,ok:(r,k)=>!!r.cup},
  cupwin:{t:h=>`Win a country cup with ${h.name}`,fit:h=>h.rt>=74&&h.rt<100,ok:(r,k)=>k===0&&!!r.cup},
  stakes:{t:h=>`Win a stakes race with ${h.name}`,fit:h=>h.rt>=88,ok:(r,k)=>k===0&&STAKES.includes(r.cls)},
  feature:{t:h=>`Run ${h.name} in a feature race`,fit:h=>h.rt>=70,ok:(r,k)=>!!r.feature&&!r.overseas},
  prize:{t:(h,w)=>`Earn ${moneyK(w.amt)} in prize money with ${h.name}`,fit:h=>h.rt>0||h.rec.s>0,ok:(r,k,w)=>{w.won=(w.won||0)+(k<CONFIG.prizeSplit.length?Math.round(r.prize*CONFIG.prizeSplit[k]):0);return w.won>=w.amt;}},
  double:{t:h=>`Win two races with ${h.name}`,fit:h=>h.rt>=55,ok:(r,k,w)=>k===0&&++w.n>=2}
};
function wishFor(o){
  const hs=o.hs.filter(h=>h.status!=='breaking'&&h.age>=2);if(!hs.length)return null;const h=pick(hs);
  const T=OT(o.name),F=FAMOUS[o.name],okK=k=>WISH[k]&&WISH[k].fit(h)&&(!WISH[k].wks||WISH[k].wks(h)!=null);
  let ks=((F&&F.goals)||T.wishK).filter(okK);if(!ks.length&&F)ks=T.wishK.filter(okK);if(!ks.length)return null;const k=pick(ks);   // what they ask for depends on the kind of owner (a well-known owner asks for their own goals first)
  const w={k,hid:h.id,set:nowAbs(),by:nowAbs()+(WISH[k].wks?WISH[k].wks(h):ri(T.by[0],T.by[1])),n:0};if(F&&F.goals&&F.goals.includes(k))w.goal=1;if(WISH[k].init)WISH[k].init(w,h);
  if(k==='prize'){const rt=h.rt||40;w.amt=rt<60?20000:rt<80?50000:rt<95?120000:300000;w.won=0;}
  return w;}
const lcF=s=>s?s[0].toLowerCase()+s.slice(1):s;
const horseOf=id=>G.horses.find(x=>x.id===id);
const wishText=w=>{const h=horseOf(w.hid);return h&&WISH[w.k]?WISH[w.k].t(h,w):'';};
function wishesWeekly(){
  G.wishes=G.wishes||{};const now=nowAbs();
  for(const o of ownersList()){const w=G.wishes[o.name];
    if(w&&!w.done&&(!horseOf(w.hid)||horseOf(w.hid).trainer!=='me')){delete G.wishes[o.name];continue;}
    if(w&&w.k&&!WISH[w.k]){G.wishes[o.name]={cool:now+2};continue;}
    if(w&&!w.done&&now>w.by){mood(o.name,OT(o.name).miss,'raw');news(`${o.name} is disappointed: the wish to "${lcF(wishText(w))}" wasn't met.`);G.wishes[o.name]={cool:now+6};continue;}
    if((!w||(w.cool&&now>=w.cool))&&chance(FAMOUS[o.name]?.35:OT(o.name).wish)){const nw=wishFor(o);if(nw){G.wishes[o.name]=nw;news(`${o.name} has a wish: ${lcF(wishText(nw))} in the next ${nw.by-now} weeks.`);}}
  }
}
function wishResult(r,e,k){
  if(!e.mine||!G.wishes)return;const h=e.h;
  for(const [name,w] of Object.entries(G.wishes)){if(!w.k||!WISH[w.k]||w.done||w.hid!==h.id)continue;
    if(WISH[w.k].ok(r,k,w)){w.done=true;mood(name,OT(name).met,'raw');repAdj(1,'Owner wishes');if(w.goal)famousGoalMet(name,w);G.wishes[name]={cool:nowAbs()+6,met:w.k};
      news(`${name} is thrilled: ${lcF(wishText(w))}, done.`);
      if((G.ownerMood[name]??60)>=70&&hasRoom()&&chance(.6))ownerSendsHorse(name,true);}}
}
function wishSpell(h){if(!G.wishes)return;for(const [name,w] of Object.entries(G.wishes))if(w.k==='double'&&w.hid===h.id&&!w.done&&w.n<2){mood(name,-6);news(`${name} wanted two wins from ${h.name} this prep, but it's out for a spell.`);G.wishes[name]={cool:nowAbs()+6};}}
function ownerSendsHorse(name,wish){
  const h=offerForm(genHorse({age:ri(2,4),talent:offerTalent('happy'),loc:G.home,cond:45}));
  offerHorse(name,h,wish?'wish':'happy');
}

/* ---- awards night ---- */
function seasonAwards(s){
  const mine=G.horses.filter(h=>h.trainer==='me'),runs=[];
  for(const h of mine)for(const x of h.hist||[])if(x.s===s)runs.push({h,x});
  const byH={};for(const {h,x} of runs){const o=byH[h.id]||(byH[h.id]={h,prize:0,w:0,s:0});o.prize+=x.prize||0;o.s++;if(x.pos===1)o.w++;}
  const top=Object.values(byH).sort((a,b)=>b.prize-a.prize)[0];
  const wins=runs.filter(r=>r.x.pos===1),best=wins.sort((a,b)=>(b.x.prize||0)-(a.x.prize||0))[0];
  const cupN=new Set(CONFIG.features.filter(f=>f.cup).map(f=>f.nm)),cup=wins.filter(r=>cupN.has(r.x.nm)).sort((a,b)=>(b.x.prize||0)-(a.x.prize||0))[0];
  let imp=null;for(const h of mine){const r=(h.rtHist||[]).filter(x=>x.s===s);if(r.length<2)continue;const d=r[r.length-1].rt-r[0].rt;if(d>=6&&(!imp||d>imp.d))imp={name:h.name,from:r[0].rt,to:r[r.length-1].rt,d};}
  const A=(G.agg||{})['s'+s],jk=A&&A.j?Object.entries(A.j).sort((a,b)=>b[1][1]-a[1][1]||b[1][0]-a[1][0])[0]:null;
  const happy=ownersList().filter(o=>o.mood>=80).length;
  return {hoty:top&&top.prize?{name:top.h.name,prize:top.prize,w:top.w,s:top.s}:null,best:best?{name:best.h.name,nm:best.x.nm,prize:best.x.prize}:null,
    cup:cup?{name:cup.h.name,nm:cup.x.nm}:null,imp,jock:jk&&jk[1][1]?{name:(G.agg.jn||{})[jk[0]]||'Your jockey',w:jk[1][1],s:jk[1][0]}:null,happy,
    trophies:(G.trophies||[]).filter(t=>t.s===s).length,ooty:ownerOfYear(runs)};
}

/* ---- form for the race model: your horses' recent runs measured against today's race standard (rivals' form is generated the same way) ---- */
function formFor(h,r){
  if(h.temp||h.elite||!h.hist)return formScore(h.form);
  const runs=h.hist.filter(x=>x.pf!=null).slice(0,5);if(!runs.length)return formScore(h.form);
  const s=formScore(runs.map(x=>{const p=Math.round(clamp(4.5-((x.pf-r.par)/8)*2,1,10));return p>=10?'0':String(p);}).reverse().join(''));
  const w=Math.min(1,runs.length/3);return w*s+(1-w)*formScore(h.form);
}

/* ---- horses offered by owners: say yes or no ---- */
function offerHorse(name,h,why){
  if(G.ownerOffers==='off'||G.brd)return;G.offers=G.offers||[];if(G.hk){h.loc='OS:HK';}G.offerCool=G.offerCool||{};
  if(G.offers.some(o=>o.name===name)||(G.offerCool[name]||0)>nowAbs())return;
  if((why==='new'||why==='happy')&&!FAMOUS[name]&&G.lastOffer!=null&&nowAbs()-G.lastOffer<offerGap())return;
  h.trainer='offer';h.share=0;h.owner=name;h.silks=G.hk?hkSilks(name):G.silks;famousOffer(name,h);
  const raced=h.rec.s>0;for(const [k,v] of Object.entries({tal:raced?.35:.15,stam:raced?.3:.1,es:raced?.3:.12,tof:raced?.2:0,going:raced?.15:0,sound:.25}))h.known[k]=Math.max(h.known[k]||0,v);
  G.offers.push({id:'of'+h.id,name,h,why,until:nowAbs()+2});G.lastOffer=nowAbs();
  news(`${name} ${why==='new'?'would like you to train':why==='wish'?'is so pleased they want to send you':'is thrilled with the results and wants to send you'} ${h.name}, a ${h.age}yo ${SEXN[h.sex]}${h.rt?` rated ${h.rt}`:h.rec.s?', a maiden':', unraced'}. Accept or decline it on the Stable page.`);
}
function acceptOffer(id){
  const o=(G.offers||[]).find(x=>x.id===id);if(!o)return null;if(!hasRoom())return 'Your stable is full';
  G.offers=G.offers.filter(x=>x!==o);const h=o.h;h.trainer='me';G.horses.push(h);famMark(o.name);mood(o.name,o.why==='new'?0:3);(G.offerCool=G.offerCool||{})[o.name]=nowAbs()+10;
  news(`${h.name} arrives from ${o.name}.`);return null;
}
function declineOffer(id,lapsed){
  const o=(G.offers||[]).find(x=>x.id===id);if(!o)return;G.offers=G.offers.filter(x=>x!==o);(G.offerCool=G.offerCool||{})[o.name]=nowAbs()+10;
  const known=ownersList().some(x=>x.name===o.name);if(known)mood(o.name,-5);
  news(lapsed?`${o.name}'s offer of ${o.h.name} lapsed, so it went to another stable.`:`You declined ${o.h.name} from ${o.name}${known?'. They were a little disappointed':''}.`);
}
function offersWeekly(){for(const o of [...(G.offers||[])])if(nowAbs()>o.until)declineOffer(o.id,true);}

/* ---- overseas horses-in-training sales: tried European horses, imported after the sale ---- */
const CURSYM={EUR:['€',''],GNS:['','gns'],GBP:['£','']};
function localPrice(aud,cur){const v=aud/CONFIG.currencies[cur],r=Math.round(v/1000)*1000,[a,b]=CURSYM[cur]||['',cur];return `${a}${r.toLocaleString('en-AU')}${b}`;}
function importCost(rg){const R=CONFIG.regions[rg];return Math.round((R.flight*.45+R.qWeekly*(R.preQ+R.postQ))/500)*500;}
const importWeeks=rg=>{const R=CONFIG.regions[rg];return R.preQ+R.postQ+1;};
/* one tried-horse lot; a star is a proven Group horse, well above the rest of the catalogue */
function hitLot(sale,k,star){
    const sk=staffSkill('agent'),bred=sale.rg==='FR'?['FR','FR','FR','GB','IRE']:['GB','GB','IRE','IRE','FR','GER'];
    const age=pick([3,3,3,4,4,5]),stam=sale.eve?clamp(.12+rnd()*.85):clamp(.45+rnd()*.5),ab=star?Math.max(sale.ab[0]+16,104)+rnd()*8:clamp(sale.ab[0]+gauss()*sale.ab[1],58,112),sire=pick(G.sires);
    const h=genHorse({sire,age,talent:1,loc:G.home,cond:60,status:'training'});
    h.talent=clamp(ab/ageCurve(age+(G.week-1)/52,h.peak),36,130);h.stam=stam;h.bestDist=Math.round((1000+stam*2000)/100)*100;
    const sfx=pick(bred);h.name=`${h.name} (${sfx})`;h.bredIn=sfx;h.trainer='sale';h.hit=sale.rg;
    h.sireName=sfx==='FR'?`${pick(['Val','Roi','Mont','Bois','Grand','Saint','Beau','Prince'])} ${pick(['Doré','Royal','Lumière','Fontaine','Rouge','Céleste','Noble','Vaillant'])}`:`${pick(['Kings','Castle','Lough','Glen','Harbour','Northern','Highland','Silver'])} ${pick(['Arden','Moor','Ridge','Crest','Vale','Warden','Approach','Lantern'])}`;
    h.rt=Math.round(clamp(ab+gauss()*2.5,55,118));
    const s=ri(4,14),w=Math.max(1,Math.min(s-1,Math.round(s*(.12+(ab-sale.ab[0]+10)/80)+gauss())));
    h.rec={s,w:star?Math.max(w,ri(3,5)):w,p:ri(1,Math.max(1,Math.round(s*.25))),t:ri(0,2)};if(star){h.rec.s=Math.max(h.rec.s,h.rec.w+2);h.headline=true;}
    const pos=()=>String(Math.round(clamp(4-(ab-sale.ab[0])/6+gauss()*2.2,2,9)));let f=Array.from({length:5},pos);f[ri(0,4)]='1';if(w>=2)f[ri(0,4)]='1';if(star){f[ri(0,4)]='1';f[ri(0,4)]='1';}h.form=f.join('');
    h.lastRun=null;h.cond=60;h.fatigue=0;h.load=0;
    h.known.tal=.45+sk*.3;h.known.stam=.55+sk*.25;h.known.es=.35+sk*.2;h.known.going=.35;h.known.dir=.15;h.known.sound=.35+sk*.35;
    h.vet=h.sound<.5?'Joint chips noted':h.sound<.6?'Minor wind issue':'Clean';
    let v=20000*Math.exp((ab-70)*.105)*(1+.45*Math.max(0,stam-.6))*(age===5?.75:age===4?.95:1)*sale.mult*Math.exp(gauss()*(star?.15:.3));
    if(sale.eve)londonLot(h,sale,star);   // the Goffs London Sale: race-fit, most entered at Royal Ascot (career43)
    eyeLook(h);return {lot:k+1,h,value:Math.round(v/1000)*1000,reserve:Math.round(v*.55/1000)*1000,state:'open',sold:0,buyer:null};
}
const hitStars=sale=>sale.mult>=1.2||sale.lots>=25?2:1;
function genHitSale(sale){
  const lots=[],stars=new Set();while(stars.size<hitStars(sale))stars.add(Math.floor(rnd()*sale.lots));
  for(let k=0;k<sale.lots;k++)lots.push(hitLot(sale,k,stars.has(k)));
  G.sale={...sale,season:G.season,lots,heads:1};
}
function startImport(h,rg){const c=importCost(rg);hbook(h,`${h.name}: flight and quarantine from ${CONFIG.regions[rg].name}`,-c);
  h.loc=G.home;h.status='quarantine';h.training='easy';h.imp={rg,left:importWeeks(rg)};
  news(`${h.name} will fly out of ${CONFIG.regions[rg].name} after pre-export quarantine, then quarantine here: in your stable in about ${h.imp.left} weeks.`);}
function importsWeekly(){for(const h of G.horses)if(h.imp&&h.trainer==='me'){h.imp.left--;if(h.imp.left<=0){const yr=h.imp.yr;h.imp=null;h.loc=G.home;h.joinedA=nowAbs();if(!yr)h.status='training';news(yr?`${h.name} has landed and joins the yearlings at home.`:`${h.name} is out of quarantine and settling into the stable.`);}}}
