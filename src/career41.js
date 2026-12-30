/* ================= Career 41: real dimensions for the last 26 Australian tracks =================
   Circumference and home straight from the published track guides (Racing NSW and club figures,
   justhorseracing track pages, Townsville Turf Club). Where no figure is published (Geraldton,
   Albany, Bordertown, Longford, King Island) the size is an estimate from the club's distances. */
const TRI41=[[1.8,0,.9],[.9,-1.7,.95],[0,0,1.25]];   // triangular: three corners, the home turn the widest
Object.assign(VENUES,{
  'Mudgee':{c:1800,run:450,on:60,turns:[[1,0,.85],[0,0,.95]]},          // hook shaped, tight, one of the longest straights in country NSW, rising to the post
  'Dubbo':{c:2004,run:410,on:60,turns:OVAL},                              // downhill from the 1000m to the turn
  'Tamworth':{c:1830,run:360,on:50,turns:[[1,0,1.1],[0,0,1.1]]},         // round, a big edge to find the fence
  'Goulburn':{c:1750,run:400,on:50,turns:OVAL},                           // narrow, 20m wide
  'Bathurst':{c:1598,run:380,on:50,turns:OVAL},                           // symmetrical; downhill from the 1400m to the 800m
  'Taree':{c:1530,run:350,on:40,turns:TRI41},                             // triangle with tight turns
  'Muswellbrook':{c:2010,run:400,on:60,turns:[[1.6,0,.9],[0,0,1.2]]},    // an unusual shape, long run from the 1250m
  'Echuca':{c:1811,run:353,on:50,turns:[[1,0,.95],[0,0,1.25]]},          // a long turn home
  'Stawell':{c:1600,run:250,on:40,turns:OVAL},                            // rises from the 1200m to the 800m
  'Rockhampton':{c:1600,run:400,on:60,turns:OVAL},                        // Callaghan Park, with an extended course for 1400-1600m
  'Townsville':{c:1680,run:310,on:70,turns:TRI41},                        // Cluden: triangular, downhill from the 1000m chute, a long sweeping home turn
  'Mackay':{c:1600,run:310,on:40,turns:OVAL},                             // narrow (18m), always turning
  'Cairns':{c:1750,run:320,on:50,turns:OVAL},                             // Cannon Park
  'Gatton':{c:1700,run:300,on:40,turns:[[1,0,1.15],[0,0,1.15]]},         // always turning
  'Gawler':{c:2030,run:220,on:50,turns:[[1.3,0,1],[0,0,.8]]},            // a short, tricky turn home
  'Port Lincoln':{c:1550,run:280,on:40,turns:OVAL},
  'Mount Gambier':{c:1850,run:400,on:50,turns:[[1,0,1],[0,0,1.1]]},      // the dog-leg straight, a steep rise from the 750m to the 450m
  'Strathalbyn':{c:1797,run:360,on:50,turns:OVAL},
  'Naracoorte':{c:1730,run:270,on:40,turns:OVAL},
  'Penola':{c:1835,run:280,on:40,turns:OVAL},
  'Bordertown':{c:1750,run:300,on:40,turns:OVAL},                         // estimate
  'Devonport':{c:1500,run:350,on:40,turns:[[1,0,.85],[0,0,.85]]},        // Spreyton: tight, an uphill run home
  'Longford':{c:1800,run:300,on:40,turns:OVAL},                           // estimate: the oldest course still racing in Australia
  'King Island':{c:1600,run:260,on:30,turns:OVAL},                        // estimate
  'Geraldton':{c:1800,run:320,on:40,turns:OVAL},                          // estimate
  'Albany':{c:1700,run:300,on:40,turns:OVAL}});                           // estimate
