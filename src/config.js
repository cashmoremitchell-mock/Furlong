/* ================= CONFIG — edit freely =================
   Money is AUD unless noted. Prize money, fees, travel costs, quarantine weeks and exchange
   rates are PLACEHOLDERS to correct later. Week 1 = first Saturday of August (season start). */
const CONFIG={
  startSeason:2026,
  states:{
    NSW:{name:'New South Wales',city:'Sydney',dir:'clockwise',startMoney:300000,costMult:1.15,prizeMult:1.2,strength:3,
      tracks:{metro:['Royal Randwick','Rosehill Gardens','Canterbury Park','Warwick Farm'],provincial:['Newcastle','Kembla Grange','Gosford','Hawkesbury','Wyong'],country:['Scone','Mudgee','Dubbo','Tamworth','Goulburn']}},
    VIC:{name:'Victoria',city:'Melbourne',dir:'anticlockwise',startMoney:300000,costMult:1.15,prizeMult:1.2,strength:3,
      tracks:{metro:['Flemington','Caulfield','Moonee Valley','Sandown'],provincial:['Geelong','Ballarat','Bendigo','Pakenham','Cranbourne','Mornington'],country:['Kilmore','Seymour','Echuca','Warrnambool','Sale']}},
    QLD:{name:'Queensland',city:'Brisbane',dir:'clockwise',startMoney:240000,costMult:1,prizeMult:1,strength:0,
      tracks:{metro:['Eagle Farm','Doomben'],provincial:['Gold Coast','Sunshine Coast','Ipswich','Toowoomba'],country:['Rockhampton','Townsville','Mackay','Gatton']}},
    SA:{name:'South Australia',city:'Adelaide',dir:'anticlockwise',startMoney:190000,costMult:.9,prizeMult:.78,strength:-3,
      tracks:{metro:['Morphettville'],provincial:['Murray Bridge','Gawler','Balaklava'],country:['Port Lincoln','Mount Gambier','Strathalbyn']}},
    WA:{name:'Western Australia',city:'Perth',dir:'anticlockwise',startMoney:210000,costMult:.95,prizeMult:.85,strength:-2,
      tracks:{metro:['Ascot','Belmont Park'],provincial:['Pinjarra','Northam','Bunbury'],country:['Kalgoorlie','Geraldton','Albany']}},
    TAS:{name:'Tasmania',city:'Hobart',dir:'anticlockwise',startMoney:150000,costMult:.8,prizeMult:.6,strength:-6,
      tracks:{metro:['Hobart','Launceston'],provincial:['Devonport'],country:['Longford','King Island']}}
  },
  trackDir:{}, // per-track overrides, e.g. {'Some Track':'clockwise'}
  classes:{
    MDN:{name:'Maiden',par:50,band:0},
    C1:{name:'Class 1',par:54,maxW:1},
    C2:{name:'Class 2',par:58,maxW:2},
    C3:{name:'Class 3',par:62,maxW:3},
    BM50:{name:'Benchmark 50',par:47,band:50},
    BM55:{name:'Benchmark 55',par:52.5,band:55},
    BM58:{name:'Benchmark 58',par:57,band:58},
    BM64:{name:'Benchmark 64',par:63,band:64},
    BM68:{name:'Benchmark 68',par:67,band:68},
    BM72:{name:'Benchmark 72',par:71,band:72},
    BM75:{name:'Benchmark 75',par:74,band:75},
    BM78:{name:'Benchmark 78',par:77,band:78},
    BM80:{name:'Benchmark 80',par:78.5,band:80},
    BM82:{name:'Benchmark 82',par:80,band:82},
    BM84:{name:'Benchmark 84',par:82,band:84},
    BM88:{name:'Benchmark 88',par:86,band:88},
    BM90:{name:'Benchmark 90',par:87.5,band:90},
    BM94:{name:'Benchmark 94',par:89.5,band:94},
    BM96:{name:'Benchmark 96',par:91,band:96},
    BM100:{name:'Benchmark 100',par:92.5,band:100},
    OPEN:{name:'Open Handicap',par:93,band:115},
    CUP:{name:'Country Cup',par:79,minRt:58},
    L:{name:'Listed',par:94,minRt:76},
    G3:{name:'Group 3',par:99,minRt:82},
    G2:{name:'Group 2',par:104,minRt:86},
    G1:{name:'Group 1',par:110,minRt:90}
  },
  tierPar:{country:-4,provincial:-1,metro:2},
  // the higher benchmarks, run at each state's metro meetings on top of the main card (keyed by day of week);
  // each inner list rotates week to week, null = no race that week
  hiBM:{NSW:{6:[['BM90','BM94','BM96'],['BM100']],3:[['BM90']]},VIC:{6:[['BM90','BM94','BM96'],['BM100']],3:[['BM90']]},QLD:{6:[['BM90','BM94','BM96'],['BM100']],3:[['BM90']]},
    SA:{6:[['BM90','BM94','BM96'],['BM100',null]]},WA:{6:[['BM90','BM94','BM96'],['BM100',null]]},TAS:{6:[['BM90','BM96']]}},
  // extra benchmarks at provincial and country meetings (same rotation rules), so mid-rated horses have races closer to home
  extraBM:{provincial:{NSW:{5:[['BM78']],2:[['BM78',null]]},VIC:{5:[['BM78']],2:[['BM78',null]]},QLD:{5:[['BM78']]},SA:{5:[['BM78',null]]},WA:{5:[['BM78',null]]}},
    country:{NSW:{0:[['BM72']],4:[['BM68',null]]},VIC:{0:[['BM72']],4:[['BM68',null]]},QLD:{0:[['BM72']]},SA:{0:[['BM68']]},WA:{0:[['BM68']]},TAS:{0:[['BM68',null]]}}},
  // more benchmarks in the 80s and 90s, at metro and provincial meetings, leaning to middle-distance and staying trips
  midBM:{metro:{
      NSW:{6:[['BM80','BM82'],['BM88','BM84'],['BM90','BM94','BM96'],['BM100','BM96'],['OPEN','BM100']],3:[['BM80','BM82'],['BM88','BM90'],['BM94','BM96',null],['OPEN',null]]},
      VIC:{6:[['BM80','BM82'],['BM88','BM84'],['BM90','BM94','BM96'],['BM100','BM96'],['OPEN','BM100']],3:[['BM80','BM82'],['BM88','BM90'],['BM94','BM96',null],['OPEN',null]]},
      QLD:{6:[['BM80','BM82'],['BM88','BM84'],['BM90','BM94','BM96'],['BM100','BM96'],['OPEN','BM100']],3:[['BM80','BM82'],['BM88','BM90'],['BM94','BM96',null],['OPEN',null]]},
      SA:{6:[['BM80','BM82'],['BM88','BM90'],['BM94','BM96','BM100'],['OPEN','BM100',null]],3:[['BM80','BM84']]},WA:{6:[['BM80','BM82'],['BM88','BM90'],['BM94','BM96','BM100'],['OPEN','BM100',null]],3:[['BM80','BM84']]},
      TAS:{6:[['BM80','BM84'],['BM88',null]],3:[['BM80',null]]}},
    provincial:{NSW:{5:[['BM82','BM84'],['BM88',null]],2:[['BM80','BM84']]},VIC:{5:[['BM82','BM84'],['BM88',null]],2:[['BM80','BM84']]},QLD:{5:[['BM82','BM84'],['BM88',null]],2:[['BM80','BM84']]},
      SA:{5:[['BM80','BM84']]},WA:{5:[['BM80','BM84']]}}},
  // share of meetings on a Soft or Heavy track by month (Jan..Dec), race-day rain included: each state's own wet season
  wetMonths:{NSW:[.26,.34,.38,.34,.32,.36,.32,.24,.2,.24,.24,.24],VIC:[.12,.12,.15,.24,.34,.42,.46,.42,.34,.28,.22,.15],QLD:[.36,.42,.38,.24,.18,.14,.12,.1,.1,.14,.22,.3],
    SA:[.08,.08,.1,.18,.28,.38,.42,.38,.3,.22,.14,.1],WA:[.05,.05,.08,.14,.28,.42,.46,.42,.28,.16,.1,.06],TAS:[.18,.16,.2,.28,.38,.46,.5,.46,.38,.32,.26,.2]},
  // floodlit night meetings, October to March: the Valley on Friday nights, Canterbury on Thursday nights
  night:[{st:'VIC',tr:'Moonee Valley',dow:5,slots:['MDN','BM64','BM72','BM78','BM84','BM72','BM88','BM78'],dist:[[1000,2],[1200,3],[1500,2],[1600,2],[2040,2],[2500,1]]},
    {st:'NSW',tr:'Canterbury Park',dow:4,slots:['MDN','BM64','BM72','BM78','BM72','BM84','BM78'],dist:[[1100,2],[1200,2],[1250,1],[1400,2],[1550,1],[1900,1],[2000,1]]}],
  nightWeeks:[10,35],
  midDist:[[1200,2],[1300,1],[1400,2],[1500,1],[1600,3],[1800,2],[2000,3],[2200,1],[2400,2],[2600,1]],
  cupSupport:['MDN','BM58','BM64','BM72'],
  // Class races: for horses with a set number of wins or fewer, at country, provincial and (in the big states) midweek city meetings
  classRaces:{country:{0:[['C1']],4:[['C1'],['C2','C3']]},provincial:{2:[['C2']],5:[['C3']]},metro:{3:[['C3']]}},classMetro:['NSW','VIC','QLD'],
  hiDist:[[1200,3],[1300,1],[1400,3],[1500,1],[1600,3],[1800,1],[2000,2],[2400,1]],
  // every state races most days: two metro, three provincial and three country meetings a week, each with a spread of grades and trips
  meets:{
    metro:[{dow:3,mid:true,slots:['MDN','BM64','BM68','BM72','BM72','BM75','BM78','BM84']},{dow:6,slots:['MDN','BM72','BM78','BM78','BM84','BM88','OPEN','BM94','BM88']}],
    provincial:[{dow:2,slots:['MDN','MDN','BM55','BM58','BM64','BM64','BM68','BM72']},{dow:3,slots:['MDN','BM55','BM58','BM64','BM68','BM72','BM75']},{dow:5,slots:['MDN','BM58','BM64','BM64','BM68','BM72','BM72','BM75']}],
    country:[{dow:0,slots:['MDN','MDN','BM50','BM55','BM58','BM58','BM64']},{dow:4,slots:['MDN','BM50','BM55','BM58','BM58','BM64','BM64']},{dow:6,slots:['MDN','BM50','BM55','BM58','BM64','BM68']}]
  },
  meetScale:{NSW:1,VIC:1,QLD:1,SA:.86,WA:.86,TAS:.72},
  distBuckets:[[[1000,2],[1100,3]],[[1600,3],[1800,1]],[[1200,1]],[[2000,2],[2200,1],[2400,1]],[[1300,1],[1400,2]],[[1400,1],[1500,1]],[[1800,1],[2000,1]],[[1100,1],[1200,2]],[[1600,2],[2400,1]]],
  card:{ // field sizes by tier
    country:{count:3,classes:[['MDN',3],['BM58',3],['BM64',2]],field:[8,12]},
    provincial:{count:3,classes:[['MDN',3],['BM64',3],['BM72',2]],field:[9,14]},
    metro:{count:4,classes:[['MDN',2],['BM72',3],['BM78',3],['BM88',2],['OPEN',1]],field:[10,16]}
  },
  prize:{country:{MDN:22000,C1:25000,C2:27000,C3:30000,BM50:20000,BM55:22500,BM58:25000,BM64:28000,BM68:30000,BM72:33000},provincial:{MDN:35000,C1:34000,C2:38000,C3:42000,BM55:34000,BM75:47500,BM58:36000,BM64:40000,BM68:42000,BM72:45000,BM78:50000,BM80:52000,BM82:54000,BM84:58000,BM88:62000},
    metro:{MDN:80000,BM64:70000,BM68:78000,BM72:90000,BM75:100000,BM80:100000,BM82:105000,BM84:120000,BM90:138000,BM94:142000,BM96:146000,BM100:150000,OPEN:155000,BM78:110000,BM88:135000,L:175000,G3:200000,G2:300000,G1:500000}},
  prizeSplit:[.57,.2,.1,.05,.03,.01,.01,.01,.01,.01],
  distances:[[1000,2],[1100,3],[1200,5],[1300,3],[1400,5],[1500,2],[1600,4],[1800,2],[2000,2],[2400,1]],
  jockeyFee:250, jockeyPct:.05, trainerPct:.1,
  costs:{inWork:650,spelling:180,breaking:450,tempStabling:420,trial:300,jumpout:120,nomPct:.015,scratch:300},
  ownerFees:{inWork:1000,spelling:260},
  satellite:{setup:120000,weekly:2500,minRep:30},
  overdraftRate:.002,
  /* feature races — wk = season week (Sun–Sat, named by its Saturday), dow = day of week (0 Sun … 6 Sat, default Sat), prize AUD (placeholders) */
  features:[
    // Group and Listed races come from the official list in career19.js; these are the game's own feature races
    // slot races: buy a slot (More, then Slot races) and run your own horse or lease it out
    {wk:20,dow:5,st:'VIC',tr:'Moonee Valley',nm:'The Supernova',d:1200,c:'OPEN',p:1000000,wfa:true,slot:100000,field:14,night:true,pa:2},
    {wk:30,st:'NSW',tr:'Rosehill Gardens',nm:'Easter Sale 2YO Stakes',d:1100,c:'OPEN',p:1000000,age:2,saleGrad:'easter',field:14,pa:-2},
    {wk:13,st:'NSW',tr:'Royal Randwick',nm:'Easter Sale 3YO Plate',d:1400,c:'OPEN',p:750000,age:3,saleGrad:'easter',field:14,pa:-3},
    {wk:31,st:'VIC',tr:'Flemington',nm:'Premier Sale 2YO Stakes',d:1100,c:'OPEN',p:500000,age:2,saleGrad:'premier',field:14,pa:-4},
    {wk:9,st:'VIC',tr:'Caulfield',nm:'Premier Sale 3YO Stakes',d:1400,c:'OPEN',p:400000,age:3,saleGrad:'premier',field:14,pa:-5},
    {wk:33,st:'NSW',tr:'Canterbury Park',nm:'Classic Sale 2YO Plate',d:1100,c:'OPEN',p:300000,age:2,saleGrad:'classic',field:14,pa:-6},
    {wk:12,st:'NSW',tr:'Rosehill Gardens',nm:'Classic Sale 3YO Cup',d:1600,c:'OPEN',p:250000,age:3,saleGrad:'classic',field:14,pa:-7},
    {wk:12,st:'NSW',tr:'Royal Randwick',nm:'Sydney Stakes',d:1200,c:'OPEN',p:3000000,wfa:true,field:18,conso:'The Everest',pa:11},   // Everest day: the best sprinters who missed the Everest
    {wk:26,st:'QLD',tr:'Doomben',nm:'Ready to Run 2YO Sprint',d:1000,c:'OPEN',p:400000,age:2,saleGrad:'rtr',field:14,pa:-5},
  ],
  /* overseas — purse in local currency (placeholders) */
  currencies:{NZD:.91,HKD:.19,JPY:.0102,USD:1.52,GBP:1.95,EUR:1.65,GNS:2.05},
  regions:{
    NZ:{name:'New Zealand',flight:18000,preQ:1,postQ:1,qWeekly:2500,stable:2200,strength:-6},
    HK:{name:'Hong Kong',flight:45000,preQ:2,postQ:2,qWeekly:4000,stable:4500,strength:2},
    JP:{name:'Japan',flight:60000,preQ:2,postQ:2,qWeekly:4000,stable:5000,strength:5},
    UAE:{name:'Dubai',flight:70000,preQ:2,postQ:2,qWeekly:4000,stable:4500,strength:2},
    UK:{name:'United Kingdom',flight:85000,preQ:2,postQ:2,qWeekly:4500,stable:5500,strength:3},
    IRE:{name:'Ireland',flight:85000,preQ:2,postQ:2,qWeekly:4500,stable:5000,strength:3},
    FR:{name:'France',flight:85000,preQ:2,postQ:2,qWeekly:4500,stable:5500,strength:4},
    USA:{name:'United States',flight:80000,preQ:2,postQ:2,qWeekly:4500,stable:5500,strength:2}
  },
  overseas:[
    {wk:7,rg:'IRE',tr:'Leopardstown',nm:'Irish Champion Stakes',d:2000,cur:'EUR',p:1500000,dir:'anticlockwise'},
    {wk:10,rg:'FR',tr:'ParisLongchamp',nm:"Prix de l'Arc de Triomphe",d:2400,cur:'EUR',p:5000000,dir:'clockwise',going:'Soft'},
    {wk:14,rg:'USA',tr:'Churchill Downs (Turf)',nm:'Breeders’ Cup Turf Sprint',d:1000,cur:'USD',p:1000000,dir:'anticlockwise',going:'Firm'},
    {wk:14,rg:'USA',tr:'Churchill Downs (Turf)',nm:'Breeders’ Cup Turf',d:2400,cur:'USD',p:5000000,dir:'anticlockwise',going:'Firm'},
    {wk:18,rg:'JP',tr:'Tokyo',nm:'Japan Cup',d:2400,cur:'JPY',p:500000000,dir:'anticlockwise',going:'Firm'},
    {wk:20,rg:'HK',tr:'Sha Tin',nm:'Hong Kong Sprint',d:1200,cur:'HKD',p:26000000,dir:'clockwise'},
    {wk:20,rg:'HK',tr:'Sha Tin',nm:'Hong Kong Mile',d:1600,cur:'HKD',p:36000000,dir:'clockwise'},
    {wk:20,rg:'HK',tr:'Sha Tin',nm:'Hong Kong Cup',d:2000,cur:'HKD',p:40000000,dir:'clockwise'},
    {wk:20,rg:'HK',tr:'Sha Tin',nm:'Hong Kong Vase',d:2400,cur:'HKD',p:24000000,dir:'clockwise'},
    {wk:26,rg:'NZ',tr:'Ellerslie',nm:'Karaka Millions 2YO',d:1200,cur:'NZD',p:1000000,dir:'clockwise',age:2},
    {wk:32,rg:'NZ',tr:'Ellerslie',nm:'New Zealand Derby',d:2400,cur:'NZD',p:1000000,dir:'clockwise',age:3},
    {wk:35,rg:'JP',tr:'Chukyo',nm:'Takamatsunomiya Kinen',d:1200,cur:'JPY',p:300000000,dir:'anticlockwise'},
    {wk:35,rg:'UAE',tr:'Meydan',nm:'Al Quoz Sprint',d:1200,cur:'USD',p:1500000,dir:'anticlockwise',going:'Firm',night:true},
    {wk:35,rg:'UAE',tr:'Meydan',nm:'Dubai Turf',d:1800,cur:'USD',p:5000000,dir:'anticlockwise',going:'Firm',night:true},
    {wk:35,rg:'UAE',tr:'Meydan',nm:'Dubai Sheema Classic',d:2410,cur:'USD',p:6000000,dir:'anticlockwise',going:'Firm',night:true},
    {wk:40,rg:'USA',tr:'Churchill Downs',nm:'Kentucky Derby',d:2000,cur:'USD',p:5000000,dir:'anticlockwise',age:3,field:20,dirt:true},
    {wk:47,dow:2,rg:'UK',tr:'Ascot',nm:"King's Stand Stakes",d:1000,cur:'GBP',p:700000,dir:'clockwise'},   // now run as the King Charles III Stakes; the old name avoids a clash with Randwick's race
    {wk:47,rg:'UK',tr:'Ascot',nm:'Queen Elizabeth II Jubilee Stakes',d:1200,cur:'GBP',p:1000000,dir:'clockwise'},
    {wk:47,dow:3,rg:'UK',tr:'Ascot',nm:"Prince of Wales's Stakes",d:2000,cur:'GBP',p:1000000,dir:'clockwise'},
    // the rest of Royal Ascot: Tuesday to Saturday
    {wk:47,dow:2,rg:'UK',tr:'Ascot',nm:'Queen Anne Stakes',d:1600,cur:'GBP',p:800000,dir:'clockwise',minAge:4},
    {wk:47,dow:2,rg:'UK',tr:'Ascot',nm:"St James's Palace Stakes",d:1600,cur:'GBP',p:700000,dir:'clockwise',age:3,round:true},
    {wk:47,dow:2,rg:'UK',tr:'Ascot',nm:'Coventry Stakes',c:'G2',d:1200,cur:'GBP',p:200000,dir:'clockwise',age:2},
    {wk:47,dow:3,rg:'UK',tr:'Ascot',nm:"Queen's Vase",c:'G2',d:2800,cur:'GBP',p:262500,dir:'clockwise',age:3},
    {wk:47,dow:3,rg:'UK',tr:'Ascot',nm:'Duke of Cambridge Stakes',c:'G2',d:1600,cur:'GBP',p:175000,dir:'clockwise',sex:'F',minAge:4},
    {wk:47,dow:3,rg:'UK',tr:'Ascot',nm:'Royal Hunt Cup',c:'OPEN',hcp:true,d:1600,cur:'GBP',p:175000,dir:'clockwise',field:24},
    {wk:47,dow:4,rg:'UK',tr:'Ascot',nm:'Gold Cup',d:4000,cur:'GBP',p:700000,dir:'clockwise',minAge:4,field:12},
    {wk:47,dow:4,rg:'UK',tr:'Ascot',nm:'Ribblesdale Stakes',c:'G2',d:2400,cur:'GBP',p:250000,dir:'clockwise',age:3,sex:'F'},
    {wk:47,dow:5,rg:'UK',tr:'Ascot',nm:'Commonwealth Cup',d:1200,cur:'GBP',p:700000,dir:'clockwise',age:3},
    {wk:47,dow:5,rg:'UK',tr:'Ascot',nm:'Coronation Stakes',d:1600,cur:'GBP',p:700000,dir:'clockwise',age:3,sex:'F',round:true}
  ],
  overseasMin:{rep:35,rating:94,nomPct:.02},
  /* interstate travel (placeholders) — road km between home bases; WA flies, TAS takes the ferry */
  travel:{perKm:2.2,base:600,kmPerDay:750,fatiguePerDay:.07,
    km:{'NSW-VIC':880,'NSW-QLD':920,'NSW-SA':1380,'VIC-QLD':1680,'VIC-SA':730,'QLD-SA':2000},
    fly:{cost:9500,days:1}, ferry:{cost:2600,days:2}},
  sales:[
    {wk:10,id:'arc',nm:'Arqana Arc Sale',st:'Saint-Cloud, France',rg:'FR',cur:'EUR',type:'hit',lots:14,mult:1.25,ab:[92,7]},
    {wk:11,id:'rtr',nm:'Ready to Run Sale',st:'QLD',type:'rtr',lots:24,mult:.6},
    {wk:13,id:'tatts',nm:'Tattersalls Autumn Horses in Training Sale',st:'Newmarket, England',rg:'UK',cur:'GNS',type:'hit',lots:30,mult:1,ab:[80,9]},
    {wk:16,id:'arqaut',nm:'Arqana Autumn Sale',st:'Deauville, France',rg:'FR',cur:'EUR',type:'hit',lots:18,mult:.9,ab:[78,8]},
    {wk:24,id:'gc',nm:'Gold Coast Yearling Sale',st:'QLD',type:'yearling',lots:32,mult:1},
    {wk:28,id:'classic',nm:'Classic Yearling Sale',st:'NSW',type:'yearling',lots:28,mult:.45},
    {wk:32,id:'premier',nm:'Premier Yearling Sale',st:'VIC',type:'yearling',lots:30,mult:.75},
    {wk:36,id:'easter',nm:'Easter Yearling Sale',st:'NSW',type:'yearling',lots:30,mult:1.4}
  ],
  staff:{
    foreman:{nm:'Stable foreman',fx:'Bigger fitness gains, fewer training injuries',tiers:[['Junior',.35,1300],['Experienced',.6,2000],['Elite',.85,3200]]},
    rider:{nm:'Track rider',fx:'Learns each horse’s ability and temperament faster',tiers:[['Junior',.35,900],['Experienced',.6,1400],['Elite',.85,2200]]},
    vet:{nm:'Vet',fx:'Fewer injuries and faster recovery',tiers:[['Junior',.35,1500],['Experienced',.6,2400],['Elite',.85,3800]]},
    agent:{nm:'Bloodstock agent',fx:'Sharper reads on sale horses',tiers:[['Junior',.35,1200],['Experienced',.6,2000],['Elite',.85,3500]]},
    travel:{nm:'Travelling foreman',fx:'Less travel fatigue, smoother overseas trips',tiers:[['Junior',.35,1100],['Experienced',.6,1700],['Elite',.85,2600]]}
  },
  devCap:.25,devRate:.02,
  training:{
    letup:{nm:'Let-up',grp:'rest',cond:-5,risk:0,note:'A week or two in the paddock: sheds race load and keeps most of its fitness'},
    spell:{nm:'Spell',grp:'rest',cond:-12,risk:0,note:'Six weeks or more in the paddock: clears race load and heals. An x goes in its form'},
    easy:{nm:'Easy work',grp:'fit',cond:4,cap:75,risk:.002,note:'Ticking over'},
    gallop:{nm:'Gallops',grp:'fit',cond:10,cap:95,risk:.005,note:'Normal race prep'},
    hard:{nm:'Fast work',grp:'fit',cond:16,cap:100,risk:.011,note:'Sharpens fitness, more injury risk'},
    jumpout:{nm:'Jump-out',grp:'test',cond:8,cap:90,risk:.006,note:'Learn more about the horse',minCond:40},
    trial:{nm:'Barrier trial',grp:'test',cond:11,cap:95,risk:.008,note:'Learn a lot more about the horse',minCond:55},
    mate:{nm:'Work with a mate',grp:'fit',cond:11,cap:95,risk:.006,note:'Gallops alongside a stablemate you choose: a better one lifts its class, a weaker one builds its confidence'},
    beach:{nm:'Beach work',grp:'fit',cond:8,cap:92,risk:.0025,fresh:.08,cost:160,note:'Sand gallops and a swim in the surf: fitter with less strain ($160)'},
    swim:{nm:'Swimming',grp:'fit',cond:6,cap:88,risk:.0008,fresh:.12,cost:90,note:'Pool work: builds fitness with almost no strain on the legs ($90)'},
    farm:{nm:'Pre-training farm',grp:'rest',cond:0,risk:0,spell:true,cost:520,note:'A spell (6+ weeks) with light work: clears race load but stays half fit, so it is back racing sooner ($520 a week)'},
    // skill work: builds fitness like a gallop and also develops one part of the horse (dev weights), or works on habits (fix)
    speed:{nm:'Speed work',grp:'skill',fo:'Early speed',cond:11,cap:96,risk:.008,dev:{es:1,stam:-.35},note:'Short, sharp gallops from a standing start: quicker away, a little less stamina'},
    stay:{nm:'Staying work',grp:'skill',fo:'Stamina',cond:10,cap:95,risk:.004,dev:{stam:1,es:-.35},note:'Long, steady gallops: stays further, a touch slower early'},
    kick:{nm:'Sprint finishes',grp:'skill',fo:'Finishing kick',cond:12,cap:97,risk:.009,dev:{tof:1},note:'Steady early, then fast closing sectionals: a sharper finishing kick'},
    hillreps:{nm:'Hill repeats',grp:'skill',fo:'Hill repeats',cond:13,cap:98,risk:.004,dev:{stam:.6,tof:.6},fac:'hill',note:'Repeat climbs of your uphill gallop: stamina and kick, easy on the legs'},
    settle:{nm:'Settling work',grp:'skill',fo:'Settling',cond:8,cap:92,risk:.002,cost:60,dev:{temper:1},fix:['pulls'],note:'Slow pacework behind a lead pony: learns to relax and stop over-racing ($60)'},
    gates:{nm:'Barrier practice',grp:'skill',fo:'Barrier manners',cond:5,cap:90,risk:.002,cost:80,dev:{es:.5},fix:['gates','slow'],note:'Repeated starts from the stalls: better manners and a quicker jump ($80)'},
    wet:{nm:'Wet track work',grp:'skill',fo:'Wet tracks',cond:9,cap:93,risk:.006,dev:{wet:1},note:'Gallops on a soaked training track: handles soft and heavy ground better'},
    company:{nm:'Work in company',grp:'skill',fo:'Racing in traffic',cond:10,cap:94,risk:.005,dev:{temper:.4},fix:['crowd','lazy','hangs'],note:'Gallops between and behind other horses: copes with traffic and keeps its mind on the job'}
  }
};
/* name pools (all fictional) */
const NAMES={
  a:['Golden','Silent','Royal','Midnight','Coastal','Southern','Lucky','Iron','Velvet','Wild','Rapid','Crimson','Shadow','Hidden','Bold','Starlit','Desert','Harbour','Thunder','Copper','Silver','Electric','Smoky','Lady','Sir','Captain','Dancing','Flying','Rocket','Mister','Little','Grand','Outback','Ocean','Sunset','Bright','Secret','Quick','Blue','Black','Red','Jade','Ivory','Summer','Winter','Autumn','Misty','Proud','Brave','Neon','Lunar','Solar','Tidal','Urban','Savvy','Rebel','Noble','Cosmic','Magic','Clever','Mighty','Happy','Rusty','Dusty','Sandy','Frosty','Spicy','Sugar','Honey','Pepper'],
  b:['Bay','Storm','Echo','Ridge','Spirit','Lane','Pearl','Comet','River','Arrow','Legend','Charm','Dream','Ruby','Flame','Breeze','Jewel','Knight','Express','Boy','Girl','Strike','Dancer','Song','Rose','Tide','Run','Glory','Prince','Princess','Queen','King','Ace','Mile','Dash','Spark','Rider','Rocket','Tiger','Falcon','Eagle','Hawk','Fox','Wolf','Lion','Bandit','Outlaw','Gambler','Joker','Hero','Diva','Belle','Muse','Magnet','Harmony','Rhythm','Blaze','Thunder','Mirage','Oasis','Voyage','Quest','Fortune','Miracle','Secret','Whisper','Rumour','Promise','Destiny'],
  first:['Liam','Kate','Jason','Sophie','Ben','Mia','Tom','Grace','Sam','Lucy','Dan','Emma','Josh','Chloe','Matt','Ruby','Nick','Zoe','Chris','Ella','Paddy','Holly','Luke','Jess','Rory','Tess','Hugh','Anna','Ollie','Kim'],
  last:['Harper','McAllister','Doyle','Kendall','Whitfield','Bramley','Castello','Fenwick','Garrity','Holloway','Iverson','Jardine','Kirkwood','Lockyer','Marchetti','Nolan','Ormsby','Pemberton','Quinlan','Rafferty','Salisbury','Thornton','Underhill','Vance','Westbury','Yardley','Ashdown','Blackwood','Carrington','Delaney','Ellwood','Fairbairn','Gallagher','Hollis','Kearney','Langford','Merriman','Norwood','Pritchard','Redmond'],
  dams:['Bella','Cleo','Daisy','Elsa','Fleur','Gigi','Hana','Isla','Juno','Kiki','Luna','Maya','Nala','Opal','Pia','Queenie','Rosa','Sasha','Tia','Uma','Vera','Willa','Xena','Yara','Zara']
};

/* country cups: real cups at about their usual time of year. They run as features at their own meeting with a support card */
CONFIG.features.push(
  {wk:2,st:'QLD',tr:'Townsville',nm:'Townsville Cup',d:2000,c:'CUP',p:150000,pa:-1,cup:true},
  {wk:6,st:'QLD',tr:'Cairns',nm:'Cairns Amateur Cup',d:2100,c:'CUP',p:150000,pa:-1,cup:true},
  {wk:7,st:'NSW',tr:'Bathurst',nm:'Bathurst Cup',d:1800,c:'CUP',p:100000,dow:0,cup:true},
  {wk:10,st:'NSW',tr:'Taree',nm:'Taree Gold Cup',d:2000,c:'CUP',p:100000,dow:5,cup:true},
  {wk:14,st:'NSW',tr:'Goulburn',nm:'Goulburn Cup',d:1400,c:'CUP',p:100000,dow:0,cup:true},
  {wk:20,st:'SA',tr:'Bordertown',nm:'Bordertown Cup',d:2000,c:'CUP',p:40000,dow:0,pa:-9,field:11,cup:true},
  {wk:24,st:'TAS',tr:'Devonport',nm:'Devonport Cup',d:1880,c:'CUP',p:125000,dow:3,pa:-4,cup:true},
  {wk:29,st:'SA',tr:'Naracoorte',nm:'Naracoorte Cup',d:2000,c:'CUP',p:40000,dow:0,pa:-8,field:11,cup:true},
  {wk:34,st:'SA',tr:'Mount Gambier',nm:'Mount Gambier Cup',d:2050,c:'CUP',p:70000,dow:5,pa:-6,cup:true},
  {wk:36,st:'VIC',tr:'Stawell',nm:'Stawell Cup',d:2000,c:'CUP',p:100000,pa:-1,cup:true},
  {wk:38,st:'SA',tr:'Penola',nm:'Penola Cup',d:1700,c:'CUP',p:40000,dow:0,pa:-8,field:11,cup:true},
  {wk:39,st:'NSW',tr:'Tamworth',nm:'Tamworth Cup',d:1400,c:'CUP',p:120000,dow:5,cup:true},
  {wk:50,st:'QLD',tr:'Rockhampton',nm:'Rockhampton Cup',d:1600,c:'CUP',p:150000,pa:-1,cup:true},
  {wk:52,st:'QLD',tr:'Mackay',nm:'Mackay Cup',d:2000,c:'CUP',p:150000,pa:-1,cup:true});

/* championships: The Big Dance (NSW country cup qualifiers + a wild card) and the Country Championships (regional qualifiers + a wild card) */
CONFIG.features.push(
  {wk:11,st:'NSW',tr:'Royal Randwick',nm:'Big Dance Wild Card',d:1600,c:'CUP',p:250000,pa:6,cup:true,tier:'metro'},
  {wk:28,dow:0,st:'NSW',tr:'Grafton',nm:'Country Championships Qualifier (Northern Rivers)',d:1400,c:'CUP',p:150000,pa:-4,cup:true,maxRt:84,maxStarts:20},
  {wk:29,dow:0,st:'NSW',tr:'Taree',nm:'Country Championships Qualifier (Mid North Coast)',d:1400,c:'CUP',p:150000,pa:-4,cup:true,maxRt:84,maxStarts:20},
  {wk:30,dow:0,st:'NSW',tr:'Scone',nm:'Country Championships Qualifier (Hunter)',d:1400,c:'CUP',p:150000,pa:-4,cup:true,maxRt:84,maxStarts:20},
  {wk:31,dow:0,st:'NSW',tr:'Dubbo',nm:'Country Championships Qualifier (Western)',d:1400,c:'CUP',p:150000,pa:-4,cup:true,maxRt:84,maxStarts:20},
  {wk:32,dow:0,st:'NSW',tr:'Wagga Wagga',nm:'Country Championships Qualifier (Southern)',d:1400,c:'CUP',p:150000,pa:-4,cup:true,maxRt:84,maxStarts:20},
  {wk:33,dow:0,st:'NSW',tr:'Muswellbrook',nm:'Country Championships Wild Card',d:1300,c:'CUP',p:150000,pa:-4,cup:true,maxRt:84,maxStarts:20},
  {wk:36,st:'NSW',tr:'Royal Randwick',nm:'Country Championships Final',d:1400,c:'CUP',p:1000000,pa:3,tier:'metro',qual:'ccc',field:16});
CONFIG.champs={
  dance:{nm:'Big Dance',final:'The Big Dance',qual:['Bathurst Cup','Taree Gold Cup','Goulburn Cup','Tamworth Cup','Wagga Wagga Gold Cup','Grafton Cup'],wild:'Big Dance Wild Card',wild2:true},
  ccc:{nm:'Country Championships',final:'Country Championships Final',qual:['Country Championships Qualifier (Northern Rivers)','Country Championships Qualifier (Mid North Coast)','Country Championships Qualifier (Hunter)','Country Championships Qualifier (Western)','Country Championships Qualifier (Southern)'],wild:'Country Championships Wild Card',wild2:false}};
