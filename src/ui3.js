/* ================= HORSE PROFILE + RACE CALENDAR ================= */
function silksSvg(s,size=56,cap){
  const id='sk'+Math.random().toString(36).slice(2,7),a=esc(s.c1),b=esc(s.c2),sl=s.sl?esc(s.sl):null,cp=esc(s.cp||s.c2);
  const body='M14 10 L24 6 Q32 11 40 6 L50 10 L60 22 L52 28 L48 24 L48 58 L16 58 L16 24 L12 28 L4 22 Z';
  const armL='M14 10 L4 22 L12 28 L16 24 L16 14 Z',armR='M50 10 L60 22 L52 28 L48 24 L48 14 Z';
  let arms=sl&&(sl!==a||s.slp)?`<path d="${armL} ${armR}" fill="${sl}"/>`:'',defs='';   // patterned sleeves always start from their own colour
  if(s.slp==='armlets'){const C=[s.sl2||s.c2,s.sl3||'#ffffff',s.sl2||s.c2].map(esc),bd=(x0,y0,x1,y1)=>[.58,.68,.78].map((t,i)=>{const cx=x0+(x1-x0)*t,cy=y0+(y1-y0)*t,L=Math.hypot(x1-x0,y1-y0),px=-(y1-y0)/L*9,py=(x1-x0)/L*9;
      return `<line x1="${(cx-px).toFixed(1)}" y1="${(cy-py).toFixed(1)}" x2="${(cx+px).toFixed(1)}" y2="${(cy+py).toFixed(1)}" stroke="${C[i]}" stroke-width="1.9"/>`;}).join('');
    defs+=`<clipPath id="${id}A"><path d="${armL} ${armR}"/></clipPath>`;arms+=`<g clip-path="url(#${id}A)">${bd(15,11,8,26)}${bd(49,11,56,26)}</g>`;}   // armbands
  else if(s.slp==='seam'){const c=esc(s.sl2||s.c2);defs+=`<clipPath id="${id}A"><path d="${armL} ${armR}"/></clipPath>`;arms+=`<g clip-path="url(#${id}A)" stroke="${c}" stroke-width="2.4"><line x1="15" y1="11" x2="8" y2="26"/><line x1="49" y1="11" x2="56" y2="26"/></g>`;}   // a stripe down each sleeve
  else if(s.slp==='twotone'){const c=esc(s.sl2||s.c2);defs+=`<clipPath id="${id}A"><path d="${armL} ${armR}"/></clipPath>`;arms+=`<g clip-path="url(#${id}A)"><polygon points="9,16 4,22 12,28 16,24 16,21" fill="${c}"/><polygon points="55,16 60,22 52,28 48,24 48,21" fill="${c}"/></g>`;}   // forearms in the second colour
  else if(s.slp==='chevrons'){const c=esc(s.sl2||s.c2),cv=(x0,y0,x1,y1)=>[.45,.72].map(t=>{const cx=x0+(x1-x0)*t,cy=y0+(y1-y0)*t,L=Math.hypot(x1-x0,y1-y0),dx=(x1-x0)/L,dy=(y1-y0)/L,px=-dy,py=dx;
      return `<polyline points="${(cx-px*7+dx*1.8).toFixed(1)},${(cy-py*7+dy*1.8).toFixed(1)} ${(cx-dx*.6).toFixed(1)},${(cy-dy*.6).toFixed(1)} ${(cx+px*7+dx*1.8).toFixed(1)},${(cy+py*7+dy*1.8).toFixed(1)}" fill="none" stroke="${c}" stroke-width="2.4"/>`;}).join('');
    defs+=`<clipPath id="${id}A"><path d="${armL} ${armR}"/></clipPath>`;arms+=`<g clip-path="url(#${id}A)">${cv(15,12,8,25)}${cv(49,12,56,25)}</g>`;}   // chevrons across each sleeve
  else if(s.slp){const c=esc(s.sl2||s.c2),ck=s.slp==='checks',dm=s.slp==='diamonds',hp=s.slp==='hoops',st=s.slp==='stars',star=(cx,cy,R)=>Array.from({length:10},(_,i)=>{const a=Math.PI/5*i-Math.PI/2,q=i%2?R*.45:R;return (cx+q*Math.cos(a)).toFixed(2)+','+(cy+q*Math.sin(a)).toFixed(2);}).join(' '),pat=(pid,rot)=>st?`<pattern id="${pid}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(${rot})"><polygon points="${star(3.5,3.6,2.6)}" fill="${c}"/></pattern>`:hp?`<pattern id="${pid}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(${rot})"><rect width="6" height="3" fill="${c}"/></pattern>`:dm?`<pattern id="${pid}" width="6" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(${rot})"><polygon points="3,0 6,4 3,8 0,4" fill="${c}"/></pattern>`:`<pattern id="${pid}" width="${ck?6:4}" height="${ck?6:4}" patternUnits="userSpaceOnUse" patternTransform="rotate(${rot})">${ck?`<rect width="3" height="3" fill="${c}"/><rect x="3" y="3" width="3" height="3" fill="${c}"/>`:`<rect width="1.8" height="4" fill="${c}"/>`}</pattern>`;
    defs+=pat(id+'L',28)+pat(id+'R',-28);arms+=`<path d="${armL}" fill="url(#${id}L)"/><path d="${armR}" fill="url(#${id}R)"/>`;}   // striped or checked sleeves
  const vb=cap?'0 -16 64 80':'0 0 64 64',h=cap?Math.round(size*80/64):size;
  if(cap&&s.cpp==='stripes')defs+=`<pattern id="${id}C" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><rect width="2" height="4" fill="${esc(s.cp2||s.c2)}"/></pattern>`;
  if(cap&&s.cpp==='quarters')defs+=`<clipPath id="${id}Q"><path d="M21 4 Q21 -13 32 -13 Q43 -13 43 4 Z"/></clipPath>`;
  if(cap&&s.cpp==='diamonds')defs+=`<pattern id="${id}C" width="6" height="8" patternUnits="userSpaceOnUse" x="2"><polygon points="3,0 6,4 3,8 0,4" fill="${esc(s.cp2||s.c2)}"/></pattern>`;
  const capSvg=cap?`<path d="M21 4 Q21 -13 32 -13 Q43 -13 43 4 Z" fill="${cp}" stroke="#0008" stroke-width="1.3"/>${s.cpp==='stripes'||s.cpp==='diamonds'?`<path d="M21 4 Q21 -13 32 -13 Q43 -13 43 4 Z" fill="url(#${id}C)"/>`:''}${s.cpp==='quarters'?`<g clip-path="url(#${id}Q)"><rect x="21" y="-14" width="11" height="9.5" fill="${esc(s.cp2||s.c2)}"/><rect x="32" y="-4.5" width="11" height="9" fill="${esc(s.cp2||s.c2)}"/></g><path d="M21 4 Q21 -13 32 -13 Q43 -13 43 4 Z" fill="none" stroke="#0008" stroke-width="1.3"/>`:''}<path d="M41 1 Q50 1 54 4 L41 4 Z" fill="${cp}" stroke="#0008" stroke-width="1.1"/><circle cx="32" cy="-13" r="1.8" fill="${a}"/>`:'';
  return `<svg class="silks" width="${size}" height="${h}" viewBox="${vb}" aria-hidden="true">${capSvg}<defs>${defs}<clipPath id="${id}"><path d="${body}"/></clipPath></defs><g clip-path="url(#${id})"><rect x="0" y="0" width="64" height="64" fill="${a}"/>${silkSvgShapes(s.pat,b)}${arms}</g><path d="${body}" fill="none" stroke="#0008" stroke-width="1.5"/><path d="M24 6 Q32 15 40 6" fill="none" stroke="#0008" stroke-width="1.5"/></svg>`;
}
const GSHORT={'Open Handicap':'Open','Benchmark 84':'BM84','Benchmark 82':'BM82','Benchmark 80':'BM80','Benchmark 68':'BM68','Benchmark 50':'BM50','Group 1':'G1','Group 2':'G2','Group 3':'G3','Listed':'L','Country Cup':'Cup','Class 1':'C1','Class 2':'C2','Class 3':'C3','Benchmark 88':'BM88','Benchmark 90':'BM90','Benchmark 94':'BM94','Benchmark 96':'BM96','Benchmark 100':'BM100','Benchmark 78':'BM78','Benchmark 72':'BM72','Benchmark 64':'BM64','Benchmark 58':'BM58','Benchmark 55':'BM55','Benchmark 75':'BM75','Maiden winner':'MDN+','Maiden':'MDN'};
function typeOf(h){const s=statOf(h,STATS[3]);if(s.kn<.15)return 'Type unknown';const bd=tripOf(s.e.v);return bd<=1300?'Sprinter':bd<=1700?'Miler':bd<=2200?'Middle-distance':'Stayer';}
function tripRange(h){const s=statOf(h,STATS[3]);if(s.kn<.15)return 'Unknown';const bd=tripOf(s.e.v),w=s.kn>.6?300:450,lo=Math.max(1000,Math.round((bd-w)/100)*100),hi=Math.min(3200,Math.round((bd+w)/100)*100);return `${lo.toLocaleString()}–${hi.toLocaleString()} m`;}
function goingWord(h){const s=statOf(h,STATS[5]);if(s.kn<.15)return 'Unknown';return s.e.v>.6?'Loves the wet':s.e.v<.4?'Wants it dry':'Handles both';}
const SITS={Leader:'In front','On-pace':'Handy',Midfield:'Midfield',Backmarker:'Back'};
function segBar(s,tone){
  const n=20,fill=s.unknown?0:Math.round(s.mid/5),lo=Math.round(s.lo/5),hi=Math.round(s.hi/5);
  return `<span class="seg20">${Array.from({length:n},(_,i)=>`<i class="${i<fill?(s.sure||i<lo?'f':'u'):(!s.unknown&&!s.sure&&i<hi)?'u':''}"></i>`).join('')}</span>`;
}
function abilityRows(h,list){
  return list.map(nm=>{const S=STATS.find(x=>x.nm===nm),s=statOf(h,S),t=s.tier;
    let delta='';
    if(nm==='Class'&&!s.unknown&&h.age<=h.peak+1){const ea=h.age+(G.week-1)/52,d=effTal(h)*(ageCurve(ea,h.peak)-ageCurve(ea-1/52,h.peak))*.98;if(Math.abs(d)>=.05)delta=`<span class="dl ${d>0?'up':'dn'}">${d>0?'+':''}${d.toFixed(1)}</span>`;}
    return `<div class="ar ${s.unknown?'unk':t[2]}"><span class="an">${S.nm}<small>${esc(s.note)}</small></span>${segBar(s)}<b class="badge">${s.txt}</b>${delta||'<span class="dl"></span>'}</div>`;}).join('');
}
function recGrid(h){
  const f=o=>o&&o.s?`${o.s}: ${o.w}-${o.p}-${o.t}`:'—';
  const top=['G1','G2','G3','L'].find(c=>h.recC&&h.recC[c]);const cells=[['Career',h.rec],[top?{G1:'Group 1',G2:'Group 2',G3:'Group 3',L:'Listed'}[top]:'Stakes',top?h.recC[top]:null],
    ['Firm',h.recG.Firm],['Good',h.recG.Good],['Soft',h.recG.Soft],['Heavy',h.recG.Heavy],['This trip',h.recD[distBucket(tripOf(est(h,'stam').v))]]];
  return `<div class="recs">${cells.map(([l,o])=>`<div><span>${l}</span><b>${f(o)}</b></div>`).join('')}</div>`;
}
function profileHtml(){
  const mine=myHorses();let h=hById(UI.hid);if(!h||h.trainer!=='me'){h=mine[0];if(!h){UI.view=null;return stableHtml();}UI.hid=h.id;}
  const cl=statOf(h,STATS[0]),po=statOf(h,STATS[1]),es=statOf(h,STATS[2]),sire=sireOf(h);
  const grade=cl.unknown?'?':(GSHORT[gradeOf(cl.e.v)]||'')+(cl.sure?'':'?');
  const nom=G.noms.find(n=>n.hid===h.id),nr=nom&&raceById(nom.rid);
  const banners=[];
  if(nr)banners.push(`Entered: the ${esc(nr.nm)}, ${fmtDay(raceDate(nr))} (this week)`);
  if(h.campaign){const c=h.campaign,g=c.steps[c.steps.length-1];banners.push(`Campaign: building to the ${esc(g.nm)}, ${fmtDay(raceDate(g))} (step ${c.i+1} of ${c.steps.length})`);}
  if(h.target){const l=absWeek(h.target.season,h.target.wk)-nowAbs();banners.push(`Target: ${esc(theR(h.target.nm))}, ${fmtDay(raceDate(h.target))} (${l===0?'this week':l===1?'next week':'in '+l+' weeks'})`);}
  if(h.injury)banners.push(`Injured: ${esc(h.injury.type)}, about ${h.injury.weeks} week${h.injury.weeks>1?'s':''}`);
  if(h.trip)banners.push(`Overseas trip: ${esc(h.trip.race)} (week ${h.trip.wk})`);
  if(h.imp)banners.push(`Being imported from ${esc(CONFIG.regions[h.imp.rg].name)}: in your stable in ${h.imp.left} week${h.imp.left===1?'':'s'}`);
  banners.push(...qualBadges(h));const ow=wishOf(h);if(ow)banners.push(`${esc(ow.name)}'s wish: ${esc(wishText(ow.w))} (${ow.w.by-nowAbs()} weeks left)`);
  const chipsL=[['Prize',moneyK(h.earn)],['Trip',tripRange(h)],['Going',goingWord(h)],['In',regionOf(h.loc)?locName(h.loc):CONFIG.states[h.loc].city],['Sits',es.unknown?'Unknown':SITS[styleWord(es.e.v)]],['Sire',sire.name],['Dam',h.dam],['Owner',h.share>=1?'You':h.share>0?`You ${Math.round(h.share*100)}% · ${h.owner||''} (${moodWord((G.ownerMood||{})[h.owner]??60).toLowerCase()})`:`${h.owner||'Owner'} (${moodWord((G.ownerMood||{})[h.owner]??60).toLowerCase()})`]];
  const bars=[['Fit',Math.round(h.cond),'Fitness'],['Fresh',Math.round(100*(1-h.fatigue)),'Higher means less tired'],['Load',loadOf(h),'Race load: runs close together build it, let-ups and spells clear it. High load makes fitness hard to hold'],['Conf',confOf(h),'Confidence from recent form']];
  const stars=po.unknown?'?':'★'.repeat(clamp(Math.round(po.mid/20),1,5))+'☆'.repeat(5-clamp(Math.round(po.mid/20),1,5));
  const idx=mine.indexOf(h),prev=mine[(idx-1+mine.length)%mine.length],next=mine[(idx+1)%mine.length];
  return `<section class="prof">
  <div class="row" style="justify-content:space-between;margin-bottom:10px"><button class="btn sm ghost" data-act="back" data-v="${UI.tab||'stable'}">‹ ${({home:'Home',stable:'Stable',calendar:'Races',races:'Races',sales:'Sales',travel:'Travel',more:'More'})[UI.tab]||'Stable'}</button>
  ${mine.length>1?`<div class="row"><button class="btn sm" data-act="hsel" data-id="${prev.id}" aria-label="Previous horse">‹</button><select class="hpick" data-act="hpick" aria-label="Choose a horse">${mine.map(x=>`<option value="${x.id}" ${x.id===h.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select><button class="btn sm" data-act="hsel" data-id="${next.id}" aria-label="Next horse">›</button></div>`:''}</div>
  <div class="ph">${silksSvg(h.silks,64)}<div style="flex:1;min-width:0"><h1>${esc(h.name)}</h1><div class="sub">${h.age}yo ${SEXN[h.sex]} · ${typeOf(h)} · <span class="grade">${grade}</span> · ${h.rt?'Rated '+h.rt:h.rec.s?'Maiden':'Unraced'}</div></div><button class="btn sm" data-act="rename" data-id="${h.id}">Rename</button></div>
  ${portraitHtml(h)}
  ${banners.map(b=>`<div class="banner"><i></i>${b}</div>`).join('')}${vetCallHtml(h)}
  <div class="chips">${chipsL.map(([k,v])=>`<span><em>${k}</em> ${esc(v)}</span>`).join('')}</div>
  <div class="cbars">${bars.map(([k,v,t])=>`<div title="${esc(t)}"><div class="cbh"><span>${k}</span><b>${v}</b></div><div class="cbar"><i style="width:${v}%" class="${k==='Load'?(v>60?'hi':''):(v<40?'lo':'')}"></i></div></div>`).join('')}</div>
  <p class="cline">${esc(condLine(h))}</p>
  </section>
  <section class="band2"><div class="row" style="justify-content:space-between"><div class="row"><span class="lbl">Form</span><b class="formstr">${esc(h.form||'—')}</b></div>${h.hist.length?`<button class="btn sm ghost" data-act="fullForm">${UI.fullForm?'Hide full form':'Full form'}</button>`:''}</div>
  ${recGrid(h)}${h.rec.s?prepHtml(h):""}
  ${UI.fullForm&&h.hist.length?`<div class="scroll" style="margin-top:10px"><table><thead><tr><th>Date</th><th>Race</th><th class="n">Pos</th><th class="n">Mgn</th><th class="n">Prize</th></tr></thead><tbody>${h.hist.map(x=>`<tr><td>Wk ${x.w}<div class="note">${x.s}/${String(x.s+1).slice(2)}</div></td><td>${esc(x.nm)}<div class="note">${esc(x.tr)} · ${x.d}m · ${esc(x.going)}</div></td><td class="n">${x.pos}/${x.n}</td><td class="n">${x.pos===1?'+'+fmtM(x.mg):fmtM(x.mg)}</td><td class="n">${moneyK(x.prize)}</td></tr>`).join('')}</tbody></table></div>`:''}</section>
  ${consignHtml(h)}
  <section class="prof"><div class="row" style="justify-content:space-between"><span class="lbl">Rating history</span>${h.rt?`<span class="mute">Now ${h.rt}${(h.rtHist||[]).length?` · best ${Math.max(...h.rtHist.map(x=>x.rt))}`:''}</span>`:''}</div>${ratingChartHtml(h)}</section>
  <section class="prof"><div class="row" style="justify-content:space-between"><span class="lbl">Ability</span><span class="pot">Potential <b>${stars}</b>${po.sure||po.unknown?'':' <small>(rough)</small>'}</span></div>
  <p class="profile" style="margin-top:8px">${esc(profileLine(h))}</p>
  <div class="ars">${abilityRows(h,['Class','Stamina','Finishing kick','Early speed'])}</div>
  <div class="lbl" style="margin-top:16px">Traits</div><div class="ars">${abilityRows(h,['Wet tracks','Temperament','Travel','Soundness'])}</div>
  <p class="note">Out of 99. <span class="key f"></span> known <span class="key u"></span> still unsure: the stable narrows it down through trackwork, jump-outs, trials and races. Way of going: <b>${(()=>{const e=est(h,'dir',h.dir==='cw'?1:h.dir==='acw'?0:.5);return e.kn<.3?'not sure yet':e.v>.66?'likes clockwise':e.v<.33?'likes anticlockwise':'either way';})()}</b>.</p></section>
  ${bleedWhy(h)?`<div class="banner"><i></i>${esc(bleedWhy(h))}. The foreman puts it in a barrier trial once the ban is up.</div>`:''}
  ${progressHtml(h)}${insHtml(h)}
  ${h.trainer==='me'?assistHtml(h):''}
  <section class="prof"><span class="lbl">Training</span><div style="margin-top:8px">${trainingHtml(h)}</div></section>
  ${h.age>=2?`<section class="prof"><span class="lbl">Habits</span>${quirksHtml(h)}</section>`:''}
  ${h.age>=2?`<section class="prof"><span class="lbl">Gear</span><div style="margin-top:8px">${gearHtml(h)}</div></section>`:''}
  <section class="prof"><div class="row">${canRaceNow(h)?`<button class="btn pri" data-act="raceFor" data-id="${h.id}">Find a race</button>`:''}<button class="btn" data-act="calFor" data-id="${h.id}">Calendar</button><button class="btn" data-act="compare" data-id="${h.id}">Compare</button>
  ${!regionOf(h.loc)&&!h.trip?`<button class="btn" data-act="moveSheet" data-id="${h.id}">Move interstate</button>`:''}
  ${h.share>0?`<button class="btn" data-act="sell" data-id="${h.id}">Sell${h.share<1?' your share':''} (${moneyK(valueOf(h)*h.share*.9)})</button>`:`<button class="btn" data-act="sell" data-id="${h.id}">Return to owner</button>`}
  <button class="btn ghost bad" data-act="retire" data-id="${h.id}">Retire</button></div></section>`;
}

/* ---------- race calendar ---------- */
function suitsHorse(h,r,mode){
  if(mode==='all')return true;if(!h)return true;
  const why=absWeek(r.season,r.wk)===nowAbs()?eligibleLoose(h,r):targetWhy(h,r);if(why)return false;
  if(mode==='can')return true;
  const ch=classHint(h,r);if(ch.t&&ch.d<-5)return false;
  const st=statOf(h,STATS[3]);if(!st.unknown&&st.kn>=.15&&Math.abs(r.d-tripOf(st.e.v))>450)return false;
  if(['Soft','Heavy'].includes(r.going)&&absWeek(r.season,r.wk)===nowAbs()){const w=statOf(h,STATS[5]);if(w.kn>=.3&&w.e.v<.4)return false;}
  return true;
}
function eligibleLoose(h,r){const why=eligible(h,r);if(!why)return null;if(/fit enough|Already entered|Spelling|Injured/.test(why))return targetWhy(h,r);return why;}
function weekMap(){const m={};for(let a=Math.max(1,nowAbs()-60);a<=nowAbs()+40;a++){const w=weekOfAbs(a);m[weekDate(w.season,w.wk).toDateString()]=a;}return m;}
function meetingsOf(card){const by={};for(const r of card){const k=r.dow+'|'+r.tr;(by[k]=by[k]||{dow:r.dow,tr:r.tr,st:r.st,tier:r.tier,races:[]}).races.push(r);}return Object.values(by).sort((a,b)=>a.dow-b.dow||a.tier.localeCompare(b.tier));}
const weeksAway=n=>n<=0?'this week':n===1?'next week':`${n} weeks away`;
function calendarHtml(){
  const mine=myHorses().filter(h=>h.age>=2);
  if(UI.calHorse===undefined)UI.calHorse=mine[0]?mine[0].id:null;
  const h=UI.calHorse?hById(UI.calHorse):null,mode=h?(UI.calMode||'suits'):'all';
  const where=h&&!String(h.loc).startsWith('OS:')?(UI.calWhere||'here'):'any',near=r=>where==='any'||(r.feature&&!r.cup)||r.st===h.loc,g1ok=r=>!UI.calG1||(r.cls==='G1'&&STATES.includes(r.st)&&!G.honours.some(x=>x.nm===r.nm)),fits=(r,md)=>g1ok(r)&&suitsHorse(h,r,md)&&near(r);
  const today=weekDate(G.season,G.week),nowA=nowAbs();
  if(UI.calMonth==null)UI.calMonth=today.getFullYear()*12+today.getMonth();
  if(UI.calWeek==null)UI.calWeek=nowA;
  const ym=UI.calMonth,y=Math.floor(ym/12),m=ym%12,first=new Date(y,m,1),start=new Date(first);start.setDate(1-first.getDay());
  const wm=weekMap(),rows=[];
  for(let r=0;r<6;r++){const sun=new Date(start);sun.setDate(start.getDate()+r*7);if(r>3&&sun.getMonth()!==m)break;const sat=new Date(sun);sat.setDate(sun.getDate()+6);rows.push({sun,sat,a:wm[sat.toDateString()]});}
  const prog=h&&planOf(h)==='target'&&!campWaiting(h)?programFor(h):null;
  const monthHas=k=>{const yy=Math.floor(k/12),mm=k%12;for(let a=nowA;a<=nowA+40;a++){const w=weekOfAbs(a),d=weekDate(w.season,w.wk);if(d.getFullYear()===yy&&d.getMonth()===mm&&h&&cardAt(a).some(r=>fits(r,mode)))return true;}return false;};
  const months=[ym-1,ym,ym+1,ym+2].map(k=>({k,lab:new Date(Math.floor(k/12),k%12,1).toLocaleDateString('en-AU',{month:'short'}),dot:k>=today.getFullYear()*12+today.getMonth()&&monthHas(k)}));
  const grid=rows.map(({sun,a})=>{
    const card=a&&a>=1&&a<=nowA+40?cardAt(a):[],past=a!=null&&a<nowA,cur=a===nowA;
    let pill='';
    if(h&&a!=null){const res=h.hist.filter(x=>absWeek(x.s,x.w)===a);
      if(res.length)pill=res.map(x=>`${ordN(x.pos-1)}, ${x.cls==='MDN'?'Maiden':x.cls} ${x.d}m`).join(' · ');
      else if(h.target&&absWeek(h.target.season,h.target.wk)===a)pill=`<b class="tg">${h.campaign?'Campaign':'Target'}: ${esc(h.target.nm)}</b>`;
      else if(h.campaign&&h.campaign.steps.some((x,k)=>k>h.campaign.i&&x.a===a)){const x=h.campaign.steps.find((x,k)=>k>h.campaign.i&&x.a===a);pill=`<b class="tg">${x.kind==='goal'?'Goal':'Lead-up'}: ${esc(x.nm)}</b>`;}
      else if(cur&&G.noms.some(n=>n.hid===h.id)){const r=raceById(G.noms.find(n=>n.hid===h.id).rid);pill=`<b class="tg">Entered: ${esc(r?r.nm:'')}</b>`;}
      else if(prog){const w=prog.weeks.find(x=>x.a===a);if(w)pill=TRK[w.k].nm;}}
    const cells=[0,1,2,3,4,5,6].map(d=>{const day=new Date(sun);day.setDate(sun.getDate()+d);
      const ms=meetingsOf(card).filter(x=>x.dow===d);let dots='';
      if(!past){const k=calDots(h,ms,fits,mode);dots=(k.feat?`<i class="coin${k.featOk?'':' dim'}"></i>`:'')+(k.well?'<i class="ok"></i>':'')+(k.comp?'<i class="cmp"></i>':'')+(k.other?'<i class="any"></i>':'');}
      return `<button class="dc${day.getMonth()!==m?' out':''}${UI.calWeek===a&&UI.calDay===d?' sel':''}" data-act="calDay" data-a="${a??''}" data-d="${d}"><span>${day.getDate()}</span><span class="dd">${dots.slice(0,200)}</span></button>`;}).join('');
    return `<div class="wr${past?' past':''}${cur?' cur':''}${UI.calWeek===a?' wsel':''}">${cells}${pill?`<span class="wp">${pill}</span>`:''}</div>`;}).join('');
  // selected week list
  const a=UI.calWeek,wk=weekOfAbs(a),card=a>=1&&a<=nowA+40?cardAt(a):[],past=a<nowA,cur=a===nowA;
  const sat=weekDate(wk.season,wk.wk),sun=new Date(sat);sun.setDate(sat.getDate()-6);
  let ms=meetingsOf(card).map(mt=>({...mt,races:mt.races.filter(r=>fits(r,mode)&&(UI.calDay==null||r.dow===UI.calDay))})).filter(mt=>mt.races.length);
  const list=past?(h?h.hist.filter(x=>absWeek(x.s,x.w)===a):[]).map(x=>`<div class="li"><div><div class="t">${esc(x.nm)}</div><div class="s">${esc(x.tr)} · ${x.d}m · ${esc(x.going)}</div></div><b class="${x.pos===1?'gold':''}">${ordN(x.pos-1)} of ${x.n}</b></div>`).join('')||'<div class="empty">No runs that week.</div>'
   :ms.length?ms.map(mt=>`<div class="mt"><div class="mth"><b>${fmtDay(raceDate(mt.races[0]))}${mt.races[0].night?' night':''} · ${esc(mt.tr)}${a>nowA?` <span class="away">${weeksAway(a-nowA)}</span>`:''}</b><span>${mt.st.startsWith('OS:')?esc(CONFIG.regions[mt.st.slice(3)].name):mt.st+' '+mt.tier} · ${cur?esc(mt.races[0].going)+' '+mt.races[0].goingN:a===nowA+1?'forecast below':'going TBC'}${mt.st.startsWith('OS:')?'':` · ${trackLine(mt.races[0],cur)}`}</span></div>${fcHtml(mt.races[0])}
     ${mt.races.map(r=>{const why=h?(cur?eligible(h,r):targetWhy(h,r)):null,isIn=h&&G.noms.some(n=>n.rid===r.id&&n.hid===h.id),isT=h&&h.target&&h.target.rid===r.id;const ch=h?classHint(h,r):{t:''};
       const btn=!h?'':cur?(isIn?`<button class="btn sm ghost" data-act="withdraw" data-rid="${r.id}" data-hid="${h.id}">Withdraw</button>`:!why&&!G.noms.some(n=>n.hid===h.id)?`<button class="btn sm pri" data-act="enter" data-rid="${r.id}" data-hid="${h.id}">Enter</button>`:''):(isT?'<span class="pill y">Target</span>':!why?`<button class="btn sm pri" data-act="setTarget" data-id="${h.id}" data-a="${a}" data-rid="${r.id}">Target</button>`:'');
       return `<div class="li${why&&h?' off':''}"><div><div class="t">${r.feature?'<span class="gold">★</span> ':''}${esc(r.nm)}${gradeTag(r)}</div><div class="s">${r.d}m · ${moneyK(r.prize)}${r.feature&&r.wt?' · '+esc(condShort(r)):''}${h&&!r.overseas?` · ${weightFor(h,r)}kg`:''}${r.local?` (${r.local.cur} ${r.local.p.toLocaleString()})`:''}${h?' · '+(why?esc(why):[ch.t,fitHint(h,r)].filter(Boolean).join(' · ')):''}${h&&!why&&!r.overseas&&r.st!==h.loc?` · travel ${moneyK(tripInfo(h.loc,r.st).cost)}`:''}</div></div>${btn}</div>`;}).join('')}</div>`).join('')
   :`<div class="empty">${mode==='all'?'No meetings this week.':`Nothing suits ${esc(h.name)}${where==='here'?` in ${esc(h.loc)}`:''} this week. Try ${where==='here'?'"All states" or ':''}"Can run".`}</div>`;
  let anyFit=mode!=='suits'||!!UI.calG1;for(let a=nowA;!anyFit&&a<nowA+8;a++)anyFit=cardAt(a).some(r=>fits(r,'suits'));   // the Group 1 filter isn't 'nothing suits'
  return `${h?calHorseBar(h):''}${h&&!anyFit?(()=>{try{return nothingSuitsHtml(h,where);}catch(e){console.error(e);return '';}})():''}<section class="sec"><div class="row" style="justify-content:space-between;gap:10px"><h2 style="font-size:32px">${new Date(y,m,1).toLocaleDateString('en-AU',{month:'long',year:'numeric'})}</h2>
  <div class="row"><select class="hpick" data-act="calHorse" aria-label="Highlight races for">${mine.map(x=>`<option value="${x.id}" ${h&&x.id===h.id?'selected':''}>${esc(x.name)}</option>`).join('')}<option value="" ${!h?'selected':''}>All meetings</option></select>
  ${h?`<div class="seg">${[['suits','Suits it'],['can','Can run'],['all','All']].map(([k,l])=>`<button aria-pressed="${mode===k}" data-act="calMode" data-v="${k}">${l}</button>`).join('')}</div>`:''}
  ${h&&!String(h.loc).startsWith('OS:')?`<div class="seg">${[['here',`${esc(h.loc)} only`],['any','All states']].map(([k,l])=>`<button aria-pressed="${where===k}" data-act="calWhere" data-v="${k}">${l}</button>`).join('')}</div>`:''}<button class="btn sm ${UI.calG1?'pri':'ghost'}" data-act="calG1">Group 1s not won</button></div></div>
  <div class="mtabs"><button class="mt0" data-act="calMonth" data-v="${ym-1}" aria-label="Previous month">‹</button>${months.map(x=>`<button class="${x.k===ym?'on':''}" data-act="calMonth" data-v="${x.k}">${x.lab}${x.dot?'<i></i>':''}</button>`).join('')}<button class="mt0" data-act="calMonth" data-v="${ym+1}" aria-label="Next month">›</button></div>
  <div class="cal"><div class="dh">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>`<span>${d}</span>`).join('')}</div>${grid}</div>
  <p class="note calkey"><span><i class="coin lg"></i> Feature race</span>${h?`<span><i class="ok lg"></i> Well placed</span><span><i class="cmp lg"></i> Competitive</span><span><i class="any lg"></i> ${mode==='suits'?'Suits it, grade not clear yet':'Can run, tougher grade'}</span>`:'<span><i class="any lg"></i> Race meeting</span>'}<br>Tap a day to see its meetings. Country meetings run midweek, provincial on Fridays, metro on Saturdays.</p></section>
  <section class="sec" id="wkList"><h2>${cur?'This week':'Week'}, ${sun.getDate()} ${sun.toLocaleDateString('en-AU',{month:'short'})} – ${sat.getDate()} ${sat.toLocaleDateString('en-AU',{month:'short'})}${!cur&&a>nowA?` <span class="away">${weeksAway(a-nowA)}</span>`:''}${UI.calDay!=null?` <small>${['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][UI.calDay]} only · <button class="lnk" data-act="calDay" data-a="${a}" data-d="all">show the whole week</button></small>`:''}</h2>
  ${h&&cur&&!canRaceNow(h)&&!G.noms.some(n=>n.hid===h.id)?`<p class="note">${esc(h.name)} can't race this week: ${esc(condLine(h).toLowerCase())} You can still pick future races as targets.</p>`:''}
  <div class="list">${list}</div></section>${upcomingHtml()}`;
}
