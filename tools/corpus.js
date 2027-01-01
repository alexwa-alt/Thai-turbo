// What a player is shown, conversation by conversation, in the order they play them. Used by tools/recurrence.js, tools/level1.js, tools/word-plan.js and tests/recur.js.
// Play order: the essentials path, then the stories (housewarming, trip, café, family side quest), then every other conversation in the order it's listed in the game.
// Level 1 view: the easy chat (MORE.begin), the lesson at level 1 (MORE.loops, hands, scenes) and the story scenes before it. All levels: every scripted line.
// Not counted: lines Claude makes up, the café notebook, the Thai voice's answers in Extra practice.
const fs=require('fs'),path=require('path');
const ESSENTIALS=['hdoor','taxi','cafe','food','super','condo']; // delivery rider, taxi, drink, meal, shopping and paying, a problem with your flat

// Runs inside the game (g.ev), so it uses nothing from out here.
const grab=(essentials,allLevels)=>{
 const pick=(o,out=[],seen=new Set())=>{if(o&&typeof o==='object'&&!seen.has(o)){seen.add(o);if(typeof o.th==='string'&&typeof o.rom==='string')out.push([o.th,o.rom]);for(const v of Object.values(o))pick(v,out,seen)}return out};
 const word=w=>typeof w==='string'?BY[w]:w, order=[...essentials],story={},before={};
 for(const s of STORIES)for(const e of s.eps){let wait=[],last='';for(const x of e.steps){if(x.t==='words'||x.t==='scene')wait.push(x);if(x.t==='talk'){last=x.id;story[last]??=s.id;(before[last]??=[]).push(...wait);wait=[];if(!order.includes(last))order.push(last)}}
  if(last)before[last].push(...wait)}
 for(const t of TALKS)if(!order.includes(t.id))order.push(t.id);
 return order.map(id=>{const t=talkOf(id),L=MORE.loops[id],B=MORE.begin[id],E=MORE.easy[id],H=MORE.hands?.[id],C=MORE.scenes?.[id];
  const steps=before[id]||[],scenes=steps.filter(x=>x.t==='scene').map(x=>MORE.cafe.scenes[x.id]||MORE.family.scenes[x.id]),eps=steps.filter(x=>x.t==='scene').map(x=>MORE.cafe.eps[x.id]||MORE.family.eps[x.id]);
  const stepWords=steps.filter(x=>x.t==='words').flatMap(x=>cafeWords(x));
  let lines,l1=[];
  // A short lesson has only its words, an example for some of them, and the line you say at the end
  if(L?.short){l1=L.words[0];lines=pick([...l1,L.reply?.[0].l,...l1.map(x=>L.how?.[x.th||x]?.say)])}
  else if(L){const w=L.words[0],n=w.map(x=>x.th?x.rom:x);l1=[...w,...L.then[0].words||[]];
   lines=pick([L.q[0],L.warm?.[0],L.play.rounds[0],L.reply[0].l,L.then[0],L.twist.t.map(x=>[x.q,x.o?.[0]]),H?.at[0].map(x=>x.q),C?.at[0],...n.map(k=>L.how[k]?.say),...['see',...n].map(k=>L.tips?.[k]?.[2])])}
  else lines=[];
  lines.push(...pick([B&&B.t,B&&B.extra,scenes,eps,stepWords.map(word)]));
  if(allLevels)lines.push(...pick([t,L,H,C,B,E,ROLES[id]]));
  const taught=[...t.words,...stepWords,...B?[...B.learn,...B.extra]:[],...l1,...allLevels&&L?L.words.flat():[]].map(word).filter(Boolean);
  const level1=new Set([...stepWords,...B?[...B.learn,...B.extra]:[],...l1].map(word).filter(Boolean).map(w=>w.th));
  return {id,title:t.title,who:t.who,at:talkAt(t),group:essentials.includes(id)?'essentials':story[id]||'other',
   taught:taught.map(w=>({th:w.th,rom:w.rom,en:w.en,l1:level1.has(w.th)})),lines}})};

const clean=s=>' '+s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{M}\-]+/gu,' ').replace(/(^| )([^ -]+)-\2(?= |$)/g,'$1$2 $2').trim()+' ';
const has=(talk,w)=>talk.lines.some(([th,rom])=>th.includes(w.th)&&clean(rom).includes(clean(w.rom)));

// Every word taught, where it's first taught, and the conversations it's needed in from then on
function count(talks){const words=new Map();
 talks.forEach((t,i)=>{for(const w of t.taught){const k=w.th+'|'+clean(w.rom).trim();if(!words.has(k))words.set(k,{key:k,th:w.th,rom:w.rom,en:w.en,first:i,l1:false});if(w.l1)words.get(k).l1=true}});
 for(const w of words.values())w.in=talks.map((t,i)=>i).filter(i=>i===w.first||i>w.first&&has(talks[i],w));
 return [...words.values()]}

// Everyday: better rank of 3,000 or less in docs/learning/word-frequency.md, plus compounds the lists split up or miss
const COMPOUNDS='เช็คบิล หวานน้อย เติมเงิน เงินสด เงินย่อย ค่าไฟ คิวอาร์โค้ด รถติด หาไม่เจอ ท้องเสีย เป็นไข้ เจ็บคอ น้ำมูกไหล ยาแก้ไอ ซักผ้า ล้างจาน คืนของ เลขห้อง ห้องลอง วันเสาร์ วันอาทิตย์ ห้องครัว'.split(' ');
const ranks=()=>new Map(fs.readFileSync(path.join(__dirname,'../docs/learning/word-frequency.md'),'utf8').split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(c=>c.length>7&&/[฀-๿]/.test(c[1]))
 .map(c=>[c[1],Math.min(...[c[4],c[5]].map(x=>+x.replace(/,/g,'')||Infinity))]));
const everyday=(R=ranks())=>w=>COMPOUNDS.includes(w.th)||R.get(w.th)<=3000;

const load=async(g,all)=>g.ev(grab,ESSENTIALS,!!all);
module.exports={ESSENTIALS,COMPOUNDS,grab,load,clean,has,count,ranks,everyday};
