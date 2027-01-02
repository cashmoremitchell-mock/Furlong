const fs=require('fs');const src=['config','engine','career','career2','career3','career4','career5','career6','career7','career8','career9','career10','career11','career12','career13','career14','career15','career16','career17','career18','career19','career20','career21','career22','career23','career24','career25','career26','career27','career28','career29','career30','career31','career32','career33','career34','career35','career36','career37','career38','career39','career40','career41','career42','career43'].map(f=>fs.readFileSync(__dirname+'/../src/'+f+'.js','utf8')).join('\n');
const W=new Function(src+';return {trainingFor,autoTraining,newGame,endWeek,eligible,buildField,analyseRace,quickRace,applyResult,tipsFor,premTables,get G(){return G},bestJockey,genSale,acquire,valueOf,abilityOf,est,overseasRaces,canGoOverseas,bookTrip,tripInfo,packGame};')();
const G0=W.newGame({state:'NSW',trainer:'Mitch',stable:'Mock Sports Racing',silks:{c1:'#111111',c2:'#d4a72c',pat:'hoops'}});
let G=W.G;console.log('start money',G.money,'horses',G.horses.map(h=>h.name+' ab'+W.abilityOf(h).toFixed(0)+' rt'+h.rt));
let raced=0,t0=Date.now();
for(let wk=0;wk<60;wk++){G=W.G;
  // buy a tried horse sometimes
  if(wk===3&&G.market.length){const m=G.market[0];W.acquire(m.h,m.price,{mode:'own'});}
  for(const h of G.horses){if(h.status!=='training')continue;
    const r=G.card.find(r=>!W.eligible(h,r)&&r.st===h.loc);if(r&&h.cond>=60){G.noms.push({rid:r.id,hid:h.id,jid:W.bestJockey(r).id,tac:'auto'});}}
  for(const r of G.card){const mine=G.noms.filter(n=>n.rid===r.id);if(!mine.length)continue;const field=W.buildField(r,mine);const an=W.analyseRace(r,field);
    if(wk===5&&raced<1){const tips=W.tipsFor(r,an,field);console.log('TIPS',r.nm,r.tr,tips.map(t=>t[0]+': '+t[1].h.name+' ('+t[1].odds+') '+t[2]).join(' | '));}
    const res=W.quickRace(an,r.d,wk*100+raced);const lines=W.applyResult(r,field,res);raced++;
    lines.forEach(l=>console.log(`S${G.season} W${G.week} ${r.nm} @${r.tr} -> ${l.h.name} ${l.k+1}/${field.length} prize ${l.prize} rt ${l.h.rt}`));}
  W.endWeek();
}
G=W.G;console.log('time',Date.now()-t0,'ms; money',Math.round(G.money),'rep',G.rep.toFixed(1),'season',G.season,'week',G.week,'raced',raced);
console.log('awards',JSON.stringify(G.awards[0]));const pt=W.premTables();console.log('NSW top',pt.NSW.slice(0,3).map(x=>x.name+' '+x.w).join(', '));
console.log('elite',G.elite.length,'news',G.news.slice(0,5).map(n=>n.t).join(' / '));
console.log('ledger sample',JSON.stringify(G.ledger[0].items.slice(0,6)));
console.log('json size',JSON.stringify(G).length,'packed',W.packGame().length);
for(const k of Object.keys(G))console.log(k.padEnd(12),JSON.stringify(G[k]).length);
console.log('one elite',JSON.stringify(G.elite[0]).length,'one horse',JSON.stringify(G.horses[0]).length);
const cat={};for(const L of G.ledger)for(const [l,a] of L.items){const k=l.includes('owners\' training')?'owner fees':l.includes('Sold ')?'syndication':l.includes('Bought')?'bought':l.includes('in work')||l.includes('spelling')||l.includes('breaking')?'horse costs':l.includes('riding fee')?'riding fees':/\d(st|nd|rd|th) in/.test(l)?'prize':l.includes('Wages')?'wages':'other';cat[k]=(cat[k]||0)+a;}
console.log('last 30 weeks by category',JSON.stringify(cat));console.log('horses',G.horses.length,'owned',G.horses.filter(h=>h.share>0).length, 'packed',W.packGame().length);
