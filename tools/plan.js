// Which tests should GitHub run for this commit, and on how many machines? Used by .github/workflows/tests.yml.   node tools/plan.js <all|near> [folder of earlier results]
//   all: every test, except those that have already passed with this very game. That is only so when nothing but tests and notes has changed since, and not that test itself.
//   near: only the tests a change since the live game (origin/main) touches, less the same ones.
// The folder holds one folder for each earlier run, named after its commit, with what tests/run.sh wrote. Tests are shared out by how long they took, longest first.
const fs=require('fs'),path=require('path'),{execFileSync,spawnSync}=require('child_process'),R=path.join(__dirname,'..'),T=R+'/tests/',[how='all',old]=process.argv.slice(2);
const git=(...a)=>{const r=spawnSync('git',a,{cwd:R,encoding:'utf8',maxBuffer:1e9});return r.status?null:r.stdout.trim()},lines=s=>s.trim().split('\n').filter(Boolean),read=f=>{try{return fs.readFileSync(f,'utf8')}catch{return ''}};
const all=lines(execFileSync('bash',['run.sh','--list'],{cwd:T,encoding:'utf8'}));
// every file of tests/ that a test needs: its own, what it loads first, and what those ask for
const files=t=>{const got=new Set(['pages.js','run.sh','slot.sh']),add=f=>{if(got.has(f)||!fs.existsSync(T+f))return;got.add(f);for(const m of read(T+f).matchAll(/['"`]\.?\/?([\w.-]+\.(?:js|sh|json))['"`]/g))add(m[1])};for(const m of t.matchAll(/([\w-]+\.js)/g))add(m[1]);return got};
const passed={},secs={};for(const l of lines(read(T+'times.txt'))){const m=/^(\d+) (.+)$/.exec(l);if(m)secs[m[2]]=+m[1]}
for(const sha of old&&fs.existsSync(old)?fs.readdirSync(old):[]){const diff=git('diff','--name-only',sha,'HEAD');if(diff===null)continue; // a commit that no longer exists
 const changed=lines(diff),same=changed.every(f=>/^(tests|docs|\.github)\/|\.md$/.test(f)),mine=changed.filter(f=>f.startsWith('tests/')).map(f=>f.slice(6)),text=fs.readdirSync(old+'/'+sha,{recursive:true}).filter(f=>f.endsWith('.txt')).map(f=>read(`${old}/${sha}/${f}`)).join('\n');
 if(same)for(const m of text.matchAll(/^ok +(.+)$/gm)){const t=m[1].trim();if(all.includes(t)&&!mine.some(f=>files(t).has(f)))passed[t]=sha.slice(0,7)}}
let want=all;if(how==='near')want=lines(execFileSync('node',[__dirname+'/near.js','origin/main'],{cwd:R,encoding:'utf8',env:{...process.env,MOST:'60'}}));
const run=want.filter(t=>!passed[t]).sort((a,b)=>(secs[b]||40)-(secs[a]||40)),sum=run.reduce((s,t)=>s+(secs[t]||40),0),n=run.length?Math.min(10,Math.ceil(sum/450)):0,parts=Array.from({length:n},()=>({s:0,l:[]}));
for(const t of run){const p=parts.reduce((a,b)=>b.s<a.s?b:a);p.s+=secs[t]||40;p.l.push(t)}
console.error(`${run.length} of ${all.length} tests to run, on ${n} machines${how==='near'?' (only what the change touches)':''}. ${want.length-run.length} have already passed with this same game.`);
console.log(JSON.stringify(parts.map((p,i)=>({part:i+1,of:n,list:p.l.join('\n')}))));
