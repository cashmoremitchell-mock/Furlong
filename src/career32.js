/* ================= Career 32: a well-known owner counts as "trained for" only once one of their horses is in your yard, never just because they offered one ================= */
function famTrained(name){const st=(G.famous||{})[name];return !!(st&&st.tr)||G.horses.some(h=>h.owner===name&&h.trainer==='me');}
function famMark(name){if(!FAMOUS[name])return;G.famous=G.famous||{};const st=G.famous[name]=G.famous[name]||{};st.tr=1;}
function fam32Weekly(){for(const h of G.horses)if(h.trainer==='me'&&FAMOUS[h.owner])famMark(h.owner);}
function fam32Load(){   // older saves marked an owner as trained for the moment they offered a horse: rebuild it from what really happened
  G.famous=G.famous||{};if(G.famous.tr32)return false;G.famous.tr32=1;
  for(const n of Object.keys(FAMOUS)){const st=G.famous[n],sk=JSON.stringify(famousSilks(n));
    const ran=!!(st&&st.rec&&st.rec.s>0),past=(G.hof||[]).some(x=>x.silks&&JSON.stringify(x.silks)===sk);
    if(st)delete st.tr;if(ran||past||G.horses.some(h=>h.owner===n&&h.trainer==='me'))famMark(n);}
  const S=G.sgoals;if(S&&S.s===G.season)for(const p of S.picks||[])if(p.k==='owner'&&!p.done)p.base=Math.min(p.base||0,trainedFor());   // this season's goal now counts from the real number
  return true;}
/* ---- stable changes: every horse an owner takes away is recorded, so the screen can make it impossible to miss ---- */
function stableChange(x){G.stableChg=(G.stableChg||[]);G.stableChg.unshift({...x,s:G.season,w:G.week,seen:false});G.stableChg=G.stableChg.slice(0,12);}
const stableChgNew=()=>(G.stableChg||[]).filter(x=>!x.seen);
function stableChgSeen(){for(const x of G.stableChg||[])x.seen=true;}
