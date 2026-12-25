/* ================= UI 19: the well-known owners page, owners on race day, backup files ================= */
const CALLN={'MyRacehorse':'the MyRacehorse colours','Bob Peters':'Bob Peters\u2019 colours','Ingham family':'the Ingham colours','Tony Ottobre':'Tony Ottobre\u2019s colours','Ozzie Kheir':'Ozzie Kheir\u2019s colours',
  'Messara family':'the Messara colours','Australian Bloodstock':'the Australian Bloodstock colours','Gerry Harvey':'Gerry Harvey\u2019s colours','Star Thoroughbred Syndications':'the Star colours',
  'R and C Leigh Racing':'the Leigh colours','Te Akau Racing':'the Te Akau colours','Danny Shum':'Danny Shum\u2019s colours','His Majesty The King':'the royal colours'};
const callCol=h=>h&&FAMOUS[h.owner]?CALLN[h.owner]||`${h.owner}\u2019s colours`:'';
function famousHtml(){
  const st=G.famous||{},how={royal:'a win at Royal Ascot',NZ:'a win in New Zealand',HK:'a win in Hong Kong'};
  const rows=Object.entries(FAMOUS).map(([name,F])=>{const n=G.horses.filter(h=>h.owner===name&&h.trainer==='me').length,s=st[name]||{};
    const lock=[];if(level()<F.lvl)lock.push(`level ${F.lvl}`);if(G.rep<F.rep)lock.push(`reputation ${F.rep}`);
    const pill=n?`<span class="pill g">${n} with you</span>`:lock.length?'<span class="pill r">Locked</span>':F.unlock?'<span class="pill">Needs a big win</span>':s.met?'<span class="pill">Trained for before</span>':'<span class="pill b">Could call</span>';
    const need=lock.length?`Needs ${lock.join(' and ')}${F.unlock?`, then ${how[F.unlock]}`:''}.`:F.unlock&&!n?`Calls after ${how[F.unlock]}.`:'';
    return `<div class="li" style="grid-template-columns:46px 1fr;align-items:center"><div>${silksSvg(F.silks,44,true)}</div><div><div class="t">${esc(name)} ${pill}</div><div class="s">${esc(F.goalTxt||'')}${need?`<br>${need}`:''}</div></div></div>`;}).join('');
  return `<details style="margin:0 0 12px"><summary class="note" style="margin:0;cursor:pointer"><b>Well-known owners</b> · ${Object.keys(FAMOUS).filter(n=>(st[n]||{}).met||G.horses.some(h=>h.owner===n&&h.trainer==='me')).length} of ${Object.keys(FAMOUS).length} trained for</summary>
    <p class="note" style="margin:6px 0">Big owners who may ask you to train one of their horses once your stable is established, at most two new approaches a season. Each has a goal: meet it for a bonus and more horses.</p><div class="list">${rows}</div></details>`;
}
/* ---- backup files ---- */
function backupName(){return `furlong-${(G.stable||'stable').replace(/[^a-z0-9]+/gi,'-').toLowerCase()}-season-${G.season}-week-${G.week}.json`;}
async function saveBackupFile(){
  const blob=new Blob([packGame()],{type:'application/json'}),name=backupName();
  if(dl){try{await dl.save({filename:name,data:blob});toast('Backup file saved.');}catch(e){toast(e&&e.code==='declined'?'Save cancelled.':'The file could not be saved here. Use Copy backup code instead.');}return;}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);toast('Backup file saved.');}
  catch(e){toast('The file could not be saved here. Use Copy backup code instead.');}
}
function loadBackupFile(inp){
  const f=inp&&inp.files&&inp.files[0];if(!f)return;const rd=new FileReader();
  rd.onload=()=>{try{const g=JSON.parse(rd.result);if(!g||!g.v||!Array.isArray(g.horses))throw 0;loadGame(g);saveGame();toast('Stable loaded from the backup file.');render();}catch(e){toast('That file isn\u2019t a Furlong backup.');}};
  rd.readAsText(f);inp.value='';
}
WHATS_NEW.unshift(['Owners with goals, fuller meetings and backup files','The Owners page lists the well-known owners, what each wants and what it takes to unlock them, and no more than two new ones approach you a season. Each asks for its own goal (Royal Ascot for the King, two-year-old winners for Gerry Harvey, the Melbourne Cup carnival for MyRacehorse): meet it for a bonus and more horses. The race caller, mounting yard and winner\u2019s presentation name the big owners, and a Group 1 for the King gets a royal moment. MyRacehorse members turn up on big days and sell out after long losing runs. The big owners bid against you on the best yearlings. Feature meetings with only one or two races now have support races. Offered horses show prize money that matches their record, caps show their pattern in races, and Settings can save and load a backup file.']);
