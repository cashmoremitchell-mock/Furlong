/* ================= UI 15: the home screen, the stable list, the menus, the trainer's look, jockeys by state, the premierships, the assistant switch ================= */

/* ---- the trainer's look ---- */
const LOOK_OPTS={
  skin:['#f3d2b3','#e2b590','#c68c5a','#9a6440','#5c3a24'],
  hair:['#1f1a17','#4a3324','#7a5230','#b07a3c','#d8b36a','#9a9a9a','#e8e8e8','#8e2f1c'],
  style:[['short','Short'],['side','Side part'],['long','Long'],['bun','Bun'],['bald','Bald']],
  beard:[['none','None'],['stubble','Stubble'],['beard','Beard'],['moustache','Moustache']],
  outfit:[['suit','Suit'],['jacket','Blazer'],['dress','Dress']],
  suit:['#1f2a44','#3b3f45','#2f4a3a','#5a4632','#7a1f2b','#d9d2c2','#14532d','#3a2a55'],
  hat:[['none','No hat'],['fedora','Trilby'],['akubra','Akubra'],['cap','Cap']],
  glasses:[['none','None'],['round','Glasses'],['sun','Sunglasses']]};
function lookInit(){if(!G||G.look)return false;G.look={skin:'#e2b590',hair:'#4a3324',style:'short',beard:'none',outfit:'suit',suit:'#1f2a44',tie:(G.silks&&G.silks.c1)||'#14532d',hat:'fedora',glasses:'none'};return true;}
const lookOf=()=>G.look||(lookInit(),G.look);
function shade(c,k){const n=parseInt(String(c).slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return '#'+((f(n>>16)<<16)|(f((n>>8)&255)<<8)|f(n&255)).toString(16).padStart(6,'0');}
function trainerSvg(L,size){ // a head-and-shoulders portrait from the trainer's look
  L=L||lookOf();const sk=L.skin,hr=L.hair,su=L.suit,dk=shade(su,.72),ti=L.tie||'#c9a227',dress=L.outfit==='dress',hat=L.hat||'none';
  const hairBack={long:`<path d="M34 54c-4 26 2 46 10 54h32c8-8 14-28 10-54z" fill="${hr}"/>`,bun:`<circle cx="60" cy="27" r="10" fill="${hr}"/>`}[L.style]||'';
  const hairTop={short:`<path d="M38 50c0-18 10-27 22-27s22 9 22 27c-4-8-12-12-22-12s-18 4-22 12z" fill="${hr}"/>`,
    side:`<path d="M37 52c-1-19 10-29 23-29 14 0 24 9 23 28-6-10-16-15-30-13-6 1-11 6-16 14z" fill="${hr}"/>`,
    long:`<path d="M36 56c-2-21 9-33 24-33s26 12 24 33c-3-12-12-19-24-19s-21 7-24 19z" fill="${hr}"/>`,
    bun:`<path d="M38 50c0-17 10-25 22-25s22 8 22 25c-4-7-12-11-22-11s-18 4-22 11z" fill="${hr}"/>`,bald:`<path d="M39 46c2-6 5-9 8-10M81 46c-2-6-5-9-8-10" stroke="${hr}" stroke-width="3" fill="none"/>`}[L.style]||'';
  const beard={stubble:`<path d="M44 66c2 14 9 21 16 21s14-7 16-21c-5 6-10 8-16 8s-11-2-16-8z" fill="${hr}" opacity=".35"/>`,beard:`<path d="M42 62c1 18 9 27 18 27s17-9 18-27c-4 8-10 11-18 11s-14-3-18-11z" fill="${hr}"/>`,
    moustache:`<path d="M51 72c3-3 6-3 9-1 3-2 6-2 9 1-3 1-6 1-9 0-3 1-6 1-9 0z" fill="${hr}"/>`}[L.beard]||'';
  const glasses={round:`<g fill="none" stroke="#222" stroke-width="1.8"><circle cx="52" cy="59" r="5.5"/><circle cx="68" cy="59" r="5.5"/><path d="M57.5 59h5M46.5 58l-5-2M73.5 58l5-2"/></g>`,
    sun:`<g fill="#141414" stroke="#141414" stroke-width="1.5"><rect x="45" y="55" width="13" height="8" rx="3"/><rect x="62" y="55" width="13" height="8" rx="3"/><path d="M58 58h4M45 57l-4-2M75 57l4-2" fill="none"/></g>`}[L.glasses]||'';
  const hats={fedora:`<g><ellipse cx="60" cy="36" rx="34" ry="7" fill="${shade(su,.55)}"/><path d="M40 36c0-14 8-22 20-22s20 8 20 22z" fill="${shade(su,.62)}"/><path d="M40.6 31h38.8v4H40.6z" fill="${ti}"/></g>`,
    akubra:`<g><ellipse cx="60" cy="37" rx="38" ry="8" fill="#6b4a2b"/><path d="M39 37c0-15 9-24 21-24s21 9 21 24c-6-3-14-4-21-4s-15 1-21 4z" fill="#7d5733"/><path d="M40 31.5c12-3 28-3 40 0v3c-12-2-28-2-40 0z" fill="#3a2614"/></g>`,
    cap:`<g><path d="M38 40c0-15 10-23 22-23s22 8 22 23z" fill="${ti}"/><path d="M60 40h30c0 4-8 6-14 6H58z" fill="${shade(ti,.7)}"/></g>`}[hat]||'';
  const body=dress?`<path d="M14 140c2-26 18-38 46-38s44 12 46 38z" fill="${su}"/><path d="M44 104c4 10 10 14 16 14s12-4 16-14" fill="${sk}"/><path d="M40 106c6 8 12 12 20 12s14-4 20-12" fill="none" stroke="${dk}" stroke-width="3"/>`
    :`<path d="M12 140c2-27 18-38 48-38s46 11 48 38z" fill="${su}"/><path d="M48 103l12 37 12-37c-4-1-8-1-12-1s-8 0-12 1z" fill="#f4f4f2"/>`+
     `<path d="M56 106l4 3 4-3 2 6-3 3 3 22-6 3-6-3 3-22-3-3z" fill="${ti}"/><path d="M48 103l12 37-16-12-6-20zM72 103l-12 37 16-12 6-20z" fill="${dk}"/>${L.outfit==='jacket'?`<rect x="78" y="118" width="12" height="3" rx="1" fill="#f4f4f2"/>`:''}`;
  return `<svg viewBox="0 0 120 140" width="${size}" height="${Math.round(size*140/120)}" aria-hidden="true" class="trsvg">
    <defs><radialGradient id="trbg" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#2c6b52"/><stop offset="1" stop-color="#0b241d"/></radialGradient></defs>
    <rect width="120" height="140" rx="16" fill="url(#trbg)"/>${hairBack}${body}<path d="M52 86h16v18c-3 3-13 3-16 0z" fill="${shade(sk,.9)}"/>
    <ellipse cx="38.5" cy="60" rx="4" ry="6" fill="${shade(sk,.93)}"/><ellipse cx="81.5" cy="60" rx="4" ry="6" fill="${shade(sk,.93)}"/>
    <ellipse cx="60" cy="58" rx="21.5" ry="26" fill="${sk}"/>${hairTop}${beard}
    <g fill="#1b1b1b"><ellipse cx="52" cy="59" rx="2.2" ry="2.6"/><ellipse cx="68" cy="59" rx="2.2" ry="2.6"/></g>
    <path d="M47 52.5c3-2 7-2 9 0M64 52.5c2-2 6-2 9 0" stroke="${shade(hr,.9)}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M60 60v9" stroke="${shade(sk,.8)}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M53 76c4 3 10 3 14 0" stroke="#7a3b2e" stroke-width="2.2" fill="none" stroke-linecap="round"/>${glasses}${hats}</svg>`;
}
function lookSheet(){
  const L=lookOf(),sw=(k,arr)=>`<div class="swatches">${arr.map(c=>`<button class="sw" style="background:${c}" aria-label="${c}" aria-pressed="${L[k]===c}" data-act="lookSet" data-k="${k}" data-v="${c}"></button>`).join('')}</div>`,
    seg=(k,arr)=>`<div class="seg">${arr.map(([v,l])=>`<button aria-pressed="${L[k]===v}" data-act="lookSet" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
  openSheet(`${sheetHead('Your look')}<div class="lookwrap"><div id="lookPrev">${trainerSvg(L,150)}</div><div class="lookopts">
    <h4>Skin</h4>${sw('skin',LOOK_OPTS.skin)}<h4>Hair</h4>${sw('hair',LOOK_OPTS.hair)}${seg('style',LOOK_OPTS.style)}<h4>Facial hair</h4>${seg('beard',LOOK_OPTS.beard)}
    <h4>Outfit</h4>${seg('outfit',LOOK_OPTS.outfit)}${sw('suit',LOOK_OPTS.suit)}<h4>Tie or trim</h4>${sw('tie',[...new Set([G.silks&&G.silks.c1,G.silks&&G.silks.c2,'#c9a227','#7a1f2b','#1d4ed8','#14532d','#f4f4f2','#111111'].filter(Boolean))])}
    <h4>Hat</h4>${seg('hat',LOOK_OPTS.hat)}<h4>Glasses</h4>${seg('glasses',LOOK_OPTS.glasses)}</div></div>
    <p class="note">Your trainer wears this in the winner's circle too.</p>`);
}

/* ---- home: who you are, what this week needs, and the stable at a glance ---- */
function todoItems(){
  const out=[],mine=myHorses(),add=(pri,t,s,btn,act,extra)=>out.push({pri,t,s,btn,act,extra:extra||''});
  const noms=G.noms.map(n=>({n,r:raceById(n.rid),h:hById(n.hid)})).filter(x=>x.r&&x.h&&!G.done[x.r.id]);
  for(const x of noms.filter(x=>!x.n.jid))add(1,`Book a jockey for ${x.h.name}`,`${x.r.nm} · ${x.r.tr} · ${fmtDay(raceDate(x.r))}`,'Book','jChange',`data-hid="${x.h.id}" data-rid="${x.r.id}"`);
  for(const h of mine.filter(h=>h.injury&&(h.injury.decide||h.injury.end)))add(0,`Vet call: ${h.name}`,h.injury.end?'A career-ending injury: decide what happens next':'The vet wants a decision on surgery or rest','Decide','horse',`data-id="${h.id}"`);
  const nx=nowAbs();
  for(const h of mine.filter(h=>h.target&&!h.target.jid&&absWeek(h.target.season,h.target.wk)-nx===1&&!G.noms.some(n=>n.hid===h.id)))add(2,`Book early for ${h.name}`,`${h.target.nm} next week: good jockeys get snapped up`,'Book','tJockey',`data-id="${h.id}"`);
  const idle=mine.filter(h=>h.age>=2&&h.status==='training'&&!h.injury&&h.cond>=75&&h.fatigue<=.4&&(h.load||0)<85&&!h.target&&!h.campaign&&!h.trip&&(!regionOf(h.loc)||(G.hk&&regionOf(h.loc)==='HK'))&&!G.noms.some(n=>n.hid===h.id));
  for(const h of idle.slice(0,3))add(3,`${h.name} is fit with nothing planned`,`${h.rt?'Rated '+h.rt:'Unraced'} · ${Math.round(h.cond)}% fit${daysSince(h)>=49?' · its owner is getting restless':''}`,'Find a race','calFor',`data-id="${h.id}"`);
  if(idle.length>3)add(3,`${idle.length-3} more fit horses with no race planned`,'See them all on the Stable screen','Stable','nav',`data-v="stable" data-f="ready"`);
  for(const h of mine.filter(h=>h.status==='training'&&!h.injury&&(h.fatigue>.4||(h.load||0)>=85)&&!G.noms.some(n=>n.hid===h.id)).slice(0,3))add(2,`${h.name} needs a break`,h.fatigue>.4?'Tired: an easy week or a let-up':'Over the top from racing: time for a spell','Open','horse',`data-id="${h.id}"`);
  for(const o of ownersList()){const T=OT(o.name),warned=G.ownWarn&&G.ownWarn[o.name]!=null;if(o.mood<T.leave+12)add(warned?1:2,warned?`${o.name} may take ${o.hs.map(h=>h.name).join(' and ')} away`:`${o.name} is unhappy`,warned?`They've warned you: race ${o.hs.length>1?'them':'it'} or win soon, or they move to another stable${o.hs.some(h=>(h.share||0)>=.5)?' (a horse you own half or more of stays)':''}`:`${T.nm} owner · ${o.hs.length} horse${o.hs.length>1?'s':''} with you · close to taking them away`,'Owners','nav',`data-v="more" data-m="owners"`);}
  if(G.ownerReqs&&G.ownerReqs.length)add(4,`${G.ownerReqs.length} owner${G.ownerReqs.length>1?'s want':' wants'} a new horse`,'Find one at the sales or in the market','Sales','nav',`data-v="sales"`);
  if(typeof coveringOpen==='function'&&coveringOpen()&&(G.mares||[]).some(m=>!m.cover))add(4,'Book your mares','The breeding season is open until week '+COVER.to,'Stud','goStud');
  const rj=retained();if(rj&&rj.out)add(3,`Your stable jockey ${rj.name} is ${rj.out.k==='sus'?'suspended':'injured'}`,`Out for ${rj.out.w} more week${rj.out.w>1?'s':''}: book other riders`,'Jockeys','nav',`data-v="more" data-m="jockeys"`);
  if(G.money<0)add(0,'You are overdrawn',`${moneyK(G.money)} in the bank: sell a horse or cut costs`,'Finance','nav',`data-v="more" data-m="finance"`);
  todo16(add);
  return out.sort((a,b)=>a.pri-b.pri);
}
function homeHtml(){
  const L=lookOf(),li=levelInfo(),pt=premTables(),T=pt[G.hk?'HK':G.home]||[],rk=T.findIndex(x=>x.key==='me'),rank=rk>=0&&T[rk].w>0?rk+1:0;
  const noms=G.noms.map(n=>({n,r:raceById(n.rid),h:hById(n.hid)})).filter(x=>x.r&&x.h).sort((a,b)=>a.r.order-b.r.order),left=noms.filter(x=>!G.done[x.r.id]).length;
  const todo=todoItems(),mine=myHorses(),c=carnOf(G.week),jc=jcarnAt(G.home,G.week);
  const ahead=mine.filter(h=>h.target).map(h=>({h,a:absWeek(h.target.season,h.target.wk)-nowAbs()})).filter(x=>x.a>=1&&x.a<=8).sort((a,b)=>a.a-b.a).slice(0,4);
  const glance=[...mine].filter(h=>h.age>=2&&h.status!=='foal').sort((a,b)=>(b.rt||0)-(a.rt||0)).slice(0,8);
  return `${stableChgHtml()}<section class="hhero">
    <div class="trc"><button class="trpic" data-act="lookEdit" aria-label="Change your look">${trainerSvg(L,92)}<span>Edit look</span></button>
      <div class="trinfo"><div class="trnm">${esc(G.trainer)}</div><div class="trst">${esc(G.stable)} · ${esc(baseLabel())}</div><div class="trst2">${esc(lvTitle(li.L))} · ${esc(repTier())}</div>
        <div class="trlv"><span>Level ${li.L}</span><i><b style="width:${li.pct}%"></b></i></div>
        <div class="trk"><div><b>${G.stats.w}-${G.stats.s}</b><small>Season</small></div><div><b>${moneyK(G.stats.prize)}</b><small>Prize money</small></div><div><b>${rank?ordN(rank-1):'—'}</b><small>${G.hk?'Hong Kong':G.home+' metro'}</small></div><div><b>${G.careerStats.g1}</b><small>Group 1s</small></div></div></div></div>
    <div class="wkc"><div class="wkl"><b>Week ${G.week}</b> · ${fmtDate(weekDate(G.season,G.week))}${c?` · <span class="gold">${esc(c.nm)}</span>`:''}${jc?` · ${esc(jc.nm)} on`:''}</div>
      <div class="mute">${noms.length?`${noms.length} runner${noms.length>1?'s':''} entered${left<noms.length?`, ${noms.length-left} run`:''}`:'No runners entered yet this week'}</div>
      <div class="row" style="margin-top:10px">${noms.length&&left?`<button class="btn pri big" data-act="raceday">Go to race day</button>`:''}${nextTargetIn()>0?`<button class="btn big" data-act="skipAhead">Skip to next target (${nextTargetIn()} wk${nextTargetIn()===1?'':'s'})</button>`:''}${!noms.length?`<button class="btn pri big" data-act="tab" data-v="calendar">Enter races</button>`:''}${!noms.length||!left?`<button class="btn big ${noms.length?'pri':''}" data-act="finishWeek">Finish week</button>`:''}</div></div>
  </section>
  ${saleNowHtml()}${weekSummaryHtml()}${sgHomeHtml()}<section class="sec"><h2>To do this week ${todo.length?`<small>${todo.length}</small>`:''}</h2>${todo.length?`<div class="todo">${todo.map(x=>`<div class="td p${x.pri}"><i></i><div><div class="t">${esc(x.t)}</div><div class="s">${esc(x.s)}</div></div><button class="btn sm ${x.pri<=1?'pri':''}" data-act="${x.act}" ${x.extra}>${esc(x.btn)}</button></div>`).join('')}</div>`:'<div class="empty">All done. Enter some races or finish the week.</div>'}</section>
  ${noms.length?`<section class="sec"><h2>Racing this week</h2><div class="list">${noms.map(({n,r,h})=>`<div class="li"><div><div class="t">${chip(h.silks)} ${esc(h.name)} <span class="mute">in</span> ${esc(r.nm)}</div><div class="s">${esc(r.tr)} · ${fmtDay(raceDate(r))} · ${r.d}m · ${moneyK(r.prize)} · ${n.jid?esc((jockeyById(n.jid)||{}).name||''):'<span class="gold">no jockey yet</span>'}</div></div>${G.done[r.id]?'<span class="pill">Run</span>':`<button class="btn sm ghost" data-act="withdraw" data-rid="${r.id}" data-hid="${h.id}">Withdraw</button>`}</div>`).join('')}</div></section>`:''}
  ${mine.some(h=>h.injury&&(h.injury.decide||h.injury.end))?`<section class="sec"><h2>Vet calls</h2>${mine.filter(h=>h.injury&&(h.injury.decide||h.injury.end)).map(vetCallHtml).join('')}</section>`:''}
  ${carnBanner()}${raceSlotsHtml()}
  ${ahead.length?`<section class="sec"><h2>Coming up</h2><div class="list">${ahead.map(({h,a})=>`<div class="li click" data-act="horse" data-id="${h.id}"><div><div class="t">${chip(h.silks)} ${esc(h.name)}: ${esc(h.target.nm)}</div><div class="s">${esc(h.target.tr)} · ${a===1?'next week':`in ${a} weeks`}${h.campaign?` · campaign step ${h.campaign.i+1} of ${h.campaign.steps.length}`:''} · ${h.target.jid?esc((jockeyById(h.target.jid)||{}).name||'jockey booked'):'no jockey yet'}</div></div><span class="mute">›</span></div>`).join('')}</div></section>`:''}
  ${saleSoonHtml()}${home16Html()}${assistHomeHtml()}${offersHtml()}
  <section class="sec"><div class="row" style="justify-content:space-between;align-items:baseline"><h2>Your horses <small>${mine.length}</small></h2><button class="btn sm ghost" data-act="tab" data-v="stable">See all ›</button></div>
    ${glance.length?`<div class="glance">${glance.map(h=>`<button class="gl" data-act="horse" data-id="${h.id}">${silksSvg(h.silks,30)}<b>${esc(h.name)}</b><span>${h.rt?'Rated '+h.rt:h.rec.s?'Maiden':'Unraced'}</span>${statusPill(h)}</button>`).join('')}</div>`:'<div class="empty">No horses yet. Head to Sales to buy one.</div>'}</section>
  <section class="sec"><div class="row" style="justify-content:space-between;align-items:baseline"><h2>News</h2><button class="btn sm ghost" data-act="nav" data-v="more" data-m="news">All news ›</button></div><div class="news">${G.news.slice(0,6).map(n=>`<div><small>Wk ${n.w}</small>${esc(n.t)}</div>`).join('')}</div></section>`;
}
/* the assistant trainer: plans races for horses without one, when it's switched on */
const assistOn=()=>!(G.flags&&G.flags.noAssist);
function assistHomeHtml(){
  if(!assistOn())return `<section class="sec"><div class="li"><div><div class="t">Assistant trainer is off</div><div class="s">No race suggestions. Your horses' training on Auto still runs through the foreman.</div></div><button class="btn sm" data-act="assistToggle">Turn on</button></div></section>`;
  const s=assistStableHtml();return s?s.replace('<h2>Assistant\'s suggestions</h2>','<div class="row" style="justify-content:space-between;align-items:baseline"><h2>Assistant\'s suggestions</h2><button class="btn sm ghost" data-act="assistToggle">Turn off</button></div>'):'';
}

/* ---- the stable: every horse, filtered and sorted ---- */
const SFILT=[['all','All'],['racing','Racing'],['ready','Ready'],['work','In work'],['resting','Spelling'],['injured','Injured'],['young','Young stock'],['away','Away']];
function sFilter(h,f){
  if(f==='racing')return G.noms.some(n=>n.hid===h.id)||!!h.target;
  if(f==='ready')return h.age>=2&&h.status==='training'&&!h.injury&&h.cond>=75&&h.fatigue<=.4&&!regionOf(h.loc);
  if(f==='work')return h.age>=2&&h.status==='training'&&!h.injury;
  if(f==='resting')return h.status==='spelling'||h.status==='breaking';
  if(f==='injured')return !!h.injury;
  if(f==='young')return h.age<2||h.status==='foal';
  if(f==='away')return !!regionOf(h.loc)||!!h.trip||h.status==='quarantine'||(h.loc!==G.home&&!!CONFIG.states[h.loc]);
  return true;
}
function stableHtml(){
  const mine=myHorses(),f=UI.sf||'all',srt=UI.ss||'rating';
  const list=mine.filter(h=>sFilter(h,f)).sort((a,b)=>srt==='name'?a.name.localeCompare(b.name):srt==='fit'?b.cond-a.cond:srt==='age'?a.age-b.age||(b.rt||0)-(a.rt||0):(b.rt||0)-(a.rt||0)||b.cond-a.cond);
  const cnt=k=>mine.filter(h=>sFilter(h,k)).length;
  return `<section class="sec"><div class="row" style="justify-content:space-between;align-items:baseline"><h2>Stable <small>${mine.length} horse${mine.length===1?'':'s'}</small></h2>
    <label class="note">Sort <select data-act="sSort" class="sel">${[['rating','Rating'],['fit','Fitness'],['age','Age'],['name','Name']].map(([k,l])=>`<option value="${k}" ${srt===k?'selected':''}>${l}</option>`).join('')}</select></label></div>
  <div class="fchips">${SFILT.map(([k,l])=>{const n=cnt(k);return n||k==='all'?`<button class="chipb" aria-pressed="${f===k}" data-act="sFilt" data-v="${k}">${l} <span>${n}</span></button>`:'';}).join('')}</div>
  ${list.length?`<div class="cards" style="margin-top:12px">${list.map(horseCard).join('')}</div>`:`<div class="empty" style="margin-top:12px">${mine.length?'No horses match that filter.':'No horses yet. Head to Sales to buy one.'}</div>`}</section>`;
}

/* ---- More: a menu of tiles, each opening its own page with a way back ---- */
const IC={
  career:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',slots:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M9 6v12M15 6v12"/>',
  stats:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',staff:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14.2c3 .2 5.5 2 5.5 5.8"/>',
  facilities:'<path d="M3 21V9l9-6 9 6v12z"/><path d="M9 21v-6h6v6"/>',jockeys:'<path d="M5 14a7 7 0 0 1 14 0v1H5z"/><path d="M12 7V4M3 15h18"/><circle cx="12" cy="19" r="2"/>',
  owners:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2"/>',stud:'<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>',
  rivals:'<path d="M5 5l14 14M19 5L5 19"/><path d="M3 9l2-4 4-2M21 9l-2-4-4-2"/>',world:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  finance:'<path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/>',tables:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="2" cy="6" r=".5"/>',
  news:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',honours:'<path d="M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8l-1-4H9z"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  travel:'<path d="M2 16l20-8-6 12-3-5z"/><path d="M13 15l9-7"/>',home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  stable:'<path d="M4 20c1-6 3-9 6-10l2-5 2 3 3 1-1 3-3 1-2 7"/><path d="M4 20h16"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  sales:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',more:'<circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/>'};
const icon=(k,s)=>`<svg viewBox="0 0 24 24" width="${s||22}" height="${s||22}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]||''}</svg>`;
const MENU=[
  ['Your stable',[['career','Career','Level, goals and skills'],['staff','Staff','Foreman, vet and stable jockey'],['facilities','Facilities','Stable boxes, pools, tracks and upgrades'],['owners','Owners','Who your horses belong to'],['stud','Stud','Mares, foals and stallions'],['finance','Finance','Money in and out']]],
  ['Racing',[['travel','Travel','Interstate and overseas trips'],['jockeys','Jockeys','Riders in every state'],['slots','Slot races','The Everest and the like'],['tables','Premierships','Trainers and jockeys'],['rivals','Rivals','The other stables'],['world','World rankings','The best horses on earth']]],
  ['Records',[['honours','Honours','Trophies and seasons'],['g1s','Group 1 checklist','The Group 1s you haven\'t won'],['stats','Stats','Your numbers'],['news','News','Everything that happened']]],
  ['',[['help','Help','How everything works, and what\'s new'],['settings','Settings','Difficulty, saves and switches']]]];
function menuSub(k){
  if(k==='jockeys'){const n=G.noms.filter(x=>!x.jid&&!G.done[x.rid]).length;return n?`${n} runner${n>1?'s':''} still need a rider`:null;}
  if(k==='finance')return `${moneyK(G.money)} in the bank`;
  if(k==='tables'){const T=premTables()[G.home]||[],i=T.findIndex(x=>x.key==='me');return i>=0&&T[i].w?`You're ${ordN(i)} in ${G.home}`:null;}
  if(k==='owners'){const u=ownersList().filter(o=>o.mood<OT(o.name).leave+12).length;return u?`${u} unhappy`:null;}
  if(k==='honours')return `${(G.trophies||[]).length} trophies`;
  if(k==='travel'){const a=myHorses().filter(h=>h.trip||regionOf(h.loc)).length;return a?`${a} horse${a>1?'s':''} travelling`:null;}
  return null;
}
function moreHtml(){
  const all=MENU.flatMap(g=>g[1]);
  if(UI.more&&UI.more!=='menu'&&all.some(x=>x[0]===UI.more)){
    const k=UI.more,it=all.find(x=>x[0]===k);
    const body={slots:slotsMoreHtml,stats:statsHtml,facilities:facilitiesHtml,jockeys:jockeysTabHtml,career:careerHtml,owners:ownersHtml,stud:studHtml,rivals:rivalsHtml,world:worldHtml,staff:staffHtml,finance:financeHtml,tables:tablesHtml,travel:travelTab,
      news:newsHtml,honours:honoursHtml,g1s:g1ListHtml,settings:settingsHtml,help:helpHtml}[k]();
    return `<section class="sec"><div class="subhd"><button class="btn sm ghost" data-act="more" data-v="menu">‹ More</button><h2>${icon(k,24)} ${esc(it[1])}</h2></div>${body}</section>`;}
  return `<section class="sec menu">${MENU.map(([gn,items])=>`${gn?`<h3 class="mgh">${gn}</h3>`:'<div style="height:8px"></div>'}<div class="tiles">${items.map(([k,l,s])=>{const sub=menuSub(k);return `<button class="tile" data-act="more" data-v="${k}"><span class="ti">${icon(k,24)}</span><b>${l}</b><small class="${sub?'hot':''}">${esc(sub||s)}</small></button>`;}).join('')}</div>`).join('')}</section>`;
}

/* ---- jockeys: each state's riders, who's travelling for the carnivals, and the premiership ---- */
function jockeysTabHtml(){
  const noms=G.noms.map(n=>({n,r:raceById(n.rid),h:hById(n.hid)})).filter(x=>x.r&&x.h).sort((a,b)=>a.r.order-b.r.order),rj=retained(),st=UI.jst||G.home;
  const list=(G.jockeys[st]||[]).filter(j=>!j.jm||UI.jall),js=G.jst||{},P=(G.jprem||{})[st]||{};
  const cur=jcarnAt(st,G.week),nextC=JCARN.filter(c=>c.st===st&&c.from>G.week).sort((a,b)=>a.from-b.from)[0]||JCARN.filter(c=>c.st===st).sort((a,b)=>a.from-b.from)[0];
  const vis=cur?visitorsFor({st,wk:G.week,dow:6,tier:'metro',overseas:false}):[];
  const away=(G.jockeys[st]||[]).map(j=>({j,v:visitWeek(j,G.week)})).filter(x=>x.v&&x.v.st!==st);
  const row=j=>{const x=js[j.id]||{},tr=jockeyTravels(j);return `<div class="li"><div><div class="t">${esc(j.name)}${isRetained(j)?' <span class="pill y">Stable jockey</span>':''}${j.claim?` <span class="pill">a${j.claim}kg</span>`:''}${j.st!==st?` <span class="pill b">From ${esc(jockeyHome(j))}</span>`:''}</div>
    <div class="s">${stars(j.skill)} · ${formWord(j.form||0)} · lightest ${mwOf(j)}kg${P[j.id]?` · <b>${P[j.id]} metro win${P[j.id]>1?'s':''}</b>`:''}${x.sw?` · ${x.sw} stakes`:''}${relNote(j.id)?' · '+relNote(j.id):''}</div>
    <div class="s tps">${traitPills(j)}</div><div class="s">${tr.length?`<span class="mute">Travels for the ${tr.map(c=>esc(c.nm.replace(' Carnival',''))).join(', ')}</span>`:isSenior(j)?'<span class="mute">Stays home</span>':''}${j.out?` <span class="bad">${j.out.k==='sus'?'Suspended':'Injured'}, ${j.out.w} wk</span>`:''}${j.susPend?` <span class="bad">Suspended from next week</span>`:''}</div></div></div>`;};
  return `<h3 class="h3" style="margin-top:0">Bookings this week</h3>
  ${noms.length?`<div class="list">${noms.map(({n,r,h})=>{const j=jockeyById(n.jid),s=j?jockeyStatus(j,h,r,.1):null;return `<div class="li"><div><div class="t">${esc(h.name)}: ${j?esc(j.name):'<span class="gold">jockey not booked</span>'}</div><div class="s">${fmtDay(raceDate(r))} · ${esc(r.tr)} · ${esc(r.nm)}${s&&s.over>0?` · <span class="gold">rides ${s.over}kg over</span>`:''}</div></div>${G.done[r.id]?'<span class="pill">Run</span>':`<button class="btn sm ${j?'':'pri'}" data-act="jChange" data-hid="${h.id}" data-rid="${r.id}">${j?'Change':'Book'}</button>`}</div>`;}).join('')}</div>`:'<div class="empty">No runners this week.</div>'}
  <h3 class="h3">Riders by state</h3>
  <div class="seg" style="margin-bottom:8px">${STATES.map(s=>`<button aria-pressed="${st===s}" data-act="jSt" data-v="${s}">${s}</button>`).join('')}</div>
  <p class="note" style="margin:0 0 8px">Every state has its own riders. The best of them fly interstate only for the big carnivals, and riders from overseas come for the Melbourne Spring and the Sydney carnivals.${rj?` ${esc(rj.name)} is your stable jockey: first call at home, and they'll travel with your horses to any carnival.`:''}</p>
  <div class="banner" style="margin:0 0 10px"><i></i>${cur?`The ${esc(cur.nm)} is on (weeks ${cur.from} to ${cur.to}). ${vis.length?`Visiting this week: ${vis.slice(0,6).map(j=>`${esc(j.name)} (${esc(jockeyHome(j))})`).join(', ')}.`:'No visitors this week.'}`:nextC?`Next carnival here: the ${esc(nextC.nm)}, weeks ${nextC.from} to ${nextC.to}.`:'No carnival here.'}${away.length?` Away this Saturday: ${away.map(x=>`${esc(x.j.name)} at the ${esc(x.v.nm)}`).join(', ')}.`:''}</div>
  <div class="list">${[...list].sort((a,b)=>(P[b.id]||0)-(P[a.id]||0)||b.skill-a.skill).map(row).join('')}</div>
  <button class="btn sm ghost" style="margin-top:8px" data-act="jAll">${UI.jall?'Hide the journeymen':'Show the journeymen too'}</button>
  ${vis.length?`<h3 class="h3">In town for the ${esc(cur.nm)}</h3><div class="list">${vis.map(row).join('')}</div>`:''}`;
}

/* ---- the premierships: metro wins, trainers and jockeys ---- */
function tablesHtml(){
  const kind=UI.tableK||'tr',pt=premTables(),k=UI.tableSt||G.home;
  const seg=`<div class="seg" style="margin-bottom:8px">${[['tr','Trainers'],['jk','Jockeys']].map(([v,l])=>`<button aria-pressed="${kind===v}" data-act="tableK" data-v="${v}">${l}</button>`).join('')}</div>
    <div class="seg" style="margin-bottom:10px">${[...STATES,...(kind==='tr'?['NAT']:[]),'OS',...(kind==='tr'&&(G.hk||G.prem.HK)?['HK']:[])].map(s=>`<button aria-pressed="${k===s}" data-act="tableSt" data-v="${s}">${s==='NAT'?'National':s==='OS'?'Overseas':s==='HK'?'Hong Kong':s}</button>`).join('')}</div>`;
  const note=`<p class="note" style="margin:0 0 8px">${k==='HK'?'Hong Kong trainers\' championship: wins at Sha Tin and Happy Valley this season.':k==='OS'?'Wins in the races abroad.':'Metro wins this season, the way the real premierships are counted. Provincial and country wins still count in your own stats.'}</p>`;
  if(kind==='jk'){const rows=jTable(k);return `${seg}${note}<table><thead><tr><th>#</th><th>Jockey</th><th class="n">Wins</th></tr></thead><tbody>${rows.slice(0,15).map((x,i)=>`<tr class="${x.j&&isRetained(x.j)?'me':''}"><td>${i+1}</td><td>${esc(x.name)}${x.home&&x.home!==k?` <span class="note">${esc(x.home)}</span>`:''}</td><td class="n">${x.w}</td></tr>`).join('')}</tbody></table>${rows.length?'':'<div class="empty">No winners yet this season.</div>'}`;}
  const T=(pt[k]||[]).filter(x=>x.key&&(k==='NAT'||k==='OS'||true)),rows=T.slice(0,15),me=T.findIndex(x=>x.key==='me'),stOf=key=>{const rv=G.rivals.find(r=>r.id===key);return rv?rv.st:'';};
  return `${seg}${note}<table><thead><tr><th>#</th><th>Trainer</th><th class="n">Wins</th><th class="n">Prize</th></tr></thead><tbody>${rows.map((x,i)=>`<tr class="${x.key==='me'?'me':''}"><td>${i+1}</td><td>${esc(x.name)}${k==='NAT'&&x.key!=='me'?` <span class="note">${esc(stOf(x.key))}</span>`:''}</td><td class="n">${x.w}</td><td class="n">${moneyK(G.premP[x.key]||0)}</td></tr>`).join('')}
  ${me>=15?`<tr class="me"><td>${me+1}</td><td>${esc(T[me].name)}</td><td class="n">${T[me].w}</td><td class="n">${moneyK(G.premP.me||0)}</td></tr>`:''}</tbody></table>${rows.length?'':'<div class="empty">No winners yet this season.</div>'}`;
}

/* ---- the stewards' report under a result ---- */
function stewHtml(res,field){
  const S=res&&res.stew;if(!S||!S.items.length)return '';
  return `<div class="card stew" style="margin-top:12px"><div class="row"><b style="font:700 20px 'Saira Condensed','Arial Narrow',sans-serif">Stewards' report</b>${S.protest?`<span class="pill ${S.protest.upheld?'r':'y'}">Protest ${S.protest.upheld?'upheld':'dismissed'}</span>`:''}</div>
    ${S.items.map(it=>`<div class="s" style="margin-top:6px">${it.k==='sus'?'<span class="bad">Suspension</span> · ':it.k==='upheld'?'<b class="good">Upheld</b> · ':it.k==='dismissed'?'<b>Dismissed</b> · ':''}${esc(it.t)}</div>`).join('')}</div>`;
}
