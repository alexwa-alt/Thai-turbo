// The last symbols and Reading practice: what counts as learnt, tones worked out from the spelling, every exercise on a phone and a laptop,
// spaces that shrink in the stories, a passage read five times, and signs never met before.
const {run,seed}=require('./lib.js');
const SEE='๋๊ฬฆฮฎฤฑฒฏฌ';
run(async({open,ok})=>{
 /* symbols */
 {const g=await open({state:seed({symbols:44})});
  ok('someone who finished the first 44 carries on from there',await g.ev(()=>nextLetter()===44&&LETTERS.slice(0,44).every(l=>learnt(l.c))&&LETTERS[44].c==='ศ'));
  const r=await g.ev(SEE=>{const o={};const first=LETTERS.map(l=>l.c).join('').slice(0,44);o.order=first==='มานกีดปลตไ่รยอ้งบวเขแูสหัท็คะจใิืพชำุผโึถ์ณธ';
   o.none=[...SEE].every(c=>!rungs(LETTERS.find(l=>l.c===c)).includes('lwrite'))&&!live('ฬ.lwrite')&&live('ศ.lwrite')&&live('ฬ.lspot');
   // climb every rung over several days: writing never opens, and it still counts as learnt
   const c='ฬ';S.gr[c]={ok:3,met:1,first:'2026-01-01',t:1};const before=learnt(c);for(let i=0;i<12;i++)for(const s of SYM)if(s!=='lwrite')climb(c,s,true);o.see=!before&&learnt(c)&&!S.cards[c+'.lwrite']&&!!S.cards[c+'.lspot'];
   S.gr['ศ']={ok:3,met:1,first:'2026-01-01',t:1};for(let i=0;i<12;i++)for(const s of SYM)if(s!=='lwrite')climb('ศ',s,true);o.full=!!S.cards['ศ.lwrite'];
   for(const l of LETTERS)S.gr[l.c]={ok:3,met:1,kept:1,t:1};o.done=nextLetter()<0;o.words=RW.filter(w=>![...w.th].every(knows)).map(w=>w.th);
   // ๆ: Thai only next to a word in Thai
   const w=BY.r_chaachaa,f=()=>tokens(w).map(x=>x.t).join('');o.rep=f();delete S.gr['ช'];o.half=f();S.gr['ช']={ok:3};delete S.gr['ๆ'];o.not=f();o.unread=!readable(w);S.gr['ๆ']={ok:3};o.read=readable(w)&&inScript('gào-gào','ของเก่าๆ')==='เก่าๆ'&&inThai('เก่าๆ');return o},SEE);
  ok('first 44 in the same order',r.order);ok('the rare eleven have no writing rung',r.none);ok('and count as learnt without it',r.see);ok('the ten before them do have one',r.full);ok('all lessons can be finished',r.done);ok('every word in the game can now be read',!r.words.length,r.words.join(' '));
  ok('ๆ in a word',r.rep==='ช้าๆ'&&!/ๆ/.test(r.half)&&/-cháa$/.test(r.not)&&r.unread&&r.read,JSON.stringify([r.rep,r.half,r.not]))}
 /* tones from the spelling */
 {const g=await open({state:seed({symbols:65})}),r=await g.ev(()=>{const one=RW.filter(w=>w.syl.length===1&&!w.syl[0].hidden),bad=[],odd=[];let read=0;for(const w of one){const p=spelt(w.th);if(!p)continue;read++;if(toneOf(p)!==accent(w.rom)&&!['เขา káo','ไหม mái'].includes(w.th+' '+w.rom))bad.push(w.th+' '+w.rom)}
   for(const x of toneWords())for(const t of x.p.live?['m','l','f','h','r']:['l','f','h']){const th=respell(x.p,t),q=th&&spelt(th);if(!q||toneOf(q)!==t||q.live!==x.p.live||q.end!==x.p.end||q.lead!==x.p.lead)odd.push([x.w.th,t,th].join(' '))}
   const say=t=>toneOf(spelt(t)),want={กา:'m',ก่า:'l',ก้า:'f',ก๊า:'h',ก๋า:'r',กัด:'l',ปาก:'l',จะ:'l',ขา:'r',ข่า:'l',ข้า:'f',ขาด:'l',ผัก:'l',หมา:'r',หมวก:'l',คา:'m',ค่า:'f',ค้า:'h',มาก:'f',รัก:'h',นะ:'h',ค่ะ:'f',ไกล:'m',ใกล้:'f',ใหญ่:'l',เรียก:'f',เลิก:'f',เปิด:'l',กลับ:'l',สร้าง:'f',ทราบ:'f',ควร:'m',สวน:'r',เกาะ:'l',เพราะ:'h',น้ำ:'h',ถ้ำ:'f'};
   return {n:one.length,read,bad,odd,rules:Object.keys(want).filter(k=>say(k)!==want[k]),pools:[1,2,3,4].map(n=>tonePool(n).length),none:['สัตว์','พรรค','อย่า','เบอร์'].filter(t=>spelt(t)),
    sample:[respell(spelt('เก่ง'),'m'),respell({...spelt('เก่ง'),quick:1},'m'),respell(spelt('ไกล'),'l'),respell(spelt('หมา'),'h'),respell(spelt('ข้าว'),'r')].join(' ')}});
  ok('the spelling gives the tone in the word list, every time',r.read>r.n*.95&&!r.bad.length,[r.read,r.n,...r.bad].join(' '));ok('known rules',!r.rules.length&&!r.none.length,r.rules.join(' ')+r.none);ok('each spoken version is spelt to have its tone',!r.odd.length,r.odd.slice(0,8).join(', '));ok('versions as a Thai would write them',r.sample==='เกง เก็ง ไกล่ ม้า ขาว',r.sample);ok('enough words for each step',r.pools.every(n=>n>=6),r.pools.join(' '))}
 /* content of the new signs */
 {const g=await open({}),r=await g.ev(()=>{const L=new Set(LETTERS.map(l=>l.c)),N=MORE.script.new,bad=[],old=new Set([...MORE.signs.map(s=>s.th),...RW.map(w=>w.th),...MORE.chapters.flatMap(c=>c.lines.flatMap(l=>l[1].map(x=>x[0])))]);
   for(const s of N){if(old.has(s.th))bad.push('met elsewhere '+s.th);if([...s.th].some(c=>!L.has(c)))bad.push('symbol '+s.th);if(!PLACES.some(p=>p.id===s.at)&&s.at!=='town'||!'gbrwnmkp'.includes(s.look)||!s.rom||!s.en)bad.push('row '+s.th);if(s.no.length!==2||s.no.includes(s.rom)||s.no[0]===s.no[1])bad.push('wrong answers '+s.th);for(const k of s.rom.match(/\p{L}[\p{L}\p{M}'’-]*/gu))if(!meaning(wkey(k),s.th))bad.push('no meaning '+k)}
   if(new Set(N.map(s=>s.th)).size<N.length)bad.push('repeated');for(const p of MORE.script.look)if([...p].length!==2||[...p].some(c=>!L.has(c)))bad.push('pair '+p);
   const at=n=>N.filter(s=>[...s.th].every(c=>LETTERS.slice(0,n).some(l=>l.c===c))).length;return {n:N.length,bad,at:[16,24,34,44,54,65].map(at)}});
  ok('new signs',r.n>=50&&!r.bad.length&&r.at[0]>=2&&r.at.at(-1)===r.n,JSON.stringify(r))}
 const fits=p=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1);
 for(const phone of [true,false]){const T=phone?'phone ':'laptop ',words=['gai','kai','kaaw','muu','pag','maag','mai','tuug','sue','naam','gluay','bpui'];
  /* hardly any symbols: nothing is offered that can't be done */
  {const g=await open({phone,state:seed({symbols:3})});await g.p.click('[data-act=practice]');ok(T+'one new row under Reading',await g.p.locator('[data-act=feat][data-id=rp]').count()===1);await g.p.click('[data-act=feat][data-id=rp]');ok(T+'locked pieces say so',await g.p.locator('#sheet .rows button:disabled').count()>=4&&/Opens as you learn/.test(await g.text()))}
  let g=await open({phone,dark:!phone,state:seed({symbols:65,words})}),{p}=g;const go=async()=>{await p.click('[data-act=practice]');await p.click('[data-act=feat][data-id=rp]')};await go();
  ok(T+'five pieces, all open',await p.locator('#sheet .rows button:not(:disabled)').count()===5&&await fits(p));
  /* vowels first */
  await g.act('rp-front');{const n=+(await p.innerText('#st')).match(/of (\d+)/)[1];let bad=[],first=0,mute=0;for(let i=0;i<n;i++){const a=await p.innerText('#sheet .ask');
    if(/first/.test(a)){first++;const x=await g.ev(()=>{const w=dr.items[dr.i].w,t=document.querySelector('#sheet [data-ok="1"]').textContent;return {th:w.th,rom:w.rom,t}});if(x.t!==x.rom.normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/^(bp|dt|ng|kh|ch|[^aeiou]|[aeiou]+)/)[0])bad.push(x.th);if(/^[เแโใไ]อ/.test(x.th))mute++;
     if(i===0){await p.locator('#sheet [data-ok="0"]').first().click();if(!/Not|front|order/.test(await p.innerText('#after')))bad.push('no hint')}}
    await p.click('#sheet [data-ok="1"]');if(!await fits(p))bad.push('wide '+i);await p.click('[data-act=drill-next]')}ok(T+'which sound comes first',first>=6&&!bad.length&&/finished/.test(await p.innerText('#st')),bad.join(' '))}
  await g.act('rp');
  /* look-alikes */
  await g.act('rp-look');{const faces=new Set(),bad=[];for(let i=0;i<8;i++){const x=await p.evaluate(()=>({f:[...document.querySelectorAll('#sheet .rp-ch')].map(b=>b.className),n:document.querySelectorAll('#sheet .opts button').length}));if(new Set(x.f).size!==1||x.n!==2)bad.push('lettering '+i);faces.add(x.f[0]);if(i===1)await p.click('#sheet [data-ok="0"]');await p.click('#sheet [data-ok="1"]');if(await p.locator('#after .rp-pair .rp-ch').count()!==6||!await fits(p))bad.push('after '+i);await p.click('[data-act=drill-next]')}
   const s=await g.st();ok(T+'look-alikes in three letterings',faces.size===3&&!bad.length,bad.join(' '));ok(T+'pairs remembered',Object.keys(s.x['rp.look'].by).length>=6&&Object.values(s.x['rp.look'].by).some(o=>o.w===1))}
  await g.act('rp');
  /* tones, spoken */
  for(const n of [1,2,3,4]){await g.act('rp-tones');await p.click(`#sheet [data-act=rp-tone][data-n="${n}"]`);const t=await g.text(),bad=/classifier|consonant class|dead|live syllable/i.test(t)?['jargon']:[];if(!await fits(p))bad.push('intro wide');await g.act('rp-tone-go');const seen=new Set(),kinds=new Set();
   for(let i=0;i<8;i++){const x=await g.ev(()=>{const x=dr.items[dr.i];return {th:x.w.th,step:toneStep(x),t:x.t,l:x.l,right:[...document.querySelectorAll('#sheet .opts button')].findIndex(b=>b.dataset.ok==='1'),mine:rpMine(x.w)}});kinds.add(x.t);seen.add(x.th);if(!x.mine||x.step>n||new Set(x.l.map(o=>o.t)).size!==3||x.l[x.right].t!==x.t)bad.push('card '+x.th);
     if(/[\u0300-\u036fàáâǎèéêěìíîǐòóôǒùúûǔ]/.test(await p.innerText('#sheet .opts')))bad.push('gave it away '+x.th);
     await p.locator('#sheet .rp-three button').nth(x.right).click();if(!await p.evaluate(th=>T.said.at(-1)===th,x.th))bad.push('did not play '+x.th);
     if(i===0){await p.locator('#sheet [data-ok="0"]').first().click();if(!/Not that one/.test(await p.innerText('#after')))bad.push('no hint')}
     await p.click('#sheet [data-ok="1"]');if(!(await p.innerText('.rp-why')).includes({m:'level',l:'low',f:'falling',h:'high',r:'rising'}[x.t]))bad.push('reason '+x.th);if(!await fits(p))bad.push('wide');await p.click('[data-act=drill-next]')}
   ok(T+'tone step '+n,seen.size===8&&kinds.size>1&&!bad.length,[...kinds].join('')+' '+bad.join(', '));ok(T+'kept',(await g.st()).x['rp.tone'].by[n].b===7/8)}
  await g.act('rp-tones');await g.act('rp');
  /* one passage, five times */
  await g.act('rp-same');ok(T+'no target before the first reading',!/faster|goal|target|beat|record/i.test(await g.text()));let id;for(let i=1;i<=5;i++){await p.click('#sheet [data-act=rp-same-go]');id??=await g.ev(()=>same.p.id);if(i===1){ok(T+'passage in Thai, no clock on screen',await p.locator('.rp-pass .rw [lang=th]').count()>20&&!/second|\d:\d/.test(await p.innerText('#body'))&&await fits(p));await p.locator('.rp-pass .rw').nth(2).click();ok(T+'a word can be looked up',(await p.innerText('.rp-gl')).length>3);
     await g.act('rp-same-done');ok(T+'too quick to have been read',await p.locator('.rp-pass').count()===1)}
    await g.ev(n=>{same.t-=n*1000},60-i*5);await g.act('rp-same-done')}
  {const t=await g.text(),l=(await g.st()).x['rp.same.'+id].l;ok(T+'five times kept and shown',l.length===5&&l[0].s>=55&&/Reading 5/.test(t)&&/That’s all five/.test(t)&&!/faster|slower|goal|target|beat|best/i.test(t)&&await p.locator('#sheet [data-act=rp-same-go]').count()===0,l.map(x=>x.s).join(' '));await g.act('rp-same-en');ok(T+'English afterwards',(await p.innerText('#rpen')).length>60);await p.locator('#sheet .go').click();ok(T+'then a different passage',await p.locator('#sheet [data-act=rp-same-go]').getAttribute('data-id')!==id);
   await p.click('#sheet [data-act=rp-same-go]');await g.ev(()=>{same.t-=60000;same.away=1});await g.act('rp-same-done');ok(T+'time away is not kept',/You were away/.test(await g.text()))}
  await g.act('rp');
  /* signs never met */
  {const total=await g.ev(()=>newSigns().length),seen=[];await g.act('rp-new');for(let i=0;i<5;i++){const th=await p.innerText('.signboard');seen.push(th);
    const x=await g.ev(th=>({sym:[...th].every(knows),old:RW.some(w=>w.th===th)||!!keep('signs.'+th).n}),th);if(!x.sym||x.old||!await fits(p))ok(T+'honest sign',false,th);if(i===0)ok(T+'no help or sound before an answer',await p.locator('.signbits').count()===0&&await p.evaluate(th=>!T.said.includes(th),th));
    if(i===2){await p.locator('#sheet [data-ok="0"]').first().click();ok(T+'symbols offered after a miss',await p.locator('.signbits button').count()>1&&await fits(p))}await p.click('#sheet [data-ok="1"]');await p.click('[data-act=drill-next]')}
   ok(T+'result says how many were read',/4 of 5 new signs/.test(await g.text()),await g.text());ok(T+'gone for good',await g.ev(s=>s.every(th=>!newSigns().some(x=>x.th===th)),seen)&&await g.ev(()=>newSigns().length)===total-5);
   await g.act('drill-again');const next=await p.innerText('.signboard');ok(T+'next round has others',!seen.includes(next));await g.act('close');await go();ok(T+'one you walked away from counts as seen',await g.ev(th=>!newSigns().some(x=>x.th===th),next));
   // every new sign fits its board
   const wide=[];await g.ev(()=>{self.A=MORE.script.new});for(let i=0;i<12;i++){const r=await g.ev(i=>{const L=[...MORE.script.new].sort((a,b)=>b.th.length-a.th.length)[i];sheet('x','x',signBoard(L)+`<div class="opts">${[L.rom,...L.no].map(x=>`<button><b>${x}</b></button>`).join('')}</div>`);const b=document.querySelector('.signboard'),v=b.parentNode;return [L.th,b.scrollWidth<=b.clientWidth+1&&b.offsetWidth<=v.clientWidth*.95]},i);if(!r[1]||!await fits(p))wide.push(r[0])}ok(T+'boards fit',!wide.length,wide.join(' '));
   const over=[];await g.ev(()=>{const L=RW.filter(readable).sort((a,b)=>b.th.length-a.th.length).slice(0,60);self.W=L.map(w=>w.id)});for(let i=0;i<60;i++){const t=await g.ev(i=>{const w=BY[W[i]];sheet('x','x',`<div class="card">${rpBig(w.th)}</div>`);const e=document.querySelector('.glyph'),r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect().width<=e.parentNode.clientWidth-8?'':w.th},i);if(t)over.push(t)}ok(T+'long words fit their card',!over.length,over.join(' '));
   // seen elsewhere: a sign from Read the sign is new only until it has been shown there
   ok(T+'a sign practised elsewhere is not new',await g.ev(()=>{const s=MORE.signs.find(s=>newSigns().includes(s));setKeep('signs.'+s.th,{n:1,ok:1});return !newSigns().includes(s)}));await g.act('close')}
  /* spaces in the stories */
  {const id=await g.ev(()=>MORE.chapters[0].id),read=()=>g.ev(()=>[...document.querySelectorAll('#sheet .rg')].map(x=>x.getBoundingClientRect().width).filter(w=>w>=0)),avg=l=>l.reduce((a,b)=>a+b,0)/l.length,w=[];
   for(let i=0;i<6;i++){await g.ev(id=>readOpen(id,0),id);if(i===0)ok(T+'first reading: no note',await p.locator('.rgnote').count()===0);w.push(avg(await read()));if(!await fits(p))ok(T+'reader fits',false,i);await g.act('read-quiz')}
   ok(T+'spaces shrink with each reading, then vanish',w.slice(1,5).every((x,i)=>x<w[i]-.2)&&w[4]===0&&w[5]===0&&w[0]>3,w.map(x=>x.toFixed(1)).join(' '));await g.ev(id=>readOpen(id,0),id);await g.act('read-gaps');ok(T+'a button brings them back',avg(await read())>3&&(await g.st()).set.readgap===1&&/Shrink the spaces/.test(await g.text()));await g.act('read-gaps');ok(T+'and away again',avg(await read())===0);
   await g.act('read-script');ok(T+'romanised words keep their spaces',avg(await read())>3);await g.act('read-script');await p.locator('.rw').nth(3).click();ok(T+'words can still be tapped',await p.locator('.rlines .gl:not([hidden])').count()===1);
   const n=await g.ev(id=>S.x['rp.times.'+id].n,id);await g.ev(id=>readOpen(id,0),id);await p.evaluate(()=>{const b=document.querySelector('#body');b.scrollTop=b.scrollHeight});await p.waitForTimeout(250);const quick=await g.ev(id=>S.x['rp.times.'+id].n,id);await g.ev(()=>{rc.t-=9e5});await p.evaluate(()=>{const b=document.querySelector('#body');b.scrollTop-=40});await p.waitForTimeout(250);ok(T+'skimming to the end is not a reading, reading to the end is',quick===n&&await g.ev(id=>S.x['rp.times.'+id].n,id)===n+1)}
  /* no sound: the answers are written */
  g=await open({phone,state:seed({symbols:65,words,set:{voice:'device'}})});p=g.p;await p.click('[data-act=practice]');await p.click('[data-act=feat][data-id=rp]');await g.act('rp-tones');await p.click('#sheet [data-act=rp-tone][data-n="2"]');await g.act('rp-tone-go');ok(T+'silent: three written tones',await p.locator('#sheet .rp-three').count()===0&&new Set(await p.locator('#sheet .opts b').allInnerTexts()).size===3);await g.drill();ok(T+'silent round finishes',/finished/.test(await p.innerText('#st')))}
 /* two devices */
 {const g=await open({}),r=await g.ev(()=>{const a=blank(),b=blank();a.x['rp.new']={l:[{k:'ก',d:'2026-01-01',ok:1}],t:1};b.x['rp.new']={l:[{k:'ข',d:'2026-01-02',ok:0}],t:2};a.x['rp.look']={by:{ดต:{n:3,w:1}},t:3};b.x['rp.look']={by:{บป:{n:1,w:0}},t:1};const m=merge(a,b).x;return m['rp.new'].l.length===2&&!!m['rp.look'].by.ดต&&!!m['rp.look'].by.บป});ok('two devices are combined',r)}
});
