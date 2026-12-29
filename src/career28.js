/* ================= Career 28: more of the world's big races, Saudi Arabia, and trips across the turn of the season =================
   Registered names, no sponsors (the Neom Turf Cup runs as the Riyadh Turf Cup). Purses are each race's whole purse in local
   money, approximate, like the rest of the game's placeholders. Weeks follow the 2026/27 calendar: week 1 ends on the first
   Saturday of August, dow 0 is the Sunday that starts a week. */
CONFIG.regions.KSA={name:'Saudi Arabia',flight:70000,preQ:2,postQ:2,qWeekly:4000,stable:4500,strength:2};
REAL_J['OS:KSA']=['Mohammed Aldaham','Luis Morales','Camilo Ospina','Abdullah Alawfi','Eyad Alturisi'];
REAL_T['OS:KSA']=['Abdullah Alsidrani','Saad Aljenade','Mohammed Alhirabi','Nasser Fawaz','Saad Mutlaq'];
INTL_NAMES.KSA=[['Najd','Tuwaiq','Asir','Hejaz','Diriyah','Tabuk','Hail','Qassim','Nafud','Jabal'],[' Falcon',' Star',' Prince',' Storm',' Pearl',' Sword',' Glory',' Wind',' Jewel',' Moon']];
for(const o of CONFIG.overseas){if(o.nm==='Japan Cup')o.p=950000000;if(o.nm==='Takamatsunomiya Kinen')o.p=320000000;}   // Japanese purses as whole purses too
const OS28=[
  // Britain: Goodwood and York in late summer, the Sprint Cup, the St Leger, Champions Day, the Guineas, Epsom, the Eclipse, the July Cup, the King George
  {wk:1,dow:3,rg:'UK',tr:'Goodwood',nm:'Sussex Stakes',d:1600,cur:'GBP',p:1000000,dir:'clockwise'},
  {wk:1,rg:'UK',tr:'Goodwood',nm:'Nassau Stakes',d:2000,cur:'GBP',p:600000,dir:'clockwise',sex:'F'},
  {wk:4,dow:3,rg:'UK',tr:'York',nm:'International Stakes',d:2050,cur:'GBP',p:1250000,dir:'anticlockwise'},
  {wk:4,dow:4,rg:'UK',tr:'York',nm:'Yorkshire Oaks',d:2400,cur:'GBP',p:600000,dir:'anticlockwise',sex:'F'},
  {wk:4,dow:5,rg:'UK',tr:'York',nm:'Nunthorpe Stakes',d:1000,cur:'GBP',p:550000,dir:'anticlockwise'},
  {wk:6,rg:'UK',tr:'Haydock',nm:'Haydock Sprint Cup',d:1200,cur:'GBP',p:500000,dir:'anticlockwise'},
  {wk:7,rg:'UK',tr:'Doncaster',nm:'St Leger',d:2900,cur:'GBP',p:700000,dir:'anticlockwise',age:3},
  {wk:12,rg:'UK',tr:'Ascot',nm:'Champion Stakes',d:2000,cur:'GBP',p:1300000,dir:'clockwise'},
  {wk:12,rg:'UK',tr:'Ascot',nm:'Queen Elizabeth II Stakes',d:1600,cur:'GBP',p:1100000,dir:'clockwise',round:true},
  {wk:12,rg:'UK',tr:'Ascot',nm:'British Champions Sprint Stakes',d:1200,cur:'GBP',p:600000,dir:'clockwise'},
  {wk:12,rg:'UK',tr:'Ascot',nm:'British Champions Fillies and Mares Stakes',d:2400,cur:'GBP',p:600000,dir:'clockwise',sex:'F'},
  {wk:12,rg:'UK',tr:'Ascot',nm:'British Champions Long Distance Cup',c:'G2',d:3200,cur:'GBP',p:500000,dir:'clockwise'},
  {wk:40,rg:'UK',tr:'Newmarket',nm:'2000 Guineas',d:1600,cur:'GBP',p:500000,dir:'clockwise',age:3},
  {wk:41,dow:0,rg:'UK',tr:'Newmarket',nm:'1000 Guineas',d:1600,cur:'GBP',p:500000,dir:'clockwise',age:3,sex:'F'},
  {wk:42,rg:'UK',tr:'Newbury',nm:'Lockinge Stakes',d:1600,cur:'GBP',p:400000,dir:'anticlockwise',minAge:4},
  {wk:45,dow:5,rg:'UK',tr:'Epsom',nm:'Coronation Cup',d:2400,cur:'GBP',p:500000,dir:'anticlockwise',minAge:4},
  {wk:45,dow:5,rg:'UK',tr:'Epsom',nm:'Epsom Oaks',d:2400,cur:'GBP',p:500000,dir:'anticlockwise',age:3,sex:'F'},
  {wk:45,rg:'UK',tr:'Epsom',nm:'Epsom Derby',d:2400,cur:'GBP',p:1500000,dir:'anticlockwise',age:3,field:16},
  {wk:49,rg:'UK',tr:'Sandown Park',nm:'Eclipse Stakes (GB)',d:2000,cur:'GBP',p:750000,dir:'clockwise'},   // (GB): Sandown in Melbourne has its own Eclipse Stakes
  {wk:50,rg:'UK',tr:'Newmarket',nm:'July Cup',d:1200,cur:'GBP',p:500000,dir:'clockwise'},
  {wk:52,rg:'UK',tr:'Ascot',nm:'King George VI and Queen Elizabeth Stakes',d:2400,cur:'GBP',p:1250000,dir:'clockwise',round:true,field:12},
  // Ireland: Champions Weekend, the Guineas, the Derby and the Oaks at the Curragh
  {wk:7,rg:'IRE',tr:'Leopardstown',nm:'Matron Stakes (IRE)',d:1600,cur:'EUR',p:500000,dir:'anticlockwise',sex:'F'},
  {wk:8,dow:0,rg:'IRE',tr:'The Curragh',nm:'Flying Five Stakes',d:1000,cur:'EUR',p:500000,dir:'clockwise'},
  {wk:8,dow:0,rg:'IRE',tr:'The Curragh',nm:'Irish St Leger',d:2800,cur:'EUR',p:500000,dir:'clockwise'},
  {wk:43,rg:'IRE',tr:'The Curragh',nm:'Irish 2000 Guineas',d:1600,cur:'EUR',p:500000,dir:'clockwise',age:3},
  {wk:44,dow:0,rg:'IRE',tr:'The Curragh',nm:'Irish 1000 Guineas',d:1600,cur:'EUR',p:500000,dir:'clockwise',age:3,sex:'F'},
  {wk:48,rg:'IRE',tr:'The Curragh',nm:'Irish Derby',d:2400,cur:'EUR',p:1500000,dir:'clockwise',age:3},
  {wk:51,rg:'IRE',tr:'The Curragh',nm:'Irish Oaks',d:2400,cur:'EUR',p:500000,dir:'clockwise',age:3,sex:'F'},
  // France: Deauville in August, Arc weekend, spring at ParisLongchamp, Chantilly's classics, Saint-Cloud
  {wk:2,dow:0,rg:'FR',tr:'Deauville',nm:'Prix Maurice de Gheest',d:1300,cur:'EUR',p:400000,dir:'clockwise'},
  {wk:4,dow:0,rg:'FR',tr:'Deauville',nm:'Prix Jacques le Marois',d:1600,cur:'EUR',p:1000000,dir:'clockwise'},
  {wk:5,dow:0,rg:'FR',tr:'Deauville',nm:'Prix Morny',d:1200,cur:'EUR',p:400000,dir:'clockwise',age:2},
  {wk:10,rg:'FR',tr:'ParisLongchamp',nm:'Prix du Cadran',d:4000,cur:'EUR',p:300000,dir:'clockwise',minAge:4,field:12},
  {wk:10,rg:'FR',tr:'ParisLongchamp',nm:"Prix de l'Abbaye de Longchamp",d:1000,cur:'EUR',p:350000,dir:'clockwise'},
  {wk:10,rg:'FR',tr:'ParisLongchamp',nm:"Prix de l'Opéra",d:2000,cur:'EUR',p:600000,dir:'clockwise',sex:'F'},
  {wk:10,rg:'FR',tr:'ParisLongchamp',nm:'Prix de la Forêt',d:1400,cur:'EUR',p:350000,dir:'clockwise'},
  {wk:10,rg:'FR',tr:'ParisLongchamp',nm:'Prix Jean-Luc Lagardère',d:1400,cur:'EUR',p:500000,dir:'clockwise',age:2},
  {wk:10,rg:'FR',tr:'ParisLongchamp',nm:'Prix Marcel Boussac',d:1600,cur:'EUR',p:400000,dir:'clockwise',age:2,sex:'F'},
  {wk:40,dow:0,rg:'FR',tr:'ParisLongchamp',nm:'Prix Ganay',d:2100,cur:'EUR',p:400000,dir:'clockwise',minAge:4},
  {wk:42,dow:0,rg:'FR',tr:'ParisLongchamp',nm:"Poule d'Essai des Poulains",d:1600,cur:'EUR',p:500000,dir:'clockwise',age:3},
  {wk:42,dow:0,rg:'FR',tr:'ParisLongchamp',nm:"Poule d'Essai des Pouliches",d:1600,cur:'EUR',p:500000,dir:'clockwise',age:3,sex:'F'},
  {wk:44,dow:0,rg:'FR',tr:'ParisLongchamp',nm:"Prix d'Ispahan",d:1800,cur:'EUR',p:400000,dir:'clockwise',minAge:4},
  {wk:46,dow:0,rg:'FR',tr:'Chantilly',nm:'Prix du Jockey Club',d:2100,cur:'EUR',p:1500000,dir:'clockwise',age:3},
  {wk:47,dow:0,rg:'FR',tr:'Chantilly',nm:'Prix de Diane',d:2100,cur:'EUR',p:1000000,dir:'clockwise',age:3,sex:'F'},
  {wk:50,dow:0,rg:'FR',tr:'Saint-Cloud',nm:'Grand Prix de Saint-Cloud',d:2400,cur:'EUR',p:600000,dir:'anticlockwise',minAge:4},
  // Japan: the open Group 1s through the year
  {wk:10,dow:0,rg:'JP',tr:'Nakayama',nm:'Sprinters Stakes',d:1200,cur:'JPY',p:320000000,dir:'clockwise'},
  {wk:15,dow:0,rg:'JP',tr:'Tokyo',nm:'Tenno Sho (Autumn)',d:2000,cur:'JPY',p:570000000,dir:'anticlockwise'},
  {wk:18,dow:0,rg:'JP',tr:'Kyoto',nm:'Mile Championship',d:1600,cur:'JPY',p:340000000,dir:'clockwise'},
  {wk:20,dow:0,rg:'JP',tr:'Chukyo',nm:'Champions Cup',d:1800,cur:'JPY',p:230000000,dir:'anticlockwise',dirt:true},
  {wk:23,dow:0,rg:'JP',tr:'Nakayama',nm:'Arima Kinen',d:2500,cur:'JPY',p:950000000,dir:'clockwise'},
  {wk:37,dow:0,rg:'JP',tr:'Hanshin',nm:'Osaka Hai',d:2000,cur:'JPY',p:570000000,dir:'clockwise',minAge:4},
  {wk:41,dow:0,rg:'JP',tr:'Kyoto',nm:'Tenno Sho (Spring)',d:3200,cur:'JPY',p:570000000,dir:'clockwise',minAge:4},
  {wk:43,dow:0,rg:'JP',tr:'Tokyo',nm:'Victoria Mile',d:1600,cur:'JPY',p:250000000,dir:'anticlockwise',minAge:4,sex:'F'},
  {wk:46,dow:0,rg:'JP',tr:'Tokyo',nm:'Yasuda Kinen',d:1600,cur:'JPY',p:570000000,dir:'anticlockwise'},
  {wk:49,dow:0,rg:'JP',tr:'Hanshin',nm:'Takarazuka Kinen',d:2200,cur:'JPY',p:570000000,dir:'clockwise'},
  // United States: the rest of the Breeders' Cup, the Pegasus, the Travers
  {wk:5,rg:'USA',tr:'Saratoga',nm:'Travers Stakes',d:2000,cur:'USD',p:1250000,dir:'anticlockwise',age:3,dirt:true},
  {wk:14,dow:5,rg:'USA',tr:'Churchill Downs (Turf)',nm:'Breeders’ Cup Juvenile Turf',d:1600,cur:'USD',p:1000000,dir:'anticlockwise',age:2,going:'Firm'},
  {wk:14,dow:5,rg:'USA',tr:'Churchill Downs',nm:'Breeders’ Cup Juvenile',d:1700,cur:'USD',p:2000000,dir:'anticlockwise',age:2,dirt:true},
  {wk:14,rg:'USA',tr:'Churchill Downs',nm:'Breeders’ Cup Sprint',d:1200,cur:'USD',p:2000000,dir:'anticlockwise',dirt:true},
  {wk:14,rg:'USA',tr:'Churchill Downs',nm:'Breeders’ Cup Distaff',d:1800,cur:'USD',p:2000000,dir:'anticlockwise',sex:'F',dirt:true},
  {wk:14,rg:'USA',tr:'Churchill Downs (Turf)',nm:'Breeders’ Cup Mile',d:1600,cur:'USD',p:2000000,dir:'anticlockwise',going:'Firm'},
  {wk:14,rg:'USA',tr:'Churchill Downs (Turf)',nm:'Breeders’ Cup Filly & Mare Turf',d:2200,cur:'USD',p:2000000,dir:'anticlockwise',sex:'F',going:'Firm'},
  {wk:14,rg:'USA',tr:'Churchill Downs',nm:'Breeders’ Cup Classic',d:2000,cur:'USD',p:7000000,dir:'anticlockwise',dirt:true,field:14},
  {wk:26,rg:'USA',tr:'Gulfstream Park (Turf)',nm:'Pegasus World Cup Turf',d:1800,cur:'USD',p:1000000,dir:'anticlockwise',minAge:4,going:'Firm',field:12},
  {wk:26,rg:'USA',tr:'Gulfstream Park',nm:'Pegasus World Cup',d:1800,cur:'USD',p:3000000,dir:'anticlockwise',minAge:4,dirt:true,field:12},
  // Saudi Cup night, Riyadh
  {wk:29,rg:'KSA',tr:'King Abdulaziz',nm:'Riyadh Dirt Sprint',c:'G2',d:1200,cur:'USD',p:2000000,dir:'anticlockwise',dirt:true,night:true},
  {wk:29,rg:'KSA',tr:'King Abdulaziz (Turf)',nm:'1351 Turf Sprint',c:'G2',d:1351,cur:'USD',p:2000000,dir:'anticlockwise',going:'Firm',night:true},
  {wk:29,rg:'KSA',tr:'King Abdulaziz (Turf)',nm:'Red Sea Turf Handicap',c:'G2',hcp:true,d:3000,cur:'USD',p:2500000,dir:'anticlockwise',going:'Firm',night:true},
  {wk:29,rg:'KSA',tr:'King Abdulaziz (Turf)',nm:'Riyadh Turf Cup',d:2100,cur:'USD',p:3000000,dir:'anticlockwise',going:'Firm',night:true},   // the Neom Turf Cup
  {wk:29,rg:'KSA',tr:'King Abdulaziz',nm:'Saudi Cup',d:1800,cur:'USD',p:20000000,dir:'anticlockwise',dirt:true,night:true,field:14},
  // Dubai: Super Saturday and the rest of World Cup night
  {wk:32,rg:'UAE',tr:'Meydan',nm:'Jebel Hatta',d:1800,cur:'USD',p:500000,dir:'anticlockwise',going:'Firm',night:true},
  {wk:35,rg:'UAE',tr:'Meydan',nm:'Dubai Gold Cup',c:'G2',d:3200,cur:'USD',p:1000000,dir:'anticlockwise',going:'Firm',night:true,minAge:4},
  {wk:35,rg:'UAE',tr:'Meydan (Dirt)',nm:'UAE Derby',c:'G2',d:1900,cur:'USD',p:1000000,dir:'anticlockwise',age:3,dirt:true,night:true},
  {wk:35,rg:'UAE',tr:'Meydan (Dirt)',nm:'Dubai Golden Shaheen',d:1200,cur:'USD',p:2000000,dir:'anticlockwise',dirt:true,night:true},
  {wk:35,rg:'UAE',tr:'Meydan (Dirt)',nm:'Dubai World Cup',d:2000,cur:'USD',p:12000000,dir:'anticlockwise',dirt:true,night:true,field:14},
  // New Zealand: Riccarton's Guineas, Trentham in summer
  {wk:15,rg:'NZ',tr:'Riccarton Park',nm:'New Zealand 1000 Guineas',d:1600,cur:'NZD',p:600000,dir:'anticlockwise',age:3,sex:'F'},
  {wk:15,rg:'NZ',tr:'Riccarton Park',nm:'New Zealand 2000 Guineas',d:1600,cur:'NZD',p:1000000,dir:'anticlockwise',age:3},
  {wk:25,rg:'NZ',tr:'Trentham',nm:'Telegraph',d:1200,cur:'NZD',p:500000,dir:'anticlockwise',hcp:true},
  {wk:25,rg:'NZ',tr:'Trentham',nm:'Thorndon Mile',d:1600,cur:'NZD',p:500000,dir:'anticlockwise',hcp:true},
  {wk:33,rg:'NZ',tr:'Trentham',nm:'New Zealand Oaks',d:2400,cur:'NZD',p:500000,dir:'anticlockwise',age:3,sex:'F'}];
for(const f of OS28)if(!CONFIG.overseas.some(x=>x.nm===f.nm))CONFIG.overseas.push(f);
// Hong Kong's Champions Mile shared its name with Flemington's, so a Sha Tin win ticked the Flemington race off: it carries (HK) now
const HKCM='Champions Mile (HK)';for(const o of CONFIG.overseas)if(o.nm==='Champions Mile'&&o.rg==='HK')o.nm=HKCM;
/* ---- the new courses: each fitted to its real circumference and home straight (see the note on VENUES in engine.js) ---- */
Object.assign(VENUES,{
  'Goodwood':{c:2400,run:500,on:60,straight:1200,turns:[[1.5,0,.8],[2.4,-1.2,.95],[0,0,1.1]]},          // right-handed: a loop on the downs, a sweeping turn into the straight
  'York':{c:3200,run:840,on:60,straight:1200,turns:[[1.6,0,1.25],[0,0,1]]},                              // left-handed and flat: the long U and the Knavesmire straight
  'Haydock':{c:2600,run:720,on:80,straight:1200,turns:[[1.2,0,1],[0,0,1]]},                               // left-handed, a flat oval, the six-furlong straight
  'Doncaster':{c:3200,run:900,on:60,straight:1600,turns:[[1.8,0,.8],[0,0,1.3]]},                          // left-handed pear, a straight mile
  'Newmarket':{c:3600,run:900,on:80,straight:2000,turns:OVAL},                                            // the Rowley Mile and the July course: straight up to ten furlongs
  'Newbury':{c:2800,run:900,on:60,straight:1600,turns:[[1.8,0,1],[0,0,1]]},                               // left-handed, wide and flat, a straight mile
  'Epsom':{c:2400,run:700,on:60,straight:1000,turns:[[1.4,0,1],[2.2,-1.4,.8],[0,0,.72]]},                // left-handed horseshoe, Tattenham Corner the tight home turn
  'Sandown Park':{c:2600,run:800,on:60,straight:1000,turns:[[1,0,1],[0,0,1]]},                            // right-handed, the stiff climb to the post
  'The Curragh':{c:3200,run:600,on:60,straight:1200,turns:[[1.6,0,1.2],[0,0,1.2]]},                       // right-handed horseshoe, a six-furlong straight
  'Chantilly':{c:2400,run:600,on:60,turns:[[1.4,0,1],[0,0,1]]},                                          // right-handed, the château beyond the far turn
  'Deauville':{c:2200,run:550,on:60,straight:1600,turns:OVAL},                                            // right-handed, a straight mile by the sea
  'Saint-Cloud':{c:2300,run:500,on:60,turns:[[1.6,0,1],[.9,-1.5,1],[0,0,1]]},                             // left-handed, triangular
  'Nakayama':{c:1840,run:310,on:60,turns:[[1,0,.9],[0,0,1]]},                                            // right-handed, a short straight with the hill
  'Kyoto':{c:1894,run:404,on:60,turns:[[1.1,0,1],[0,0,1]]},                                              // right-handed outer course
  'Hanshin':{c:1689,run:357,on:60,turns:OVAL},                                                            // right-handed inner course
  'Gulfstream Park':{c:1810,run:300,on:60,turns:OVAL},'Gulfstream Park (Turf)':{c:1609,run:280,on:60,turns:OVAL},   // the dirt oval, the turf course inside
  'Saratoga':{c:1810,run:340,on:60,turns:OVAL},
  'King Abdulaziz':{c:2000,run:400,on:100,turns:OVAL,chute:{len:450}},'King Abdulaziz (Turf)':{c:1830,run:437,on:1,turns:OVAL},   // the dirt: 2000m, 500m straights and turns, a 450m chute off the back straight (the Saudi Cup starts 400m up it); the turf inside: 1800m, 438m straights
  'Meydan (Dirt)':{c:1750,run:400,on:120,turns:OVAL},                                                     // the dirt inside the turf
  'Riccarton Park':{c:2000,run:450,on:60,turns:OVAL},'Trentham':{c:2100,run:400,on:60,turns:[[1.3,0,1],[0,0,1]]}});
VENUES.ParisLongchamp.straight=1000;   // the Abbaye's straight five furlongs
/* ---- trips across the turn of the season: a race early next season can be booked late this season. Trip weeks count on
   from this season (week 3 next season is week 55) and step back 52 when the season turns. ---- */
const OS_AHEAD=20;
const wkTxt=w=>w>52?`week ${w-52} next season`:`week ${w}`;
function tripsTurn(){for(const h of G.horses||[])if(h.trip){h.trip.wk-=52;h.trip.depart-=52;h.trip.back-=52;for(const l of h.trip.legs||[])l.wk-=52;for(const l of h.trip.done||[])l.wk-=52;}}
/* ---- on load: Saudi Arabia's riders and stables for older saves ---- */
function os28Load(){let ch=false;
  const hk=t=>{if(t&&t.nm==='Champions Mile'&&t.st==='OS:HK'){t.nm=HKCM;ch=true;}};
  for(const h of G.horses||[]){if(h.trip&&h.trip.race==='Champions Mile'&&h.trip.rg==='HK'){h.trip.race=HKCM;ch=true;}hk(h.target);if(h.campaign)(h.campaign.steps||[]).forEach(hk);}
  (G.card||[]).forEach(hk);
  if(G.jockeys&&!G.jockeys['OS:KSA']){G.jockeys['OS:KSA']=Array.from({length:5},(_,k)=>({id:'jOS:KSA'+k,name:personName(),skill:+clamp(.92-k*.05,.35,.95).toFixed(2),st:'OS:KSA'}));ch=true;}
  if(G.jockeys&&G.jockeys['OS:KSA']&&G.jockeys['OS:KSA'].length>5){G.jockeys['OS:KSA']=G.jockeys['OS:KSA'].slice(0,5);ch=true;}
  if(G.rivals&&!G.rivals.some(x=>x.st==='OS:KSA')){for(let i=0;i<5;i++)G.rivals.push({id:'rKSA'+i,name:personName(),st:'OS:KSA',str:clamp(.5+rnd()*.5),silks:randSilks()});ch=true;}
  return ch;}
/* ---- owners' offers: weeks between approaches, by reputation (a new name gets few) ---- */
const offerGap=()=>{const r=G.rep||0;return r<15?12:r<30?8:r<50?4:0;};   // from 50 on, as before
/* ---- stable boxes (December 2026): the club at your base decides how many you may have, by reputation, and never lowers
   it for a slump; you build each box and pay its upkeep. Country clubs stop at 8, provincial at 16, metro at 50. Each
   satellite stable comes with 6, an elite breeder contract adds 10, and in Hong Kong the Jockey Club allocates them. ---- */
const BOX_REP=[[0,4],[10,8],[20,16],[60,30],[90,50]],BOX_TIER={country:8,provincial:16,metro:50},SAT_BOXES=6;
function repBoxes(r){r=Math.max(0,r||0);for(let i=1;i<BOX_REP.length;i++){const [r0,b0]=BOX_REP[i-1],[r1,b1]=BOX_REP[i];if(r<=r1)return Math.floor(b0+(b1-b0)*(r-r0)/(r1-r0));}return BOX_REP[BOX_REP.length-1][1];}
const boxTierMax=()=>BOX_TIER[baseOf().tier]||50;
function boxAllow(){G.boxPeak=Math.max(G.boxPeak||0,repBoxes(G.rep));return Math.max(G.boxes||4,Math.min(boxTierMax(),G.boxPeak));}   // boxes you already have always count
const boxCost=n=>Math.round((n<=8?40000:n<=16?90000:n<=30?200000:400000)*DF().cost/1000)*1000;   // the nth box at home
const boxUpkeepOf=n=>n<=4?0:n<=8?150:n<=16?250:n<=30?400:600;
function boxUpkeep(){let t=0;for(let n=5;n<=(G.boxes||4);n++)t+=boxUpkeepOf(n);return Math.round(t*DF().cost);}
const boxesOld=()=>{const L=level();return 6+Math.floor(L/2)*2+(L>=18?6:0)+(L>=35?10:0);};   // the old level-based count, for saves made before
function nextAllowAt(){const now=Math.min(boxTierMax(),Math.max(G.boxPeak||0,repBoxes(G.rep)));if(now>=boxTierMax())return null;for(let r=Math.ceil(G.rep||0)+1;r<=100;r++)if(Math.min(boxTierMax(),repBoxes(r))>now)return {rep:r,n:Math.min(boxTierMax(),repBoxes(r))};return null;}
function buildBox(){
  if(G.hk)return 'The Jockey Club allocates your boxes in Hong Kong';const n=(G.boxes||4)+1,allow=boxAllow();
  if(n>allow)return `Your club allows ${allow} boxes${allow>=boxTierMax()&&baseOf().tier!=='metro'?`: move to a bigger base for more`:`: more come with reputation`}`;
  const c=boxCost(n);if(G.money<c)return `Box ${n} costs ${moneyK(c)}`;
  book(`Built stable box ${n}`,-c);G.boxes=n;news(`${G.stable} builds box ${n} at ${baseOf().tr}. Upkeep is now ${moneyK(boxUpkeep())} a week.`);return null;}
function weekly28(){if(G.hk)return;boxAllow();const u=boxUpkeep();if(u)book(`Stable box upkeep (${G.boxes} boxes)`,-u);}
function box28Load(){if(G.boxes!=null)return false;   // older saves keep what they had, as far as their club allows (or as many as their horses need)
  G.boxPeak=Math.max(G.boxPeak||0,repBoxes(G.rep));const allow=Math.min(boxTierMax(),G.boxPeak),sat=(G.sats||[]).length*SAT_BOXES+(G.brd?10:0);
  G.boxes=Math.max(4,Math.min(boxesOld(),Math.max(allow,inWorkCount()-sat)));return true;}
