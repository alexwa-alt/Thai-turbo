{
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const now=()=>Date.now(), MIN=6e4, DAY=864e5, today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const SESSION=20;

/* ---------- words ---------- */
const parse=(t,isNew,place='farm')=>t.trim().split('\n').map(r=>{const [id,th,rom,en,cl,ex,exr,exe,note]=r.split('|');
 return {id,isNew,place,syl:th.split('/').map((s,i)=>({th:s.replace('*',''),hidden:s.includes('*'),rom:rom.split('-')[i]})),th:th.replace(/[/*]/g,''),rom:rom.replace(/\{([^:]+):.\}/g,'$1'),en,cl,ex,exr,exe,note}});
const WORDS=[...parse(NOTES_WORDS,false),...parse(NEW_WORDS,true),...Object.entries(PLACE_WORDS).flatMap(([p,t])=>parse(t,true,p)),...Object.entries(COMMON_SETS).flatMap(([set,t])=>parse(t,true,'common').map(w=>({...w,set,draft:1})))];
const READS=parse(READ_WORDS,false), RW=[...WORDS,...READS], BY=Object.fromEntries(RW.map(w=>[w.id,w])); // READS: words you already say, for reading practice only
const word=id=>BY[id]||(S.mine[id]&&{id,mine:true,syl:[],...S.mine[id]});
const allWords=()=>[...WORDS,...Object.keys(S.mine).filter(k=>!S.mine[k].gone).map(word)];

/* ---------- how the learner speaks: phǒm and khráb, or chǎn and khâ (S.set.me is 'm' or 'f') ---------- */
const WAYS={m:{i:'phǒm',end:'khráb',th:'สวัสดีครับ ผมเพิ่งย้ายมา',rom:'sà-wàd-dee khráb. phǒm pôeng yáai maa',rule:'They call themselves phǒm and end politely with khráb.'},
 f:{i:'chǎn',end:'khâ',th:'สวัสดีค่ะ ฉันเพิ่งย้ายมา',rom:'sà-wàd-dee khâ. chǎn pôeng yáai maa',rule:'They call themselves chǎn and end politely with khâ, or khá in questions and after ná.'}};
const me=()=>WAYS[S.set.me]||WAYS.m;
const THEIRS=new Set(['sathaanii','taangduan','sensign','laeghohng']); // examples said to you by someone else, so they stay as they are
// The word lists are written with phǒm and khráb. This turns a line you would say into its chǎn and khâ version.
function asShe(th,rom){const q=/ไหม(?!้)|ไหน|อะไร|หรือเปล่า|เท่าไหร่|เมื่อไหร่|กี่|ยังไง|ใคร|ทำไม|เหรอ|หรือยัง|ซ้ายหรือขวา/.test(th),self=/(^|\s)ph?ǒm(?![\p{L}\p{M}-])/gu,mine=self.test(rom);
 return [(mine?th.replaceAll('ผม','ฉัน'):th).replaceAll('นะครับ','นะคะ').replaceAll('ครับ',q?'คะ':'ค่ะ'),rom.replace(self,'$1chǎn').replaceAll('ná khráb','ná khá').replaceAll('khráb',q?'khá':'khâ')]}
let spoken='m';
function speakAs(){const k=S.set.me==='f'?'f':'m';if(k===spoken)return;spoken=k;for(const w of RW){if(!w.ex||!w.exr||THEIRS.has(w.id))continue;w.own??=[w.ex,w.exr];[w.ex,w.exr]=k==='f'?asShe(...w.own):w.own}}

