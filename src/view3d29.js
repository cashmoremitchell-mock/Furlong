/* ================= View 29: the Victorian, South Australian, West Australian and Tasmanian courses ================= */
const KIT_AU2={
  // ---- Victoria ----
  // Geelong (Breakwater): beside the Barwon River, a modern stand, the You Yangs on the horizon
  Geelong:{short:'Geelong',u:-60,stands:[
    {k:'modern',xp:-50,w:92,floors:3,wall:'#eceae4',glass:'#2f4c5e',balc:true,roof:'shed',roofCol:'#1f3a6a',trim:'#1f3a6a'},
    {k:'pavilion',xp:46,w:34,h:5,wall:'#f0ece0',roofCol:'#1f3a6a'},{k:'tents',xp:90,w:40,cols:['#ffffff','#1f3a6a']}],
    post:{disc:['#1f3a6a','#ffffff','#1f3a6a'],pole:'#ffffff'},rail:{bg:'#1f3a6a',fg:'#ffffff',text:'GEELONG',side:'in'},
    world:{extras:[{k:'river',dist:30,w:70,col:'#4a6a6a'}],peaks:[{dist:700,at:-260,r:260,h:120,col:'#6a7062',seg:6},{dist:740,at:-60,r:200,h:90,col:'#6f7566',seg:6}],trees:[{kind:'gum',n:40}]}},
  // Bendigo: gold-rush country, box-ironbark bush and a poppet head on the skyline
  Bendigo:{short:'Bendigo',u:-60,stands:[
    {k:'modern',xp:-46,w:84,floors:3,wall:'#ede8dc',glass:'#344e5e',roof:'gable',roofCol:'#8a3a2a',trim:'#8a3a2a',balc:true},
    {k:'heritage',xp:46,w:40,h:9.5,wall:'#efe6d2',wallKind:'brick',roofCol:'#5a5a58',posts:'#2a2a2a',valance:'#ffffff'}],
    post:{disc:['#8a3a2a','#f2c230','#8a3a2a'],pole:'#ffffff'},rail:{bg:'#8a3a2a',fg:'#f6e2a8',text:'BENDIGO',side:'in'},
    world:{extras:[{k:'headframe',dist:200,at:-160,h:32}],trees:[{kind:'gum',n:80,s:.9}],hills:[{side:'far',n:6,h:70,r:360,col:'#6a7650',dist:700}]}},
  // Mornington: the peninsula course, coastal tea-tree and the bay, a glassy modern stand
  Mornington:{short:'Mornington',u:-50,stands:[
    {k:'modern',xp:-34,w:76,floors:2,wall:'#f2f0ea',glass:'#3a6074',roof:'butterfly',roofCol:'#d8dcdc',trim:'#2a5a8a'},
    {k:'pavilion',xp:46,w:30,h:5,wall:'#f2efe6',roofCol:'#2a5a8a'}],
    post:{disc:['#2a5a8a','#ffffff','#2a5a8a'],pole:'#ffffff'},rail:{bg:'#2a5a8a',fg:'#ffffff',text:'MORNINGTON',side:'in'},
    world:{sea:{dist:520,col:'#3f7aa0'},hills:[{side:'stands',n:5,h:110,r:420,col:'#54704a',dist:400}],trees:[{kind:'gum',n:30},{kind:'pine',n:20,s:.8}]}},
  // Kilmore: rolling hills north of Melbourne, a new grandstand shared with the trots
  Kilmore:{short:'Kilmore',u:-50,stands:[
    {k:'modern',xp:-30,w:70,floors:2,wall:'#ecebe6',glass:'#304a5a',roof:'flat',roofCol:'#2a2a2a',trim:'#c8202f'},
    {k:'bleacher',xp:40,w:32,h:4}],
    post:{disc:['#c8202f','#ffffff','#c8202f'],pole:'#ffffff'},rail:{bg:'#c8202f',fg:'#ffffff',text:'KILMORE',side:'in'},
    world:{hills:[{side:'far',n:9,h:120,r:420,col:'#6f8a4a',dist:260},{side:'stands',n:6,h:100,r:400,col:'#728c4c',dist:320}],trees:[{kind:'gum',n:30},{kind:'pine',n:14}]}},
  // Seymour: the Goulburn River and its red gums, the Tallarook ranges beyond
  Seymour:{short:'Seymour',u:-50,stands:[
    {k:'heritage',xp:-36,w:56,h:10,wall:'#f0e8d4',roofCol:'#2f5a3a',posts:'#2f5a3a',valance:'#ffffff',cupola:true,cupolaCol:'#2f5a3a'},
    {k:'modern',xp:40,w:40,floors:1,wall:'#e8e4d8',roof:'shed',roofCol:'#8a9096',trim:'#2f5a3a'}],
    post:{disc:['#2f5a3a','#ffffff','#2f5a3a'],pole:'#ffffff'},rail:{bg:'#2f5a3a',fg:'#ffffff',text:'SEYMOUR',side:'in'},
    world:{extras:[{k:'river',dist:40,w:60,col:'#55705a'}],hills:[{side:'far',n:7,h:180,r:480,col:'#4f6a48',dist:560}],trees:[{kind:'gum',n:70,s:1.3}]}},
  // Warrnambool: the May carnival's jumps course through the infield, the old stand, open farmland down to the sea
  Warrnambool:{short:'Warrnambool',u:-60,stands:[
    {k:'heritage',xp:-50,w:70,h:12,wall:'#f2ead6',roofCol:'#1f3a5a',posts:'#1f3a5a',valance:'#ffffff',clock:true},
    {k:'modern',xp:34,w:56,floors:2,wall:'#ece8de',roof:'shed',roofCol:'#1f3a5a',trim:'#1f3a5a'},{k:'mound',xp:100,w:60,h:5}],
    post:{disc:['#1f3a5a','#f2c230','#1f3a5a'],pole:'#ffffff'},rail:{bg:'#1f3a5a',fg:'#ffffff',text:'WARRNAMBOOL',side:'in'},
    world:{extras:[{k:'jumps',n:9,in:32,from:-1600,span:1500}],sea:{side:'stands',dist:600,col:'#3a6f92'},trees:[{kind:'pine',n:30},{kind:'gum',n:16}]}},
  // Ballarat (Dowling Forest): cold-climate pines and bush, a sturdy modern stand
  Ballarat:{short:'Ballarat',u:-60,stands:[
    {k:'modern',xp:-46,w:86,floors:3,wall:'#e8e6e0',glass:'#2f4658',roof:'gable',roofCol:'#3a3a40',trim:'#f2c230',balc:true},
    {k:'pavilion',xp:46,w:32,h:5,wall:'#ece8dc',roofCol:'#3a3a40'}],
    post:{disc:['#1a1a1a','#f2c230','#1a1a1a'],pole:'#ffffff'},rail:{bg:'#1a1a1a',fg:'#f2c230',text:'BALLARAT',side:'in'},
    world:{bands:[[-4.4,-22,'sand']],trees:[{kind:'pine',n:70},{kind:'gum',n:30}],hills:[{side:'far',n:1,h:150,r:600,col:'#4f6448',dist:640,at:120}]}},
  // Echuca: the Murray River port, giant river red gums, an old timber stand
  Echuca:{short:'Echuca',u:-50,stands:[
    {k:'heritage',xp:-30,w:58,h:10,wall:'#efe6d0',wallKind:'timber',roofCol:'#7a3a1f',posts:'#7a3a1f',valance:'#ffffff'},
    {k:'pavilion',xp:42,w:30,h:5,wall:'#efe6d0',roofCol:'#7a3a1f'}],
    post:{disc:['#7a3a1f','#ffffff','#7a3a1f'],pole:'#ffffff'},rail:{bg:'#7a3a1f',fg:'#ffffff',text:'ECHUCA',side:'in'},
    world:{extras:[{k:'river',dist:30,w:80,col:'#5a6a4a'}],trees:[{kind:'gum',n:90,s:1.4}]}},
  // Sale (Greenwattle): flat Gippsland, the high country blue on the horizon
  Sale:{short:'Sale',u:-50,stands:[
    {k:'modern',xp:-36,w:68,floors:2,wall:'#eeeae0',glass:'#36505e',roof:'shed',roofCol:'#2a6a3a',trim:'#2a6a3a'},
    {k:'heritage',xp:42,w:36,h:8.5,wall:'#f0ead8',roofCol:'#2a6a3a',posts:'#2a6a3a',valance:'#ffffff'}],
    post:{disc:['#2a6a3a','#ffffff','#2a6a3a'],pole:'#ffffff'},rail:{bg:'#2a6a3a',fg:'#ffffff',text:'SALE',side:'in'},
    world:{hills:[{side:'far',n:9,h:150,r:560,col:'#5a6a82',dist:780,depth:150,spread:340}],trees:[{kind:'gum',n:40}],extras:[{k:'fields',n:5,cols:['#7a9a4a','#8aa852'],h:.5}]}},
  // Stawell: the Grampians' jagged ranges along the western sky
  Stawell:{short:'Stawell',u:-40,stands:[
    {k:'heritage',xp:-26,w:50,h:9,wall:'#f2ead6',wallKind:'timber',roofCol:'#8a6a2a',posts:'#3a3a3a',valance:'#ffffff'},
    {k:'bleacher',xp:34,w:30,h:4}],
    post:{disc:['#8a6a2a','#ffffff','#8a6a2a'],pole:'#ffffff'},rail:{bg:'#8a6a2a',fg:'#ffffff',text:'STAWELL',side:'in'},
    world:{peaks:[{dist:620,at:-380,r:260,h:180,col:'#5a6070',seg:5},{dist:660,at:-200,r:220,h:210,col:'#565c6c',seg:4},{dist:640,at:-20,r:240,h:170,col:'#5c6272',seg:5},{dist:700,at:160,r:200,h:150,col:'#5e6474',seg:4}],trees:[{kind:'gum',n:40}],extras:[{k:'fields',n:5,cols:['#c8b878','#a8b060'],h:.6}]}},

  // ---- South Australia ----
  // Port Lincoln: Eyre Peninsula, Boston Bay beyond, a small stand in the sea breeze
  'Port Lincoln':{short:'Port Lincoln',u:-40,stands:[
    {k:'heritage',xp:-22,w:46,h:8.5,wall:'#f4efe2',wallKind:'timber',roofCol:'#1f5a8a',posts:'#1f5a8a',valance:'#ffffff'},
    {k:'pavilion',xp:34,w:26,h:4.5,wall:'#f0ece0',roofCol:'#1f5a8a'}],
    post:{disc:['#1f5a8a','#ffffff','#1f5a8a'],pole:'#ffffff'},rail:{bg:'#1f5a8a',fg:'#ffffff',text:'PORT LINCOLN',side:'in'},
    world:{sea:{dist:300,col:'#2f7aa8'},hills:[{side:'stands',n:5,h:70,r:340,col:'#7a8a5a',dist:300}],trees:[{kind:'gum',n:20,s:.8}]}},
  // Murray Bridge (Gifford Hill): the newest course in the state, opened 2017, mallee scrub around a long modern stand
  'Murray Bridge':{short:'Murray Bridge',u:-60,stands:[
    {k:'modern',xp:-40,w:100,floors:2,th:7,wall:'#f0eee8',glass:'#2f5266',roof:'flat',roofCol:'#e0e2e2',trim:'#c87a1f'},
    {k:'pavilion',xp:62,w:30,h:5,wall:'#efece4',roofCol:'#c87a1f'}],
    post:{disc:['#c87a1f','#ffffff','#c87a1f'],pole:'#ffffff'},rail:{bg:'#c87a1f',fg:'#ffffff',text:'MURRAY BRIDGE',side:'in'},
    world:{extras:[{k:'ground',col:'#615a3d'}],trees:[{kind:'gum',n:60,s:.7}]}},
  // Mount Gambier: pine plantations of the Green Triangle, the dog-leg straight
  'Mount Gambier':{short:'Mount Gambier',u:-50,stands:[
    {k:'modern',xp:-34,w:66,floors:2,wall:'#eceae2',glass:'#34505e',roof:'gable',roofCol:'#2a4a7a',trim:'#2a4a7a'},
    {k:'heritage',xp:42,w:36,h:9,wall:'#e8e0cc',wallKind:'stone',roofCol:'#3a3a3a',posts:'#2a4a7a',valance:'#ffffff'}],
    post:{disc:['#2a4a7a','#ffffff','#2a4a7a'],pole:'#ffffff'},rail:{bg:'#2a4a7a',fg:'#ffffff',text:'MOUNT GAMBIER',side:'in'},
    world:{trees:[{kind:'pine',n:120,s:1.1}],hills:[{side:'far',n:1,h:120,r:520,col:'#4a6440',dist:620,at:-100}]}},
  // Gawler: on the edge of the Barossa, red gums, a turning track with a short straight
  Gawler:{short:'Gawler',u:-50,stands:[
    {k:'modern',xp:-34,w:70,floors:2,wall:'#f0ece2',glass:'#36505e',roof:'shed',roofCol:'#7a1f3a',trim:'#7a1f3a'},
    {k:'pavilion',xp:44,w:30,h:5,wall:'#f0ece2',roofCol:'#7a1f3a'}],
    post:{disc:['#7a1f3a','#ffffff','#7a1f3a'],pole:'#ffffff'},rail:{bg:'#7a1f3a',fg:'#ffffff',text:'GAWLER',side:'in'},
    world:{extras:[{k:'vines',dist:200,at:-300,rows:30,len:220}],hills:[{side:'far',n:7,h:120,r:420,col:'#7a8456',dist:560}],trees:[{kind:'gum',n:60,s:1.2}]}},
  // Balaklava: the Mid North wheat country, grain silos on the flat horizon
  Balaklava:{short:'Balaklava',u:-50,stands:[
    {k:'heritage',xp:-30,w:54,h:9,wall:'#f2ead6',roofCol:'#9aa0a2',roofKind:'iron',posts:'#1f4a2a',valance:'#ffffff'},
    {k:'modern',xp:40,w:40,floors:1,wall:'#e8e2d4',roof:'flat',roofCol:'#1f4a2a',trim:'#1f4a2a'}],
    post:{disc:['#1f4a2a','#f2c230','#1f4a2a'],pole:'#ffffff'},rail:{bg:'#1f4a2a',fg:'#f2c230',text:'BALAKLAVA',side:'in'},
    world:{extras:[{k:'silos',dist:220,at:-200,n:7},{k:'fields',n:8,cols:['#d8c070','#c8b060','#b8a858'],h:.8,dist:40,depth:400}],trees:[{kind:'gum',n:24}]}},
  // Strathalbyn: rolling Fleurieu hills, red gums by the river, a heritage town course
  Strathalbyn:{short:'Strathalbyn',u:-40,stands:[
    {k:'heritage',xp:-26,w:52,h:9,wall:'#e8dcc4',wallKind:'stone',roofCol:'#4a4a48',posts:'#3a2a1f',valance:'#ffffff'},
    {k:'bleacher',xp:34,w:30,h:4}],
    post:{disc:['#3a2a1f','#f2c230','#3a2a1f'],pole:'#ffffff'},rail:{bg:'#3a2a1f',fg:'#f2c230',text:'STRATHALBYN',side:'in'},
    world:{hills:[{side:'far',n:8,h:110,r:400,col:'#7a8a52',dist:300},{side:'stands',n:5,h:100,r:380,col:'#7c8c54',dist:340}],trees:[{kind:'gum',n:50,s:1.2}]}},
  // Bordertown: the Tatiara, flat grazing and cropping country right on the Victorian border, silos in town
  Bordertown:{short:'Bordertown',u:-40,stands:[
    {k:'heritage',xp:-22,w:44,h:8.5,wall:'#f2ead8',wallKind:'timber',roofCol:'#a83a2a',posts:'#a83a2a',valance:'#ffffff'},
    {k:'pavilion',xp:32,w:24,h:4.5,wall:'#f2ead8',roofCol:'#a83a2a'}],
    post:{disc:['#a83a2a','#ffffff','#a83a2a'],pole:'#ffffff'},rail:{bg:'#a83a2a',fg:'#ffffff',text:'BORDERTOWN',side:'in'},
    world:{extras:[{k:'silos',dist:300,at:180,n:5,r:4.5,h:24},{k:'fields',n:7,cols:['#d8c070','#a8b858'],h:.7,dist:40}],trees:[{kind:'gum',n:30}]}},
  // Naracoorte: limestone country, red gums and grazing paddocks
  Naracoorte:{short:'Naracoorte',u:-40,stands:[
    {k:'heritage',xp:-24,w:48,h:9,wall:'#ece2ca',wallKind:'stone',roofCol:'#2a5a5a',posts:'#2a5a5a',valance:'#ffffff'},
    {k:'bleacher',xp:34,w:28,h:4}],
    post:{disc:['#2a5a5a','#ffffff','#2a5a5a'],pole:'#ffffff'},rail:{bg:'#2a5a5a',fg:'#ffffff',text:'NARACOORTE',side:'in'},
    world:{trees:[{kind:'gum',n:60,s:1.1}],hills:[{side:'far',n:5,h:60,r:360,col:'#7a8a56',dist:500}]}},
  // Penola: Coonawarra's vineyards on terra rossa soil, right by the course
  Penola:{short:'Penola',u:-40,stands:[
    {k:'heritage',xp:-22,w:46,h:8.5,wall:'#f2ead8',wallKind:'timber',roofCol:'#6a1f2a',posts:'#6a1f2a',valance:'#ffffff'},
    {k:'pavilion',xp:32,w:26,h:4.5,wall:'#f2ead8',roofCol:'#6a1f2a'}],
    post:{disc:['#6a1f2a','#ffffff','#6a1f2a'],pole:'#ffffff'},rail:{bg:'#6a1f2a',fg:'#ffffff',text:'PENOLA',side:'in'},
    world:{extras:[{k:'vines',dist:20,at:-220,rows:40,soil:'#9a4a2a'},{k:'vines',dist:30,at:240,rows:36,soil:'#9a4a2a'},{k:'vines',side:'stands',dist:60,at:-380,rows:30,soil:'#9a4a2a'}],trees:[{kind:'gum',n:30}]}},
  // Oakbank: the Great Eastern Steeplechase in the Adelaide Hills, jumps across the infield, the picnic crowds on the hill
  Oakbank:{short:'Oakbank',u:-50,stands:[
    {k:'heritage',xp:-40,w:56,h:10,wall:'#efe6d0',roofCol:'#2a4a2a',posts:'#2a4a2a',valance:'#ffffff'},
    {k:'mound',xp:30,w:70,h:7},{k:'tents',xp:96,w:56,cols:['#ffffff','#2a4a2a','#f2c230']}],
    post:{disc:['#2a4a2a','#f2c230','#2a4a2a'],pole:'#ffffff'},rail:{bg:'#2a4a2a',fg:'#f2c230',text:'OAKBANK',side:'in'},
    world:{extras:[{k:'jumps',n:10,in:30,from:-1500,span:1500}],hills:[{side:'far',n:9,h:150,r:420,col:'#5f7a42',dist:200},{side:'stands',n:6,h:130,r:400,col:'#627c44',dist:260}],trees:[{kind:'gum',n:50},{kind:'pine',n:16}]}},

  // ---- Western Australia ----
  // Belmont Park: Perth's winter course on the Burswood peninsula, the Swan River, the city skyline across the water and the stadium next door
  'Belmont Park':{short:'Belmont',u:-60,stands:[
    {k:'modern',xp:-50,w:110,floors:4,th:9,wall:'#e8e6e0',glass:'#2a4658',lit:true,roof:'flat',roofCol:'#c8ccd0',trim:'#1a3a6a'},
    {k:'modern',xp:62,w:36,floors:2,wall:'#d8d4ca',roof:'flat',roofCol:'#1a3a6a',trim:'#1a3a6a'}],
    post:{disc:['#1a3a6a','#f2c230','#1a3a6a'],pole:'#ffffff'},rail:{bg:'#1a3a6a',fg:'#ffffff',text:'BELMONT PARK',side:'in'},
    world:{extras:[{k:'river',dist:10,w:520,len:3400,col:'#3f6f8c'},{k:'stadium',dist:160,at:620,side:'stands'}],city:{n:34,h:110,dist:640,spread:900,at:-200},trees:[{kind:'palm',n:16},{kind:'gum',n:20}]}},
  // Pinjarra Park: the Peel district, the Darling Scarp along the eastern sky
  Pinjarra:{short:'Pinjarra',u:-50,stands:[
    {k:'modern',xp:-34,w:70,floors:2,wall:'#f0ece2',glass:'#36505e',roof:'shed',roofCol:'#c8902a',trim:'#2a4a2a'},
    {k:'pavilion',xp:44,w:30,h:5,wall:'#f0ece2',roofCol:'#2a4a2a'}],
    post:{disc:['#2a4a2a','#c8902a','#2a4a2a'],pole:'#ffffff'},rail:{bg:'#2a4a2a',fg:'#f2d08a',text:'PINJARRA',side:'in'},
    world:{hills:[{side:'far',n:10,h:130,r:420,col:'#4f6444',dist:600,depth:120,spread:300}],trees:[{kind:'gum',n:40},{kind:'pine',n:20}]}},
  // Kalgoorlie: the goldfields, red earth and saltbush, headframes and the mullock heaps of the mine
  Kalgoorlie:{short:'Kalgoorlie',u:-50,stands:[
    {k:'heritage',xp:-34,w:60,h:11,wall:'#f2e8d2',roofCol:'#a8acae',roofKind:'iron',posts:'#7a2a1a',valance:'#ffffff',cupola:true,cupolaCol:'#a8acae'},
    {k:'modern',xp:40,w:44,floors:1,wall:'#e8dcc4',roof:'shed',roofCol:'#7a2a1a',trim:'#7a2a1a'}],
    post:{disc:['#7a2a1a','#f2c230','#7a2a1a'],pole:'#ffffff'},rail:{bg:'#7a2a1a',fg:'#f2c230',text:'KALGOORLIE',side:'in'},
    world:{extras:[{k:'ground',col:'#6e3a20'},{k:'headframe',dist:160,at:-220,h:30},{k:'headframe',dist:260,at:60,h:26,rot:1.4}],hills:[{side:'far',n:4,h:60,r:420,col:'#8a5a3a',dist:700,depth:120}],trees:[{kind:'gum',n:30,s:.7}]}},
  // Bunbury: by the Indian Ocean, peppermint trees and coastal dunes
  Bunbury:{short:'Bunbury',u:-50,stands:[
    {k:'modern',xp:-34,w:70,floors:2,wall:'#f4f2ea',glass:'#3a6074',roof:'curve',rise:3,roofCol:'#e2e6e6',trim:'#1f6a8a'},
    {k:'pavilion',xp:44,w:30,h:5,wall:'#f2efe6',roofCol:'#1f6a8a'}],
    post:{disc:['#1f6a8a','#ffffff','#1f6a8a'],pole:'#ffffff'},rail:{bg:'#1f6a8a',fg:'#ffffff',text:'BUNBURY',side:'in'},
    world:{sea:{dist:360,col:'#2f80a8'},hills:[{side:'far',n:6,h:40,r:300,col:'#c8c098',dist:160}],trees:[{kind:'oak',n:40,s:.8}]}},
  // Northam: the Avon Valley in the wheatbelt, hills either side
  Northam:{short:'Northam',u:-50,stands:[
    {k:'heritage',xp:-34,w:58,h:10,wall:'#f0e8d4',roofCol:'#1f3a6a',posts:'#1f3a6a',valance:'#ffffff'},
    {k:'modern',xp:40,w:42,floors:1,wall:'#e8e2d4',roof:'flat',roofCol:'#1f3a6a',trim:'#1f3a6a'}],
    post:{disc:['#1f3a6a','#ffffff','#1f3a6a'],pole:'#ffffff'},rail:{bg:'#1f3a6a',fg:'#ffffff',text:'NORTHAM',side:'in'},
    world:{hills:[{side:'far',n:7,h:120,r:440,col:'#8a8a5a',dist:400},{side:'stands',n:5,h:100,r:420,col:'#8c8c5c',dist:420}],extras:[{k:'fields',n:6,cols:['#d8c070','#c8b864'],h:.7,dist:50}],trees:[{kind:'gum',n:30}]}},
  // Geraldton: the Mid West coast, wind turbines on the ridges, the Indian Ocean
  Geraldton:{short:'Geraldton',u:-40,stands:[
    {k:'modern',xp:-28,w:58,floors:2,wall:'#f2f0e8',glass:'#3a5a6a',roof:'shed',roofCol:'#1f5a6a',trim:'#1f5a6a'},
    {k:'bleacher',xp:36,w:28,h:4}],
    post:{disc:['#1f5a6a','#ffffff','#1f5a6a'],pole:'#ffffff'},rail:{bg:'#1f5a6a',fg:'#ffffff',text:'GERALDTON',side:'in'},
    world:{sea:{side:'stands',dist:420,col:'#2f7aa8'},hills:[{side:'far',n:7,h:80,r:440,col:'#8a8458',dist:520}],extras:[{k:'turbines',n:7,dist:380,y:20}],trees:[{kind:'gum',n:16,s:.7}]}},
  // Albany: the Great Southern, granite domes and karri country
  Albany:{short:'Albany',u:-40,stands:[
    {k:'heritage',xp:-24,w:48,h:9,wall:'#ece4d0',wallKind:'stone',roofCol:'#2a4a3a',posts:'#2a4a3a',valance:'#ffffff'},
    {k:'pavilion',xp:34,w:26,h:4.5,wall:'#ece4d0',roofCol:'#2a4a3a'}],
    post:{disc:['#2a4a3a','#ffffff','#2a4a3a'],pole:'#ffffff'},rail:{bg:'#2a4a3a',fg:'#ffffff',text:'ALBANY',side:'in'},
    world:{extras:[{k:'bigrock',dist:260,at:-200,r:170,h:100},{k:'bigrock',dist:320,at:140,r:130,h:70}],trees:[{kind:'gum',n:60,s:1.3}]}},

  // ---- Tasmania ----
  // Launceston (Mowbray): the Tamar valley, hills all round, a big modern stand
  Launceston:{short:'Launceston',u:-60,stands:[
    {k:'modern',xp:-46,w:88,floors:3,wall:'#eae8e2',glass:'#2f4a5c',roof:'shed',roofCol:'#1f4a3a',trim:'#1f4a3a',balc:true},
    {k:'heritage',xp:46,w:40,h:9.5,wall:'#efe8d6',roofCol:'#1f4a3a',posts:'#1f4a3a',valance:'#ffffff'}],
    post:{disc:['#1f4a3a','#ffffff','#1f4a3a'],pole:'#ffffff'},rail:{bg:'#1f4a3a',fg:'#ffffff',text:'LAUNCESTON',side:'in'},
    world:{hills:[{side:'far',n:9,h:170,r:440,col:'#4a6444',dist:300},{side:'stands',n:6,h:150,r:420,col:'#4d6746',dist:340}],trees:[{kind:'gum',n:30},{kind:'oak',n:20}]}},
  // Devonport (Spreyton): a tight track in green farm country, the run home uphill
  Devonport:{short:'Devonport',u:-40,stands:[
    {k:'modern',xp:-28,w:60,floors:2,wall:'#eeebe2',glass:'#34505e',roof:'gable',roofCol:'#a82a2a',trim:'#a82a2a'},
    {k:'bleacher',xp:36,w:28,h:4}],
    post:{disc:['#a82a2a','#ffffff','#a82a2a'],pole:'#ffffff'},rail:{bg:'#a82a2a',fg:'#ffffff',text:'DEVONPORT',side:'in'},
    world:{hills:[{side:'far',n:8,h:120,r:400,col:'#4f7a42',dist:260}],extras:[{k:'fields',n:6,cols:['#5f8f3a','#6f9a42','#8a6a4a'],h:.4,dist:40}],trees:[{kind:'pine',n:20}]}},
  // Hobart (Elwick): kunanyi / Mount Wellington filling the sky behind the course, the Derwent alongside
  Hobart:{short:'Hobart',u:-60,stands:[
    {k:'modern',xp:-46,w:88,floors:3,wall:'#ebe9e3',glass:'#2f4a5c',roof:'curve',rise:3,roofCol:'#dadede',trim:'#1f2f5a',balc:true},
    {k:'heritage',xp:46,w:42,h:10,wall:'#efe6d0',wallKind:'stone',roofCol:'#3a3a40',posts:'#1f2f5a',valance:'#ffffff'}],
    post:{disc:['#1f2f5a','#ffffff','#1f2f5a'],pole:'#ffffff'},rail:{bg:'#1f2f5a',fg:'#ffffff',text:'HOBART',side:'in'},
    world:{hills:[{side:'far',n:1,h:420,r:1000,col:'#43524a',dist:360,at:-160},{side:'far',n:3,h:220,r:600,col:'#4a5a50',dist:420,spread:700,at:-100}],extras:[{k:'river',side:'stands',dist:60,w:300,col:'#3f6a88'}],trees:[{kind:'gum',n:40}]}},
  // Longford: the oldest course in Australia still racing, where the Macquarie meets the South Esk, the Great Western Tiers beyond
  Longford:{short:'Longford',u:-40,stands:[
    {k:'heritage',xp:-26,w:52,h:9.5,wall:'#e8dcc2',wallKind:'brick',roofCol:'#3a3a38',posts:'#2a3a2a',valance:'#ffffff',clock:true},
    {k:'pavilion',xp:34,w:26,h:4.5,wall:'#ece4d0',roofCol:'#2a3a2a'}],
    post:{disc:['#2a3a2a','#ffffff','#2a3a2a'],pole:'#ffffff'},rail:{bg:'#2a3a2a',fg:'#ffffff',text:'LONGFORD',side:'in'},
    world:{hills:[{side:'far',n:11,h:220,r:520,col:'#4f5f6a',dist:760,depth:120,spread:300}],extras:[{k:'river',dist:30,w:50,col:'#4a6a5a'}],trees:[{kind:'oak',n:30},{kind:'poplar',n:16}]}},
  // King Island: one meeting a year on a windswept island in Bass Strait, the ocean all round
  'King Island':{short:'King Island',u:-30,stands:[
    {k:'pavilion',xp:-10,w:30,h:5,wall:'#f2efe6',roofCol:'#1f4a6a'},{k:'tents',xp:30,w:40,cols:['#ffffff','#1f4a6a']}],
    post:{disc:['#1f4a6a','#ffffff','#1f4a6a'],pole:'#ffffff'},rail:{bg:'#1f4a6a',fg:'#ffffff',text:'KING ISLAND',side:'in'},
    world:{sea:{dist:260,col:'#2f6f98'},hills:[{side:'stands',n:4,h:40,r:340,col:'#6a8a4a',dist:200}],extras:[{k:'turbines',n:4,side:'stands',dist:300,y:10}],trees:[{kind:'gum',n:8,s:.6}]}},
};
for(const [nm,S] of Object.entries(KIT_AU2))kitVenue(nm,{noPines:true,...S});
