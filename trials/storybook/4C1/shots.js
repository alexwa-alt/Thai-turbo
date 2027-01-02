// node shots.js demo.html outdir [width height] : a screenshot of chosen moments on every page
const {chromium}=require('playwright');const path=require('path');
(async()=>{const [f,out,w=734,h=315]=process.argv.slice(2);require('fs').mkdirSync(out,{recursive:true});
 const b=await chromium.launch(),p=await b.newPage({viewport:{width:+w,height:+h}}),err=[];p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()==='error'&&err.push(m.text()));
 await p.goto('file://'+path.resolve(f));await p.waitForTimeout(2500);
 for(const [n,ts] of JSON.parse(process.env.SHOTS||'[[0,[4]],[1,[5]],[2,[10]]]'))for(const t of ts){await p.evaluate(([n,t])=>seek(n,t),[n,t]);await p.waitForTimeout(550);await p.screenshot({path:`${out}/p${n+1}-${String(t).padStart(4,'0')}.png`})}
 console.log(err.length?err:'no errors');await b.close()})();
