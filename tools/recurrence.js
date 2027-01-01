// Which taught words come back in fewer than 3 conversations? Report only; changes nothing in the game.
// Run: ./build.sh && node tools/recurrence.js [minimum, default 3]
// A conversation counts if it teaches the word, or the word's romanisation appears in its scripted lines
// (opening line, new-style lesson, story episode). Lines the AI makes up can't be counted.
const {run}=require('../tests/lib.js');
const MIN=+process.argv[2]||3;
run(async({open,ok})=>{const g=await open();const r=await g.ev(()=>{
 const word=w=>typeof w==='string'?BY[w]:w;
 const clean=s=>' '+s.normalize('NFC').toLowerCase().replace(/\{\w+:[^}]*\}/g,m=>m).replace(/[^\p{L}\p{M}\- ]+/gu,' ').replace(/\s+/g,' ').trim()+' ';
 const roms=(o,out=[],seen=new Set())=>{if(o&&typeof o==='object'&&!seen.has(o)){seen.add(o);for(const [k,v] of Object.entries(o))k==='rom'&&typeof v==='string'?out.push(clean(v)):roms(v,out,seen)}return out};
 const eps=STORIES.flatMap(s=>(s.chapters||[]).flatMap(c=>c&&c.eps||[])).filter(Boolean);
 const talks=TALKS.map(t=>{const loop=MORE.loops[t.id],mine=eps.filter(e=>(e.steps||[]).some(s=>s.t==='talk'&&s.id===t.id));
  return {id:t.id,taught:[...t.words,...(loop?loop.words.flat():[])].map(word).filter(Boolean),text:roms([t,loop,mine]).join('|')}});
 const words=new Map();for(const t of talks)for(const w of t.taught)words.set(w.rom+' · '+w.en,w);
 return {talks:talks.length,rows:[...words].map(([key,w])=>({key,in:talks.filter(t=>t.taught.some(x=>x.rom===w.rom&&x.en===w.en)||t.text.includes(clean(w.rom))).map(t=>t.id)}))}});
 ok('read conversations and words',r.talks>0&&r.rows.length>0);
 const low=r.rows.filter(x=>x.in.length<MIN).sort((a,b)=>a.in.length-b.in.length||a.key.localeCompare(b.key));
 const head=`${r.talks} conversations, ${r.rows.length} words taught, ${low.length} in fewer than ${MIN}`;console.log(head);
 const n=k=>low.filter(x=>x.in.length===k).length;for(let k=1;k<MIN;k++)console.log(`in ${k}: ${n(k)}`);
 require('fs').writeFileSync(process.env.OUT||'recurrence-report.md',`# Words that don’t come back\n\n${head}.\n\n| Word | Meaning | Conversations | Where |\n|---|---|---|---|\n`+low.map(x=>`| ${x.key.replace(' · ',' | ')} | ${x.in.length} | ${x.in.join(', ')} |`).join('\n')+'\n');
});
