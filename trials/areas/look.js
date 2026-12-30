// Pictures of a prototype for checking: node look.js <site folder> <out folder> <area> <WxH> <name:look:cam:time:rain:fest:names> ...
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const [SITE,OUT,area,wh,...shots]=process.argv.slice(2),[W,H]=wh.split('x').map(Number);
const TY={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webp':'image/webp'};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:W,height:H},deviceScaleFactor:+process.env.DPR||1});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&console.log('CON',m.text()));await p.addInitScript(()=>window.STILLS=1);
await p.route('http://x.test/**',r=>{const f=path.join(SITE,area,new URL(r.request().url()).pathname.replace(/\/$/,'/index.html'));fs.existsSync(f)?r.fulfill({path:f,contentType:TY[path.extname(f)]}):r.fulfill({status:404})});
for(const s of shots){const [n,look,cam,t,rain,fest,names]=s.split(':');if(!p.url().includes('look='+look))await p.goto('http://x.test/?look='+look);await p.waitForFunction(()=>window.S?.ready,null,{timeout:60000});
 const z=await p.evaluate(([cam,t,rain,fest,names])=>{Object.assign(S,{cam:+cam,t:+t,rain:+rain||0,fest:+fest||0});if(names)document.querySelector('#tags').hidden=false;S.draw(0);S.jump();S.tap(cam-120,1030);S.jump();S.draw(.5);S.jump();S.draw(.4);if(names)tags();return [S.err(),document.documentElement.scrollWidth]},[cam,t,rain,fest,names]);
 await p.screenshot({path:`${OUT}/${n}.png`});console.log(n,z.join())}await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
