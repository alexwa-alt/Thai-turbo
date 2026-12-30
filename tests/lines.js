const fs=require('fs'),vm=require('vm');const D=__dirname+'/../game/';
let s=fs.readFileSync(D+'words.js','utf8')+fs.readFileSync(D+'quests.js','utf8')+(fs.existsSync(D+'city.js')?fs.readFileSync(D+'city.js','utf8'):'')+fs.readFileSync(D+'roles.js','utf8')+fs.readFileSync(D+'story.js','utf8')+fs.readFileSync(D+'shop.js','utf8')+fs.readFileSync(D+'house.js','utf8')+fs.readFileSync(D+'hubs.js','utf8').split('\nconst SIZE')[0].split('// rig:')[0]+(fs.existsSync(D+'gloss.js')?fs.readFileSync(D+'gloss.js','utf8'):'')+fs.readFileSync(D+'trip.js','utf8')+fs.readFileSync(D+'cafe.js','utf8')+fs.readFileSync(D+'family.js','utf8')+fs.readFileSync(D+'common.js','utf8')+'\n'+(fs.existsSync(D+'common2.js')?fs.readFileSync(D+'common2.js','utf8'):'')+'\n'+fs.readdirSync(D+'../data').filter(f=>f.endsWith('.js')).reduce((a,f)=>a+fs.readFileSync(D+'../data/'+f,'utf8')+'\n','const MORE={},self=MORE;\n')+'const MORE_GLOSS=[COMMON_GLOSS,TRIP_GLOSS,...(MORE.gloss||[])].join("\\n");';
const al=fs.readFileSync(D+'app.js','utf8').split('\n'),ai=al.findIndex(l=>l.startsWith('const parse=')),a=al.slice(ai,ai+4).join('\n');
const names=[...s.matchAll(/^const (\w+)\s*=/gm)].map(m=>m[1]);
const ctx={};vm.createContext(ctx);vm.runInContext(s+'\n'+a+'\nthis.X={'+names.join(',')+',WORDS,RW}',ctx);const X=ctx.X;
const lines=[];X.HL=1;const walk=o=>{if(o&&typeof o==='object'){if(typeof o.rom==='string'&&typeof o.en==='string'&&o.th&&!o.syl)lines.push([o.rom,o.en,o.th]);Object.values(o).forEach(walk)}};
for(const n of names)if(typeof X[n]==='object')walk(X[n]);
for(const r in X.SPOTS)for(const p of X.SPOTS[r])for(const o of X.LOST)lines.push([o[2]+' yùu '+p[3],'where',o[1]+'อยู่'+p[2]]);
for(const h of X.HOMEWARE){{const w=X.WORDS.find(w=>w.id===h.id);lines.push([w.rom+' tâo-rài','how much',w.th+'เท่าไหร่'])};for(const k of [1,.95,.9]){const b=X.baht(Math.round(h.price*k/5)*5);lines.push(['lód hâi lǔea '+b.rom,'price','ลดให้เหลือ'+b.th])};}lines.push(['kǒh kíd duu gòhn','think','ขอคิดดูก่อน'],['yang mâi krób khráb','short','ยังไม่ครบครับ'],['goen maa jâ','over','เกินมาจ้ะ'],['yang mâi krób khâ','short','ยังไม่ครบค่ะ']);
for(const w of X.RW)if(w.exr)lines.push([w.exr,w.exe,w.ex]);
for(const t of (X.MORE||{}).ex||[])for(const r of t.trim().split('\n')){const [,th,rom,en]=r.split('|');lines.push([rom,en,th])}
for(const j of Object.values((X.MORE||{}).jobs||{})){for(const q of j.which)for(const [th,rom] of q.lines)lines.push([rom,q.en,th]);for(const q of j.place)lines.push([q.rom.join(' '),q.en,q.th.join('')])}
for(const r of ((X.MORE?.cafe?.ex||'')+'\n'+(X.MORE?.family?.ex||'')).trim().split('\n').filter(Boolean)){const [id,th,rom,en]=r.split('|');lines.push([rom,en,th]);Object.assign(X.WORDS.find(w=>w.id===id),{ex:th,exr:rom,exe:en})}
module.exports={X,lines,names};
if(require.main===module){const seen=new Map();for(const [r,e] of lines)for(const t of r.toLowerCase().normalize('NFC').split(/\s+/)){const k=t.replace(/^[^\p{L}]+|[^\p{L}\p{M}]+$/gu,'');if(k&&!seen.has(k))seen.set(k,r+' = '+e)}
 const by=new Map(X.RW.map(w=>[w.rom.toLowerCase().normalize('NFC'),w.en]));
 console.log(names.join(' '),lines.length,'lines',seen.size,'words');console.log([...seen.keys()].filter(k=>by.has(k)).map(k=>k+'='+by.get(k)).join(' | '));
 console.log('--- missing');console.log([...seen.keys()].filter(k=>!by.has(k)).join(' '));console.log('--- lines');console.log(lines.map(l=>l[0]+' = '+l[1]).join('\n'))}
