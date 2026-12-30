/* ================= UI 21: the Group 1 checklist, season goals, rivalries, send-offs, broodmares for sale, skip ahead, share cards, help ================= */
/* ---- every Australian Group 1, won and not ---- */
function g1ListHtml(){
  const won={};for(const x of G.honours)won[x.nm]=(won[x.nm]||0)+1;
  const fs=[],os=[],seen=new Set();for(const f of CONFIG.features){if(f.c!=='G1'||!STATES.includes(f.st)||seen.has(f.nm))continue;seen.add(f.nm);fs.push(f);}
  for(const o of CONFIG.overseas){if((o.c||'G1')!=='G1'||o.hcp||seen.has(o.nm))continue;seen.add(o.nm);os.push(o);}   // every Group 1 abroad
  const away=f=>(f.wk-G.week+52)%52;fs.sort((a,b)=>away(a)-away(b));os.sort((a,b)=>away(a)-away(b));
  const intl=UI.g1Rg==='intl',L=intl?os:fs,left=L.filter(f=>!won[f.nm]),done=L.filter(f=>won[f.nm]),show=UI.g1All?L:left;
  const when=f=>{const a=away(f);return `${a===0?'This week':a===1?'Next week':`In ${a} weeks`}, ${fmtDate(weekDate(a+G.week>52?G.season+1:G.season,((f.wk-1)%52)+1))}`;};
  const oc=o=>osCond(o).split(' · ').filter(x=>!/^Group|^Handicap/.test(x)).join(' · ');
  const row=f=>{const n=won[f.nm]||0,t100=WORLD_TOP100.has(f.nm)?' <span class="pill gr g1" title="World top 100">Top 100</span>':'';
    const sub=intl?`${esc(f.tr.replace(/ \((Turf|Dirt|USA)\)$/,''))} · ${esc(CONFIG.regions[f.rg].name)} · ${f.d}m${f.dirt?' dirt':''}${(c=>c?' · '+esc(c):'')(oc(f))}`:`${esc(f.tr)} · ${f.st} · ${f.d}m${(c=>c?' · '+esc(c):'')(condShort({...f,cls:f.c}))}`;
    return `<div class="li ${n?'g1w':'g1n'}" style="grid-template-columns:1fr auto;align-items:center"><div><div class="t">${n?'<span class="good">✓</span> ':''}${intl?(FLAG[f.rg]||'')+' ':''}${esc(f.nm)}${t100}</div><div class="s">${sub}${n?` · won ${n>1?n+' times':'once'}`:''}<br>${when(f)}</div></div><button class="btn sm" data-act="${intl?'g1PlanOs':'g1Plan'}" data-v="${esc(f.nm)}">Plan it</button></div>`;};
  const t100=[...WORLD_TOP100].filter(n=>won[n]).length;
  return `<p class="note" style="margin-top:0">${intl?`You've won <b>${done.length} of ${os.length}</b> Group 1s abroad. Plan it opens the trip planner, with how well each horse suits the race.`:`You've won <b>${done.length} of ${fs.length}</b> Australian Group 1s. Winning every one is a legacy honour. The calendar can also show only the Group 1s you haven't won.`} You've won <b>${t100}</b> of the world's top 100.</p>
  <div class="seg" style="margin-bottom:8px"><button aria-pressed="${!intl}" data-act="g1Rg" data-v="">Australia (${fs.length})</button><button aria-pressed="${intl}" data-act="g1Rg" data-v="intl">Overseas (${os.length})</button></div>
  <div class="seg" style="margin-bottom:10px"><button aria-pressed="${!UI.g1All}" data-act="g1All" data-v="">Not won yet (${left.length})</button><button aria-pressed="${!!UI.g1All}" data-act="g1All" data-v="1">All (${L.length})</button></div>
  <div class="list">${show.map(row).join('')||`<div class="empty">You\u2019ve won every ${intl?'Group 1 abroad':'Australian Group 1'}.</div>`}</div>`;
}
/* ---- season goals ---- */
function sgHomeHtml(){
  const S=G.sgoals;
  if(S&&S.s===G.season){const n=S.picks.filter(p=>p.done).length;return `<section class="sec"><h2>Season goals <small>${n} of ${S.picks.length}</small></h2><div class="list">${S.picks.map(p=>{const D=SG_DEF[p.k];return `<div class="li"><div><div class="t">${p.done?'<span class="gold">✓</span> ':''}${esc(D.t(p))}</div><div class="s">${p.done?`Met · ${moneyK(S.reward)} paid`:D.prog?D.prog(p):'Not yet'}</div></div></div>`;}).join('')}</div></section>`;}
  const ops=sgOptions(),pk=UI.sgPick||[];
  return `<section class="sec"><h2>Pick three season goals</h2><p class="note" style="margin:0 0 8px">Each goal you meet this season pays ${moneyK(sgReward())}, plus reputation and XP. The awards night scores how you went.</p>
  <div class="list">${ops.map(o=>{const on=pk.includes(o.k);return `<button class="li click" data-act="sgPick" data-v="${o.k}" style="text-align:left;${on?'border-color:var(--gold)':''}"><div><div class="t">${on?'<span class="gold">●</span> ':'○ '}${esc(SG_DEF[o.k].t(o))}</div></div></button>`;}).join('')}</div>
  <div class="row" style="margin-top:8px"><button class="btn pri" data-act="sgSet" ${pk.length===3?'':'disabled'}>Set these goals (${pk.length} of 3)</button><button class="btn" data-act="sgAuto">Let the assistant pick</button></div></section>`;
}
/* ---- rivalries ---- */
function rivalryHtml(){
  const rows=Object.entries(G.rv2||{}).map(([id,R])=>({id,R,name:(G.rivals.find(x=>x.id===id)||{}).name||'A rival',n:R.bw+R.bl})).filter(x=>x.R.w+x.R.l>0).sort((a,b)=>b.n-a.n||(b.R.w+b.R.l)-(a.R.w+a.R.l)).slice(0,12);
  if(!rows.length)return '';const S=x=>x.R.s[G.season]||{bw:0,bl:0};
  return `<h2 style="font-size:24px;margin:16px 0 6px">Head to head</h2><p class="note" style="margin:0 0 8px">How your runners have finished against each stable's when they meet. Big races are features and stakes races.</p>
  <div class="list">${rows.map(x=>`<div class="li"><div><div class="t">${esc(x.name)}</div><div class="s">All races ${x.R.w}-${x.R.l} · big races ${x.R.bw}-${x.R.bl} · this season's big races ${S(x).bw}-${S(x).bl}</div></div><span class="pill ${x.R.bw>x.R.bl?'g':x.R.bw<x.R.bl?'r':''}">${x.R.bw>x.R.bl?'You lead':x.R.bw<x.R.bl?'They lead':'Level'}</span></div>`).join('')}</div>`;
}
/* ---- retirement send-off card ---- */
function sendOffHtml(h){
  if(!champOf(h))return '';const g1=[...new Set((h.hist||[]).filter(x=>x.pos===1&&x.cls==='G1').map(x=>x.nm))];
  return `<div class="card" style="margin-bottom:10px;border-color:var(--gold)"><div class="row" style="gap:10px;align-items:center">${silksSvg(h.silks,48,true)}<div><b style="font-size:20px">${esc(h.name)}</b><div class="note" style="margin:0">A champion's farewell</div></div></div>
  <div class="kpis" style="margin-top:8px"><div>${h.rec.w}-${h.rec.s}<small>Wins-starts</small></div><div>${moneyK(h.earn||0)}<small>Prize money</small></div><div>${STAKES.reduce((a,c)=>a+(h.wins[c]||0),0)}<small>Stakes wins</small></div></div>
  ${g1.length?`<p class="note" style="margin:6px 0 0">Group 1: ${g1.map(esc).join(', ')}</p>`:''}<p class="note" style="margin:6px 0 0">Wherever it goes, it takes a farewell lap first.</p></div>`;
}
function retireExtraHtml(h){if(myShare(h)<=0)return '';return `<div class="li"><div><div class="t">Hall of Fame paddock</div><div class="s">A pensioner at your own stable, where visitors can see it. $250 a week. Reputation +${champOf(h)?2:1}.</div></div><button class="btn sm" data-act="retirePaddock" data-id="${h.id}">Paddock</button></div>
  <div class="li"><div><div class="t">Riding school</div><div class="s">A second career teaching young riders. Leaves the stable. Reputation +1.</div></div><button class="btn sm" data-act="retireSchool" data-id="${h.id}">School</button></div>`;}
/* ---- broodmares for sale ---- */
function mareMktHtml(){
  mareMarket();const L=G.mareMkt.list;
  return `<h2 style="font-size:24px;margin:18px 0 6px">Broodmares for sale</h2><p class="note" style="margin:0 0 8px">Proven mares from the big breeders, a new few each season.</p>
  ${L.length?`<div class="list">${L.map(m=>`<div class="li"><div><div class="t">${silksSvg(famousSilks(m.from)||G.silks,22)} ${esc(m.name)}</div><div class="s">From ${esc(m.from)} · ${m.age}yo · ${m.wins} wins${m.stakes?`, ${m.stakes} stakes`:''} · class at her best: ${esc(gradeOf(m.talent))}</div></div><button class="btn sm ${G.money>=m.price?'pri':''}" data-act="buyMare" data-v="${m.id}" ${G.money>=m.price?'':'disabled'}>${moneyK(m.price)}</button></div>`).join('')}</div>`:'<div class="empty">All sold this season. More next season.</div>'}`;
}
/* ---- skip ahead ---- */
function skipAhead(){
  const start={chg:stableChgNew().length,warn:Object.keys(G.ownWarn||{}),offers:new Set((G.offers||[]).map(o=>o.id)),sale:!!(G.sale&&G.sale.lots&&G.sale.lots.some(l=>l.state==='open'))};
  let n=0,why=skipStop(start);if(why){toast(`Not skipping: ${why}.`);return;}
  const rev={from:{s:G.season,w:G.week},a0:nowAbs(),bank0:G.money,items:[]};
  while(n<26){for(const r of myRaces())if(!G.done[r.id]){prepRace(r.id);ensureBooked(r.id);instantRace(r.id);}
    endWeek();if(G.ledger&&G.ledger[0])rev.items.push(...G.ledger[0].items);UI.rd={};UI.rideIdx={};n++;why=skipStop(start);if(why)break;}   // every week's money, kept as it happens
  Object.assign(rev,{n,why,to:{s:G.season,w:G.week},a1:nowAbs(),bank1:G.money});
  UI.view=null;UI.tab='home';saveGame();render();window.scrollTo(0,0);if(!stableChgShow({k:'skip',rev}))skipReview(rev);
}
/* ---- share card: a picture of a win ---- */
async function shareCard(rid,hid){
  const r=raceById(rid),d=UI.rd[rid];if(!r||!d||!d.res)return;const i=d.field.findIndex(e=>e.h.id===hid);if(i<0)return;const e=d.field[i],h=e.h,res=d.res,k=res.order.indexOf(i);
  const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
  g.fillStyle='#0b241d';g.fillRect(0,0,W,H);g.fillStyle='#ff6a3d';g.fillRect(0,H-26,W,26);g.fillRect(0,0,W,10);
  const sw=420,sh=520,sx=(W-sw)/2,sy=120;g.save();g.beginPath();g.moveTo(sx+90,sy);g.lineTo(sx+sw-90,sy);g.lineTo(sx+sw,sy+120);g.lineTo(sx+sw-60,sy+170);g.lineTo(sx+sw-60,sy+sh);g.lineTo(sx+60,sy+sh);g.lineTo(sx+60,sy+170);g.lineTo(sx,sy+120);g.closePath();g.clip();
  drawSilks(g,sx,sy,sw,sh,{...h.silks,sl:h.silks.sl||h.silks.c1});g.restore();
  g.textAlign='center';g.fillStyle='#ffb48f';g.font='700 46px system-ui,sans-serif';g.fillText(k===0?(r.cls==='G1'?'GROUP 1 WINNER':`${clsName(r.cls).toUpperCase()} WINNER`):`${ordN(k).toUpperCase()} PLACE`,W/2,720);
  g.fillStyle='#ffffff';let fs=108;g.font=`800 ${fs}px system-ui,sans-serif`;while(g.measureText(h.name).width>W-80&&fs>50){fs-=6;g.font=`800 ${fs}px system-ui,sans-serif`;}g.fillText(h.name,W/2,840);
  g.fillStyle='#f4efe1';g.font='600 46px system-ui,sans-serif';g.fillText(r.nm,W/2,920);
  g.fillStyle='#9fbcae';g.font='500 38px system-ui,sans-serif';g.fillText(`${r.tr} · ${r.d}m · ${fmtDate(raceDate(r))}`,W/2,980);
  const mg=k===0?(res.margins[1]||0):res.margins.slice(1,k+1).reduce((a,b)=>a+b,0);
  g.fillText(`${k===0?'Won by':'Beaten'} ${fmtM(mg)}${res.time?` · ${fmtT(res.time)}`:''}`,W/2,1040);
  g.fillText(`${e.j?e.j.name+' · ':''}trained by ${G.trainer}`,W/2,1100);if(FAMOUS[h.owner])g.fillText(`for ${h.owner}`,W/2,1155);
  g.fillStyle='#ff6a3d';g.font='800 54px system-ui,sans-serif';g.fillText('FURLONG',W/2,1270);
  const blob=await new Promise(res=>cv.toBlob(res,'image/png'));const name=`${h.name.replace(/[^a-z0-9]+/gi,'-').toLowerCase()}-${r.nm.replace(/[^a-z0-9]+/gi,'-').toLowerCase()}.png`;
  try{const f=new File([blob],name,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:`${h.name} wins ${r.nm}`});return;}}catch(e){if(e&&e.name==='AbortError')return;}
  if(dl){try{await dl.save({filename:name,data:blob});toast('Share card saved.');}catch(e){toast(e&&e.code==='declined'?'Save cancelled.':'The card could not be saved here.');}return;}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);toast('Share card saved.');}catch(e){toast('The card could not be saved here.');}
}
/* ---- help for the newer systems ---- */
const HELP21=[
  ['famous','Well-known owners',`<ul><li>Real owners (MyRacehorse, the Ingham family, Gerry Harvey and more) may ask you to train one of their horses once you reach their level and reputation. At most two new ones approach you a season.</li><li><b>Te Akau Racing</b> calls only after you win in New Zealand, <b>Danny Shum</b> after a win in Hong Kong, and <b>His Majesty The King</b> after a win at Royal Ascot, all with a big reputation.</li><li>They drive a hard bargain: accept at 20% off your training fees, or hold out for full fees and risk them walking away.</li><li>Each has a <b>goal</b> (Owners page). Meet it for a bonus and more horses. If one takes their horses away, they stay away for two seasons.</li><li>An owner only counts as <b>trained for</b> (for goals and the legacy goal) once you take one of their horses. An offer you turn down doesn\u2019t count.</li><li>They bid at the yearling sales, send mares to your stallions, may offer a homebred yearling, and their colours race for rival stables too.</li></ul>`],
  ['sgoals','Season goals',`<ul><li>At the start of each season, pick three goals on Home. Each one you meet pays a bonus (2% of last season's prize money), reputation and XP.</li><li>Premiership goals are judged at season's end; the awards night shows how many you met.</li></ul>`],
  ['estate','Estate and legacy',`<ul><li>From level 15, the <b>Estate</b> (Facilities page) has big projects: an equine hospital, a charity foundation, a stud farm, a private training track, a champion stallion, a racing museum and a private jet.</li><li>Stables over 20 horses pay overheads that grow with size.</li><li><b>Legacy honours</b> (Honours page) are the long chases: the Sydney Triple Crown, the spring treble, a premiership in every state, every well-known owner and every Australian Group 1. The Group 1 checklist (More) lists the ones you haven't won.</li></ul>`],
  ['skip','Skipping ahead and sharing',`<ul><li><b>Skip to next target</b> on Home runs the weeks with instant results until a horse's target race, and stops early for offers, vet calls, sales, season goals and the awards. Afterwards a review shows the weeks that passed, the results, and the money in and out.</li><li>After a win, <b>Share card</b> on the result makes a picture of it to send.</li><li>When you retire a horse you can send it to the Hall of Fame paddock or a riding school. Champions get a farewell card and a lap of honour.</li></ul>`]];
WHATS_NEW.unshift(['Season goals, rivalries, send-offs and more','Pick three season goals on Home each season. The new Group 1 checklist (More) shows the Australian Group 1s you haven\u2019t won, and the calendar can show only those. Rivals has your head-to-head record with every stable, with a rivalry of the season at the awards. Champions get a send-off card, and can retire to a Hall of Fame paddock or a riding school. The Stud page sells broodmares from the big breeders. Skip to next target runs the weeks for you. Wins have a share card. Big stables pay overheads, the big owners ask for a fee discount, and the game opens faster. Help covers all the newer systems.']);
WHATS_NEW.unshift(['Race names back','The Coolmore Stud Stakes, Sir Rupert Clarke Stakes, Might and Power Stakes, Coolmore Classic and Vinery Stud Stakes have their names back, in the calendar, your honours and your trophies.']);
WHATS_NEW.unshift(['Skip review','After you skip to the next target, a review shows how many weeks passed, the results and winners, the money that came in and went out by kind, and your bank before and after.']);
