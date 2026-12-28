// Counting things: the content holds together, and a round can be opened, got wrong, got right, finished and saved.
const {run,seed}=require('./lib.js');
// The game keeps its workings to itself, so the page is loaded again with a way in: inside(fn,arg) runs fn among the game's own functions.
const way=async g=>{await g.p.route('**/app.js*',async r=>{const a=await r.fetch(),t=await a.text();await r.fulfill({response:a,body:t.slice(0,t.lastIndexOf('}'))+';self.inside=s=>eval(s)}'})});await g.p.reload();await g.p.waitForFunction(()=>self.inside&&self.MORE?.count&&self.MORE.families);await g.p.waitForTimeout(400);g.inside=(fn,arg)=>g.p.evaluate(([f,a])=>inside('('+f+')')(a),[String(fn),arg]);return g};
run(async({open,ok})=>{for(const phone of [true,false]){const g=await way(await open({phone,state:seed({words:['maa','bplaa']})})),{p}=g,T=phone?'phone ':'laptop ';
 const fits=()=>g.inside(()=>document.documentElement.scrollWidth<=innerWidth+1&&$('#body').scrollWidth<=$('#body').clientWidth+1);
 if(phone){const bad=await g.inside(()=>{const bad=[],ids=new Set(MORE.count.map(s=>s.id));for(const s of MORE.count){if(s.items.length<5)bad.push(s.id+' short');for(const n of s.near)if(!ids.has(n))bad.push(s.id+' near '+n);for(const i of s.items){if(!i.th&&!BY[i.id])bad.push('no word '+i.id);const q=cntThing(i).pic;if(q&&!(q[0]==='@'?HEADS[q.slice(1)]:PIC[q]))bad.push('no picture '+q);}
   for(const l of s.use)if(!l.rom.split(' ').includes(s.rom)||!l.th.includes(s.th))bad.push('no counting word in '+l.rom);if(cntFar(s).length<3)bad.push(s.id+' has too few wrong answers')}return bad});ok('content is sound',!bad.length,bad.join('; '))}
 // whatever is drawn, no wrong answer may be a right one, and every question has one to offer
 if(phone)console.log("counted differently from the word lists:",(await g.inside(()=>MORE.count.flatMap(s=>s.items.filter(i=>!i.th&&BY[i.id].cl&&!BY[i.id].cl.endsWith(s.th)).map(i=>`${i.id} ${BY[i.id].cl}, here ${s.rom}`)))).join("; "));
 ok(T+'200 rounds are fair',await g.inside(()=>{let bad=0;const was=drill,x0=S.x;for(let n=0;n<200;n++){S.x={};for(const s of MORE.count)if(Math.random()<.5)S.x['count.'+s.id]={n:Math.random()*4|0,miss:Math.random()<.2?1:0,t:n};drill=d=>{if(d.items.length<6||d.items.length>7)bad++;for(const x of d.items){const c=d.card(x);if(c.opts.length!==4||/undefined|null/.test(JSON.stringify(c))||new Set(c.opts.map(o=>o[0])).size<4)bad++;if(x.k==='same')for(const a of x.a)if(cntHas(x.s,a.i))bad++}};cntRound()}drill=was;S.x=x0;return bad===0}));
 await p.click('[data-act=practice]');await g.act('feat','[data-id=count]');await g.shot('ct-start'+(phone?1:0));ok(T+'opens',/counting word/i.test(await g.text()));
 await g.act('count-go');const n=+(await p.innerText('#st')).match(/of (\d+)/)[1];ok(T+'six on a first round',n===6,n);await p.waitForTimeout(300);
 const first=await g.inside(()=>dr.items[0].s.id);
 for(let i=0;i<n;i++){await g.shot(`ct-q${i}${phone?1:0}`);ok(T+'fits '+i,await fits());
  if(i===0){await p.locator('#sheet .opts [data-ok="0"]').first().click();ok(T+'a wrong tap explains',(await p.innerText('#after')).length>15,await p.innerText('#after'));ok(T+'and is not the end',await p.locator('[data-act=drill-next]').count()===0)}
  if(i===2)for(const b of await p.locator('#sheet .opts [data-ok="0"]').all())await b.click();
  await p.locator('#sheet .opts [data-ok="1"]').first().click();if(i===2)ok(T+'says what they share',/have in common/.test(await g.text()));ok(T+'spoken',(await g.inside(()=>T.said.at(-1)===dr.items[dr.i].l.th)));await g.shot(`ct-a${i}${phone?1:0}`);await p.keyboard.press('Enter')}
 ok(T+'finished',/finished/.test(await p.innerText('#st')));ok(T+'four right first time',/4 of 6/.test(await g.text()));await g.shot('ct-end'+(phone?1:0));
 const x=(await g.st()).x;ok(T+'saved',x['count.'+first]?.n===1&&x['count.'+first].miss===1&&Object.keys(x).filter(k=>k.startsWith('count.')).length===2,JSON.stringify(x));
 await g.act('drill-again');ok(T+'the missed word comes back, with a look back',await g.inside(id=>dr.items[0].s.id===id&&dr.items.length===7,first));
 // อัน is accepted for things and explained, but not for animals
 const an=id=>g.inside(id=>{const s=cntSet('dtua'),i=cntThing(s.items.find(i=>i.id===id));const x={k:'next',s,i,n:2,show:s.items.slice(0,3).map(cntThing),l:cntOf(s,i,2),a:[cntSet('an'),cntSet('lem')]};drill({title:'t',items:[x],card:cntCard,after:cntAfter,miss:cntMiss,score:cntScore});$('[data-cl=an]').closest('button').click();return $('#after').innerText},id);
 ok(T+'an is fine for a chair',/fine when you’re speaking/.test(await an('gaoii')));ok(T+'an is not for a buffalo',/never used for people/.test(await an('kwaai')));
 await g.inside(()=>cntStart());ok(T+'lists what you’ve used',/you’ve used/.test(await g.text())&&await fits());await g.shot('ct-list'+(phone?1:0))}
 const f=await way(await open({phone:true,dark:true,state:seed({set:{me:'f'}})}));ok('chǎn and khâ',await f.inside(()=>cntLine(cntSet('kan').use[1]).rom.endsWith('khá')&&cntLine(cntSet('bai').use[1]).rom.endsWith('khâ')));await f.inside(()=>cntRound());await f.p.waitForTimeout(400);await f.shot('ct-dark')});
