// Moving water, light and gold on the home picture (src/62-glow.js; tests/areas.js covers the four areas): it draws, moves, answers a tap, rests, and can be switched off.
// The pictures are drawn small (devicePixelRatio .4): without a graphics card a full-size one takes about nine times as long.
const {chromium}=require('playwright'),L=require('./lib.js'),was=chromium.launch.bind(chromium);
chromium.launch=o=>was({...o,args:[...(o?.args||[]),'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}); // this machine has no graphics chip, so imitate one
L.run(async({open,ok})=>{
 const go=(g,a)=>g.ev(a=>{place='home';area=a;render()},a),there=g=>g.p.waitForFunction(()=>document.querySelector('.hero .live .glow.on'),null,{timeout:15000}).then(()=>1,()=>0);
 // Pixels are read straight after drawing. sum: how much light. wet: how much of the bottom strip is painted solid (water).
 const look=(g,dt=0)=>g.ev(dt=>{const K=glowKit;K.draw(dt);const {gl,cv}=K,w=cv.width,h=cv.height,p=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,p);let sum=0,wet=0,hash=0;for(let i=0;i<p.length;i+=4){sum+=p[i];if(p[i+3]>250)wet++;hash=(hash*31+p[i]+p[i+1]*3)|0}return {sum:sum/(w*h),wet:wet/(w*h),hash,err:gl.getError()}},dt);
 for(const [phone,dark] of [[false,false],[true,true]]){const n=phone?'phone, night: ':'laptop, day: ',g=await open({phone,dark,state:L.seed({set:{sp:4,lvl:'good',me:'m',still:false}})});await g.ev(()=>{self.glowAnyway=1;Object.defineProperty(self,'devicePixelRatio',{configurable:true,value:.4});glowSlow=false;document.querySelector('.hero .live').dataset.key=''});
  for(const a of [null]){await go(g,a);ok(n+(a||'home')+' has it',await there(g));const v=await look(g);ok(n+(a||'home')+' draws',v.sum>.2&&!v.err,JSON.stringify(v));ok(n+(a||'home')+' has water',v.wet>.03,v.wet.toFixed(3))}
  // Gold: over a slow sweep of light, the temple shimmers and the gold edges of the towers do not
  if(!dark){await go(g,null);await there(g);const v=await g.ev(()=>{const K=glowKit,{gl,cv}=K,W=cv.width,H=cv.height,most=(x,y,w,h)=>{const X=Math.round(x/2000*W),Q=Math.round(w/2000*W),R=Math.round(h/1120*H),Y=Math.round(H-(y+h)/1120*H),p=new Uint8Array(Q*R*4);gl.readPixels(X,Y,Q,R,gl.RGBA,gl.UNSIGNED_BYTE,p);let m=0;for(let i=0;i<p.length;i+=4)m=Math.max(m,p[i]);return m};let temple=0,hills=0;for(let i=0;i<24;i++){K.draw(1);temple=Math.max(temple,most(310,560,180,260));hills=Math.max(hills,most(700,560,300,100))}return {temple,hills}});ok(n+'only the special places shimmer',v.temple>60&&v.hills<12,JSON.stringify(v))}
  await go(g,null);await there(g);const a=await look(g),b=await look(g,.5);ok(n+'it moves',a.hash!==b.hash);
  const box=await g.ev(()=>{const h=document.querySelector('.hero').getBoundingClientRect(),l=document.querySelector('.hero .live').getBoundingClientRect();return {x:h.left+h.width*.2,y:l.top+l.height*.9,in:l.top+l.height*.9<h.bottom}});
  ok(n+'the water can be reached',box.in);await g.p.mouse.click(box.x,box.y);ok(n+'a tap on the water makes a ripple',await g.ev(()=>glowKit.taps.some(t=>t[2]>=0)));
  ok(n+'one canvas only, and links still work through it',await g.ev(()=>document.querySelectorAll('.glow').length===1&&getComputedStyle(document.querySelector('.hero .live')).pointerEvents==='none'));
  ok(n+'no sideways scroll',await g.ev(()=>document.documentElement.scrollWidth<=innerWidth));
  // The switch in Settings
  await g.ev(()=>soundCheck());{
   ok(n+'the switch starts on',await g.p.isChecked('#glow'));const t0=await g.ev(()=>glowKit.t);await g.p.waitForTimeout(400);ok(n+'it rests behind an open sheet',await g.ev(()=>glowKit.t)===t0);
   await g.p.click('#glow');ok(n+'off takes it away',await g.ev(()=>!document.querySelector('.glow')&&S.set.glow===false&&JSON.parse(localStorage.getItem('naa-dee-v1')||'{}').set?.glow!==true));
   await g.p.click('#glow');ok(n+'on brings it back',await there(g));await g.p.click('#still');await g.p.waitForTimeout(700);ok(n+'pictures kept still: none of it',await g.ev(()=>!document.querySelector('.glow')));await g.p.click('#still');ok(n+'moving again',await there(g))}
  // When the graphics chip goes away, the painting is still there
  await g.ev(()=>{glowKit.gl.getExtension('WEBGL_lose_context').loseContext()});await g.p.waitForTimeout(300);ok(n+'chip lost: canvas gone, picture stays',await g.ev(()=>!document.querySelector('.glow')&&document.querySelectorAll('.hero .live .full').length>1));
  await go(g,'village');await g.p.waitForTimeout(300);await go(g,null);ok(n+'the next picture has it again',await there(g));
 }
 {const g=await open({dark:true,state:L.seed({set:{sp:4,lvl:'good',me:'m'}})}),r=await g.ev(()=>{
   // In a grid the same step from one star to another turns up again and again. most: how often the commonest one does.
   const most=l=>{const c={};for(const [a,b] of l)for(const [x,y] of l)if(x>a){const k=Math.round((x-a)/12)+','+Math.round((y-b)/12);c[k]=(c[k]||0)+1}return Math.max(...Object.values(c))};
   const l=scatter(64,0,2000,16,424),old=Array.from({length:64},(_,i)=>[i*.618034%1*2000,20+i*.7549%1*400]);return {n:l.length,least:Math.min(...l.flatMap(([x,y],i)=>l.slice(i+1).map(([a,b])=>Math.hypot(a-x,b-y)))),most:most(l),old:most(old)}});
  ok('stars are scattered, not in rows, and none touch',r.n===64&&r.least>56&&r.most<8&&r.old>20,JSON.stringify(r))}
 const s=await open({state:L.seed({set:{sp:4,lvl:'good',me:'m'}})});await s.p.waitForTimeout(1500);ok('reduce motion on the device: none of it',await s.ev(()=>!document.querySelector('.glow')));
 const w=await open({state:L.seed({set:{sp:4,lvl:'good',me:'m',still:false}})});await go(w,null);await w.p.waitForTimeout(1800);ok('imitated graphics only: left out',await w.ev(()=>!document.querySelector('.glow')&&document.querySelectorAll('.hero .live .full').length>1)); // glowAnyway is not set here
},{one:true});
