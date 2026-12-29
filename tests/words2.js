// The second lot of everyday words: rows, ranks, job questions, spare sentences, and tones worked out from the Thai spelling.
// node tests/words2.js [list]   (list prints every word whose tone or sound is taken on trust)
const fs=require('fs'),G=__dirname+'/../',N=s=>s.normalize('NFC');
const src=['words','common','common2'].map(f=>fs.readFileSync(G+'game/'+f+'.js','utf8'));
const load=s=>new Function(s+'\nreturn {COMMON_SETS,R:typeof COMMON_RANK==="undefined"?{}:COMMON_RANK,J:typeof COMMON_JOB==="undefined"?new Set():COMMON_JOB,W:{NOTES_WORDS,NEW_WORDS,...PLACE_WORDS}}')();
const old=load(src[0]+src[1]),all=load(src.join('\n')),MORE={};for(const f of fs.readdirSync(G+'data').filter(f=>/^(sentences-[678]|jobwords|gloss-words)\.js$/.test(f)))new Function('MORE',fs.readFileSync(G+'data/'+f,'utf8'))(MORE);
const bad=[],no=(c,m)=>{if(!c)bad.push(m)},rows=t=>t.trim().split('\n').map(r=>r.split('|')),bare=t=>t.replace(/[/*]/g,''),plain=r=>N(r.replace(/\{([^:]+):.\}/g,'$1'));
const oldRows=Object.values(old.W).concat(Object.values(old.COMMON_SETS)).flatMap(rows),sets=Object.entries(all.COMMON_SETS).filter(([k])=>!(k in old.COMMON_SETS));
const ids=new Map(oldRows.map(r=>[r[0],r])),thai=new Map(oldRows.map(r=>[bare(r[1]),r[0]])),mine=[];

// What a syllable's spelling says about its tone and its ending. A first syllable that is one bare letter (ต*/ลาด) hands its class on.
const MID='กจฎฏดตบปอ',HIGH='ขฃฉฐถผฝศษสห',LOW='งญณนมยรลวฬ',cls=c=>MID.includes(c)?'m':HIGH.includes(c)?'h':'l';
const TWO=/^(ก[รลว]|ข[รลว]|ค[รลว]|ตร|ป[รล]|ผล|พ[รล]|ทร)/;
function tone(th,lead){let s=th.replace(/\*/g,'').replace(/[ก-ฮ][ิุ]?์/g,''),m=(s.match(/[่้๊๋]/)||[''])[0];s=s.replace(/[่้๊๋]/g,'');const pre=/^[เแโใไ]/.test(s)?s[0]:'';if(pre)s=s.slice(1);
 let c=cls(s[0]),i=1;if(lead&&LOW.includes(s[0])&&lead!=='l')c=lead;
 const next=s.slice(1);if((s[0]==='ห'&&LOW.includes(s[1])||s.startsWith('อย')||TWO.test(s))&&(pre?s.length>2||'ไใ'.includes(pre):s.length>2&&!(s[1]==='ว'&&!/[ะ-ู็]/.test(s[2]))))i=2;
 const v=s.slice(i),end=v.replace(/^(ัว|ีย|ือ|็อ|รร|[ะ-ู็]|อ(?=.)|ว(?=.))/,'');let stop,short;
 if(pre==='ไ'||pre==='ใ'||/ำ/.test(v)||pre==='เ'&&v==='า')stop=false,short=false;
 else{const e=end.replace(/[ิุ]$/,'')[0];stop=!!e&&!'งญณนมยรลวฬอา'.includes(e);short=/[ะัิึุ็]/.test(v.replace(/ัว/,''))&&!(pre==='เ'&&/^ิ/.test(v))||/รร/.test(v)||!pre&&(v===''||!/^[ะ-ู็อว]/.test(v));if(!e&&short&&!/รร/.test(v))stop=true}
 return m==='่'?c==='l'?'f':'l':m==='้'?c==='l'?'h':'f':m==='๊'?'h':m==='๋'?'r':stop?c==='l'?short?'h':'f':'l':c==='h'?'r':'m'}
const said=r=>{const d=r.normalize('NFD');return d.includes('\u0300')?'l':d.includes('\u0302')?'f':d.includes('\u0301')?'h':d.includes('\u030c')?'r':'m'};
const START={ก:'g',ข:'k',ค:'k',ฆ:'k',ง:'ng',จ:'j',ฉ:'ch',ช:'ch',ซ:'s',ศ:'s',ษ:'s',ส:'s',ญ:'y',ย:'y',ด:'d',ต:'dt',ถ:'t',ท:'t',ธ:'t',น:'n',ณ:'n',บ:'b',ป:'bp',ผ:'p',พ:'p',ภ:'p',ฝ:'f',ฟ:'f',ม:'m',ร:'r',ล:'l',ว:'w',ห:'h',ฮ:'h',อ:''};
// Said differently from the way they are spelled; each was looked at by hand.
const TRUST=new Set('ญาติ=yâad รวจ=rùad เขา=káo มา=maa บ=boh ริ=rí เส=sà มอ=mǒe ผ=pǒn ล=lá ไหม=mái ก็=gôh'.normalize('NFC').split(' '));
const seen=[];
for(const [title,t] of sets){const rs=rows(t);no(rs.length>=5&&rs.length<=32,`set size ${title} ${rs.length}`);
 for(const r of rs){const [id,sp,rom,en,cl,ex,exr,exe]=r,th=bare(sp);mine.push(r);no(r.length===9,`fields ${id} ${r.length}`);no(/^c_[a-z0-9_]+$/.test(id),'id '+id);no(!ids.has(id),'id twice '+id);ids.set(id,r);no(!thai.has(th),`Thai twice ${th} ${id} ${thai.get(th)}`);thai.set(th,id);
  no(en&&en.length<=75,'meaning '+id);no(!cl||/^\S+ [ก-๛]+$/.test(cl),'counting word '+id);no(ex.includes(th),`example lacks ${th}`);no(exr&&exe,'example '+id);
  const a=sp.split('/'),b=plain(rom).split('-');if(a.length!==b.length){bad.push('syllables '+id);continue}
  let lead='';a.forEach((x,i)=>{const y=x.replace(/\*/g,''),want=tone(y,lead),key=y+'='+b[i];const c=y.replace(/^[เแโใไ]/,''),st=c[0]==='ห'&&LOW.includes(c[1])&&!(c.length===2&&!/^[เแโใไ]/.test(y))?START[c[1]]:c.startsWith('อย')?'y':/^ทร/.test(c)?'':START[c[0]];
   if(want!==said(b[i])||!b[i].normalize('NFD').startsWith(st)){seen.push(key);if(!TRUST.has(key))bad.push(`tone or sound ${th}: ${key}, by spelling ${want}`)}
   lead=y.length===1&&y!=='ก'?cls(y):''})}}
// ranks for every common word, old and new
const common=Object.values(all.COMMON_SETS).flatMap(rows);for(const r of common)no(all.R[r[0]]>0&&Number.isInteger(all.R[r[0]]),'rank '+r[0]);for(const k in all.R)no(common.some(r=>r[0]===k),'rank for nothing '+k);
// one English meaning, one word
const en={};for(const r of mine)if(!all.J.has(r[0])){no(!en[r[3]],`same meaning ${r[0]} ${en[r[3]]}`);en[r[3]]=r[0]}
// two spare sentences each, new ones, with the word in them
const ex={};for(const r of MORE.ex.flatMap(rows)){no(r.length===4&&r.every(Boolean),'sentence row '+r);(ex[r[0]]??=[]).push(r)}
for(const r of mine){const e=ex[r[0]]||[],th=bare(r[1]);no(e.length===2,`sentences ${r[0]} ${e.length}`);no(new Set([r[5],...e.map(x=>x[1])]).size===e.length+1,'sentence twice '+r[0]);for(const x of e)no(x[1].includes(th),`sentence lacks ${th}: ${x[1]}`)}
for(const k in ex)no(mine.some(r=>r[0]===k),'sentences for nothing '+k);
// job questions
for(const id of all.J){const j=MORE.jobs[id],w=mine.find(r=>r[0]===id);no(w&&j,'job '+id);if(!w||!j)continue;const th=bare(w[1]);no(j.why&&j.which.length>=2&&j.place.length>=2,'job has too little '+id);
 for(const q of j.which){no(q.en&&q.lines.length===3&&new Set(q.lines.map(l=>l[0].replace(/ /g,''))).size===3&&new Set(q.lines.map(l=>N(l[1]))).size===3&&q.lines.every(l=>l[0]&&l[1]),`lines ${id} ${q.en}`);no(q.lines[0][0].includes(th),`right line lacks ${th}: ${q.en}`)}
 for(const p of j.place){no(p.en&&p.th.length>=1&&p.th.length===p.rom.length&&p.th.every(Boolean)&&p.rom.every(Boolean),`pieces ${id} ${p.en}`);no(Number.isInteger(p.at)&&p.at>=0&&p.at<=p.th.length,`place ${id} ${p.en}`)}
 no(new Set([...j.which,...j.place].map(q=>q.en)).size===j.which.length+j.place.length,'question twice '+id)}
for(const id in MORE.jobs)no(all.J.has(id),'questions for no job word '+id);
// house style
const text=JSON.stringify([mine,MORE]);for(const [re,m] of [[/[a-z]'[a-z]/,'straight apostrophe'],[/!/,'exclamation mark'],[/[\u{1F000}-\u{1FFFF}]/u,'picture character'],[/(dtàd|sà) phǒm/,'ผม for hair, which turns into “I” for women']])no(!re.test(text),m+' '+(text.match(re)||''));
for(const k of TRUST)no(seen.includes(k),'no longer needed in TRUST '+k);
if(process.argv[2]==='list')console.log(JSON.stringify([...new Set(seen)]));
console.log(`${sets.length} sets, ${mine.length} words, ${all.J.size} job words, ${MORE.ex.flatMap(rows).length} sentences, ${new Set(seen).size} sounds taken on trust`);
console.log(sets.map(([k,t])=>k+': '+rows(t).length).join('; '));
if(bad.length){console.log('FAIL '+bad.length+'\n'+bad.join('\n'));process.exitCode=1}else console.log('OK');
