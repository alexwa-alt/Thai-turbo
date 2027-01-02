// The small pictures of places, most of which arrive a few to a file (tools/thumb-packs.js, src/07c-thumbs.js)
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{
 // a packed picture has no file of its own, so nothing may write its address out. These four use ones that do, or make the address itself
 const fs=require('fs'),root=__dirname+'/..',code=fs.readdirSync(root+'/src',{recursive:true}).filter(f=>f.endsWith('.js')).map(f=>'src/'+f).concat('game/places.js','game/motion.js');
 const bad=code.flatMap(f=>(fs.readFileSync(root+'/'+f,'utf8').match(/art\/(t-|\$\{[^}]*'t-')[^`'"]{0,30}/g)||[]).filter(m=>!/^art\/(t-\$\{(n\}|p\}-\$\{l|a\}-\$\{m|v\[0\]|house-)|t-house-|t-\$\{g)/.test(m)).map(m=>f+': '+m));
 ok('no small picture is asked for by its file name',!bad.length,bad.join(' | '));const g=await open({phone:true,state:seed({set:{still:true}})}),{p,ev}=g,wait=()=>p.waitForTimeout(1500);
 const missing=()=>p.evaluate(()=>[...document.querySelectorAll('img,[style]')].filter(e=>(e.getAttribute('src')||e.getAttribute('style')||'').includes('#t-')||e.tagName==='IMG'&&e.offsetParent&&e.complete&&!e.naturalWidth).length);
 for(const [hour,look] of [[10,'day'],[21,'night']]){await ev(h=>{skyHour=h;checkClock()},hour);await p.click('#tabs [data-id=explore]');
  for(const a of ['town','house','village','upcountry']){await p.click(`[data-act=area][data-id=${a}]`);await wait();ok(`${a}, ${look}: every picture arrives`,!await missing());await p.click('#tabs [data-id=explore]')}
  await ev(()=>sheet('t','t',`<div style="background-image:url(${thumbOf('hbed')})">x</div>`));await wait();ok(look+': behind a sign too',await p.evaluate(()=>/url\(data:image\/webp;base64,.{500}/.test(document.querySelector('#body [style]').getAttribute('style'))));await p.click('#sheet [data-act=close]')}});
