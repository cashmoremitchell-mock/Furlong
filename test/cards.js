const fs=require('fs');const rd=f=>fs.readFileSync(__dirname+'/../src/'+f,'utf8');
const src=['config','engine','career','career2','career3','career4','career5','career6','career7','career8','career9','career10','career11','career12','career13','career14','career15','career16','career17','career18','career19','career20','career21','career22','career23','career24','career25','career26','career27','career28','career29','career30','career31','career32','career33','career34','career35','career36','career37','career38','career39','career40','career41','career42','career43'].map(f=>rd(f+'.js')).join('\n');
const W=new Function(src+';return {newGame,genCardFor,eligible,get G(){return G},STATES,CONFIG};')();const WC=W.CONFIG.classes;
W.newGame({state:'NSW',trainer:'T',stable:'S',silks:{c1:'#111',c2:'#fff',pat:'hoops'}});const G=W.G;
let tot=0;const byState={};for(let wk=1;wk<=52;wk++){const c=W.genCardFor(2026,wk);tot+=c.length;for(const r of c){byState[r.st]=(byState[r.st]||0)+1;}}
console.log('races/week',(tot/52).toFixed(0),Object.entries(byState).map(([k,v])=>k+':'+(v/52).toFixed(1)).join(' '));
// for horses of different ratings and trips: how many suitable races in its own state per week?
for(const [rt,bd] of [[0,1200],[0,1800],[52,1100],[60,1400],[66,1600],[74,2000],[82,1200],[90,1600]]){let n=0,any=0;
  for(let wk=1;wk<=52;wk++){const c=W.genCardFor(2026,wk);const ok=c.filter(r=>r.st==='NSW'&&!r.overseas&&Math.abs(r.d-bd)<=300&&(rt===0?r.cls==='MDN':(CONFIG_cls=W.G&&true)&&true)).filter(r=>{const C=WC[r.cls];if(rt===0)return r.cls==='MDN'&&!r.age;if(r.cls==='MDN')return false;if(C.band)return rt<=C.band&&rt>=C.band-14;return rt>=C.minRt;});n+=ok.length;if(ok.length)any++;}
  console.log(`rated ${rt||'maiden'} best ${bd}m: ${(n/52).toFixed(1)} suitable NSW races a week, at least one in ${any}/52 weeks`);}
