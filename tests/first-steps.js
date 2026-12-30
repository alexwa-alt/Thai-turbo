// The conversations as speaking level 1 has them (data/easy_first.js): nothing is asked for before it has been taught, and answers grow a step at a time.   node first-steps.js
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{const g=await open({state:seed({set:{sp:1,rd:1,lvl:'new',me:'m'}})});
 const R=await g.ev(()=>{const B=MORE.begin,bad=[],fold=r=>r.toLowerCase().normalize('NFC'),w=r=>fold(r).match(/\p{L}[\p{L}\p{M}'’-]*/gu)||[],say=(id,t)=>bad.push(id+': '+t);
  // Polite endings and what you call people don't count, and neither does mâi, which makes one word with the next. The last few are the same in English.
  const POLITE='khráb ná yaai lung mâe pôh bpâa pêe phǒm mâi dam dtây',FREE=new Set((POLITE+' kòhb-khun gaa-fae goh-gôh kǒhng pǎa-daeng bpàa-daeng').split(' ').map(x=>x.normalize('NFC'))),SOFT=new Set(POLITE.split(' ').map(x=>x.normalize('NFC'))),MOST=[0,1,2,3,5];
  const order=[...STORIES.map(x=>x.eps.flatMap(e=>e.village?QUESTS.flatMap(q=>q.steps):e.steps).filter(s=>s.t==='talk').map(s=>s.id))],inStory=new Set(order.flat());
  for(const id of TALKS.map(t=>t.id))if(!inStory.has(id))order.push([id]);
  if(TALKS.map(t=>t.id).sort().join()!==Object.keys(B).sort().join())bad.push('not one for each conversation: '+TALKS.map(t=>t.id).filter(i=>!B[i])+' / '+Object.keys(B).filter(i=>!talkOf(i)));
  const news={},steps=[];
  for(const l of order){const had=new Set(),hadX=new Set();let step=0;for(const id of l){const r=B[id];if(!r){say(id,'missing');continue}
    const ws=r.learn.map(x=>BY[x]);ws.forEach((x,i)=>x||say(id,'no word '+r.learn[i]));const fresh=r.learn.filter(x=>x!=='mai'&&!had.has(x)),fx=r.extra.filter(x=>!hadX.has(x.rom));news[id]=fresh.length+fx.length;if(news[id]>4)say(id,news[id]+' new: '+fresh+' '+fx.map(x=>x.rom));if(news[id]<1)say(id,'nothing new');
    r.learn.forEach(x=>had.add(x));r.extra.forEach(x=>hadX.add(x.rom));if(l.length>1&&r.step<step)say(id,'easier than the one before');step=r.step;steps.push(id+r.step);
    const can=new Set([...FREE,...[...had].flatMap(x=>w(BY[x]?.rom||'').flatMap(y=>[y,...y.split('-')])),...[...hadX].flatMap(w)]);
    if(r.t.length!==2)say(id,'turns');for(const t of r.t){for(const k of ['yes','no']){const a=t[k],n=w(a.rom).filter(x=>!SOFT.has(x)).length;for(const x of w(a.rom))if(!can.has(x))say(id,`“${a.rom}” needs ${x}`);if(n>MOST[r.step])say(id,`“${a.rom}” has ${n} words at step ${r.step}`)}
      if(t.yes.th===t.no.th)say(id,'the same answer twice');if(!/ mái|rǔe|rǒe|^krai/.test(t.q.rom)&&!/^(sûea bpen|kwaai gin|kǐan|nǔu láang)/.test(t.q.rom))say(id,'not a question with two answers: '+t.q.rom);if(w(t.q.rom).length>10)say(id,'long question '+t.q.rom);
      for(const a of [t.q,t.yes,t.no]){let th=a.th.replace(/ |ค่ะ|คะ|ครับ/g,'');for(const x of w(a.rom)){const d=(DICT[x]||[]).filter(d=>a.th.includes(d.th));if(!d.length)say(id,`${x} isn’t in the dictionary for ${a.th}`);else if(!/^kh[ráa]/.test(x)){const m=d.sort((p,q)=>q.th.length-p.th.length)[0];th=th.replace(m.th,'')}}if(th.replace(/[ๆ]/g,''))say(id,`left over “${th}” in ${a.th} / ${a.rom}`)}}
    if(!r.you||r.you.length>260)say(id,'you')}}
  return {bad,steps,most:Math.max(...Object.values(news)),n:Object.keys(B).length}});
 ok(R.n+' conversations, each with a beginner’s version that uses only what has been taught',!R.bad.length,'\n   '+R.bad.join('\n   '));
 await g.p.close()});
