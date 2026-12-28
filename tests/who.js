// Who am I talking to? Graded answers, reasons, what is saved, scenes for a place, and the chǎn and khâ versions.
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{for(const phone of [true,false]){const g=await open({phone,dark:!phone,state:seed({words:['maa','bpai','dee']})}),{p}=g,N='who'+(phone?1:0);
 const fits=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1);
 const go=()=>p.evaluate(()=>[...document.querySelectorAll('#sheet .who-o button')].map(b=>b.dataset.g));const saved=async()=>Object.entries((await g.st()).x).filter(([k])=>k.startsWith('who.')).map(([k,v])=>v.g);
 await p.click('[data-act=practice]');await g.act('feat','[data-id=who]');ok('opens with a guide',/A quick guide/.test(await g.text())&&/pêe/.test(await g.text()));ok('fits',await fits());await g.shot(N+'-start');
 await g.act('who-go');const n=+(await p.innerText('#st')).match(/of (\d+)/)[1];ok('seven people',n===7);await g.shot(N+'-ask');
 let slips=0,firsts=0,mids=0,shot=0,wide=true;for(let i=0;i<n;i++){const gr=await go();ok('a fitting line is offered',gr.includes('yes'));const mid=gr.find(x=>/stiff|close|near/.test(x));
  if(i===0||i===1&&gr.includes('no')){if(gr.includes('no')){await g.act('who-pick','[data-g=no]');ok('an odd choice says why and lets you try again',/Would raise an eyebrow/.test(await g.text())&&await p.locator('[data-act=who-next]').count()===0);slips++;await p.click('#sheet [data-g=yes]');}else{await p.click('#sheet [data-g=yes]');firsts++}}
  else if(i===2&&mid){await p.click(`#sheet [data-g=${mid}]`);mids++;ok('a stiff choice is accepted, and the better one shown',/Fine, but/.test(await g.text())&&/fits better/.test(await g.text())&&await p.locator('#sheet .who-yes').count()===1);
   const before=(await saved()).length;await p.locator('#sheet [data-g=yes]').first().click();ok('looking at the others changes nothing',(await saved()).length===before)}
  else{await p.locator('#sheet [data-g=yes]').first().click();firsts++}
  ok('your line is spoken',(await p.evaluate(()=>T.said.length))>0);wide=wide&&await fits();if(shot++<3)await g.shot(N+'-q'+i);await g.act('who-next')}
 ok('all questions fit',wide);const t=await g.text(),s=await saved();ok('finish counts right first time',new RegExp(`${firsts} of 7`).test(t),t.slice(0,120).replace(/\n/g,' '));ok('and the fine ones',!mids||/fine to say/.test(t));
 ok('each person is saved with how it went',s.length===7&&s.filter(x=>x===2).length===firsts&&s.filter(x=>x===1).length===mids&&s.filter(x=>x===0).length===slips,s.join());await g.shot(N+'-end');
 ok('coins',(await g.st()).earn===7+firsts);
 const nextIds=await p.evaluate(()=>{document.querySelector('[data-act=drill-again]').click();return document.querySelector('.who-s').textContent});ok('another round starts',!!nextIds);
 // keyboard
 await p.locator('#sheet .who-o [data-g=yes]').first().focus();await p.keyboard.press('Enter');ok('works from the keyboard',await p.evaluate(()=>document.activeElement.dataset.act==='who-next'));await g.act('close').catch(()=>p.keyboard.press('Escape'));}
 // everything in the data, both ways of speaking
 const g=await open({phone:true,state:seed({set:{me:'f'}})}),{p}=g;const r=await p.evaluate(()=>{const bad=[],lines=[],D=MORE;const ids=new Set();for(const s of D.who){if(ids.has(s.id))bad.push('twice '+s.id);ids.add(s.id);for(const k of ['o','fo'])if(s[k]){if(!s[k].some(o=>o.g==='yes'))bad.push('no yes '+s.id);for(const o of s[k]){if(!/^(yes|no|stiff|close|near)$/.test(o.g)||!o.why)bad.push(s.id);if((o.th.match(/ครับ/g)||[]).length!==(o.rom.match(/khráb/g)||[]).length)bad.push('endings '+o.rom)}}}return {n:D.who.length,bad,places:[...new Set(D.who.map(s=>s.place).filter(Boolean))]}});
 ok('at least 24 scenes, all well formed',r.n>=24&&!r.bad.length,r.n+' '+r.bad.join('; '));ok('scenes in at least three places',r.places.length>=3,r.places.join());
 await p.click('[data-act=practice]');await g.act('feat','[data-id=who]');await g.act('who-go');let male=0;for(let i=0;i<7;i++){const s=await p.evaluate(()=>[...document.querySelectorAll('.who-l')].map(x=>x.textContent).join('|'));if(/khráb|phǒm/.test(s))male++;await p.locator('#sheet .who-o [data-g=yes]').first().click();await g.act('who-next')}ok('no khráb or phǒm for someone who says khâ',male===0,male);
 const ids=await p.evaluate(()=>MORE.who.map(x=>x.id)),line=await p.evaluate(()=>MORE.who.find(x=>x.id==='hia').s),x={};for(const id of ids)x['who.'+id]={g:id==='hia'?0:2,t:5};
 const h=await open({phone:true,state:seed({x,set:{last:'taxi'}})});await h.p.click('[data-act=practice]');await h.act('feat','[data-id=who]');await h.act('who-go');ok('a missed person comes back first',(await h.p.innerText('.who-s'))===line);
 await h.act('close');await h.p.click('[data-act=go][data-id=taxi]');await h.p.click('[data-act=visit-more]');await h.act('feat','[data-id=who]');ok('at the taxi stand it starts with the driver',/taxi driver/.test(await h.text()));
 });
