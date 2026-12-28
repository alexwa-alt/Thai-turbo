const {X,lines}=require('./lines.js'),fs=require('fs');const a=fs.readFileSync(__dirname+'/../game/app.js','utf8');const src=a.slice(a.indexOf('const THEIRS'),a.indexOf('let spoken'));const {asShe,THEIRS}=new Function(src+';return {asShe,THEIRS}')();
let left=0;for(const w of X.RW)if(w.exr&&!THEIRS.has(w.id)){const [t,r]=asShe(w.ex,w.exr);if(t!==w.ex||r!==w.exr){lines.push([r,'she',t]);console.log(r,'|',t,'|',w.exe);if(/khráb|ครับ/.test(t+r)){left++;console.log('  LEFT')}}else if(/ph?ǒm/.test(r))console.log('  unchanged',r)}
lines.push(['chǎn pôeng yáai maa','x','ฉันเพิ่งย้ายมา']);

;const k=t=>t.normalize('NFC').toLowerCase();const D={};
for(const [r,th,en,...x] of [...X.GLOSS.trim().split('\n').map(x=>x.split('|')),...X.RW.map(w=>[w.rom,w.th,w.en]),...X.MORE_GLOSS.trim().split('\n').filter(Boolean).map(x=>x.split('|'))]){if(!en||x.length)console.log('BAD ROW',r);const a=D[k(r)]??=[];if(!a.some(y=>y.th===th))a.push({th,en})}
for(const i of X.RW){if(!lines.includes(i))lines.push([i.rom+' yùu nǎi?','hunt',i.th+'อยู่ไหน'])}
for(const g of Object.values(X.GOODS))for(const n of X.NUM)lines.push([`kǒh ${g.rom} ${n[1]} ${g.crom} nòi`,'order',`ขอ${g.th}${n[0]}${g.cth}หน่อย`]);
let n=0;const miss=new Map(),multi=new Set();for(const [r,e,th] of lines)for(const m of r.matchAll(/\p{L}[\p{L}\p{M}'’-]*/gu)){n++;let left=th;const h=[];for(const x of D[k(m[0])]||[])if(left.includes(x.th)){h.push(x.en);left=left.split(x.th).join(' ')}if(!h.length)miss.set(m[0],r+' | '+th);if(h.length>1)multi.add(m[0]+': '+h.join(' / ')+'  <- '+r)}
console.log(n,'taps checked; MISSING',miss.size);for(const x of miss)console.log(x.join('  <- '));console.log('MULTI');for(const x of multi)console.log(x);
if(miss.size||left){console.log('FAIL',miss.size,'words with no meaning',left,'lines still said as phǒm or khráb');process.exitCode=1}
