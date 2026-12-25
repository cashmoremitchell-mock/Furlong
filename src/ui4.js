/* ================= UI 4: career page, stud, owners, rivals, gear, tutorial ================= */
function drainToasts(){if(!G||!G.toasts||!G.toasts.length)return;const q=G.toasts.splice(0);let i=0;const nx=()=>{if(i<q.length){toast(q[i++]);setTimeout(nx,3400);}};nx();}
/* tutorial: a coach card on the screen the step belongs to */
const TUT=[
  {v:'home',t:'Welcome to your stable',b:'This is your home screen: your week, what needs doing and your horses at a glance. Tap a horse to open its profile: ratings, form and training.'},
  {v:'horse',t:'Reading a horse',b:'Ratings are out of 99, and faded bars mean the stable isn\'t sure yet. Training is on "Keep race-fit", so the foreman looks after fitness. Tap Find a race, or Races at the bottom, to find it one.'},
  {v:'calendar',t:'Finding a race',b:'Green dots mark meetings with races that suit the horse; gold coins are Group race days. Tap Enter on a race this week, or Target one further ahead.'},
  {v:'home',t:'You\'re entered',b:'Head to race day when you\'re ready. You can enter your other horse first if you like.'},
  {v:'raceday',t:'Race day',b:'Open the form guide, check the tips and the speed map, then Watch the race or Jockey it yourself.'},
  {v:'result',t:'That\'s a race',b:'Prize money and the jockey\'s notes are here. Finish the week to train, pay the bills and move on to next week.'}];
function coachHtml(view){
  if(!G||G.tut==null||G.tut>=TUT.length)return '';const s=TUT[G.tut];
  const v=view==='form'?'raceday':view;if(s.v!==v)return '';
  return `<div class="coach"><div><b>${s.t}</b><span class="note">Step ${G.tut+1} of ${TUT.length}</span></div><p>${s.b}</p><div class="row"><button class="btn sm ghost" data-act="tutSkip">Skip the guide</button></div></div>`;
}
function tutStep(n){if(G&&G.tut===n){G.tut++;if(G.tut>=TUT.length){G.tut=99;toast('You\'re on your own now. Sales and More have the rest. Good luck!');}}}

/* level chip */
function levelInfo(){const L=level(),a=xpFor(L),b=xpFor(L+1);return {L,pct:Math.round(clamp(((G.xp||0)-a)/(b-a))*100),toNext:b-(G.xp||0)};}

/* ---- career page: level, perks, goals ---- */
function careerHtml(){
  const li=levelInfo(),done=GOALS.filter(g=>G.goals[g.id]).length;
  return `<div class="card"><div class="row" style="justify-content:space-between"><div><div class="note">Trainer level</div><b style="font:700 44px/1 'Saira Condensed','Arial Narrow',sans-serif">${li.L}</b></div><div style="flex:1;min-width:160px;max-width:420px"><div class="bar" style="height:10px"><i style="width:${li.pct}%"></i></div><div class="note" style="margin-top:4px">${(G.xp||0).toLocaleString()} XP · ${li.toNext.toLocaleString()} to level ${li.L+1}</div></div></div>
  <div class="kpis"><div>${boxes()}<small>Stable boxes</small></div><div>${inWorkCount()}<small>Horses in work</small></div><div>${done}/${GOALS.length}<small>Goals</small></div><div>${DF().nm}<small>Difficulty</small></div></div>
  <p class="note">XP comes from runners, placings and wins (bigger races give far more), goals and season awards. Every level gives two skill points. Stable boxes start at 4 and grow as you climb, slowly at first, then faster, with big jumps at levels 18 and 35${(n=>n?`. Next box at level ${n}`:'')(nextBoxLv())}.</p></div>
  ${career16Html()}
  ${tskHtml()}
  <h2 style="font-size:24px;margin:18px 0 8px">Perks</h2><div class="list">${PERKS.map(p=>`<div class="li ${li.L>=p.lv?'':'off'}"><div><div class="t">${esc(p.txt)}</div><div class="s">Level ${p.lv}</div></div>${li.L>=p.lv?'<span class="pill g">Unlocked</span>':`<span class="pill">Level ${p.lv}</span>`}</div>`).join('')}</div>
  ${milesHtml()}<h2 style="font-size:24px;margin:18px 0 8px">Goals</h2><div class="list">${GOALS.map(g=>{const d=G.goals[g.id];return `<div class="li ${d?'':'off'}"><div><div class="t">${d?'✓ ':''}${esc(g.nm)}</div><div class="s">${g.xp} XP${g.cash?` · ${moneyK(g.cash)} bonus`:''}${d?` · done week ${d.w}, ${d.s}/${String(d.s+1).slice(2)}`:''}${g.prog&&!d?` · ${g.prog()}`:''}</div></div>${d?'<span class="pill g">Done</span>':''}</div>`;}).join('')}</div>`;
}

/* ---- stud ---- */
function studHtml(){
  const open=coveringOpen(),mares=G.mares,studs=(G.studs||[]).map(id=>G.sires.find(s=>s.id===id)).filter(Boolean),young=G.horses.filter(h=>h.trainer==='me'&&(h.status==='foal'||(h.status==='breaking'&&h.bred)));
  return `<div class="card"><b style="font-size:18px">Breeding season ${open?'<span class="pill g">Open now</span>':`<span class="pill">Weeks ${COVER.from}–${COVER.to}</span>`}</b>
  <p class="note">Retire a mare to the broodmare paddock, or a stallion with a good record to stud, from its profile. In the breeding season book each mare to a stallion. Foals arrive at the start of next season, are broken in as yearlings and race as two-year-olds.</p></div>
  <h2 style="font-size:24px;margin:18px 0 8px">Broodmares <small class="mute" style="font:500 14px Figtree">${mares.length}</small></h2>
  ${mares.length?`<div class="list">${mares.map((m,i)=>{const s=m.cover&&G.sires.find(x=>x.id===m.cover.sireId);return `<div class="li"><div><div class="t">${silksSvg(m.silks,22)} ${esc(m.name)}</div><div class="s">${m.age}yo · ${m.wins} wins${m.stakes?`, ${m.stakes} stakes`:''} · class at her best ${r99(toClass(m.talent))} · ${m.foals} foal${m.foals===1?'':'s'}${(m.share??1)<1?` · you own ${Math.round(m.share*100)}%`:''}${s?` · booked to ${esc(s.name)}`:''}</div></div>${open&&!m.cover?`<button class="btn sm pri" data-act="coverSheet" data-i="${i}">Book a stallion</button>`:s?'<span class="pill y">In foal soon</span>':''}</div>`;}).join('')}</div>`:'<div class="empty">No broodmares yet.</div>'}
  ${mareMktHtml()}<h2 style="font-size:24px;margin:18px 0 8px">Your stallions</h2>
  ${studs.length?`<div class="list">${studs.map(s=>`<div class="li"><div><div class="t">${esc(s.name)}</div><div class="s">Fee ${moneyK(s.fee)}${(s.share??1)<1?` · you own ${Math.round(s.share*100)}%`:''} · ${s.run} runners, ${s.win} winners, ${s.sw} stakes winners · paid in week ${COVER.to}</div></div><span class="pill g">At stud</span></div>`).join('')}</div>`:'<div class="empty">No stallions at stud. Colts and horses rated 85+ or with a stakes win can retire to stud.</div>'}
  ${young.length?`<h2 style="font-size:24px;margin:18px 0 8px">Young stock</h2><div class="cards">${young.map(horseCard).join('')}</div>`:''}`;
}
function coverSheet(i){
  const m=G.mares[i];if(!m)return;const list=sireChoices();
  openSheet(`${sheetHead('Book '+esc(m.name))}<p class="note" style="margin-top:0">Pick a stallion. Quality drives a foal's class, and stamina and speed blend from both parents.${hasPerk('topsires')?'':` The very top stallions open at level ${perkLv('topsires')}.`}</p>
  <div class="list">${list.map(s=>`<div class="li"><div><div class="t">${esc(s.name)}${s.owned?' <span class="pill g">Yours</span>':''}</div><div class="s">Quality ${r99(s.q*100)} · ${s.stam>.55?'stamina':s.stam<.06?'speed':'versatile'} sire · ${s.run} runners, ${s.win} winners, ${s.sw} stakes winners</div></div><button class="btn sm pri" data-act="cover" data-i="${i}" data-v="${s.id}">${(()=>{const f=Math.round((s.owned?s.fee*(1-(s.share??1)):s.fee)*(m.share??1));return f?moneyK(f):'Free';})()}</button></div>`).join('')}</div>`);
}

/* ---- owners ---- */
function ownersHtml(){
  const os=ownersList();
  return `${offersHtml()}${offerSetting()}${famousHtml()}<p class="note" style="margin-top:0">Every owner is one of five kinds, and each takes results differently. Winners make them all happy; long gaps without racing, losses and injuries wear them down, some much faster than others. Now and then an owner has a wish for their horse, and what they ask for depends on the kind of owner: meet it in time and they're thrilled (and may send another), miss it and they sour. Unhappy owners take their horses elsewhere, happy ones send you more.</p>
  <details style="margin:0 0 12px"><summary class="note" style="margin:0;cursor:pointer"><b>The five kinds of owner</b></summary><div class="list" style="margin-top:6px">${Object.values(OWNER_TYPES).filter(T=>!T.special).map(T=>`<div class="li" style="grid-template-columns:1fr"><div><div class="t">${esc(T.nm)}</div><div class="s">${esc(T.blurb)}</div></div></div>`).join('')}</div></details>
  ${os.length?`<div class="list">${os.map(o=>`<div class="card"><div class="row" style="justify-content:space-between"><b style="font-size:18px">${esc(o.name)}</b><span class="pill ${o.mood>=60?'g':o.mood>=40?'':'r'}">${moodWord(o.mood)}</span></div>
    <div class="row" style="gap:6px;margin-top:4px"><span class="pill b">${esc(OWNER_TYPES[o.type].nm)}</span><span class="note" style="margin:0">${esc(OWNER_TYPES[o.type].blurb)}</span></div>
    <div class="bar" style="margin:8px 0"><i style="width:${Math.round(o.mood)}%;background:${o.mood>=60?'var(--good)':o.mood>=40?'var(--gold2)':'var(--bad)'}"></i></div>
    <div class="note">${o.hs.map(h=>esc(h.name)).join(', ')}</div>${wishLine(o.name)}</div>`).join('')}</div>`:'<div class="empty">No outside owners yet. Syndicate a purchase or buy for an owner from Sales.</div>'}`;
}

/* ---- rivals ---- */
function h2hFor(rid){const out=[];for(const h of myHorses()){const v=(G.h2h||{})[h.id+'|'+rid];if(v)out.push({h,v});}return out;}
function rivalsHtml(){return rivalryHtml()+rivalsHtml0();}
function rivalsHtml0(){
  const stars=[...G.elite].filter(h=>h.age>=2).sort((a,b)=>abilityOf(b)-abilityOf(a)).slice(0,24);
  return `<p class="note" style="margin-top:0">The stars you'll meet in stakes races. Tap one for its profile and your head-to-head record.</p>
  <div class="list">${stars.map(h=>{const tr=G.rivals.find(r=>r.id===h.trainer),hh=h2hFor(h.id),w=hh.reduce((a,x)=>a+x.v[0],0),l=hh.reduce((a,x)=>a+x.v[1],0);
    return `<div class="li click" data-act="rival" data-id="${h.id}" style="cursor:pointer"><div><div class="t">${silksSvg(h.silks,22)} ${esc(h.name)}</div><div class="s">${h.age}yo ${SEXN[h.sex]} · rated ${h.rt||'—'} · ${esc(tr?tr.name:'')} · form ${esc(h.form||'—')}${hh.length?` · you ${w}-${l}`:''}</div></div><span class="grade">${GSHORT[gradeOf(abilityOf(h))]}</span></div>`;}).join('')}</div>`;
}
function rivalSheet(id){
  const h=G.elite.find(x=>x.id===id);if(!h)return;const tr=G.rivals.find(r=>r.id===h.trainer),hh=h2hFor(id),s=sireOf(h);
  const bd=Math.round(h.bestDist/100)*100;
  openSheet(`${sheetHead(`${silksSvg(h.silks,34)} ${esc(h.name)}`)}<div class="mute">${h.age}yo ${SEXN[h.sex]} · by ${esc(s.name)} · trained by ${esc(tr?tr.name:'—')} in ${esc(locName(h.loc))}</div>
  <div class="kpis"><div>${h.rt||'—'}<small>Rating</small></div><div>${h.rec.s}: ${h.rec.w}-${h.rec.p}-${h.rec.t}<small>Record</small></div><div>${GSHORT[gradeOf(abilityOf(h))]}<small>Standard</small></div><div>~${bd}m<small>Best trip</small></div><div>${styleWord(h.es)}<small>Style</small></div></div>
  <div class="row" style="margin-top:10px"><button class="btn" data-act="offer" data-id="${h.id}">Make an offer</button><button class="btn" data-act="compareRival" data-id="${h.id}">Compare with yours</button></div>
  <h3 class="h3">Head to head</h3>${hh.length?`<div class="list">${hh.map(x=>`<div class="li"><div><div class="t">${esc(x.h.name)}</div><div class="s">Finished ahead ${x.v[0]} time${x.v[0]===1?'':'s'}, behind ${x.v[1]}</div></div><b class="${x.v[0]>x.v[1]?'good':x.v[0]<x.v[1]?'bad':''}">${x.v[0]}-${x.v[1]}</b></div>`).join('')}</div>`:'<div class="empty">None of your horses has met it yet.</div>'}
  <h3 class="h3">Recent runs</h3>${(h.last||[]).length?`<div class="list">${h.last.map(x=>`<div class="li"><div><div class="t">${esc(x.nm)}</div><div class="s">Week ${x.w}, ${x.s}/${String(x.s+1).slice(2)}</div></div><b class="${x.pos===1?'gold':''}">${ordN(x.pos-1)} of ${x.n}</b></div>`).join('')}</div>`:`<p class="note">Form line ${esc(h.form||'—')}.</p>`}`);
}

/* ---- gear and the stud/geld options on the profile ---- */
function retireSheet(id){
  const h=hById(id);if(!h)return;const mare=['F','M'].includes(h.sex)&&h.age>=3,stud=canStud(h),sh=myShare(h),pc=Math.round(sh*100),own=h.owner||'its owners';
  const shareNote=sh<=0?` ${esc(own)} own${h.owner?'s':''} ${h.sex==='F'||h.sex==='M'?'her':'him'}, so the breeding is theirs: no foals or fees for you.`:sh<1?` You own ${pc}%, so you get ${pc}% of each foal and of the fees, and pay ${pc}% of the costs.`:'';
  openSheet(`${sheetHead('Retire '+esc(h.name))}${sendOffHtml(h)}<div class="list">
  ${mare?`<div class="li"><div><div class="t">To the broodmare paddock</div><div class="s">${sh<=0?'Off to the owners\' broodmare paddock.':`Breed from her each season. Agistment about ${money(130*sh*CONFIG.states[G.home].costMult)}/week.`}${shareNote}</div></div><button class="btn sm pri" data-act="retireMare" data-id="${h.id}">${sh<=0?'Retire':'Breed'}</button></div>`:''}
  ${stud?`<div class="li"><div><div class="t">Stand at stud</div><div class="s">${sh<=0?`Service fee about ${moneyK(studFee(h))}, paid to the owners.`:`Service fee about ${moneyK(studFee(h))}. Earns fees from outside mares each season and covers your own mares ${sh<1?'at a discount':'free'}.`}${shareNote}</div></div><button class="btn sm pri" data-act="retireStud" data-id="${h.id}">${sh<=0?'Retire':'Stud'}</button></div>`:['C','H'].includes(h.sex)?'<p class="note">Colts need a rating of 85+ or a stakes win to stand at stud.</p>':''}
  ${retireExtraHtml(h)}<div class="li"><div><div class="t">Retire from racing</div><div class="s">A quiet life in the paddock. Leaves the stable.</div></div><button class="btn sm" data-act="retireYes" data-id="${h.id}">Retire</button></div></div>`);
}

/* ---- entry preview: weight and an early market ---- */
function entryPreview(h,r,jid){
  // the same three likely fields every time for a given race, so the estimate doesn't jump around between looks
  const prev=rndSrc;
  try{let w=0,first=null;for(let k=0;k<3;k++){rndSrc=mulberry(hash(r.id+':pv'+k));const f=buildField(r,[{hid:h.id,jid,tac:'auto'}]),an=analyse(fieldInput(r,f),GAMEW,{sims:300,seed:7+k}),i=f.findIndex(e=>e.mine),row=an.rows[i];w+=row.win/3;if(!first)first={wt:f[i].wt,st:row.st,n:f.length};}
    return {...first,odds:priceOf(w),win:w};}catch(e){return null;}finally{rndSrc=prev;}
}
