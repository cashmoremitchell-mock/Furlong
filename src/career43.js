/* ================= CAREER 43: the Goffs Orby Sale and the Goffs London Sale =================
   Orby: Goffs' flagship yearling sale at Kildare Paddocks, Co. Kildare, at the turn of September into October, the week before the
   Arc. Priced in euros. The yearlings are Irish-bred, by sires standing in Europe, and fly to Australia through quarantine after the
   sale, then join your yearlings.
   London: a small sale of horses in training held in Kensington Palace Gardens on the eve of Royal Ascot. Priced in pounds, about two
   dozen lots, and most are already entered at Royal Ascot: the buyer takes the entry over on the spot, so the horse stays in England,
   runs that week in your colours, then flies home through quarantine.
   The sale names are Mitchell's call (January 2027): the Goffs names, no logos. */
CONFIG.sales.push({wk:9,id:'orby',nm:'Goffs Orby Sale',st:'Kildare Paddocks, Ireland',rg:'IRE',cur:'EUR',type:'yearling',lots:30,mult:.9});
CONFIG.sales.push({wk:47,id:'london',nm:'Goffs London Sale',st:'Kensington Palace Gardens, London',rg:'UK',cur:'GBP',type:'hit',lots:24,mult:1.6,ab:[94,7],eve:'Royal Ascot'});
CONFIG.sales.sort((a,b)=>a.wk-b.wk);

/* an Orby yearling: Irish-bred, by a sire standing in Europe, waiting in Ireland until it flies */
const ORBY_SIRE=[['Kildare','Lough','Glen','Castle','Harbour','Emerald','Shannon','Wicklow','Tara','Silver','Highland','Northern'],['Arden','Moor','Ridge','Crest','Vale','Warden','Lantern','Spire','Crown','Bay','Approach','Gate']];
function orbyLot(h){h.dam=intlName(INTL_NAMES.IRE?'IRE':'UK',new Set());   // an Irish mare, not one of the families you know
  if(h.fam){h.fam=undefined;h.damRec=pick(['Won 2 races','Placed 3 times','Listed winner, dam of 2 winners','Won 3 races','Unraced']);}
  if(!/\(IRE\)$/.test(h.name))h.name=`${h.name} (IRE)`;h.bredIn='IRE';h.loc='OS:IRE';h.sireName=`${pick(ORBY_SIRE[0])} ${pick(ORBY_SIRE[1])}`;}

/* a London lot: race-fit, and usually entered at Royal Ascot that week in a race that suits its age, sex, trip and class */
function londonLot(h,sale,star){
  h.cond=Math.round(84+rnd()*9);h.fatigue=0;
  if(!star&&rnd()<.25)return;   // a few come without an engagement, as racing or breeding prospects
  const ok=o=>(!o.age||o.age===h.age)&&(!o.minAge||h.age>=o.minAge)&&(!o.sex||['F','M'].includes(h.sex));
  const cand=CONFIG.overseas.filter(o=>o.wk===sale.wk&&o.rg===sale.rg&&o.tr==='Ascot'&&ok(o));if(!cand.length)return;
  const g1=o=>!o.c||o.c==='G1',score=o=>Math.abs((h.bestDist||1600)-o.d)/300+(g1(o)?(h.rt<95?1.5:h.rt<102?.6:0):0)+(o.c==='G2'&&h.rt>=110?1:0)+(o.hcp&&h.rt>=100?1.5:0)+rnd()*.8;
  h.eng=cand.sort((a,b)=>score(a)-score(b))[0].nm;}

/* bought in London with an entry: the horse stays in England and runs in it this week, then comes home through quarantine.
   Returns false when there is nothing to run in (no entry, or Royal Ascot is over), and it is imported in the usual way. */
function londonTakeOver(h){
  const eng=h.eng;if(!eng||G.sale.id!=='london')return false;
  const r=G.card.find(x=>x.overseas&&x.nm===eng&&x.st==='OS:'+G.sale.rg);
  if(!r||G.done[r.id]){h.eng=null;return false;}
  const rg=CONFIG.regions[G.sale.rg];h.loc='OS:'+G.sale.rg;h.status='training';h.imp=null;
  h.trip={race:eng,rg:G.sale.rg,wk:G.week,depart:G.week,back:G.week+1+rg.postQ,stage:'abroad',cost:0,london:true};
  const why=eligible(h,r);
  if(!why){enterRace(h,r,null,'auto');news(`${h.name} stays in England and runs in the ${eng} at Royal Ascot this week in your colours. Book its jockey on race day; it flies home afterwards.`);}
  else news(`${h.name} stays in England for the ${eng} at Royal Ascot, but can't run this week (${why.toLowerCase()}). It flies home after the meeting.`);
  (G.toasts||(G.toasts=[])).push(`${h.name} runs in the ${eng} at Royal Ascot this week.`);
  return true;}
