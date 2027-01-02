// Ink that spreads when you go somewhere, the paper over the pictures, the small visitors, and the sun that stays still (src/70-ink-and-paper.js, scenes/stage.js)
//   node inkpaper.js [ink|paper|sun]   one part. None: all of them
const {chromium}=require('playwright'),L=require('./lib.js'),was=chromium.launch.bind(chromium);
chromium.launch=o=>was({...o,args:[...(o?.args||[]),'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const PART=process.argv[2];if(PART&&!['ink','paper','sun'].includes(PART))throw new Error('no such part: '+PART);
const S=(still,o={})=>L.seed({set:{sp:4,lvl:'good',me:'m',still,glow:false,...o}});
L.run(async({open,ok})=>{
 const blobs=g=>g.ev(()=>document.getAnimations().filter(a=>/view-transition-new\(fxpic/.test(a.effect.pseudoElement)).map(a=>({ms:a.effect.getTiming().duration,k:a.effect.getKeyframes().map(k=>[k.maskSize,k.maskPosition])}))[0]||null);
 // The ink for that place, not what is left of the one before
 const inked=(g,to)=>g.ev(async to=>{for(let i=0;i<180;i++){const m=document.getAnimations().find(a=>/view-transition-new\(fxpic/.test(a.effect.pseudoElement)&&a.playState==='running');if(place+'/'+area===to&&m&&m!==self.lastInk){self.lastInk=m;return true}await new Promise(r=>setTimeout(r,50))}return false},to),at=g=>g.ev(()=>place+'/'+area),over=g=>g.p.waitForFunction(()=>!document.documentElement.matches('.blooming'),null,{timeout:9000}).then(()=>1,()=>0);
 if(!PART||PART==='ink')for(const phone of [false,true]){const n=phone?'phone: ':'laptop: ',g=await open({phone,state:S(false)}),tap=async q=>{if(q.startsWith('#places')&&await g.p.locator('#places[hidden]').count())await g.p.click('#wayb');const b=g.p.locator(q).first();await b.scrollIntoViewIfNeeded();const r=await b.boundingBox();await b.click();return [r.x+r.width/2,r.y+r.height/2]};
  await g.ev(()=>goHome('','explore'));await tap('[data-act=area][data-id=village]');ok(n+'ink from the list to an area',await inked(g,'home/village'),await at(g));ok(n+'it ends by itself, and leaves nothing behind',await over(g)&&await g.ev(()=>!document.querySelector('[style*=view-transition]')));
  await tap('.cards [data-id=market]');ok(n+'ink from an area into a room',await inked(g,'market/village'),await at(g));const a=await blobs(g);ok(n+'it takes a second and a half, and grows',a?.ms===1500&&parseFloat(a.k[0][0])===10&&parseFloat(a.k[2][0])>700&&parseFloat(a.k[1][0])<parseFloat(a.k[2][0])*.36,JSON.stringify(a));
  // Nothing has to be waited for
  const c=await tap('#places [data-id=temple]');ok(n+'a tap during the ink still counts',await inked(g,'temple/village'),await at(g));
  const b=await blobs(g),r=await g.ev(()=>{const r=document.querySelector('.stage').getBoundingClientRect();return [r.left,r.top,r.width,r.height]}),mid=b&&b.k[0][1].split(' ').map(v=>parseFloat(v)+5),want=[Math.max(0,Math.min(r[2],c[0]-r[0])),Math.max(0,Math.min(r[3],c[1]-r[1]))];ok(n+'the ink starts at the tap',mid&&Math.abs(mid[0]-want[0])<4&&Math.abs(mid[1]-want[1])<4,JSON.stringify([mid,want]));await over(g);
  await tap('#places [data-act=area]');ok(n+'ink from a room back to its area',await inked(g,'home/village'),await at(g));await g.ev(()=>sheet('t','A sheet','<p>Hello</p>'));ok(n+'a sheet that opens isn’t covered by it',await over(g)&&await g.ev(()=>!document.getAnimations().some(a=>/view-transition/.test(a.effect.pseudoElement))));await g.ev(()=>closeSheet());
  await tap('header [data-act=home]');ok(n+'ink from an area to the home screen',await inked(g,'home/'));await over(g);
  await tap('#tabs [data-id=learn]');ok(n+'a page without a picture comes at once',await g.ev(()=>tab==='learn'&&!document.documentElement.matches('.blooming')));
  await g.ev(()=>{goPlace('market');place==='market'||document.body.append('late')});ok(n+'the game’s own moves don’t wait for ink',await at(g)==='market/');
  await g.p.focus('#places [data-id=farm]');await g.p.keyboard.press('Enter');ok(n+'with the keyboard too',await inked(g,'farm/'));await over(g);
  await g.ev(()=>{S.set={...S.set,still:true};render()});await tap('#places [data-id=market]');ok(n+'pictures kept still: no ink',await at(g)==='market/'&&await g.ev(()=>!document.documentElement.matches('.blooming')));
  await g.ev(()=>{S.set={...S.set,still:false};render();document.startViewTransition=undefined});await tap('#places [data-id=farm]');ok(n+'a browser that can’t: it changes at once',await at(g)==='farm/')}
 if(!PART||PART==='paper')for(const phone of [false,true]){const n=phone?'phone: ':'laptop: ',g=await open({phone,state:S(false)});
  const paper=q=>g.ev(q=>{const e=document.querySelector(q+' .fxpaper'),c=getComputedStyle(e),b=document.querySelector(q).getBoundingClientRect(),r=e.getBoundingClientRect();return [c.mixBlendMode,+c.opacity,/^url\("data:image\/png/.test(c.backgroundImage),Math.abs(r.width-b.width)<2&&Math.abs(r.height-b.height)<2,getComputedStyle(e.parentNode).zIndex].join()},q),shut=()=>g.ev(()=>document.querySelectorAll('.fxvisit').length);
  await g.ev(()=>skySet({look:'day'}));await g.p.waitForFunction(()=>document.documentElement.dataset.theme==='light');ok(n+'paper over the home picture',await paper('#home .hero')==='multiply,0.4,true,true,auto',await paper('#home .hero'));
  await g.ev(()=>goPlace('market'));ok(n+'paper over a room',await paper('.stage')==='multiply,0.4,true,true,auto',await paper('.stage'));
  await g.ev(()=>skySet({look:'night'}));await g.p.waitForFunction(()=>document.documentElement.dataset.theme==='dark');ok(n+'softer in the dark',await paper('.stage')==='soft-light,0.6,true,true,auto',await paper('.stage'));
  // Visitors
  const wait=k=>g.p.waitForFunction(()=>document.querySelector('.fxvisit'),null,{timeout:k}).then(()=>1,()=>0),drawn=()=>g.ev(()=>{const c=document.querySelector('.fxvisit');if(!c?.width)return 0;const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i])n++;return n});
  // The cat walks on the ground, not on the river
  await g.ev(()=>goHome());await g.p.waitForFunction(()=>document.querySelector('.hero .live').dataset.shown==='home',null,{timeout:20000});const bank=await g.ev(()=>{const h=document.querySelector('#home .hero').getBoundingClientRect(),l=document.querySelector('#home .live').getBoundingClientRect();return [fxGround(h.height),(892/1120*l.height)+l.top-h.top,h.height]});ok(n+'the cat keeps off the water',bank[0]<bank[1]&&bank[0]>bank[2]*.5,bank);
  // Tail to nose the cat is about 82 of its own units; the tuk-tuk is about 200 of the painting's 1120
  const cat=await g.ev(()=>{const h=document.querySelector('#home .hero').getBoundingClientRect(),l=document.querySelector('#home .live').getBoundingClientRect();return [82*fxCat(h.width,h.height),200*l.height/1120]});ok(n+'the cat is under half the tuk-tuk',cat[0]<cat[1]*.5,cat);
  ok(n+'geckos come indoors only',await g.ev(()=>['farm','market','temple','taxi','roadside','guest'].every(p=>(place=p,!fxGuests().includes('gecko')))&&['cafe','mall','hbed'].every(p=>(place=p,fxGuests().includes('gecko')))));
  await g.ev(()=>goPlace('mall'));await g.p.mouse.click(5,5);const t0=Date.now();ok(n+'after about five quiet seconds, a visitor',await wait(12000)&&Date.now()-t0>4000,Date.now()-t0);
  await g.p.waitForTimeout(1800);const px=await drawn();ok(n+'it is drawn',px>200,px);
  ok(n+'it never takes a tap',await g.ev(()=>{const r=document.querySelector('.stage').getBoundingClientRect();for(let x=10;x<r.width;x+=20)for(let y=10;y<r.height;y+=20){const e=document.elementFromPoint(r.left+x,r.top+y);if(e?.closest('.fxlayer'))return false}return true}));
  await g.ev(()=>goPlace('temple'));await g.p.waitForTimeout(400);ok(n+'it doesn’t follow you to the next place',await shut()===0);
  if(!phone){await g.ev(()=>sheet('t','A sheet','<p>Hello</p>'));ok(n+'nobody comes while a sheet is open',!await wait(7000));await g.ev(()=>closeSheet())}
  await g.ev(()=>{S.set={...S.set,still:true};render()});ok(n+'pictures kept still: nobody comes, and the paper stays',!await wait(7000)&&/multiply|soft/.test(await paper('.stage')))
  ok(n+'nothing off the side',await g.ev(()=>document.documentElement.scrollWidth<=innerWidth))}
 if(!PART||PART==='sun'){const g=await open({state:S(false,{glow:true})});await g.ev(()=>{self.glowAnyway=1;Object.defineProperty(self,'devicePixelRatio',{configurable:true,value:.4});areaSlow=glowSlow=false;skySet({look:'day'})});
  for(const a of ['town','house','village','upcountry']){await g.ev(a=>{place='home';area=a;render()},a);await g.p.waitForFunction(a=>{const l=document.querySelector('.hero .live');return l.dataset.shown===a&&l.matches('.drawn')},a,{timeout:90000});
   // Where the sun and one near thing are on the screen, whichever way the mouse leans and however far you have looked along
   const v=await g.ev(a=>{const K=areaKit,o=STAGE.AREAS[a].orb;K.still=0;const read=(lean,cam)=>{K.lean=[...lean];K.cam=cam;K.jump();K.draw(0);const s=K.toScreen(o[0],o[1],1),n=K.toScreen(1000,700,.2);return [...s,n[0]]};return [[-1,-1],[1,1]].flatMap(l=>[900,1100].map(c=>read(l,c)))},a),spread=i=>Math.max(...v.map(x=>x[i]))-Math.min(...v.map(x=>x[i]));
   ok(a+': the sun stays put',spread(0)<.5&&spread(1)<.5,[spread(0),spread(1)]);ok(a+': nearer things still slide past',spread(2)>5,spread(2))}
  // Read from the picture itself: the brightest patch of sky, with the mouse at either edge
  await g.ev(()=>{place='home';area='village';render()});await g.p.waitForFunction(()=>document.querySelector('.hero .live').matches('.drawn')&&document.querySelector('.hero .live').dataset.shown==='village',null,{timeout:90000});
  const sun=x=>g.ev(x=>{const K=areaKit;K.lean=[x,0];K.jump();K.draw(0);const gl=K.cv.getContext('webgl2'),w=K.cv.width,h=K.cv.height,p=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,p);let sx=0,n=0;for(let y=h*.62|0;y<h;y++)for(let i=w*.6|0;i<w;i++){const k=(y*w+i)*4;if(p[k]>225&&p[k+1]>170&&p[k+2]<130){sx+=i;n++}}return [sx/n/w*1000,n]},x),l=await sun(-1),r=await sun(1);
  ok('and so it does in the drawn picture',l[1]>60&&r[1]>60&&Math.abs(l[0]-r[0])<3,JSON.stringify([l,r]))}
},{one:true});
