// Same Thai, different romanisation? Same syllable count between Thai lines and glossary?
const fs=require('fs'),D=__dirname+'/../game/';const src=['words','quests','city','roles','story','links','gloss','shop','house'].map(f=>fs.readFileSync(D+f+'.js','utf8')).join('\n');
const pairs=[];for(const l of src.split('\n')){const c=l.split('|');if(c.length>7&&/[\u0e00-\u0e7f]/.test(c[5]||''))pairs.push([c[5],c[6]]);
 for(const m of l.matchAll(/'([^']*[\u0e00-\u0e7f][^']*)','([^']*)'/g))pairs.push([m[1],m[2]]);for(const m of l.matchAll(/th:'([^']*[\u0e00-\u0e7f][^']*)',\s*rom:'([^']*)'/g))pairs.push([m[1],m[2]])}
const G=src.match(/const GLOSS = `([^`]*)`/)[1].trim().split('\n').map(x=>x.split('|'));const D2={};for(const [r,t] of G)(D2[t]??=new Set).add(r.normalize('NFC'));
for(const l of src.split('\n')){const c=l.split('|');if(c.length>=4&&/^[a-z_]\w*$/i.test(c[0])&&/[\u0e00-\u0e7f]/.test(c[1])&&/[a-z]/.test(c[2]))(D2[c[1].replace(/[/*]/g,'')]??=new Set).add(c[2].replace(/\{([^:]+):.\}/g,'$1').normalize('NFC'))}
for(const t in D2)if(D2[t].size>1)console.log('two spellings',t,[...D2[t]].join(' / '));
const toks={};for(const [th,r] of pairs)for(const w of r.toLowerCase().normalize('NFC').match(/\p{L}[\p{L}\p{M}'’-]*/gu)||[])(toks[w]??=[]).push(th);
const known=new Set(Object.values(D2).flatMap(s=>[...s]).map(x=>x.toLowerCase()));const un=Object.entries(toks).filter(([w,l])=>![...Object.entries(D2)].some(([t,s])=>s.has(w)&&l.every(x=>x.includes(t)))&&!known.has(w));console.log(pairs.length,'lines; words with no glossary entry:',un.length);for(const [w,l] of un.slice(0,40))console.log('  ',w,l[0].slice(0,50));
let bad=0;for(const [w,l] of Object.entries(toks)){const ts=Object.keys(D2).filter(t=>D2[t].has(w));if(!ts.length)continue;for(const x of l)if(!ts.some(t=>x.includes(t))){if(bad++<40)console.log('spelt',w,'but no',ts.join('/'),'in',x.slice(0,60))}}console.log('mismatches',bad)
