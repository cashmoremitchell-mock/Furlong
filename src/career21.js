/* ================= CAREER 21: well-known owners =================
   Real owners by Mitchell's call (December 2026): the MyRacehorse syndicate, Bob Peters, the Ingham family, Tony Ottobre (every one of his horses has 'Jenni' in its name), Ozzie Kheir, the Messara family, Australian Bloodstock's syndicates, Gerry Harvey, Star Thoroughbred Syndications, R and C Leigh Racing, Te Akau Racing (New Zealand), who may send you a horse after a win in New Zealand, Danny Shum (Hong Kong), after a win in Hong Kong, and His Majesty The King, after a win at Royal Ascot. Once your stable is
   established they may ask you to train one of their horses; keep them happy and they send more, like any owner.
   Their horses race in their own colours (no logos). Everything else about them in the game is simulated. */
OWNER_TYPES.syndicate={nm:'Syndicate',special:true,blurb:'Owned in shares by a crowd of people. Every run is a day out for them, a big race sends them wild, and long quiet spells get them restless.',
  pos:1.1,neg:.9,idle:1.3,inj:1.1,base:62,leave:16,wish:.25,wishK:['feature','stakes','city'],by:[12,20],miss:-14,met:24,send:1.1,budget:1.2,talent:3,bigDay:4};
const FAMOUS={
  'MyRacehorse':{type:'syndicate',lvl:4,rep:15,first:.06,again:.03,talent:3,ages:[2,2,3],members:true,
    who:'the syndicator behind thousands of micro-share owners',
    silks:{c1:'#f2074f',c2:'#1c1c1c',pat:'plain',sl:'#ff1a1a',slp:'chevrons',sl2:'#1c1c1c',cp:'#151515'}},
  'Bob Peters':{type:'social',lvl:6,rep:25,first:.04,again:.02,talent:5,ages:[2,3,3,4],
    who:'one of the best-known owners in Australian racing',
    silks:{c1:'#cf2a92',c2:'#ffffff',pat:'cross',cp:'#1f1f1f'}},
  'Ingham family':{type:'breeder',lvl:8,rep:35,first:.035,again:.02,talent:6,ages:[2,2,3],
    who:'one of the great families of Australian racing and breeding',
    silks:{c1:'#d3259a',c2:'#d3259a',pat:'plain',cp:'#d3259a'}},
  'Tony Ottobre':{type:'investor',lvl:5,rep:20,first:.045,again:.025,talent:4,ages:[2,3,3],jenni:true,
    who:'the owner behind a long line of horses named for Jenni',
    silks:{c1:'#b8cff1',c2:'#8a2be0',pat:'harlequin',sl:'#b8cff1',slp:'diamonds',sl2:'#8a2be0',cp:'#b8cff1',cpp:'diamonds',cp2:'#8a2be0'}},
  'Ozzie Kheir':{type:'relaxed',lvl:6,rep:25,first:.04,again:.02,talent:5,ages:[2,3,3,4],
    who:'one of the biggest owners in Melbourne racing',
    silks:{c1:'#1b2748',c2:'#ebe5cb',pat:'bigspots',sl:'#ebe5cb',slp:'twotone',sl2:'#1b2748',cp:'#1b2748'}},
  'Messara family':{type:'breeder',lvl:7,rep:30,first:.035,again:.02,talent:6,ages:[2,2,3],
    who:'one of the great breeding families in Australian racing',
    silks:{c1:'#f6d80c',c2:'#161616',pat:'harlequin',sl:'#f6d80c',slp:'diamonds',sl2:'#161616',cp:'#f6d80c'}},
  'Australian Bloodstock':{type:'syndicate',lvl:5,rep:20,first:.045,again:.025,talent:4,ages:[2,3,3,4],
    who:'the syndicators who race horses here and overseas',
    silks:{c1:'#1747d6',c2:'#ffffff',pat:'horseshoe',sl:'#ffffff',slp:'hoops',sl2:'#141414',cp:'#141414',cpp:'quarters',cp2:'#ffffff'}},
  'Gerry Harvey':{type:'breeder',lvl:6,rep:25,first:.04,again:.02,talent:5,ages:[2,3,3,4],
    who:'one of the biggest owners and breeders in Australian racing',
    silks:{c1:'#1f4fc4',c2:'#ffffff',pat:'cross',sl:'#1f4fc4',cp:'#ffffff'}},
  'Star Thoroughbred Syndications':{type:'syndicate',lvl:5,rep:20,first:.045,again:.025,talent:4,ages:[2,2,3,3],
    who:'the syndicators behind some of the best-loved horses in Australia',
    silks:{c1:'#6b2fc7',c2:'#ffffff',pat:'stars',sl:'#6b2fc7',slp:'stars',sl2:'#ffffff',cp:'#ffffff'}},
  'R and C Leigh Racing':{type:'investor',lvl:5,rep:20,first:.045,again:.025,talent:4,ages:[2,3,3,4],
    who:'the owners behind a big team of horses across the country',
    silks:{c1:'#1d4fd8',c2:'#ffd21f',pat:'bolt',sl:'#1d4fd8',slp:'armlets',sl2:'#ffd21f',sl3:'#ffffff',cp:'#ffd21f'}},
  'Te Akau Racing':{type:'syndicate',lvl:10,rep:60,unlock:'NZ',first:.2,again:.2,talent:6,ages:[2,3,3],
    who:'',silks:{c1:'#ff7a12',c2:'#1f3fd1',pat:'stars',sl:'#ff7a12',slp:'seam',sl2:'#1f3fd1',cp:'#ff7a12'}},
  'Danny Shum':{type:'investor',lvl:10,rep:60,unlock:'HK',first:.2,again:.2,talent:6,ages:[3,3,4],
    who:'',silks:{c1:'#13919e',c2:'#ffffff',pat:'vtri',sl:'#13919e',slp:'stripes',sl2:'#ffffff',cp:'#13919e',cpp:'stripes',cp2:'#ffffff'}},
  'His Majesty The King':{type:'breeder',lvl:9,rep:50,unlock:'royal',first:.2,again:.2,talent:7,ages:[2,3,3],
    who:'',silks:{c1:'#4a1d8e',c2:'#d6a92c',pat:'braid',sl:'#d0161f',cp:'#121212'}}};
const atRoyalAscot=r=>!!(r&&r.overseas&&r.st==='OS:UK'&&r.tr==='Ascot');
const UNLOCKS={royal:[atRoyalAscot,'After your win at Royal Ascot'],NZ:[r=>!!(r&&r.st==='OS:NZ'),'After your win in New Zealand'],HK:[r=>!!(r&&r.st==='OS:HK'),'After your win in Hong Kong']};
function famousUnlock(r){   // your winner at Royal Ascot or in New Zealand: if you're big enough, the King or Te Akau may be in touch over the next few weeks
  for(const [name,F] of Object.entries(FAMOUS)){if(!F.unlock||!UNLOCKS[F.unlock][0](r)||level()<F.lvl||G.rep<F.rep)continue;G.famous=G.famous||{};(G.famous.won=G.famous.won||{})[name]=nowAbs();}}
const JENNI_N=['Gold','Rose','Star','Gem','Spirit','Dream','Charm','Belle','Magic','Grace','Flyer','Rocket','Diva','Jewel','Pearl','Legend','Storm','Dancer','Sparkle','Treasure','Glory','Delight'];
const JENNI_A=['Lucky','Smart','Sweet','Golden','Royal','Little','Super','Bold','Brave','Classy','Dashing','Lady','Rapid','Shining','Mighty','Pretty'];
function jenniName(){for(let k=0;k<300;k++){const r=rnd(),n=r<.45?`Jenni's ${pick(JENNI_N)}`:r<.85?`${pick(JENNI_A)} Jenni`:`Jenni ${pick(JENNI_N)}`;if(n.length<=18&&!nameTaken(n)){reserveName(n);return n;}}
  for(let k=2;;k++){const n=`Jenni's ${pick(JENNI_N)} ${['','','II','III','IV','V','VI','VII','VIII','IX'][k%10]||k}`.trim();if(!nameTaken(n)){reserveName(n);return n;}}}
const famousSilks=name=>FAMOUS[name]?{...FAMOUS[name].silks}:null;
function famousWeekly(){
  if(G.brd||G.ownerOffers==='off')return;G.famous=G.famous||{};const now=nowAbs(),won=G.famous.won=G.famous.won||{};
  if(G.famous.royalWin){won['His Majesty The King']=G.famous.royalWin;delete G.famous.royalWin;}
  for(const [name,F] of Object.entries(FAMOUS)){if(G.hk&&F.unlock!=='HK')continue;const st=G.famous[name]=G.famous[name]||{};   // while you're based in Hong Kong, only Hong Kong owners
    if(G.horses.some(h=>h.owner===name&&(h.trainer==='me'||h.trainer==='offer'))){st.had=now;continue;}   // with horses in the yard they send more when they're happy, like any owner
    if(F.unlock&&!(won[name]&&now-won[name]<=5))continue;   // only in the weeks after the win that unlocks them
    if(level()<F.lvl||G.rep<F.rep||!hasRoom()||(st.had&&now-st.had<26))continue;   // a season's break after their last horse leaves
    if(!chance(st.met?F.again:F.first))continue;
    const h=offerForm(genHorse({age:pick(F.ages),talent:offerTalent('new')+F.talent,loc:G.home,cond:40}));
    if(F.unlock)news(`${UNLOCKS[F.unlock][1]}, ${name} has been in touch.`);else if(!st.met)news(`${name}, ${F.who}, has been watching your results.`);
    offerHorse(name,h,'new');if((G.offers||[]).some(o=>o.name===name)){st.met=1;if(F.unlock)delete won[name];}}
}
function famousOffer(name,h){   // their colours, and the syndicate's members
  if(!FAMOUS[name])return;if(!G.hk||FAMOUS[name].unlock==='HK')h.silks=famousSilks(name);if(FAMOUS[name].members&&!h.members)h.members=ri(800,4800);
  if(FAMOUS[name].jenni&&!/\bJenni/.test(h.name)){if(G.names)delete G.names[h.name];h.name=jenniName();}}   // every Ottobre horse carries 'Jenni'
function famousWin(h,r){
  if(!h.members||h.owner!=='MyRacehorse')return;   // only MyRacehorse horses carry a member count
  const add=ri(40,180)*(STAKES.includes(r.cls)?4:1);
  news(`${h.members.toLocaleString('en-AU')} MyRacehorse members are celebrating ${h.name}'s win${STAKES.includes(r.cls)?` in ${theR(r.nm)}`:''}. ${add} more people bought a share this week.`);h.members+=add;}
