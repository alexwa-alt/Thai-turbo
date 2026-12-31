// Which tests does this change touch?   node tools/near.js [commit]   prints one test line each, the most closely related first.
//   node tools/near.js --learn <folder>   makes tests/which.json from the notes of a full run with COVER=<folder> (see tests/pages.js).
// It looks up each changed line of code, and the line before anything new. It is for quick checks while working: the full run still comes before the game goes live.
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),MAP=R+'/tests/which.json',{execSync,execFileSync}=require('child_process'),md5=s=>require('crypto').createHash('md5').update(s.trim()).digest('hex').slice(0,8);
if(process.argv[2]==='--learn'){const d=process.argv[3],t=fs.readdirSync(d).map(f=>JSON.parse(fs.readFileSync(d+'/'+f))),lines={};t.forEach((x,i)=>x.lines.forEach(l=>(lines[l]??=[]).push(i)));for(const l in lines)if(lines[l].length>t.length*.5)lines[l]=0;fs.writeFileSync(MAP,JSON.stringify({tests:t.map(x=>x.name),lines}));console.log(t.length,'tests,',Object.keys(lines).length,'lines of code');process.exit()}
const base=process.argv[2]||'origin/main',M=JSON.parse(fs.readFileSync(MAP)),score={},add=(i,n)=>score[i]=(score[i]||0)+n,wide=[];
const all=execSync('bash run.sh --list',{cwd:R+'/tests'}).toString().trim().split('\n'),clean=s=>s.replace(/-r \S*?(hier|start)\.js/,'-r ./$1.js');
const diff=execFileSync('git',['diff','-U1',base,'--','src','css','data','tests','scenes','game/*.js','game/index.html',':!game/app.js',':!game/more.js',':!game/sprites*'],{cwd:R,maxBuffer:1e9}).toString();let file='';
const pick=(f,n)=>all.forEach(t=>f(t)&&add(t,n));
for(const h of diff.split(/^diff --git /m).slice(1)){file=/ b\/(\S+)/.exec(h)[1];const name=path.basename(file,'.js');
 if(file.startsWith('tests/')){pick(t=>new RegExp(`(^| )${name}\\.js`).test(t),99);continue}
 if(file.startsWith('scenes/')){pick(t=>/areas\.js|inkpaper/.test(t),9);continue}
 if(file.startsWith('css/')||/html$/.test(file)){pick(t=>/navtest|r_look|framework|glow|sky|threepages|areas\.js/.test(t),1);continue}
 for(const l of h.split('\n'))if(/^[- ]/.test(l)&&l.length>9){const k=M.lines[md5(l.slice(1))];if(k===0){if(l[0]==='-')wide.push(file)}else if(k)k.forEach(i=>add(clean(M.tests[i]),(l[0]==='-'?3:1)/k.length))}
 if(file.startsWith('data/')||file.startsWith('src/')){const stem=name.replace(/^\d+\w?-/,'').split('-')[0];if(stem.length>3)pick(t=>t.includes(stem),2)}}
if(wide.length||!Object.keys(score).length)pick(t=>/r_core\.js 1|core\.js$|navfull|walk\.js|taps\.js|hello\.js/.test(t),1); // code every test runs: a short tour of the whole game
const out=Object.keys(score).filter(t=>all.includes(t)).sort((a,b)=>score[b]-score[a]);console.log(out.slice(0,+process.env.MOST||24).join('\n'));console.error(`${out.length} of ${all.length} tests are related; ${Math.min(out.length,+process.env.MOST||24)} chosen`);
