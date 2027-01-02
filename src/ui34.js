/* ================= UI 34: the share card, redone ================= */
// A 4:5 picture for socials: the Furlong wordmark and the race's grade across the top; the special trophy itself, rendered from
// its 3D model with the year on it, when the race has one in the cabinet (otherwise the silks); a ribbon with the placing, the
// horse's name, the race, three tiles for margin, time and prize, who rode and trained it, and the stable and season below.
async function shareTrophyCanvas(k,nm,yr,W,H){
  try{await loadThree();if(!window.THREE)return null;}catch(e){return null;}
  const T=THREE;let rd=null;try{rd=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});}catch(e){return null;}
  try{rd.setPixelRatio(1);rd.setSize(W,H,false);rd.setClearColor(0x000000,0);
    const sc=new T.Scene();sc.add(new T.HemisphereLight('#ffffff','#5a4632',.9));const k1=new T.DirectionalLight('#fff4dc',1.2);k1.position.set(2,4,3);sc.add(k1);const k2=new T.DirectionalLight('#dfe8ff',.5);k2.position.set(-3,2,-1);sc.add(k2);
    const g=troStudio(buildTrophy(k,{nm,yr}));for(const sp of g.userData.spark||[])g.remove(sp);g.rotation.y=-.3;sc.add(g);g.updateMatrixWorld(true);
    const cam=new T.PerspectiveCamera(26,W/H,.01,60),tn=Math.tan(cam.fov*Math.PI/360),bx=new T.Box3();
    g.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh){o.geometry.computeBoundingBox();bx.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));}});
    const c=bx.getCenter(new T.Vector3()),sz=bx.getSize(new T.Vector3()),d=Math.max(sz.y/(2*tn),Math.max(sz.x,sz.z)/(2*tn*cam.aspect))*1.06+sz.z/2;
    cam.position.set(c.x,c.y+sz.y*.12,c.z+d);cam.lookAt(c);rd.render(sc,cam);
    const out=document.createElement('canvas');out.width=W;out.height=H;out.getContext('2d').drawImage(rd.domElement,0,0);return out;
  }catch(e){console.warn('share trophy',e);return null;}finally{rd.dispose();if(rd.forceContextLoss)rd.forceContextLoss();}}
function shareSvgImg(svg){return new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.includes('xmlns=')?svg:svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));});}
function shareFit(g,text,font,size,max,min){let fs=size;g.font=font.replace('#',fs);while(g.measureText(text).width>max&&fs>(min||24)){fs-=4;g.font=font.replace('#',fs);}return fs;}
function shareRound(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
async function shareCardCanvas(D){
  const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
  const COND='"Saira Condensed","Arial Narrow",system-ui,sans-serif',BODY='Figtree,system-ui,sans-serif';
  try{if(document.fonts)await Promise.all([document.fonts.load(`700 80px ${COND}`),document.fonts.load(`600 40px ${BODY}`)]);}catch(e){}
  // the backdrop: deep green, a light on the hero, mown stripes below, darker edges
  let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#071c16');gr.addColorStop(1,'#0c2c22');g.fillStyle=gr;g.fillRect(0,0,W,H);
  gr=g.createRadialGradient(W/2,430,40,W/2,430,560);gr.addColorStop(0,D.trophy?'rgba(255,196,120,.30)':'rgba(70,160,110,.40)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.save();g.beginPath();g.rect(0,760,W,H-760);g.clip();for(let i=-8;i<20;i++){g.fillStyle=i%2?'rgba(255,255,255,.028)':'rgba(0,0,0,.05)';g.beginPath();g.moveTo(i*90,H);g.lineTo(i*90+90,H);g.lineTo(i*90+390,760);g.lineTo(i*90+300,760);g.fill();}g.restore();
  gr=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.75);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.45)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  // top: the wordmark, the grade (and flag abroad)
  g.fillStyle='#ff6a3d';g.fillRect(0,0,W,10);g.textBaseline='alphabetic';g.textAlign='left';g.font=`700 58px ${COND}`;g.fillText('FURLONG',60,92);
  const GR={G1:['#f6d77a','#c99431','#2a1e06','GROUP 1'],G2:['#e8edf2','#9aa6b2','#1c232a','GROUP 2'],G3:['#e6b48a','#a8683a','#2a1606','GROUP 3'],L:['#f5efe1','#c9c0a8','#20302a','LISTED']}[D.cls];
  if(GR){g.font=`700 34px ${COND}`;const tw=g.measureText(GR[3]).width+48,px=W-60-tw;gr=g.createLinearGradient(0,52,0,104);gr.addColorStop(0,GR[0]);gr.addColorStop(1,GR[1]);g.fillStyle=gr;shareRound(g,px,52,tw,52,26);g.fill();g.fillStyle=GR[2];g.textAlign='center';g.fillText(GR[3],px+tw/2,90);
    if(D.flag){g.font='44px system-ui,"Apple Color Emoji","Segoe UI Emoji",sans-serif';g.textAlign='right';g.fillText(D.flag,px-14,94);}}
  g.fillStyle='rgba(255,255,255,.12)';g.fillRect(60,124,W-120,2);
  // the hero: the special trophy, or the silks
  const jersey=(x,y,w,h)=>{g.save();g.beginPath();g.moveTo(x+w*.21,y);g.lineTo(x+w*.79,y);g.lineTo(x+w,y+h*.23);g.lineTo(x+w*.86,y+h*.33);g.lineTo(x+w*.86,y+h);g.lineTo(x+w*.14,y+h);g.lineTo(x+w*.14,y+h*.33);g.lineTo(x,y+h*.23);g.closePath();
    g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=40;g.shadowOffsetY=18;g.fillStyle=D.silks.c1;g.fill();g.shadowColor='transparent';g.clip();drawSilks(g,x,y,w,h,{...D.silks,sl:D.silks.sl||D.silks.c1});g.restore();};
  if(D.trophy){const tw=560,th=640,tx=(W-tw)/2,ty=140;
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(W/2,ty+th-22,190,30,0,0,7);g.fill();g.drawImage(D.trophy,tx,ty,tw,th);
    const bx=176,by=640,br=92;g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=24;g.shadowOffsetY=10;g.fillStyle='#ff6a3d';g.beginPath();g.arc(bx,by,br+10,0,7);g.fill();g.restore();
    g.fillStyle='#f5efe1';g.beginPath();g.arc(bx,by,br+4,0,7);g.fill();g.save();g.beginPath();g.arc(bx,by,br,0,7);g.clip();drawSilks(g,bx-br,by-br,br*2,br*2,{...D.silks,sl:D.silks.sl||D.silks.c1});g.restore();}
  else{jersey((W-400)/2,170,400,500);if(D.cup){const im=await shareSvgImg(D.cup);if(im)g.drawImage(im,W/2+120,520,190,190);}}
  // the ribbon with the placing
  const lab=D.k===0?(D.cls==='G1'?'GROUP 1 WINNER':'WINNER'):`${ordN(D.k).toUpperCase()} PLACE`;g.font=`700 46px ${COND}`;const rw=Math.max(420,g.measureText(lab).width+150),rx=(W-rw)/2,ry=770,rh=78;
  g.fillStyle='#b8401f';g.beginPath();g.moveTo(rx-34,ry+14);g.lineTo(rx+20,ry+14);g.lineTo(rx+20,ry+rh+14);g.lineTo(rx-34,ry+rh+14);g.lineTo(rx-14,ry+rh/2+14);g.closePath();g.fill();
  g.beginPath();g.moveTo(rx+rw+34,ry+14);g.lineTo(rx+rw-20,ry+14);g.lineTo(rx+rw-20,ry+rh+14);g.lineTo(rx+rw+34,ry+rh+14);g.lineTo(rx+rw+14,ry+rh/2+14);g.closePath();g.fill();
  gr=g.createLinearGradient(0,ry,0,ry+rh);gr.addColorStop(0,'#ff8a5c');gr.addColorStop(1,'#ff6a3d');g.fillStyle=gr;g.fillRect(rx,ry,rw,rh);g.fillStyle='#ffffff';g.textAlign='center';g.fillText(lab,W/2,ry+56);
  // the horse, the race, the details
  g.fillStyle='#ffffff';shareFit(g,D.horse,`700 #px ${COND}`,124,W-110,60);g.fillText(D.horse,W/2,958);
  g.fillStyle='#f5efe1';shareFit(g,D.race,`600 #px ${BODY}`,50,W-140,30);g.fillText(D.race,W/2,1022);
  g.fillStyle='#9fbcae';shareFit(g,D.where,`500 #px ${BODY}`,34,W-140,24);g.fillText(D.where,W/2,1072);
  // three tiles
  const tiles=[[D.k===0?'WON BY':'BEATEN',D.margin],['TIME',D.time||'—'],['PRIZE',D.prize]],tW=300,tH=112,gap=24,t0=(W-(tW*3+gap*2))/2,tY=1100;
  tiles.forEach(([a,b],i)=>{const x=t0+i*(tW+gap);g.fillStyle='rgba(255,255,255,.06)';shareRound(g,x,tY,tW,tH,18);g.fill();g.strokeStyle='rgba(255,255,255,.14)';g.lineWidth=2;g.stroke();
    g.fillStyle='#9fbcae';g.font=`600 24px ${BODY}`;g.fillText(a,x+tW/2,tY+38);g.fillStyle='#ffffff';shareFit(g,String(b),`700 #px ${COND}`,50,tW-30,28);g.fillText(String(b),x+tW/2,tY+90);});
  // who rode and trained it, the stable and season
  g.fillStyle='#e8e2d2';shareFit(g,D.credits,`500 #px ${BODY}`,30,W-120,22);g.fillText(D.credits,W/2,1262);
  g.fillStyle='#7fa293';g.font=`600 24px ${BODY}`;g.fillText(D.foot,W/2,1306);
  g.fillStyle='#ff6a3d';g.fillRect(0,H-14,W,14);
  return cv;}
function shareCardData(rid,hid){
  const r=raceById(rid);let d=UI.rd[rid];if(!d||!d.res)d=resRestore(rid);if(!r||!d||!d.res)return null;const i=d.field.findIndex(e=>e.h.id===hid);if(i<0)return null;
  const e=d.field[i],h=e.h,res=d.res,k=res.order.indexOf(i),mg=k===0?(res.margins[1]||0):res.margins.slice(1,k+1).reduce((a,b)=>a+b,0),ln=(d.lines||[]).find(l=>l.h.id===hid);
  const rg=r.overseas?String(r.st).slice(3):null,ys=`${G.season}/${String(G.season+1).slice(2)}`;
  return {r,h,k,cls:r.cls,horse:h.name,silks:h.silks,race:r.nm,flag:rg&&FLAG[rg]||'',where:`${r.tr} · ${r.d}m · ${fmtDate(raceDate(r))}`,
    margin:fmtM(mg),time:res.time?fmtT(res.time):'',prize:ln&&ln.prize?moneyK(ln.prize):moneyK(0),
    credits:[e.j&&e.j.name&&!/to be booked/i.test(e.j.name)?`Ridden by ${e.j.name}`:'',`Trained by ${G.trainer}`,h.owner?`for ${h.owner}`:''].filter(Boolean).join(' · '),
    foot:`${G.stable||''}${G.stable?' · ':''}${ys} season`};}
async function shareCard(rid,hid){
  const D=shareCardData(rid,hid);if(!D)return;toast('Making your share card\u2026');
  const sp=D.k===0&&SPECIAL_TRO.find(([nm])=>nm===D.race);
  if(sp)D.trophy=await shareTrophyCanvas(sp[1],D.race,G.season,560,640);
  if(!D.trophy&&D.k===0&&['G1','G2','G3','L'].includes(D.cls))D.cup=trophySvg(D.cls,190);
  const cv=await shareCardCanvas(D),blob=await new Promise(res=>cv.toBlob(res,'image/png')),{h,r}=D;
  const name=`${h.name.replace(/[^a-z0-9]+/gi,'-').toLowerCase()}-${r.nm.replace(/[^a-z0-9]+/gi,'-').toLowerCase()}.png`;
  try{const f=new File([blob],name,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:D.k===0?`${h.name} wins ${r.nm}`:`${h.name} in the ${r.nm}`});return;}}catch(e){if(e&&e.name==='AbortError')return;}
  if(typeof dl!=='undefined'&&dl){try{await dl.save({filename:name,data:blob});toast('Share card saved.');}catch(e){toast(e&&e.code==='declined'?'Save cancelled.':'The card could not be saved here.');}return;}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);toast('Share card saved.');}catch(e){toast('The card could not be saved here.');}}
WHATS_NEW.unshift(['A better share card','The share card has a new look: the grade across the top, a ribbon with the placing, tiles for the margin, time and prize, and who rode, trained and owned it. Win a race with a trophy in the special cabinet and that trophy is on the card, with the year on it.']);
WHATS_NEW.unshift(['Sixteen overseas tracks built','York, Epsom, Haydock, Doncaster, Newbury, Deauville, Chantilly, Saint-Cloud, Baden-Baden, Kyoto, Hanshin, Trentham, Riccarton Park, Gulfstream Park, Del Mar and Keeneland each have their own scenery now: York’s red-brick stands and the Minster beyond, the Hill at Epsom with its buses and big wheel, the Grandes Écuries across the course at Chantilly, Paris and the Eiffel Tower from Saint-Cloud, the Black Forest behind Baden-Baden, the Pegasus at Gulfstream, Del Mar’s Spanish-style stand by the sea, and Keeneland’s stone stands under the trees.']);
WHATS_NEW.unshift(['Every Australian track has its own look','The 57 Australian tracks that shared the standard scenery now each have their own stands, winning post colours, rail boards and setting: the Illawarra escarpment behind Kembla Grange, Black Mountain’s tower over Canberra, the Glass House Mountains from the Sunshine Coast, Mount Stuart over Townsville, cane fields at Mackay, the Grampians behind Stawell, jumps through the infield at Warrnambool and Oakbank, silos at Balaklava, Coonawarra’s vines at Penola, red earth and headframes at Kalgoorlie, the Swan River and Perth’s skyline across from Belmont Park, and kunanyi / Mount Wellington over Hobart. Twenty-six tracks also get their real circumference and straight.']);
WHATS_NEW.unshift(['Winning posts from the real tracks','Twenty-six courses have new posts and stands built from photos: Nakayama’s silver horseshoe and blue frame with the red horse on top, Kyoto’s green horseshoe arch, Riyadh’s gold horseshoe and blue stand, Trentham’s black ring, Riccarton Park’s green frame, the Epsom arch with its gold winged horse, York’s clock tower, Newbury’s blue arch, Canberra’s white colonnade and flag mast, Scone’s house-shaped boards, Belmont Park’s split arch, Bunbury’s long board, Kalgoorlie’s yellow and blue horseshoe, Northam’s maroon ring, Albany’s tall navy arch, Geraldton’s wave-topped board and more. The country tracks now each have a finish in their own colours: a raised horseshoe in Victoria and Tasmania, Goulburn’s striped A-frame style in NSW, a gabled board under a small horseshoe in SA, a big dark board in WA and a round-topped arch in Queensland.']);
WHATS_NEW.unshift(['Epsom’s real layout','Epsom is now the horseshoe it really is. The Derby, the Oaks and the Coronation Cup start out on their own at the mile and a half, climb with the kink at the 1m2f, swing left across the top and down the hill to Tattenham Corner, then run up the straight past the post and hook into the pull-up. The stalls no longer appear beside the winning post. The finish signs at Sha Tin, Happy Valley, Moonee Valley, Rosehill, Eagle Farm, ParisLongchamp, Ellerslie and Sandown draw properly again too.']);
WHATS_NEW.unshift(['Hong Kong Sprint and Hong Kong Cup trophies','The Hong Kong Sprint and the Hong Kong Cup have their own trophies in the special cabinet, next to the Hong Kong Vase: a gold covered urn with scroll handles and a flame on the lid, on a gold plinth over a black base, and a wide silver bowl with a lobed rim held up over three standing horses, on a black plinth framed in silver.']);
WHATS_NEW.unshift(['Goffs Orby and Goffs London sales','Two new sales abroad. The Goffs Orby Sale (Kildare Paddocks, Ireland, the week before the Arc) sells Irish-bred yearlings in euros: each one you buy flies to Australia through quarantine and joins your yearlings. The Goffs London Sale (Kensington Palace Gardens, on the eve of Royal Ascot) sells a couple of dozen horses in training in pounds, and most are already entered at Royal Ascot: buy one and the entry is yours, so it stays in England, runs that week in your colours, then flies home.']);
WHATS_NEW.unshift(['World tours','A horse racing abroad can now fly on to another continent before it comes home: from Hong Kong, Japan or Dubai to Royal Ascot, say, or from Europe to America. Races on another continent need three to twelve weeks between them, and the long-haul flight is added to the cost. New Zealand trips can tour too. Plan it from Travel with Add more races before home.']);
