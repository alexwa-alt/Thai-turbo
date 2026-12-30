// The four area pictures (src/64-areas.js, scenes/): drawn by the graphics chip where there is one, and a finished still picture everywhere else.
const {chromium}=require('playwright'),L=require('./lib.js'),fs=require('fs'),was=chromium.launch.bind(chromium);
chromium.launch=o=>was({...o,args:[...(o?.args||[]),'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}); // this machine has no graphics chip, so imitate one
const pick=async(g,...l)=>{await g.p.click('header .menu');for(const q of l)await g.p.click('#skybar '+q);await g.p.keyboard.press('Escape')};
const S=still=>L.seed({set:{sp:4,lvl:'good',me:'m',still}}),ALL=['town','house','village','upcountry'];
const PART=process.argv[2];if(PART&&!['laptop','phone','rest'].includes(PART))throw new Error('no such part: '+PART); // laptop, phone or rest, so they can run side by side. None: all three
L.run(async({open,ok})=>{
 const go=(g,a)=>g.ev(a=>{place='home';area=a;render()},a),shown=(g,a,drawn=1)=>g.p.waitForFunction(([a,d])=>{const l=document.querySelector('.hero .live');return l.dataset.shown===a&&!l.matches('.wait')&&l.matches('.drawn')===!!d},[a,drawn],{timeout:30000}).then(()=>1,()=>0);
 // Read straight after drawing: how bright, how many different colours, and a number that changes if anything does
 const look=(g,dt=0)=>g.ev(dt=>{const K=areaKit;K.draw(dt);const gl=K.cv.getContext('webgl2'),w=K.cv.width,h=K.cv.height,p=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,p);let sum=0,hash=0;const c=new Set();for(let i=0;i<p.length;i+=28){sum+=p[i]+p[i+1]+p[i+2];hash=(hash*31+p[i]+p[i+1]*3)|0;c.add((p[i]>>4)*256+(p[i+1]>>4)*16+(p[i+2]>>4))}return {light:Math.round(sum/(p.length/28)/3),colours:c.size,hash,err:gl.getError()}},dt);
 const on=g=>g.ev(()=>{self.glowAnyway=1;areaSlow=glowSlow=false});
 for(const phone of [false,true]){if(PART&&PART!==(phone?'phone':'laptop'))continue;const n=phone?'phone: ':'laptop: ',g=await open({phone,state:S(false)});await on(g);
  for(const a of phone?['house','town']:ALL){await go(g,a);ok(n+a+' is drawn',await shown(g,a));const v=await look(g);ok(n+a+' has a picture in it',v.light>50&&v.colours>150&&!v.err,JSON.stringify(v))}
  const a='town';await go(g,a);await shown(g,a);
  const x=await look(g),y=await look(g,.5);ok(n+'it moves',x.hash!==y.hash);
  ok(n+'one canvas, the full size of the picture, nothing off the side',await g.ev(()=>{const c=document.querySelectorAll('.stagecv'),h=document.querySelector('.hero').getBoundingClientRect(),r=c[0].getBoundingClientRect();return c.length===1&&Math.abs(r.width-h.width)<2&&Math.abs(r.height-h.height)<2&&document.documentElement.scrollWidth<=innerWidth}));
  const mid=await g.ev(()=>{const r=document.querySelector('.stagecv').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.6]}),cam=()=>g.ev(()=>areaKit.cam);
  if(phone)ok(n+'it says you can drag',await g.p.locator('.lookhint').isVisible());
  const c0=await cam();await g.p.mouse.move(...mid);await g.p.mouse.down();await g.p.mouse.move(mid[0]-90,mid[1],{steps:4});await g.p.mouse.up();const c1=await cam();ok(n+'dragging looks along the street',c1>c0,[c0,c1]);ok(n+'and the hint goes',await g.p.locator('.lookhint').count()===0);
  await g.p.focus('.stagecv');for(let i=0;i<9;i++)await g.p.keyboard.press('ArrowLeft');await g.p.waitForTimeout(150);ok(n+'so do the arrow keys',await cam()<c1);
  await g.p.mouse.click(...mid);ok(n+'a tap makes a ripple',await g.ev(()=>areaKit.cv.isConnected));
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
 if(PART&&PART!=='rest')return;
 {const g=await open({state:S(true)});await on(g);await go(g,'village');ok('movement off: drawn once',await shown(g,'village'));await g.p.waitForTimeout(300);const t=await g.ev(()=>areaKit.t);await g.p.waitForTimeout(400);ok('and it stands still',await g.ev(()=>areaKit.t)===t);await g.ev(()=>skySet({look:'night'}));ok('the time of day still changes',await g.p.waitForFunction(()=>document.querySelector('.poster').src.includes('village-night'),null,{timeout:20000}).then(()=>1,()=>0))}
 {const g=await open({state:S(false)});await go(g,'upcountry');ok('imitated graphics only: the still picture',await shown(g,'upcountry',0)&&await g.ev(()=>document.querySelector('.hero .live img').naturalWidth>800))} // glowAnyway is not set here
 {const g=await open({state:S(false)});await on(g);await g.p.route('**/p-house-*',r=>r.abort());await go(g,'house');ok('no connection: the still picture',await shown(g,'house',0));await g.p.unroute('**/p-house-*');ok('it is drawn once the connection is back',await shown(g,'house'))}
 {const g=await open({state:S(false)});await on(g);let big=0;g.p.on('request',r=>{if(/p-[a-z]+-[a-z]+\.json/.test(r.url()))big++});await g.ev(()=>Object.defineProperty(navigator,'connection',{configurable:true,value:{saveData:true,effectiveType:'4g'}}));await go(g,'town');ok('data saver on: the still picture, and no big download',await shown(g,'town',0)&&big===0,big)}
 const files=fs.readdirSync(__dirname+'/../game',{recursive:true,withFileTypes:true}).filter(f=>f.isFile()).length;ok('room to spare under the limit of 512 files',files<=490,files);
});
