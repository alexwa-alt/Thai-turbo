// Counts how often each word of the café story turns up, in its own episode and the ones after it. node cafe-count.js [all]
// Counted: its card (with an example), conversations that ask for it, lines said to you or by you in scenes and lessons, episode openings and endings, the notebook, things to order, the picture you can tap and hunt for, and review sentences.
// Not counted: wrong answers, and any line from an earlier episode.
const {X}=require('./lines.js'),NEED=7;
const story=X.STORIES.find(x=>x.id==='cafe'),eps=story.chapters.flatMap(c=>c.eps),C=X.MORE.cafe,at=Object.fromEntries(eps.map((e,i)=>[e.id,i]));
const words=X.WORDS.filter(w=>w.place==='newcafe').map((w,i)=>({...w,ep:Math.floor(i/12)})),key=s=>s.normalize('NFC').toLowerCase();
const all=[];// [where, episode, romanised, Thai]
const put=(where,ep,l)=>all.push([where,ep,' '+key(l.rom).replace(/[^\p{L}\p{M}'’-]+/gu,' ')+' ',l.th]);
for(const r of C.ex.trim().split('\n')){const [id,th,rom]=r.split('|'),w=words.find(w=>w.id===id);all.push(['card',w.ep,' '+key(w.rom)+' ',w.th]);if(!key(rom).includes(key(w.rom))||!th.includes(w.th))throw new Error('example without its word: '+id)}
for(const e of eps){const n=at[e.id];put('line',n,C.eps[e.id].intro);put('line',n,C.eps[e.id].outro);
 for(const s of e.steps)if(s.t==='talk'){const t=X.TALKS.find(t=>t.id===s.id);put('line',n,C.talks[t.id].open);for(const id of t.words)all.push(['talk',n,' '+key(words.find(w=>w.id===id).rom)+' ',words.find(w=>w.id===id).th])}
 for(const l of C.scenes[e.id].lines)put('scene',n,l[1]);
 for(const s of e.steps)if(s.t==='loop'&&s.part==='words'){const L=X.MORE.loops[s.id];for(const r of L.play.rounds.at(-1))for(const l of [r.q,r.o?.[r.is??0]])if(l)put('lesson',n,l)} // as level 3 and up has it, and no wrong answers
 for(const [,l] of X.MORE.cafeChapters.find(c=>c.id==='c_'+e.id).lines)for(const w of l)if(Array.isArray(w))all.push(['notebook',n,' '+key(w[1])+' ',w[0]])}
const room=X.CAFE_ROOM.trim().split('\n').map(r=>r.split(',').map(x=>'k_'+x.split(' ')[0]));
const goods=new Set(['wan','leng','nuan'].flatMap(p=>X.SELLS[p]));
const sents=X.MORE.ex.flatMap(t=>t.trim().split('\n')).map(r=>r.split('|')).filter(r=>r[0].startsWith('k_'));
const count=words.map(w=>{const by={},add=(k,n=1)=>{if(n)by[k]=(by[k]||0)+n};
 for(const [where,ep,rom,th] of all)if(ep>=w.ep&&th.includes(w.th))add(where,rom.split(' '+key(w.rom)+' ').length-1);
 if(goods.has(w.id))add('order');if(room.some((l,i)=>i>=w.ep&&l.includes(w.id)))add('picture');add('sentence',sents.filter(r=>r[0]===w.id).length);
 return {id:w.id,th:w.th,rom:w.rom,ep:w.ep,by,n:Object.values(by).reduce((a,b)=>a+b,0)}});
module.exports={count,NEED,eps,words,room};
if(require.main===module){const low=count.filter(w=>w.n<NEED);for(const w of process.argv[2]?count:low)console.log(w.ep+1,w.id,w.th,w.n,JSON.stringify(w.by));console.log(`${count.length} words, ${eps.length} episodes, fewest ${Math.min(...count.map(w=>w.n))}, ${low.length} under ${NEED}`);process.exit(low.length?1:0)}
