/* ================= CAREER 20: real track shapes and five more tracks =================
   Circumference (c), home straight from the turn to the post (run) and the turn layout for 28 tracks that used the
   game's standard oval, from the clubs' and racing guides' track details (December 2026). All of them race the way
   their state does (NSW and Queensland clockwise, the rest anticlockwise). Canberra (provincial), Albury, Wagga Wagga
   and Grafton (country, NSW) and Oakbank (country, SA) join their state's tracks, so they hold everyday meetings and
   can be a base. They are added here, after the series heats are drawn up, so heat names in saves stay the same. */
Object.assign(VENUES,{
  // NSW
  'Kembla Grange':{c:2200,run:420,on:80,turns:[[2.2,0,1.25],[2.2,-1.7,1.25],[0,-1.7,1.25],[0,0,.9]]}, // built as a copy of Randwick
  'Hawkesbury':{c:2070,run:380,on:60,turns:[[1,0,.6],[.6,-2.4,.6],[0,0,.6]]},        // long back straight and a long run to the home turn, even rounded bends
  'Newcastle':{c:2000,run:415,on:70,turns:OVAL},                                     // wide, long back straight
  'Gosford':{c:1710,run:250,on:50,turns:[[1.7,0,.9],[1.2,-1.5,.9],[0,0,.65]]},         // triangular, tight horseshoe home turn from the 600m
  'Wyong':{c:1790,run:275,on:50,turns:OVAL},                                         // tight and circular, a straight chute for the sprints
  'Scone':{c:1902,run:400,on:60,turns:OVAL},                                         // symmetrical oval
  'Canberra':{c:1815,run:400,on:60,turns:OVAL},                                      // Thoroughbred Park: one of the fairest tracks around
  'Albury':{c:2100,run:400,on:70,turns:OVAL},                                        // spacious, a slight rise up the straight
  'Wagga Wagga':{c:2200,run:420,on:70,turns:[[1.8,0,1],[1.5,-1.4,1],[0,0,1]]},         // big and triangular, long runs to the turns
  'Grafton':{c:1940,run:400,on:60,turns:OVAL},                                       // flat turning track, cambered home bend
  // VIC
  'Geelong':{c:2043,run:400,on:70,turns:OVAL},                                       // a near perfect oval
  'Ballarat':{c:1900,run:450,on:70,turns:OVAL},                                      // long, undulating straight
  'Bendigo':{c:1995,run:400,on:70,turns:OVAL},
  'Mornington':{c:1800,run:210,on:50,turns:OVAL},                                    // short straight with a slight rise
  'Kilmore':{c:1735,run:320,on:50,turns:OVAL},                                       // the straight climbs four metres
  'Seymour':{c:1800,run:380,on:60,turns:OVAL},
  'Sale':{c:2040,run:353,on:60,turns:[[1.7,0,.95],[1.4,-1.35,.95],[0,0,.95]]},        // triangular
  'Warrnambool':{c:2066,run:305,on:60,turns:OVAL},                                   // sweeping corners
  // QLD
  'Toowoomba':{c:1750,run:360,on:60,turns:OVAL},
  'Sunshine Coast':{c:1976,run:400,on:70,turns:OVAL},                                // a 6m fall and rise, the rise just before the straight
  'Ipswich':{c:1746,run:300,on:50,turns:OVAL},                                       // circular
  // SA
  'Murray Bridge':{c:2160,run:440,on:70,turns:OVAL},                                 // Gifford Hill, opened 2019, 30m wide in the straight
  'Balaklava':{c:2053,run:453,on:70,turns:OVAL},                                     // large oval, the longest straight in South Australia
  'Oakbank':{c:1800,run:360,on:60,turns:OVAL},                                       // Adelaide Hills, downhill from the 600m into the straight
  // WA
  'Pinjarra':{c:1837,run:336,on:60,straight:1000,turns:OVAL},                        // Pinjarra Park: sweeping turns and WA's only straight 1000m
  'Bunbury':{c:1796,run:348,on:60,turns:OVAL},
  'Northam':{c:2017,run:425,on:70,turns:OVAL},
  'Kalgoorlie':{c:1934,run:320,on:50,turns:[[1.3,0,.7],[1.9,-1.3,.7],[.6,-1.3,.7],[0,0,.7]]} // diamond-shaped
});
{const T=CONFIG.states;
  const add=(st,tier,tr)=>{if(!T[st].tracks[tier].includes(tr))T[st].tracks[tier].push(tr);};
  add('NSW','provincial','Canberra');add('NSW','country','Albury');add('NSW','country','Wagga Wagga');add('NSW','country','Grafton');add('SA','country','Oakbank');}
