/* ================= CAREER 26: race names Mitchell has changed back since the official list went in =================
   December 2026: the Coolmore Stud Stakes, Sir Rupert Clarke Stakes, Might and Power Stakes, Coolmore Classic, Vinery Stud Stakes and Ranvet Stakes are back.
   Saves get each new name everywhere, once. */
const NAME26={'Ascot Vale Stakes':'Coolmore Stud Stakes','Invitation Stakes':'Sir Rupert Clarke Stakes','Caulfield Stakes':'Might and Power Stakes','Tad Kennedy Stakes':'Coolmore Classic','Storm Queen Stakes':'Vinery Stud Stakes','Rawson Stakes':'Ranvet Stakes'};
function names26Load(){
  if(!G)return false;G.flags=G.flags||{};const done=G.flags.nm26s||[],todo=Object.keys(NAME26).filter(o=>!done.includes('>'+o));if(!todo.length)return false;
  let s=JSON.stringify(G),hit=false;for(const o of todo)if(s.includes(o)){hit=true;s=s.split(o).join(NAME26[o]);}
  if(hit)G=JSON.parse(s);G.flags=G.flags||{};G.flags.nm26s=done.concat(todo.map(o=>'>'+o));return hit;}   // done marks are written after the swap, so the swap can't rewrite them
