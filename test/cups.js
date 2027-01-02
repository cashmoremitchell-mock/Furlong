const fs=require('fs');const rd=f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8');
const src=['config','engine','career','career2','career3','career4','career5','career6','career7','career8','career9','career10','career11','career12','career13','career14','career15','career16','career17','career18','career19','career20','career21','career22','career23','career24','career25','career26','career27','career28','career29','career30','career31','career32','career33','career34','career35','career36','career37','career38','career39','career40','career41','career42','career43'].map(f=>rd(f+'.js')).join('\n');
const W=new Function(src+';return {newGame,genCardFor,targetWhy,weightFor,buildField,fieldInput,analyse,GAMEW,hash,addHiBM,endWeek,CONFIG,get G(){return G}};')();
W.newGame({state:'NSW',trainer:'T',stable:'S',silks:{c1:'#111',c2:'#fff',pat:'hoops'}});const G=W.G;
const h=G.horses.find(x=>x.trainer==='me');h.age=4;h.rec.s=6;h.rt=78;h.talent=80;
let n=0;const lines=[];
for(let wk=1;wk<=52;wk++){const card=W.genCardFor(2026,wk);for(const r of card.filter(r=>r.cup)){n++;const sup=card.filter(x=>x.tr===r.tr&&x.dow===r.dow&&/-c\d+$/.test(x.id));h.loc=r.st;h.cond=95;h.fatigue=0;h.form='2131';h.bestDist=r.d;h.stam=(r.d-1000)/2000;h.lastRun=null;
  const f=W.buildField(r,[{hid:h.id}]);const an=W.analyse(W.fieldInput(r,f),W.GAMEW,{sims:500,seed:W.hash(r.id)});const i=f.findIndex(e=>e.mine);
  lines.push(`wk${wk} ${r.st} ${r.nm} ${r.cls} ${r.d}m $${r.prize/1000}k par${r.par} tier ${r.tier} · support ${sup.map(x=>x.cls).join('/')} · rated-78 horse: ${W.targetWhy(h,r)||'eligible'}, ${f[i].wt}kg, win ${an.rows[i].win.toFixed(0)}% of ${f.length} · field elite ${f.filter(e=>e.h.elite).length}`);}}
console.log(n+' cups\n'+lines.join('\n'));
// saved game top-up: remove this week's new races and add them back
G.week=40;G.card=W.genCardFor(G.season,40).filter(r=>!/-(h|p|k|c)\d+$/.test(r.id)&&!r.cup);const n0=G.card.length;W.addHiBM();const n1=G.card.length;W.addHiBM();
console.log('top-up wk40',n0,'→',n1,'→',G.card.length,'cups now',G.card.filter(r=>r.cup).map(r=>r.nm).join(', '));
for(let k=0;k<3;k++)W.endWeek();console.log('3 weeks on OK');
