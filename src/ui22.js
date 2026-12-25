/* ================= UI 22: plan a Group 1, the assistant's offers and goals, milestones, the economy setting, smaller account saves ================= */
function g1PlanSheet(nm){
  const f=CONFIG.features.find(x=>x.nm===nm);if(!f)return;const d=(f.wk-G.week+52)%52,a=nowAbs()+d,r=d<=40?cardAt(a).find(x=>x.nm===nm):null;
  if(!r){openSheet(`${sheetHead('Plan: '+esc(nm))}<p class="note">It's too far off to plan yet. Come back closer to the race.</p>`);return;}
  const rows=myHorses().filter(h=>h.age>=2&&h.status!=='foal').map(h=>{let why=null;try{why=d===0?eligible(h,r):targetWhy(h,r);}catch(e){why='—';}return {h,why};}).sort((x,y)=>(!!x.why-!!y.why)||(y.h.rt||0)-(x.h.rt||0));
  const ok=rows.filter(x=>!x.why).slice(0,10),no=rows.filter(x=>x.why).slice(0,6);
  openSheet(`${sheetHead('Plan: '+esc(nm))}<p class="note" style="margin-top:0">${esc(r.tr)} · ${r.d}m · ${moneyK(r.prize)} · ${d===0?'this week':d===1?'next week':`in ${d} weeks`}${(c=>c?' · '+esc(c):'')(condShort(r))}</p>
  ${ok.length?`<div class="list">${ok.map(({h})=>`<div class="li"><div><div class="t">${chip(h.silks)} ${esc(h.name)}</div><div class="s">${h.age}yo ${SEXN[h.sex]} · ${h.rt?'rated '+h.rt:'maiden'}${h.target?` · now aiming at ${esc(h.target.nm)}`:''}</div></div>${h.target&&h.target.nm===nm?'<span class="pill y">Target</span>':d===0?`<button class="btn sm pri" data-act="raceFor" data-id="${h.id}">Enter</button>`:`<button class="btn sm pri" data-act="setTarget" data-id="${h.id}" data-a="${a}" data-rid="${r.id}">Set target</button>`}</div>`).join('')}</div>`:'<div class="empty">None of your horses can run in it this time.</div>'}
  ${no.length?`<p class="note" style="margin:10px 0 4px">Can't run:</p><div class="list">${no.map(({h,why})=>`<div class="li off"><div><div class="t">${esc(h.name)}</div><div class="s">${esc(why)}</div></div></div>`).join('')}</div>`:''}`);
}
function autoOfferSettingHtml(){if(G.ownerOffers!=='auto')return '';const v=G.offerMin||85;
  return `<div class="row" style="margin-top:8px;gap:6px;align-items:center"><span class="note" style="margin:0">Take horses of about</span><select class="hpick" data-act="offerMin">${[[70,'Benchmark 70'],[85,'Benchmark 85'],[100,'Group standard'],[110,'Group 1 standard']].map(([k,l])=>`<option value="${k}" ${v===k?'selected':''}>${l}</option>`).join('')}</select><span class="note" style="margin:0">or better.</span></div>`;}
function milesHtml(){G.miles=G.miles||{};const got=MILES.filter(m=>G.miles[m.k]),next=MILES.filter(m=>!G.miles[m.k]).slice(0,4);
  return `<h2 style="font-size:24px;margin:18px 0 8px">Milestones <small class="mute" style="font:500 14px Figtree">${got.length} of ${MILES.length}</small></h2>
  <div class="row" style="gap:6px;flex-wrap:wrap">${got.map(m=>`<span class="pill y" title="${G.miles[m.k].s}">${esc(m.t)}</span>`).join('')}${next.map(m=>`<span class="pill" style="opacity:.55">${esc(m.t)}</span>`).join('')}</div>`;}
function econHtml(){const k=G.econ||'std';
  return `<div class="card" style="margin-top:10px"><b style="font-size:18px">Money</b><p class="note">How tight money is, separate from how hard the racing is. ${esc(ECON[k].note)}.</p>
  <div class="seg">${Object.entries(ECON).map(([x,E])=>`<button aria-pressed="${k===x}" data-act="econ" data-v="${x}">${E.nm}</button>`).join('')}</div></div>`;}
/* ---- smaller account saves: packed with the browser's own gzip when it has it ---- */
async function packZ(s){if(typeof CompressionStream==='undefined'||typeof DecompressionStream==='undefined')return null;
  try{const buf=await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer(),b=new Uint8Array(buf);let out='';for(let i=0;i<b.length;i+=0x8000)out+=String.fromCharCode.apply(null,b.subarray(i,i+0x8000));
    const z=btoa(out);return (await unpackZ(z))===s?z:null;}catch(e){return null;}}   // only used if it unpacks to exactly the same save
async function unpackZ(z){if(typeof DecompressionStream==='undefined')return null;try{const bin=atob(z),b=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)b[i]=bin.charCodeAt(i);
  return await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text();}catch(e){return null;}}
WHATS_NEW.unshift(['Milestones, storylines and the assistant','The Career page has milestone badges (winners, prize money, Group 1s, seasons). The news follows winning streaks, comebacks and horses that keep running second, and previews each Group 1 with the horse to beat. Plan it on the Group 1 checklist shows which of your horses can run and sets the target. The assistant can pick your season goals, and handle owners’ offers for you above a standard you set. Settings has a Money switch (Generous, Standard, Tight), separate from difficulty. Saves are smaller and upload to your Claude account in one piece.']);
