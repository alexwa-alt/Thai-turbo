// Everyday words should be needed in at least three conversations (docs/learning/word-plan.md).
// Lessons are rewritten in batches, so only finished ones are checked: when a batch has written a conversation's lines to its row in the plan,
// it adds the id to tests/recur-done.txt, one to a line. The list of words still short is printed every time.
const fs=require('fs'),{run}=require('./lib.js'),C=require('../tools/corpus.js');
run(async({open,ok})=>{const g=await open(),talks=await C.load(g),words=C.count(talks),ev=C.everyday();
 const cells=s=>s.split(' · ').filter(Boolean).map(x=>{const i=x.indexOf(' ');return {th:x.slice(0,i),rom:x.slice(i+1)}});
 const plan=fs.readFileSync(__dirname+'/../docs/learning/word-plan.md','utf8').split('\n').filter(l=>/^\| \d+ \|/.test(l)).map(l=>{const c=l.split('|').map(x=>x.trim());return {id:c[2],teach:cells(c[4]),bring:cells(c[6]),keep:cells(c[7])}});
 const done=fs.readFileSync(__dirname+'/recur-done.txt','utf8').split('\n').map(x=>x.replace(/#.*/,'').trim()).filter(Boolean);
 const at=Object.fromEntries(talks.map(t=>[t.id,t]));
 ok('the plan has a row for every conversation, and no other',plan.length===talks.length&&plan.every(r=>at[r.id]),talks.filter(t=>!plan.some(r=>r.id===t.id)).map(t=>t.id).join(' '));
 ok('every finished id is a conversation',done.every(id=>at[id]),done.filter(id=>!at[id]).join(' '));
 const missing=plan.filter(r=>done.includes(r.id)&&at[r.id]).flatMap(r=>[...r.teach,...r.bring,...r.keep].filter(w=>!C.has(at[r.id],w)).map(w=>`${r.id}: ${w.th} ${w.rom}`));
 ok('finished conversations have every word their row asks for',!missing.length,missing.join(', '));
 const short=words.filter(w=>ev(w)&&w.in.length<3);
 console.log(`${short.length} everyday words are in fewer than three conversations:\n${short.map(w=>`${w.th} ${w.rom} ${w.in.length} (${talks[w.first].id})`).join(', ')}`);
 // a word is held to it once the conversation that teaches it, and every one the plan brings it back in, are finished
 const due=short.filter(w=>[talks[w.first].id,...plan.filter(r=>r.bring.some(x=>x.th===w.th)).map(r=>r.id)].every(id=>done.includes(id)));
 ok('no word whose conversations are all finished is still short',!due.length,due.map(w=>w.th+' '+w.rom).join(', '))});
