/* ================= Career 34: European tours: a horse travelling to Europe can line up more European races before it flies home ================= */
const EURO=['UK','IRE','FR'],TOUR_MAX=5,TOUR_GAP=[2,8],TOUR_GAP_FAR=[3,12],TOUR_HOP=8000;   // up to five races, two to eight weeks apart (three to twelve to fly on to another continent); a float between countries in Europe
const isTour=h=>!!(h&&h.trip&&h.trip.legs&&h.trip.legs.length);
function tourRaces(h){const t=h.trip;if(!t)return [];return [{race:t.race,rg:t.rg,wk:t.wk},...(t.legs||[])];}   // the races still to come, current first
function tourLastWk(h){const L=tourRaces(h);return L.length?L[L.length-1].wk:0;}
function tourWhy(h,o){   // can this race go on the end of the horse's trip?
  const t=h&&h.trip;if(!t)return 'Book a European race first';
  if(!tourGroup(t.rg)||!tourGroup(o.rg))return 'Tours are for races overseas';
  if(t.stage==='return')return 'Already on the way home';
  const L=tourRaces(h);if(L.some(x=>x.race===o.nm&&x.wk===o.wk))return 'Already on the tour';
  if(L.length+(t.done||[]).length>=TOUR_MAX)return `A tour has ${TOUR_MAX} races at most`;
  const lastRg=L[L.length-1].rg,far=tourFar(lastRg,o.rg),[g0,g1]=tourGapFor(lastRg,o.rg),gap=o.wk-tourLastWk(h);
  if(gap<g0)return gap<0?'Before the last race on the tour':gap===0?'Same week as the last race on the tour':far?`Too soon to fly on from ${CONFIG.regions[lastRg].name}: ${g0} weeks at least`:'Too soon after the last race';
  if(gap>g1)return `More than ${g1} weeks after the last race`;
  if(o.saleGrad){if(h.saleGrad!==o.saleGrad)return `${saleName(o.saleGrad)} graduates only`;}else if(h.rt<CONFIG.overseasMin.rating)return `Needs a rating of ${CONFIG.overseasMin.rating}+`;
  const ag=h.age+(o.next?1:0);if(o.age&&ag!==o.age)return `${o.age}YOs only`;if(o.minAge&&ag<o.minAge)return `${o.minAge}YOs and older only`;
  if(o.sex==='F'&&!['F','M'].includes(h.sex))return 'Fillies and mares only';
  if(h.injury)return 'Injured';return null;}
function tourExtra(h,o){const last=tourRaces(h).slice(-1)[0],R=CONFIG.regions[o.rg];   // what adding it costs on top: entry, the extra weeks of stabling, a float if it changes country
  const nom=Math.round(o.prizeAud*CONFIG.overseasMin.nomPct),stab=(o.wk-last.wk)*R.stable,hop=tourHop(last.rg,o.rg);return {nom,stab,hop,all:nom+stab+hop};}
function tourAdd(h,o){const why=tourWhy(h,o);if(why)return why;const t=h.trip,x=tourExtra(h,o);
  t.legs=t.legs||[];t.legs.push({race:o.nm,rg:o.rg,wk:o.wk,tr:o.tr});t.back=o.wk+1+CONFIG.regions[o.rg].postQ;t.cost=(t.cost||0)+x.stab+x.hop+x.nom;
  hbook(h,`${h.name}: nomination for the ${o.nm}`,-x.nom);
  const a=absWeek(G.season,o.wk),r=cardAt(a).find(y=>y.overseas&&y.nm===o.nm);
  if(r&&h.campaign){const c=h.campaign;c.steps.push({...stepOf(a,r,'goal'),tour:1});}
  else if(r&&!h.target){h.target={rid:r.id,season:r.season,wk:r.wk,nm:r.nm,tr:r.tr,st:r.st,d:r.d,cls:r.cls,prize:r.prize,dow:r.dow};h.plan='target';}
  news(`${h.name}'s ${tourName(h)}: ${tourRaces(h).map(y=>`${y.race} (${wkTxt(y.wk)})`).join(', then ')}. ${['F','M'].includes(h.sex)?'She':'He'} flies home after the last one and is back in work ${wkTxt(t.back)}.`);
  return null;}
function tourDrop(h,i){const t=h.trip;if(!t||!t.legs||!t.legs[i])return;const gone=t.legs.splice(i);   // drop a race and everything after it
  const last=tourRaces(h).slice(-1)[0];t.back=last.wk+1+CONFIG.regions[last.rg].postQ;
  if(h.campaign){const c=h.campaign;c.steps=c.steps.filter((s,k)=>k<c.i||!gone.some(g=>g.race===s.nm&&absWeek(G.season,g.wk)===s.a));}
  news(`${h.name}'s tour is cut short: ${gone.map(g=>g.race).join(' and ')} ${gone.length>1?'are':'is'} off. ${['F','M'].includes(h.sex)?'She':'He'} flies home after the ${last.race} and is back in work ${wkTxt(t.back)}.`);}
function tourNext(h){   // race week is over: on to the next race of the tour if there is one (true), or home (false)
  const t=h.trip;if(!t||!t.legs||!t.legs.length)return false;
  if(h.injury){news(`${h.name} is injured, so the rest of the tour (${t.legs.map(g=>g.race).join(', ')}) is off and ${['F','M'].includes(h.sex)?'she':'he'} flies home.`);
    if(h.campaign){const c=h.campaign;c.steps=c.steps.filter((s,k)=>k<=c.i||!s.tour);}t.legs=[];t.back=t.wk+1+CONFIG.regions[t.rg].postQ;return false;}
  (t.done=t.done||[]).push({race:t.race,rg:t.rg,wk:t.wk});const n=t.legs.shift(),from=t.rg;
  t.race=n.race;t.wk=n.wk;t.rg=n.rg;h.loc='OS:'+n.rg;
  if(n.rg!==from){const far=tourFar(from,n.rg);hbook(h,`${h.name}: ${tourTravel(from,n.rg)} from ${CONFIG.regions[from].name} to ${CONFIG.regions[n.rg].name}`,-tourHop(from,n.rg));h.fatigue=clamp((h.fatigue||0)+travelFatigue(h,far?2:1));
    news(`${h.name} ${far?'flies':'travels'} from ${CONFIG.regions[from].name} to ${CONFIG.regions[n.rg].name} for the ${n.race} (${wkTxt(n.wk)}).`);}
  else news(`${h.name} stays in ${CONFIG.regions[n.rg].name} for the ${n.race} (${wkTxt(n.wk)}).`);
  return true;}
