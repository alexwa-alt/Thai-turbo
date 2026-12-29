// Claude's romanisation is put into the game's spelling. Lines here are from real replies; the game's own words must come through unchanged.
const fs=require('fs'),{run,seed}=require('./lib.js');
run(async({open,ok})=>{const g=await open({state:seed(),reply:()=>Object.freeze({th:'ขอโทษค่ะ',rom:'khɔ̌ɔ-thôot khâ',en:'Sorry'})});
 ok('what Claude sends reaches the page already put right',(await g.ev(async()=>(await sample.json('x')).rom))==='kǒh-tôhd khâ');
 const want=[['khɔ̌ɔ têe-yùu khráb','kǒh têe-yùu khráb'],['khǒo-tôot khâ','kǒh-tôhd khâ'],['mâak lə́əi','mâag lóei'],['pǐi doo nêe dii mái khá?','pěe duu nêe dee mái khá?'],['kòhb-khun phǒm khun khon','kòhb-khun phǒm khun khon'],['Chɔ̂ɔp sʉ̀a','Chôhb sùea'],['èek nʉ̀ng','ìig nùeng'],['ìik níi','ìig née'],['BTS facebook Netflix','BTS facebook Netflix'],['ขอ (kǒh)','ขอ (kǒh)'],['','']];
 const G=__dirname+'/../game/',{tidyRom,tidyReply}=new Function(fs.readFileSync(__dirname+'/../src/13b-tidy-romanisation.js','utf8')+';return {tidyRom,tidyReply}')();
 want.forEach(([a,b])=>ok(`${a||'(nothing)'} becomes ${b}`,tidyRom(a)===b,tidyRom(a)));
 const bad=[];let n=0;const see=r=>{const t=String(r).replace(/\{([^:}]*):[^}]*\}/g,'$1').normalize('NFC');if(/[;=]/.test(t))return;n++;if(tidyRom(t)!==t)bad.push(t+' > '+tidyRom(t))};
 for(const f of ['words','quests','city','common','common2','story','trip'])for(const m of fs.readFileSync(G+f+'.js','utf8').matchAll(/^[a-z_\d]+\|[^|\n]*[\u0E00-\u0E7F][^|\n]*\|([^|\n]+)\|[^|\n]*(?:\|[^|\n]*\|[^|\n]*\|([^|\n]*))?/gm)){see(m[1]);if(m[2])see(m[2])}
 const MORE=new Function('const L=(th,rom,en)=>({th,rom,en});'+fs.readFileSync(G+'more.js','utf8')+';return MORE')(),walk=x=>{if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x==='object'){if(typeof x.rom==='string')see(x.rom);Object.values(x).forEach(walk)}};walk(MORE);
 ok(`${n} of the game’s own lines stay as they are`,n>2000&&!bad.length,bad.length+' '+[...new Set(bad)].slice(0,14).join(' | '));
 const r=tidyReply({rom:'khǒo',th:'ขอ',words:[{rom:'dii',en:'the back, that'}],n:null});ok('every part of a reply is put right, and its English is left alone',r.rom==='kǒh'&&r.words[0].rom==='dee'&&r.words[0].en==='the back, that',JSON.stringify(r));
});
