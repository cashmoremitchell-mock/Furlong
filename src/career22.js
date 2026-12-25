/* ================= CAREER 22: only the real breeding operations =================
   Mitchell's call (December 2026): the three fictional operations are gone, leaving Godolphin, Coolmore and Yulong.
   Old saves: a contract, an offer or horses with one of the old operations move to the real one with the same focus,
   and the old name is swapped out of the history. */
const BRD_OLD={kingsmere:['Kingsmere Bloodstock','coolmore'],ardenvale:['Ardenvale Thoroughbreds','yulong'],halcyon:['Halcyon Ridge Stud','godolphin']};
function brdRealLoad(){
  if(!G)return false;G.flags=G.flags||{};if(G.flags.brd22)return false;G.flags.brd22=1;let str=JSON.stringify(G),hit=false;const say=[];   // once per save
  for(const [k,[nm,to]] of Object.entries(BRD_OLD)){if(!str.includes(nm)&&!str.includes(`"${k}"`))continue;hit=true;const S=brdOf(to);
    for(const h of G.horses||[]){if(h.brd!==k&&h.owner!==nm)continue;if(h.brd===k)h.brd=to;if(h.owner===nm)h.owner=S.nm;h.silks=brdSilks(S);}
    if(G.brd&&G.brd.k===k){G.brd.k=to;say.push(`${nm} is now part of ${S.nm}. Your contract carries on with them, and their horses race in ${S.nm} colours.`);}
    if(G.brdOffer&&G.brdOffer.k===k)G.brdOffer.k=to;
    if(G.brdDeclined)delete G.brdDeclined[k];}
  if(!hit)return false;
  str=JSON.stringify(G);for(const [,[nm,to]] of Object.entries(BRD_OLD))str=str.split(nm).join(brdOf(to).nm);G=JSON.parse(str);   // honours, records and news
  for(const t of say)news(t);return true;}
