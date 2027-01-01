// Which taught words come back in fewer than 3 conversations? Report only; changes nothing in the game.
// Run: ./build.sh && node tools/recurrence.js [minimum, default 3]      ALL=1 counts every scripted line at every level, not only what level 1 is shown.
// A word counts in the conversation that first teaches it, and in each later one (play order: tools/corpus.js) whose lines have it, in Thai and romanised.
const {run}=require('../tests/lib.js'),C=require('./corpus.js');
const MIN=+process.argv[2]||3,ALL=!!process.env.ALL;
run(async({open,ok})=>{const g=await open(),talks=await C.load(g,ALL),words=C.count(talks),ev=C.everyday();
 ok('read conversations and words',talks.length>0&&words.length>0);
 const figures=l=>`${l.length} words: ${l.filter(w=>w.in.length===1).length} in 1 conversation, ${l.filter(w=>w.in.length===2).length} in 2, ${l.filter(w=>w.in.length>=3).length} in 3 or more`;
 const low=words.filter(w=>w.in.length<MIN).sort((a,b)=>a.in.length-b.in.length||a.rom.localeCompare(b.rom));
 const head=`${talks.length} conversations, ${ALL?'every scripted line':'as level 1 plays them'}.\n\n- All ${figures(words)}.\n- Everyday ${figures(words.filter(ev))}.`;console.log(head);
 require('fs').writeFileSync(process.env.OUT||'recurrence-report.md',`# Words that don’t come back\n\n${head}\n\nMade by \`tools/recurrence.js\`: don’t edit it by hand. “Everyday” is explained in [word-plan.md](word-plan.md).\n\n| Word | Meaning | Everyday | Conversations | Where |\n|---|---|---|---|---|\n`+low.map(w=>`| ${w.th} ${w.rom} | ${w.en} | ${ev(w)?'yes':''} | ${w.in.length} | ${w.in.map(i=>talks[i].id).join(', ')} |`).join('\n')+'\n')});
