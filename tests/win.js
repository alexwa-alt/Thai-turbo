const fs=require('fs');let s=fs.readFileSync(__dirname+'/story.js','utf8');s=s.slice(0,s.indexOf(" const p=await mk({viewport:{width:1100"));
s+=` const p=await mk({viewport:{width:1280,height:900},deviceScaleFactor:2,reducedMotion:'no-preference'},1);
 const run=q=>q.evaluate(()=>document.querySelector('#scene .live').getAnimations({subtree:true}).filter(a=>a.playState==='running').length);
 await p.evaluate(()=>goPlace('hospital'));for(let i=0;i<6;i++){log('trains at',await p.evaluate(()=>[...document.querySelectorAll('#scene .train')].map(e=>Math.round(e.getBoundingClientRect().left))),'running',await run(p));await p.waitForTimeout(700)}
 log('frames/s',await p.evaluate(()=>new Promise(r=>{let n=0,t=performance.now();const f=()=>{n++;performance.now()-t<1500?requestAnimationFrame(f):r(Math.round(n/1.5))};f()})));
 await p.evaluate(()=>{window.K=document.querySelector('#scene .train')});await p.click('#scene .thing');await p.waitForTimeout(300);log('kept after a tap',await p.evaluate(()=>K.isConnected));
 await p.evaluate(()=>goPlace('clinic'));await p.waitForTimeout(3300);await p.screenshot({path:OUT+'/w1.png',clip:{x:60,y:170,width:400,height:300}});
 await p.evaluate(()=>goPlace('kitchen'));await p.waitForTimeout(900);await p.screenshot({path:OUT+'/w2.png',clip:{x:840,y:160,width:400,height:300}});
 await p.evaluate(()=>goPlace('super'));await p.waitForTimeout(400);log('supermarket, no window: layers',await p.evaluate(()=>document.querySelector('#scene .live').childElementCount));
 const q=await mk({viewport:{width:390,height:780},colorScheme:'dark'},1);await q.evaluate(()=>goPlace('cafe'));await q.waitForTimeout(700);log('reduced motion: running',await run(q));await q.evaluate(()=>{document.querySelector('.pan').scrollLeft=500});await q.waitForTimeout(300);await q.screenshot({path:OUT+'/w3.png'});
 log('ERRORS',errs);await b.close();srv.close()})();`;fs.writeFileSync(__dirname+'/wingen.js',s);require('./wingen.js');
