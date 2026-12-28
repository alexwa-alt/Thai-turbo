const fs=require('fs'),D=__dirname+'/../game/';let src=['words','quests','city','roles','story','links','gloss','small','load','scene','shop','house'].map(f=>{try{return fs.readFileSync(D+f+'.js','utf8')}catch{return''}}).join('\n');
const m=new Function('document','matchMedia','self',src+';return {NOTES_WORDS,NEW_WORDS,PLACE_WORDS,READ_WORDS,GLOSS}');
let r;try{r=m({addEventListener(){},documentElement:{dataset:{}},querySelector:()=>null},()=>({matches:false}),{})}catch(e){console.log(e.message);process.exit()}
const row=t=>t.trim().split('\n').map(x=>x.split('|')[1].replace(/[/*]/g,''));const P=new Set([...row(r.NOTES_WORDS),...row(r.NEW_WORDS),...Object.values(r.PLACE_WORDS).flatMap(row)]),R=new Set(row(r.READ_WORDS)),G=new Set(r.GLOSS.trim().split('\n').map(x=>x.split('|')[1]));
const f=fs.readFileSync(process.argv[2],'utf8').trim().split('\n').map(l=>l.split('\t')).filter(x=>/^[\u0e00-\u0e7f]+$/.test(x[0]));const T=f.reduce((a,x)=>a+ +x[1],0);const c=S=>(f.filter(x=>S(x[0])).reduce((a,x)=>a+ +x[1],0)/T*100).toFixed(1);
console.log('practised',P.size,c(x=>P.has(x)),'+reading words',R.size,c(x=>P.has(x)||R.has(x)),'+gloss',G.size,c(x=>P.has(x)||R.has(x)||G.has(x)));
for(const n of [100,300,500]){const t=new Set(f.slice(0,n).map(x=>x[0]));console.log('add top',n,c(x=>P.has(x)||t.has(x)),'missing',[...t].filter(x=>!P.has(x)&&!R.has(x)).length)}
console.log(f.slice(0,220).map(x=>x[0]).filter(x=>!P.has(x)).join(' '))
