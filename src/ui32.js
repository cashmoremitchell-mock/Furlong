/* ================= UI 32: results that always show (December 2026) =================
   A race's result lived only in memory: if the game reloaded mid-week (common on a phone), or auto gear was switched,
   the Result button had nothing to show. Each result is now kept in the save for the rest of the week, and the results
   page is drawn safely: a part that fails is left out rather than the page not appearing at all. */
function resSnap(rid){const d=UI.rd[rid];if(!d||!d.res||!d.field)return;G.wkRes=G.wkRes||{};
  for(const k of Object.keys(G.wkRes))if(G.wkRes[k].s!==G.season||G.wkRes[k].w!==G.week)delete G.wkRes[k];   // only this week's
  let res=null;try{res=JSON.parse(JSON.stringify(d.res));}catch(e){return;}
  G.wkRes[rid]={s:G.season,w:G.week,res,
    field:d.field.map(e=>({id:e.h.id,name:e.h.name,silks:e.h.silks,mine:!!e.mine,n:e.n,trName:e.trName||'',jn:(e.j&&e.j.name)||'',odds:e.odds??''})),
    lines:(d.lines||[]).map(l=>({id:l.h.id,k:l.k,prize:l.prize||0,myCut:l.myCut||0,note:l.note||null,db:l.db||null}))};}
function resRestore(rid){const S=G.wkRes&&G.wkRes[rid];if(!S||S.s!==G.season||S.w!==G.week)return null;
  const field=S.field.map(f=>({h:G.horses.find(h=>h.id===f.id)||{id:f.id,name:f.name,silks:f.silks,rt:0},mine:f.mine,n:f.n,trName:f.trName,j:{name:f.jn},odds:f.odds}));
  const lines=S.lines.map(l=>({h:G.horses.find(h=>h.id===l.id)||(field.find(e=>e.h.id===l.id)||{h:{id:l.id,name:'',silks:G.silks,rt:0}}).h,k:l.k,prize:l.prize,myCut:l.myCut,note:l.note,db:l.db}));
  return {res:S.res,field,lines,restored:true};}
function resultSafe(){   // the results page, or as much of it as can be drawn
  try{return resultHtml();}catch(e){console.warn('result',e);}
  const r=raceById(UI.rid),d=(UI.rd[UI.rid]&&UI.rd[UI.rid].res)?UI.rd[UI.rid]:resRestore(UI.rid);if(!r||!d)return racedayHtml();
  const {field,res}=d,next=myRaces().find(x=>!G.done[x.id]);
  return `<section class="sec"><h2>${esc(r.nm)}: result</h2><div class="mute">${esc(r.tr)} · ${r.d}m</div><div class="scroll" style="margin-top:12px"><table><thead><tr><th>Pos</th><th>Horse</th><th>Jockey</th></tr></thead><tbody>
    ${res.order.map((i,k)=>{const e=field[i]||{h:{name:'?'},j:{}};return `<tr class="${e.mine?'me':''}"><td>${ordN(k)}</td><td>${esc(e.h.name||'')}</td><td>${esc((e.j&&e.j.name)||'')}</td></tr>`;}).join('')}</tbody></table></div>
    <div class="row" style="margin-top:16px">${next?`<button class="btn pri" data-act="form" data-rid="${next.id}">Next race</button>`:`<button class="btn pri" data-act="finishWeek">Finish week</button>`}<button class="btn ghost" data-act="raceday">Race day</button></div></section>`;}
