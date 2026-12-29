// Words that go together: the content holds together, every question is fair, and each of the three sets can be got wrong, got right, finished and saved.
const {run,seed}=require('./lib.js');const {X}=require('./lines.js');
// Spelling: the romanised words, in order, must cover the Thai exactly. Shared with formal.js.
const inv={};{const add=(r,t)=>(inv[r.normalize('NFC').toLowerCase()]??=new Set).add(t.replace(/ /g,''));for(const r of (X.GLOSS+'\n'+X.MORE_GLOSS).split('\n').filter(Boolean)){const c=r.split('|');add(c[0],c[1])}for(const w of X.RW)add(w.rom,w.th)}
const covers=(th,rom)=>{const T=th.replace(/ /g,''),w=rom.normalize('NFC').toLowerCase().match(/\p{L}[\p{L}\p{M}'’-]*/gu),go=(i,s)=>i===w.length?s===T:[...(inv[w[i]]||[])].some(t=>T.startsWith(s+t)&&go(i+1,s+t));return go(0,'')};
module.exports={covers};
if(require.main===module)run(async({open,ok})=>{
 {const M=X.MORE,bad=[],lines=[];let pairs=0;for(const g of M.together){const ids=new Set(g.p.map(p=>p.id));if(ids.size!==g.p.length)bad.push('twice in '+g.id);
   for(const p of g.p){pairs++;if(!g.v[p.v])bad.push(p.id+' verb');if(p.no.length<2||p.no.includes(p.v)||new Set(p.no).size!==p.no.length)bad.push(p.id+' wrong answers');for(const v of p.no)if(!g.v[v])bad.push(p.id+' has no '+v);lines.push(g.first?[p.th+g.v[p.v].th,p.rom+' '+p.v]:[g.v[p.v].th+p.th,p.v+' '+p.rom])}
   for(const u of g.use){const p=g.p.find(p=>p.id===u.p);if(!p||u.rom.split(' ').filter(w=>w===p.v).length!==1)bad.push('line '+u.rom);lines.push([u.th,u.rom])}}
  for(const x of M.chainOdd){if(x.w.filter(w=>w.odd).length!==1||x.w.filter(w=>w.tap).length<3)bad.push(x.id);lines.push([x.th,x.rom])}
  for(const x of M.chainOrder){if(x.no.length!==2||x.no.some(n=>!n.why||n.rom===x.rom||[...n.rom.split(' ')].sort().join()!==[...x.rom.split(' ')].sort().join()))bad.push(x.id);lines.push([x.th,x.rom])}
  for(const x of M.laew){if(!M.laewKinds[x.k]||x.no.some(n=>!n)||!/แล้ว/.test(x.th))bad.push(x.id);lines.push([x.th,x.rom])}
  const ids=[...M.chainOdd,...M.chainOrder].map(x=>x.id);if(new Set(ids).size!==ids.length)bad.push('chain ids');
  for(const [th,rom] of lines)if(!covers(th,rom))bad.push(`spelling ${rom} / ${th}`);
  ok('about 60 pairs, 25 strings, 25 láew lines, all sound',pairs>=60&&ids.length>=25&&M.laew.length>=25&&!bad.length,`${pairs} ${ids.length} ${M.laew.length} ${bad.join('; ')}`)}
 for(const phone of [true,false]){const g=await open({phone,dark:!phone,state:seed({words:['maa','bpai']})}),{p}=g,T=phone?'phone ':'laptop ',N='tg'+(phone?1:0);
 const fits=()=>g.ev(()=>document.documentElement.scrollWidth<=innerWidth+1&&$('#body').scrollWidth<=$('#body').clientWidth+1),kept=async k=>Object.entries((await g.st()).x).filter(([i])=>i.startsWith(k));
 const right=()=>p.locator('#sheet .opts [data-ok="1"]').click(), wrong=()=>p.locator('#sheet .opts [data-ok="0"]').first().click();
 const fair=await g.ev(()=>{const bad=[],was=drill,x0=S.x;drill=d=>{if(d.items.length<6||d.items.length>7)bad.push('length');for(const x of d.items){const c=d.card(x);if(c.opts.length<3||c.opts.filter(o=>o[1]).length!==1||new Set(c.opts.map(o=>o[0])).size!==c.opts.length||/undefined|null/.test(JSON.stringify(c)))bad.push(x.k+' '+x.g.id+' '+x.p.id);
   if(x.k==='thing')for(const o of x.a)if(o.v===x.p.v||!o.no.includes(x.p.v)||o.only.includes(x.p.v))bad.push('unfair '+x.p.v+' '+o.id)}};
  for(let n=0;n<300;n++){S.x={};for(const s of MORE.together)if(Math.random()<.5)S.x['together.'+s.id]={n:Math.random()*4|0,miss:Math.random()<.2?1:0,p:s.p[0].id,t:n};tgRound()}drill=was;S.x=x0;return [...new Set(bad)]});ok(T+'300 rounds are fair',!fair.length,fair.join('; '));
 await p.click('[data-act=practice]');await g.act('feat','[data-id=together]');ok(T+'opens',/three different verbs/.test(await g.text())&&await fits());await g.shot(N+'-start');
 await g.act('together-go');const n=+(await p.innerText('#st')).match(/of (\d+)/)[1];ok(T+'six on a first round',n===6,n);const first=await g.ev(()=>[dr.items[0].g.id,dr.items[0].p.id]);let wide=true;
 for(let i=0;i<n;i++){await p.waitForTimeout(320);if(phone||i<3)await g.shot(`${N}-q${i}`);if(i<3){await wrong();ok(T+'a wrong tap explains '+i,/ (is|means|goes) .+\./.test(await p.innerText('#after'))&&await p.locator('[data-act=drill-next]').count()===0,await p.innerText('#after'))}await right();ok(T+'said aloud',await g.ev(()=>T.said.at(-1)===dr.items[dr.i].l.th));wide=wide&&await fits();if(phone||i<3)await g.shot(`${N}-a${i}`);await p.keyboard.press('Enter')}
 ok(T+'fits',wide);ok(T+'3 of 6, with what was learnt',/3 of 6/.test(await g.text())&&await p.locator('.tgdone .tgshare').count()===2);await g.shot(N+'-end');
 const k=Object.fromEntries(await kept('together.'));ok(T+'saved, with the miss',k['together.'+first[0]]?.miss===1&&k['together.'+first[0]].n===1&&Object.keys(k).length===2,JSON.stringify(k));
 await g.ev(([a,b])=>{S.x['together.'+a].p=b},first);await g.act('drill-again');ok(T+'the missed pair comes back first',await g.ev(([a,b])=>dr.items[0].g.id===a&&dr.items[0].p.id===b&&dr.items[0].k==='verb',first));await right();ok(T+'and is let go once it’s right',(await g.st()).x['together.'+first[0]].miss===0);
 await g.ev(()=>tgStart());ok(T+'lists what you’ve done',await p.locator('.tgmet').count()===2&&await fits());await g.shot(N+'-list');
 for(const [act,key,name] of [['together-chain','together.chain.','strings'],['together-laew','together.laew.','láew']]){await g.ev(()=>tgStart());await g.act(act);ok(T+name+' seven',/of 7/.test(await p.innerText('#st')));wide=true;const id=await g.ev(()=>dr.items[0].id);
  for(let i=0;i<7;i++){await p.waitForTimeout(320);if(i<3)await g.shot(`${N}-${act}${i}`);if(!i){await wrong();ok(T+name+' explains',(await p.innerText('#after')).length>20)}await right();wide=wide&&await fits();if(i<3)await g.shot(`${N}-${act}${i}a`);await g.act('drill-next')}
  const s=Object.fromEntries(await kept(key));ok(T+name+' saved and fits',wide&&Object.keys(s).length===7&&s[key+id].g===0);
  await g.ev(([key,list])=>{for(const x of list==='strings'?tgChains():MORE.laew)S.x[key+x.id]??={g:2,t:1}},[key,name]);await g.act('drill-again');ok(T+name+': the missed one comes back first',await g.ev(()=>dr.items[0].id)===id)}
 // every card in both sets has one right answer and no repeats
 const all=await g.ev(()=>{const bad=[],was=drill;drill=d=>{for(const x of [...(d.title[0]==='S'?tgChains():MORE.laew)]){const c=d.card(x);if(c.opts.length<3||c.opts.filter(o=>o[1]).length!==1||new Set(c.opts.map(o=>o[0])).size!==c.opts.length)bad.push(x.id)}};tgChainGo();tgLaewGo();drill=was;return bad});ok(T+'every card has one right answer',!all.length,all.join())}
 const f=await open({phone:true,state:seed({set:{me:'f'}})});ok('chǎn and khâ for the player’s lines, not for other people’s',await f.ev(()=>{const c=[];const was=drill;drill=d=>{c.push(d)};tgChainGo();tgLaewGo();drill=was;const own=[...tgChains(),...MORE.laew.filter(x=>!x.by),...MORE.together.flatMap(g=>g.use)].map(asHer);const cards=tgChains().map(x=>JSON.stringify(c[0].card(x)));
  return own.every(l=>!/phǒm|khráb/.test(l.rom)&&!/ผม|ครับ/.test(l.th))&&cards.every(x=>!/phǒm|khráb/.test(x))&&/khráb/.test(JSON.stringify(c[1].card(MORE.laew.find(x=>x.id==='here'))))}));
});
