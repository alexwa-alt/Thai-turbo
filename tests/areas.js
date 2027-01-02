// The four area pictures (src/64-areas.js, scenes/): drawn by the graphics chip where there is one, and a finished still picture everywhere else.
// The pictures are drawn small (devicePixelRatio .4): without a graphics card a full-size one takes about nine times as long.
const {chromium}=require('playwright'),L=require('./lib.js'),fs=require('fs'),was=chromium.launch.bind(chromium);
chromium.launch=o=>was({...o,args:[...(o?.args||[]),'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}); // this machine has no graphics chip, so imitate one
const pick=async(g,...l)=>{await g.p.click('header .menu');for(const q of l)await g.p.click('#skybar '+q);await g.p.keyboard.press('Escape')};
const S=still=>L.seed({set:{sp:4,lvl:'good',me:'m',still}}),ALL=['town','house','village','upcountry'];
const PART=process.argv[2];if(PART&&!['laptop','phone','rest','doors-laptop','doors-phone'].includes(PART))throw new Error('no such part: '+PART); // one of these, so they can run side by side. None: all of them
L.run(async({open,ok})=>{
 const go=(g,a)=>g.ev(a=>{place='home';area=a;render()},a),shown=(g,a,drawn=1)=>g.p.waitForFunction(([a,d])=>{const l=document.querySelector('.hero .live');return l.dataset.shown===a&&!l.matches('.wait')&&l.matches('.drawn')===!!d},[a,drawn],{timeout:90000}).then(()=>1,()=>0);
 // Read straight after drawing: how bright, how many different colours, and a number that changes if anything does
 const look=(g,dt=0)=>g.ev(dt=>{const K=areaKit;K.draw(dt);const gl=K.cv.getContext('webgl2'),w=K.cv.width,h=K.cv.height,p=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,p);let sum=0,hash=0;const c=new Set();for(let i=0;i<p.length;i+=28){sum+=p[i]+p[i+1]+p[i+2];hash=(hash*31+p[i]+p[i+1]*3)|0;c.add((p[i]>>4)*256+(p[i+1]>>4)*16+(p[i+2]>>4))}return {light:Math.round(sum/(p.length/28)/3),colours:c.size,hash,err:gl.getError()}},dt);
 // The place changes a moment after the tap, once the ink is ready to spread
 const went=(g,id)=>g.ev(async id=>{for(let i=0;i<100&&(place!==id||document.documentElement.matches('.blooming'));i++)await new Promise(r=>setTimeout(r,60));return place},id);
 const on=g=>g.ev(()=>{self.glowAnyway=1;Object.defineProperty(self,'devicePixelRatio',{configurable:true,value:.4});areaSlow=glowSlow=false});
 for(const phone of [false,true]){if(PART&&PART!==(phone?'phone':'laptop'))continue;const n=phone?'phone: ':'laptop: ',g=await open({phone,state:S(false)});await on(g);
  for(const a of phone?['house','town']:ALL){await go(g,a);ok(n+a+' is drawn',await shown(g,a));const v=await look(g);ok(n+a+' has a picture in it',v.light>50&&v.colours>150&&!v.err,JSON.stringify(v))}
  const a='town';await go(g,a);await shown(g,a);
  const x=await look(g),y=await look(g,.5);ok(n+'it moves',x.hash!==y.hash);
  ok(n+'one canvas, the full size of the picture, nothing off the side',await g.ev(()=>{const c=document.querySelectorAll('.stagecv'),h=document.querySelector('.hero').getBoundingClientRect(),r=c[0].getBoundingClientRect();return c.length===1&&Math.abs(r.width-h.width)<2&&Math.abs(r.height-h.height)<2&&document.documentElement.scrollWidth<=innerWidth}));
  const mid=await g.ev(()=>{const r=document.querySelector('.stagecv').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.6]}),cam=()=>g.ev(()=>areaKit.cam);
  if(phone)ok(n+'it says you can drag',await g.p.locator('.lookhint').isVisible());
  const c0=await cam();await g.p.mouse.move(...mid);await g.p.mouse.down();await g.p.mouse.move(mid[0]-90,mid[1],{steps:4});await g.p.mouse.up();const c1=await cam();ok(n+'dragging looks along the street',c1>c0,[c0,c1]);ok(n+'and the hint goes',await g.p.locator('.lookhint').count()===0);
  await g.p.focus('.stagecv');for(let i=0;i<9;i++)await g.p.keyboard.press('ArrowLeft');await g.p.waitForTimeout(150);ok(n+'so do the arrow keys',await cam()<c1);
  await g.p.mouse.click(mid[0],await g.ev(()=>{const r=areaKit.cv.getBoundingClientRect();return r.top+r.height*.93}));ok(n+'a tap on the road makes a ripple, and goes nowhere',await g.ev(()=>areaKit.cv.isConnected&&place==='home'));
  // Time of day, rain and festival
  await pick(g,'[data-k=rain]','[data-k=fest]');ok(n+'rain and the festival reach it',await g.ev(()=>areaKit.rain===1&&areaKit.fest===1&&!document.querySelector('.hero .sky')));
  await g.ev(()=>{window.C=areaKit.cv});await pick(g,'[data-look=jade]');ok(n+'the time of day changes in the same picture',await g.p.waitForFunction(()=>document.documentElement.dataset.look==='jade'&&document.querySelector('.poster').src.includes('town-jade'),null,{timeout:20000}).then(()=>1,()=>0)&&await g.ev(()=>C.isConnected&&areaKit.look==='jade'));
  // Settings
  await g.ev(()=>soundCheck());await g.p.waitForTimeout(150);const t0=await g.ev(()=>areaKit.t);await g.p.waitForTimeout(400);ok(n+'it rests behind an open sheet',await g.ev(()=>areaKit.t)===t0);
  await g.p.click('#glow');ok(n+'switched off: the still picture, with rain and lanterns over it',await shown(g,a,0)&&await g.ev(()=>!!document.querySelector('.hero .live img.full')?.src.includes('t-town-jade')&&!!document.querySelector('.hero .drops')&&document.querySelectorAll('.hero .lant').length>8));
  await g.p.click('#glow');ok(n+'and back on',await shown(g,a));await g.p.keyboard.press('Escape');
  await g.ev(()=>document.querySelector('.stagecv').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());await g.p.waitForTimeout(200);ok(n+'if the chip drops it, it comes back',await shown(g,a)&&(await look(g)).colours>100);
  await go(g,'');await g.p.waitForFunction(()=>document.querySelector('.hero .live').dataset.shown==='home',null,{timeout:20000});ok(n+'the home picture takes its place',await g.ev(()=>!document.querySelector('.stagecv')&&document.querySelectorAll('.hero .live .full').length>1));
  // The sign is clear of the picture
  ok(n+'only the tip of the welcome sign’s roof is over the river',await g.ev(()=>{const h=document.querySelector('.hero').getBoundingClientRect(),q=document.querySelector('.q'),r=q.getBoundingClientRect();const over=h.bottom-(r.top+5-parseFloat(getComputedStyle(q,'::before').height));return r.top>h.bottom&&over>4&&over<45}))}
 // Shops, rooms and stops you can tap to go in, and what a hard pull shows at each end
 if(!PART||/^doors/.test(PART)){for(const phone of [false,true]){if(PART&&PART!==(phone?'doors-phone':'doors-laptop'))continue;const n=phone?'phone: ':'laptop: ',g=await open({phone,state:S(false)}),bad=[];await on(g);
   const at=(a,id)=>g.ev(([a,id])=>{const K=areaKit;K.still=1;const l=STAGE.AREAS[a].doors.map(d=>typeof d==='function'?d(K.t):d).filter(d=>d[0]===id),r=K.cv.getBoundingClientRect();for(const d of l){K.cam=(d[1]+d[3])/2;K.jump();K.draw(0);const [x,y]=K.toScreen(Math.max(40-172,Math.min(2070,(d[1]+d[3])/2)),d[2]+(d[4]-d[2])*.35,d[5]||0);if(x>4&&x<r.width-4&&y>4&&y<r.height-4&&K.door(r.left+x,r.top+y)?.[0]===id)return [r.left+x,r.top+y]}return null},[a,id]);
   const places=await g.ev(()=>Object.fromEntries(Object.keys(AREAS).map(a=>[a,[...new Set(PLACES.map(p=>p.id))]])));
   const want={town:['pharm','cafe','massage','kitchen','mall','salon','food','bank','gym','bts'],house:['hlaundry','hbath','hkitchen','hdoor','hliving','hbed','condo'],village:['temple','market','kitchen','farm'],upcountry:['guest']};
   for(const a of phone?['town','house']:ALL){for(const id of want[a]){if(!places[a].includes(id))bad.push(id+' is not a place');await go(g,a);if(!await shown(g,a)){bad.push(a+' not drawn');continue}const q=await at(a,id);if(!q){bad.push(a+' '+id+' can’t be reached');continue}
     await g.p.mouse.click(...q);if(await went(g,id)!==id)bad.push(a+' '+id+' went to '+await g.ev(()=>place));await g.ev(()=>{if(areaKit)areaKit.still=0})}}
   ok(n+'tapping a shop, a room or a stop goes there',!bad.length,bad);
   await go(g,'town');await shown(g,'town');const taxi=await g.ev(()=>{const K=areaKit;K.still=1;for(let t=0;t<44;t+=.25){const d=STAGE.AREAS.town.doors[0](t);if(d[1]>400&&d[3]<1500){K.t=t;K.cam=(d[1]+d[3])/2;K.jump();K.draw(0);const [x,y]=K.toScreen((d[1]+d[3])/2,(d[2]+d[4])/2,0),r=K.cv.getBoundingClientRect();return [r.left+x,r.top+y]}}});
   await g.p.mouse.click(...taxi);ok(n+'the taxi goes to the taxi stand',await went(g,'taxi')==='taxi');
   await g.ev(()=>{areaKit.still=0});await go(g,'town');await shown(g,'town');const box=await g.ev(()=>{const r=areaKit.cv.getBoundingClientRect();return [r.left,r.top,r.width,r.height]});const X=box[0]+box[2]/2,Y=box[1]+box[3]*.9;
   for(const [side,d] of [['left',1],['right',-1]]){await g.ev(d=>{areaKit.cam=1000-d*2000},d);await g.p.waitForTimeout(900);await g.p.mouse.move(X,Y);await g.p.mouse.down();for(let i=0;i<6;i++)await g.p.mouse.move(X+d*box[2]*.45*(i+1)/6,Y);await g.p.waitForTimeout(500);
    const edge=()=>g.ev(d=>{const K=areaKit,r=K.cv.getBoundingClientRect();return K.toScene(d>0?r.left:r.right,r.top)[0]},d),far=await edge();await g.p.mouse.up();const end=d>0?-172:2110;for(let i=0;i<400&&Math.abs(await edge()-end)>3;i++)await g.p.waitForTimeout(150); // a machine without a graphics card may draw a picture only every second or so
    const rest=await edge(),give=Math.abs(far-end);
    ok(n+'pulled hard to the '+side+' it gives a little, then comes back',give>15&&give<=91&&Math.abs(rest-end)<4,[far,rest]);ok(n+'and nobody went anywhere',await g.ev(()=>place)==='home')}
   if(!phone){const q=await at('town','massage');await g.ev(()=>{areaKit.still=0});await g.p.mouse.move(q[0]+3,q[1]+3);ok(n+'the mouse shows its name',(await g.p.locator('.doortag').textContent()).startsWith('Massage shop'));await g.p.mouse.move(X,Y);ok(n+'and away from it, no name',await g.p.locator('.doortag').count()===0)}
   // the still picture
   await g.ev(()=>{S.set={...S.set,glow:false};areaAgain()});ok(n+'still picture',await shown(g,'town',0));const p=await g.ev(()=>{const r=document.querySelector('.hero .live img.full').getBoundingClientRect(),f=(x,y)=>[r.left+x/2000*r.width,r.top+y/1120*r.height];return f(960,640)});await g.p.mouse.click(...p);ok(n+'in the still picture too',await g.p.waitForFunction(()=>!document.querySelector('#scene').hidden&&document.querySelector('#places [aria-current]')?.dataset.id==='mall',null,{timeout:8000}).then(()=>1,()=>0),await g.ev(()=>place))}
  if(PART)return}
 if(PART&&PART!=='rest')return;
 {const g=await open({state:S(true)});await on(g);await go(g,'village');ok('movement off: drawn once',await shown(g,'village'));await g.p.waitForTimeout(300);const t=await g.ev(()=>areaKit.t);await g.p.waitForTimeout(400);ok('and it stands still',await g.ev(()=>areaKit.t)===t);await g.ev(()=>skySet({look:'night'}));ok('the time of day still changes',await g.p.waitForFunction(()=>document.querySelector('.poster').src.includes('village-night'),null,{timeout:20000}).then(()=>1,()=>0))}
 {const g=await open({state:S(false)});await go(g,'upcountry');ok('imitated graphics only: the still picture',await shown(g,'upcountry',0)&&await g.ev(()=>document.querySelector('.hero .live img').naturalWidth>800))} // glowAnyway is not set here
 {const g=await open({state:S(false)});await on(g);await g.p.route('**/p-house-*',r=>r.abort());await go(g,'house');ok('no connection: the still picture',await shown(g,'house',0));await g.p.unroute('**/p-house-*');ok('it is drawn once the connection is back',await shown(g,'house'))}
 {const g=await open({state:S(false)});await on(g);let big=0;g.p.on('request',r=>{if(/p-[a-z]+-[a-z]+\.json/.test(r.url()))big++});await g.ev(()=>Object.defineProperty(navigator,'connection',{configurable:true,value:{saveData:true,effectiveType:'4g'}}));await go(g,'town');ok('data saver on: the still picture, and no big download',await shown(g,'town',0)&&big===0,big)}
 const files=fs.readdirSync(__dirname+'/../game',{recursive:true,withFileTypes:true}).filter(f=>f.isFile()).length;ok('room to spare under the limit of 512 files',files<=490,files);
},{one:true});
