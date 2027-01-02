/* ================= Career 29: the Karaka yearling sale in New Zealand (yearlings flown to Australia) and the Inglis Ready2Race breeze-up sale =================
   Karaka: late January, the week after the Karaka Millions; every yearling bought there can run in the Karaka Millions 2YO and 3YO.
   Inglis Ready2Race: Riverside Stables, Sydney, the Thursday before The Everest; 2YOs breezed beforehand at Warwick Farm, Taupo and Wangaratta.
   Sale names are Mitchell's call (December 2026): the Inglis name for this sale, the place name for Karaka. */
CONFIG.sales.push({wk:27,id:'karaka',nm:'Karaka Yearling Sale',st:'Karaka, New Zealand',rg:'NZ',cur:'NZD',type:'yearling',lots:32,mult:.65});
{const r=CONFIG.sales.find(s=>s.id==='rtr');if(r)Object.assign(r,{wk:12,nm:'Inglis Ready2Race Sale',st:'NSW',lots:30,mult:.8});}   // the old Ready to Run Sale becomes the real one
CONFIG.sales.sort((a,b)=>a.wk-b.wk);
{const k=CONFIG.overseas.find(o=>o.nm==='Karaka Millions 2YO');if(k)k.saleGrad='karaka';}
if(!CONFIG.overseas.some(o=>o.nm==='Karaka Millions 3YO'))CONFIG.overseas.push({wk:26,rg:'NZ',tr:'Ellerslie',nm:'Karaka Millions 3YO',d:2100,cur:'NZD',p:1500000,dir:'clockwise',age:3,saleGrad:'karaka'});
CURSYM.NZD=['NZ$',''];
const BREEZE_AT=['Warwick Farm','Taupo','Wangaratta'];
/* what a lot gets from its sale: NZ-bred yearlings wait in New Zealand; ready-to-run 2YOs come with a breeze-up time, and the market chases the clock */
function lotExtras(sale,l){const h=l.h;
  if(sale.rg==='NZ'&&sale.type==='yearling'){if(!/\(NZ\)$/.test(h.name))h.name=`${h.name} (NZ)`;h.bredIn='NZ';h.loc='OS:NZ';}
  if(sale.rg==='IRE'&&sale.type==='yearling')orbyLot(h);   // the Goffs Orby Sale (career43)
  if(sale.type==='rtr'&&h.breeze==null){h.breeze=+clamp(11.15-(h.talent-75)*.022-((h.es??.5)-.5)*.9+gauss()*.2,9.9,12.3).toFixed(2);h.breezeAt=pick(BREEZE_AT);
    const f=Math.exp((10.9-h.breeze)*.55);l.value=Math.round(l.value*f/1000)*1000;l.reserve=Math.round(l.value*.55/1000)*1000;}   // a fast breeze can flatter a horse, a slow one hide a good one
  return l;}
/* a yearling bought abroad flies home after the sale: you pay the freight (an owner pays for their own), and it joins your yearlings in a few weeks */
function saleImport(h,rg){const c=importCost(rg),own=h.share===0;if(!own)hbook(h,`${h.name}: flight from ${CONFIG.regions[rg].name}`,-c);
  h.loc='OS:'+rg;h.imp={rg,left:importWeeks(rg),yr:true};
  news(`${h.name} flies out of ${CONFIG.regions[rg].name} after the sale${own?` (${h.owner} pays the freight)`:`, ${moneyK(c)} for the flight`}, and reaches your stable in about ${h.imp.left} weeks.`);}
/* horses already booked for the Karaka Millions before it was limited to Karaka graduates keep their start */
function sale29Load(){let ch=false;for(const h of G.horses||[])if(h.trip&&/^Karaka Millions/.test(h.trip.race)&&h.saleGrad!=='karaka'&&!h.karakaOK){h.karakaOK=true;ch=true;}return ch;}
