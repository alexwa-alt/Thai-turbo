// Extra review sentences: the word is there, one row has four parts, nothing repeated, and every word has two or more in all.
const {X}=require('./lines.js');const by=Object.fromEntries(X.WORDS.map(w=>[w.id,w])),n={},seen=new Set(X.WORDS.map(w=>w.ex));let bad=0;const no=(...a)=>{bad++;console.log('FAIL',...a)};
for(const t of X.MORE.ex)for(const r of t.trim().split('\n')){const c=r.split('|'),w=by[c[0]];if(c.length!==4||!w)no('row',r);else if(!c[1].includes(w.th))no('word missing',r);if(seen.has(c[1]))no('repeated',r);seen.add(c[1]);n[c[0]]=(n[c[0]]||0)+1}
for(const w of X.WORDS)if(w.place!=='common'&&(n[w.id]||0)+(w.ex?1:0)<2)no('too few',w.id);console.log(Object.keys(n).length,'words with extra sentences');process.exit(bad?1:0);
