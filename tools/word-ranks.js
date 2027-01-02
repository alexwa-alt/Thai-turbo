// Fills in the table in docs/learning/word-frequency.md, so that every word the conversations teach has its ranks.
// Put the two lists named in that document, th_50k.txt and tnc_freq.txt, in a folder of their own, then: ./build.sh && node tools/word-ranks.js <folder>
// Ranks already in the table are kept as they are. New words get theirs from the lists.
const fs=require('fs'),path=require('path'),{run}=require('../tests/lib.js'),C=require('./corpus.js');
const dir=process.argv[2],F=path.join(__dirname,'../docs/learning/word-frequency.md');
const list=f=>fs.readFileSync(path.join(dir,f),'utf8').split('\n').map(l=>l.split(/\t| /)[0]).filter(w=>/[ก-๛]/.test(w)&&w!=='เธ'&&w!=='เน');
run(async({open,ok})=>{const g=await open(),talks=await C.load(g),every=await C.load(g,true),S=list('th_50k.txt'),T=list('tnc_freq.txt');
 const n=r=>r?r.toLocaleString('en-GB'):'—',doc=fs.readFileSync(F,'utf8'),cut=doc.indexOf('| Thai | Romanised |'),rows=new Map();
 for(const l of doc.slice(cut).split('\n').slice(2)){const c=l.split('|').map(x=>x.trim());if(c.length>7)rows.set(c[1],c.slice(1,6))}
 const words=C.count(talks),used={};for(const w of words)used[w.th]=Math.max(used[w.th]||0,w.in.length);
 for(const w of C.count(every))if(!rows.has(w.th))rows.set(w.th,[w.th,w.rom,w.en,n(S.indexOf(w.th)+1),n(T.indexOf(w.th)+1)]);
 const best=r=>Math.min(...r.slice(3,5).map(x=>+x.replace(/,/g,'')||Infinity)),all=[...rows.values()].sort((a,b)=>best(a)-best(b)||0);
 const table=all.map(r=>`| ${r.join(' | ')} | ${used[r[0]]||'—'} |`).join('\n');
 fs.writeFileSync(F,doc.slice(0,cut)+'| Thai | Romanised | Meaning | Subtitles rank | Corpus rank | Conversations |\n|---|---|---|---|---|---|\n'+table+'\n');
 ok('table written',all.length>=words.length,`${all.length} words, ${all.filter(r=>best(r)<=3000).length} with a rank of 3,000 or less`)});
