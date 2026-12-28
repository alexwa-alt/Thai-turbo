// Read the sign: the content, choosing signs, right and wrong answers, what is saved, no symbols at all, and the button in a place.
const {run,seed}=require('./lib.js');const shots=process.argv[2]==='shots';
// Stand-ins for symbols the game may not teach yet, all known
const LATER='ัท็คะจใิืพชำุผโึถ์ณธ', EXTRA=later=>{for(const c of later)if(!LETTERS.some(l=>l.c===c))LETTERS.push({c,s:'?',name:'x x',say:c,of:'',tip:'',mark:/[\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/.test(c)})};
run(async({open,ok})=>{for(const phone of [true,false]){const t=phone?'phone ':'laptop ';
 let g=await open({phone,state:seed({symbols:24,words:['maa','bpai','dee','gai','kai']})}),{p}=g;
 if(phone){const c=await p.evaluate(()=>{const S=MORE.signs,ord='มานกีดปลตไ่รยอ้งบวเขแูสหัท็คะจใิืพชำุผโึถ์ณธ',looks='gbrwnmkp',bad=[],at=new Set(PLACES.map(p=>p.id)),first={};
   for(const s of S){if([...s.th].some(c=>!ord.includes(c)))bad.push('symbol '+s.th);if(!at.has(s.at)||!looks.includes(s.look)||!s.rom||!s.en)bad.push('row '+s.th);if(s.no.length<2||s.no.includes(s.rom)||new Set(s.no).size<s.no.length)bad.push('wrong answers '+s.th);
    for(const n of s.no)if(S.some(x=>x.rom===n&&x.en===s.en))bad.push('same meaning '+s.th+' '+n);const i=Math.max(...[...s.th].map(c=>ord.indexOf(c)))+1;first[i]=(first[i]||0)+1}
   if(new Set(S.map(s=>s.th)).size<S.length)bad.push('repeated');return {n:S.length,bad,first,gaps:Array.from({length:32},(_,i)=>i+13).filter(i=>!first[i])}});
  ok('content',c.n>=60&&!c.bad.length&&!c.gaps.length,JSON.stringify(c))}
 await p.click('[data-act=practice]');const row=()=>p.innerText('[data-act=feat][data-id=signs]');const want=await p.evaluate(()=>MORE.signs.filter(s=>[...s.th].every(c=>LETTERS.slice(0,24).some(l=>l.c===c))).length);
 ok(t+'says how many',(await row()).includes(`You can read ${want} signs now`),await row());
 await p.click('[data-act=feat][data-id=signs]');ok(t+'opens with six',/1 of 6/.test(await p.innerText('#st')));ok(t+'does not read it out first',await p.evaluate(()=>!T.said.length));
 ok(t+'only known symbols',await p.evaluate(()=>[...document.querySelector('.signboard').textContent].every(c=>LETTERS.slice(0,24).some(l=>l.c===c))));
 await p.locator('[data-act=sign-sym]').first().click();ok(t+'a symbol can be heard and seen',(await p.locator('.signbits small').first().innerText()).length>0&&await p.evaluate(()=>T.said.length===1));
 const th=await p.innerText('.signboard');await p.locator('#sheet .opts [data-ok="0"]').first().click();ok(t+'wrong: a hint, no meaning yet',/Not that one/.test(await p.innerText('#after'))&&!await p.locator('#after .taps').count());
 await p.locator('#sheet .opts [data-ok="1"]').focus();await p.keyboard.press('Enter');await p.waitForSelector('#after .taps');ok(t+'right: meaning, speaker and mark',await p.locator('#after .spk').count()===1&&await p.locator('#after .unchk').count()===1&&await p.evaluate(th=>T.said.at(-1)===th,th));
 ok(t+'wrong first time is kept as not right',await g.st().then(s=>s.x['signs.'+th].n===1&&s.x['signs.'+th].ok===0));
 ok(t+'fits',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1));
 await p.click('[data-act=drill-next]');const seen=[th];for(let i=1;i<6;i++){seen.push(await p.innerText('.signboard'));await p.click('#sheet .opts [data-ok="1"]');await p.click('[data-act=drill-next]')}
 ok(t+'finishes',/5 of 6/.test(await g.text())&&/coins/.test(await g.text()));const x=(await g.st()).x;ok(t+'six remembered',Object.keys(x).filter(k=>k.startsWith('signs.')).length===6&&x['signs.'+seen[1]].ok===1);
 await g.act('drill-again');const next=await p.innerText('.signboard');ok(t+'another round brings unseen signs',!seen.includes(next),next);await g.act('close');
 // in a place
 await p.click('#home [data-act=area][data-id=town]');await p.locator('[data-id=cafe]').first().click();await p.click('[data-act=visit-more]');ok(t+'offered in a place',/signs here you can read/.test(await p.innerText('[data-act=feat][data-id=signs]')));await p.click('[data-act=feat][data-id=signs]');
 ok(t+'only signs from there',await p.evaluate(()=>{const th=document.querySelector('.signboard').textContent;return MORE.signs.find(s=>s.th===th).at==='cafe'}));await g.act('close');
 // every symbol known: the widest signs in each lettering still fit their picture
 g=await open({phone,dark:!phone,state:seed({symbols:24,gr:Object.fromEntries([...LATER].map(c=>[c,{ok:5,met:1,kept:1,t:1}]))})});p=g.p;await p.evaluate(EXTRA,LATER);for(let k=0;k<4;k++){await p.evaluate(k=>{self.ALL??=MORE.signs;const by={};for(const s of [...ALL].sort((a,b)=>b.th.length-a.th.length))(by[s.look]??=[]).push(s);const l=Object.values(by).flatMap(x=>x.slice(0,3));MORE.signs=l.slice(k*6,k*6+6)},k);
  await p.click('[data-act=practice]');await p.click('[data-act=feat][data-id=signs]');const n=+(await p.innerText('#st')).match(/of (\d+)/)[1];
  for(let i=0;i<n;i++){const r=await p.evaluate(()=>{const b=document.querySelector('.signboard'),v=b.parentNode;return [b.textContent,b.scrollWidth<=b.clientWidth+1&&b.offsetWidth<=v.clientWidth*.95&&b.offsetHeight<v.clientHeight&&document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1]});if(!r[1])ok(t+'board fits',false,r[0]);if(shots)await g.shot(`sg-${phone?'p':'l'}-${k}${i}`);await p.click('#sheet .opts [data-ok="1"]');if(shots&&!i)await g.shot(`sg-${phone?'p':'l'}-${k}after`);await p.click('[data-act=drill-next]')}
  if(k===3)ok(t+'widest boards seen',n>=5,n);await g.act('close')}
 // hardly any symbols
 g=await open({phone,state:seed({})});p=g.p;await p.click('[data-act=practice]');ok(t+'none yet, said honestly',/No whole signs yet/.test(await p.innerText('[data-act=feat][data-id=signs]')));await p.click('[data-act=feat][data-id=signs]');ok(t+'zero handled kindly',/3 symbols away/.test(await g.text())&&await p.locator('.signsym').count()===3);await g.act('letter-next');ok(t+'leads to a lesson',/Symbol 1/.test(await p.innerText('#st')));
 g=await open({phone,state:seed({symbols:3})});p=g.p;await p.click('[data-act=practice]');ok(t+'one sign',/You can read 1 sign now/.test(await p.innerText('[data-act=feat][data-id=signs]')));await p.click('[data-act=feat][data-id=signs]');await g.drill();ok(t+'a round of one finishes',/1 of 1/.test(await g.text()))}});
