// A pretend level 1 player, to see how often each word is really met. Run: ./build.sh && node tools/level1.js
// Assumes: the conversations in play order, one a day, then one review round of up to SESSION cards (the longest overdue first, as the game does);
// every answer right first time; each word taught gets a “hear” and a “say” card that day; no extra practice, shops, quests or skipped days.
// “Seen” is each conversation whose lines have the word (once per conversation), plus each review card for it.
const {run}=require('../tests/lib.js'),C=require('./corpus.js');
run(async({open,ok})=>{const g=await open(),talks=await C.load(g),words=C.count(talks),ev=C.everyday();
 // the words level 1 is really taught, by day
 const days=talks.map((t,i)=>words.filter(w=>t.taught.some(x=>x.l1&&x.th===w.th&&C.clean(x.rom).trim()===w.key.split('|')[1])).map(w=>w.key));
 const r=await g.ev(days=>{const f=FSRS.fsrs({request_retention:.9,enable_fuzz:false}),cards=new Map(),seen={},start=Date.UTC(2027,0,1);let waiting=0;
  days.forEach((keys,d)=>{const noon=start+d*DAY;for(const k of keys)for(const s of ['hear','say'])if(!cards.has(k+'.'+s))cards.set(k+'.'+s,{k,c:FSRS.createEmptyCard(new Date(noon))});
   const t=new Date(noon+3600e3),due=[...cards.values()].filter(x=>x.c.due<=t).sort((a,b)=>a.c.due-b.c.due);waiting=Math.max(waiting,due.length-SESSION);
   for(const x of due.slice(0,SESSION)){x.c=f.next(x.c,t,FSRS.Rating.Good).card;seen[x.k]=(seen[x.k]||0)+1}});
  return {seen,waiting,session:SESSION}},days);
 const taught=words.filter(w=>days.some(d=>d.includes(w.key))),rows=taught.map(w=>({w,talks:w.in.length,cards:r.seen[w.key]||0}));
 const line=(name,l)=>{const n=l.map(x=>x.talks+x.cards).sort((a,b)=>a-b),c=f=>l.filter(f).length;console.log(`${name}: ${l.length} words. Seen ${n[0]} to ${n.at(-1)} times, middle ${n[n.length>>1]}. Never reviewed ${c(x=>!x.cards)}. In 1 conversation ${c(x=>x.talks===1)}, 2 ${c(x=>x.talks===2)}, 3+ ${c(x=>x.talks>2)}. Seen fewer than 6 times ${c(x=>x.talks+x.cards<6)}.`)};
 ok('played',taught.length>0,`${days.length} days, ${r.session} cards a round, at most ${r.waiting} left waiting`);
 line('All words taught at level 1',rows);line('Everyday',rows.filter(x=>ev(x.w)));
 console.log('Only at higher levels, so never taught to this player: '+words.filter(w=>!taught.includes(w)).length);
 if(process.env.OUT)require('fs').writeFileSync(process.env.OUT,'word\tconversations\treviews\n'+rows.map(x=>`${x.w.th} ${x.w.rom}\t${x.talks}\t${x.cards}`).join('\n')+'\n')});
