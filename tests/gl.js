const {X,lines}=require('./lines.js');const k=t=>t.normalize('NFC').toLowerCase();const D={};
for(const [r,th,en,...x] of [...X.GLOSS.trim().split('\n').map(x=>x.split('|')),...X.RW.map(w=>[w.rom,w.th,w.en]),...X.MORE_GLOSS.trim().split('\n').filter(Boolean).map(x=>x.split('|'))]){if(!en||x.length)console.log('BAD ROW',r);const a=D[k(r)]??=[];if(!a.some(y=>y.th===th))a.push({th,en})}
for(const i of X.RW){if(!lines.includes(i))lines.push([i.rom+' yùu nǎi?','hunt',i.th+'อยู่ไหน'])}
for(const g of Object.values(X.GOODS))for(const n of X.NUM)lines.push([`kǒh ${g.rom} ${n[1]} ${g.crom} nòi`,'order',`ขอ${g.th}${n[0]}${g.cth}หน่อย`]);
let n=0;const miss=new Map(),multi=new Set();for(const [r,e,th] of lines)for(const m of r.matchAll(/\p{L}[\p{L}\p{M}'’-]*/gu)){n++;let left=th;const h=[];for(const x of D[k(m[0])]||[])if(left.includes(x.th)){h.push(x.en);left=left.split(x.th).join(' ')}if(!h.length)miss.set(m[0],r+' | '+th);if(h.length>1)multi.add(m[0]+': '+h.join(' / ')+'  <- '+r)}
console.log(n,'taps checked; MISSING',miss.size);for(const x of miss)console.log(x.join('  <- '));console.log('MULTI');for(const x of multi)console.log(x);
if(miss.size){console.log('FAIL',miss.size,'words with no meaning');process.exitCode=1}
