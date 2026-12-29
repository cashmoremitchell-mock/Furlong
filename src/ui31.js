/* ================= UI 31: European tours: plan a run of races in Europe before the horse flies home ================= */
const tourHe=h=>['F','M'].includes(h.sex)?'she':'he';
function tourCands(h){const tg=tourGroup(h.trip&&h.trip.rg);return overseasRaces().map((o,k)=>[o,k]).filter(([o])=>tg&&tourGroup(o.rg)===tg&&!tourWhy(h,o)).sort((a,b)=>a[0].wk-b[0].wk);}
function tourAll(h){const t=h.trip;return [...(t.done||[]).map(x=>({...x,done:1})),...tourRaces(h)];}
function tourListHtml(h,drop){const t=h.trip,nd=(t.done||[]).length;
  return `<div class="tourl">${tourAll(h).map((x,i)=>{const li=i-nd-1,now=i===nd&&t.stage==='abroad';   // li: its place among the races still to add on (the current race can't be dropped)
    return `<div class="${x.done?'done':now?'now':''}"><span class="tvflag">${FLAG[x.rg]||''}</span><div><b>${esc(x.race)}</b><small>${esc(CONFIG.regions[x.rg].name)} · ${wkTxt(x.wk).replace('week','wk')}${x.done?' · run':now?' · this week':''}</small></div>${drop&&li>=0?`<button class="btn sm ghost" data-act="tourDrop" data-id="${h.id}" data-v="${li}">Drop</button>`:''}</div>`;}).join('')}</div>`;}
function tourSheet(id){const h=hById(id);if(!h||!h.trip){closeSheet();return;}const t=h.trip,C=tourCands(h),L=tourAll(h),last=L[L.length-1],he=tourHe(h);
  const tg=tourGroup(t.rg),hopTxt=tg==='Europe'?`a ${moneyK(TOUR_HOP)} float`:tg==='America'?'nothing extra':'a flight';
  openSheet(`${sheetHead(`${esc(h.name)}: ${tourName(h)}`)}
  <p class="note" style="margin:0 0 8px">Line up more races in ${tg} before ${he} flies home, like a campaign: each one two to eight weeks after the last, ${TOUR_MAX} races at most. ${he[0].toUpperCase()+he.slice(1)} stays in work over there between runs (stabling is charged each week), and moving ${tg==='America'?'between tracks':'between countries'} costs ${hopTxt}.</p>
  <div class="kpis"><div>${L.length}<small>Race${L.length===1?'':'s'}</small></div><div>${(t.back-1)%52+1}<small>Back in work (week${t.back>52?', next season':''})</small></div><div>${moneyK(t.cost||0)}<small>Trip so far</small></div></div>
  <h3 style="margin:12px 0 6px">The tour</h3>${tourListHtml(h,true)}
  <h3 style="margin:14px 0 6px">Add a race</h3>
  ${C.length?`<div class="list">${C.map(([o,k])=>{const x=tourExtra(h,o);return `<div class="li"><div><div class="t">${FLAG[o.rg]||''} ${esc(o.nm)} ${o.hcp?'<span class="pill">Hcp</span>':`<span class="pill gr ${(o.c||'G1').toLowerCase()}">${esc(clsName(o.c||'G1').replace('Group ','G'))}</span>`}</div>
      <div class="s">${esc(o.tr)} · ${o.d}m · ≈${moneyK(o.prizeAud)} · ${wkTxt(o.wk).replace('week','wk')} (${o.wk-last.wk} wks after the ${esc(last.race)})</div>${osFitLine(h,o)}
      <div class="s">Entry ${moneyK(x.nom)} · ${o.wk-last.wk} more wks stabling ${moneyK(x.stab)}${x.hop?` · ${tg==='Europe'?'float':'flight'} ${moneyK(x.hop)}`:''}</div></div>
      <button class="btn sm pri" data-act="tourAdd" data-k="${k}" data-id="${h.id}">Add · ${moneyK(x.all)}</button></div>`;}).join('')}</div>`
    :`<div class="empty">Nothing else lines up: the next race has to be in ${tg}, two to eight weeks after the ${esc(last.race)}${L.length>=TOUR_MAX?`, and the tour is full`:''}.</div>`}`);}
WHATS_NEW.unshift(['European tours','A horse travelling to Ireland, Britain or France can now go on a tour: add more European races two to eight weeks apart (up to five), and it moves between countries and only flies home after the last one. Plan it from Travel, or with Add to tour on any European race.']);
WHATS_NEW.unshift(['The Curragh','The Curragh has its own look in the race view: the long glass stand under its copper roof, a red board behind the post and red rail boards with the track name, the big screen across the course, the photo-finish hoist, and open plains with gorse, grazing sheep and a far tree line.']);
WHATS_NEW.unshift(['More trophies','The Irish Derby (a bronze horse and rider on a slate block), the Epsom Derby (a silver dish with three galloping horses) and the Saudi Cup (a jewelled gold cup on three tiers) join the trophy cabinet and the dais.']);
WHATS_NEW.unshift(['King Abdulaziz, Riyadh','The Saudi course now matches the real one: a 2000m dirt oval with a 450m chute off the back straight (the Saudi Cup starts 400m up it, one turn), the 1800m turf course inside, and the tall cream stand with its green glass and deep roof, palms and desert beyond. Starting chutes are new to the race view.']);
WHATS_NEW.unshift(['Dubai World Cup trophy','The Dubai World Cup has its own trophy: a gold covered cup with horse-head handles on stacked drums with amber panels.']);
FLAG.GER='\u{1F1E9}\u{1F1EA}';
WHATS_NEW.unshift(['The world’s top 100','Every race on the world’s top 100 Group 1 list is now in the game: 22 more, including the Japanese Derby and 2000 Guineas, the Preakness and Belmont, the Whitney and the Pacific Classic, the Tattersalls Gold Cup, the Prix du Moulin, the Goodwood Cup and Germany’s Grosser Preis von Baden, with new courses for them.']);
WHATS_NEW.unshift(['Tours everywhere','Tours now work in America and Asia as well as Europe: line up races in the same part of the world (Japan, Hong Kong, Dubai and Saudi Arabia count as Asia, so the Saudi Cup and Dubai World Cup make a tour) and fly home after the last.']);
