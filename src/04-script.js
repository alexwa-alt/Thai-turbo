/* ---------- script ---------- */
const okOf=c=>S.gr[c]?.ok||0, met=c=>!!S.gr[c]?.met, knows=c=>okOf(c)>=3;
const addOk=c=>{S.gr[c]={...S.gr[c],ok:okOf(c)+1,t:now()}};
// The ladder for one symbol, easiest first. Each rung is a card of its own, so each is spaced out over days by itself.
// The lesson covers the first rungs and opens the next symbol ("knows"). A right answer on a later day makes it "learnt".
// The rarest symbols (see:1 in game/words.js) have no writing rung.
const SYM=new Set(['letter','lname','lspot','lfind','lwrite']), RUNG={letter:'Know its sound',lname:'Know its name',lspot:'Spot it in any lettering',lfind:'Pick it from its sound',lwrite:'Write it from memory'};
const rungs=l=>[...SYM].filter(s=>(s!=='lname'||!l.kind)&&(s!=='lwrite'||!l.see)), run=(c,s)=>S.gr[c]?.r?.[s]||0;
const learnt=c=>knows(c)&&(!S.gr[c].first||!!S.gr[c].kept);
function openRung(l){if(!knows(l.c))return;const rs=rungs(l),i=rs.findIndex(s=>!S.cards[l.c+'.'+s]);if(i<0||rs[i]==='lwrite'&&S.gr[l.c].first&&run(l.c,'lfind')<2)return;S.cards[l.c+'.'+rs[i]]=fresh(now()+8*60*MIN)}
function climb(c,s,ok){S.gr[c]={...S.gr[c],r:{...S.gr[c]?.r,[s]:ok?run(c,s)+1:0},t:now()};if(ok){if(S.gr[c].first&&S.gr[c].first!==today())S.gr[c].kept=1;openRung(LETTERS.find(l=>l.c===c))}}
// Symbols that are easy to mix up. Some are not taught yet, but they make good decoys when you search for one.
const LOOK=['บปษ','ดคตศ','ถภก','ผฝพฟ','ขชซบ','ทหมน','วรธ','อฮ','ลส','งวจ','ยญผ','เแ','\u0e35\u0e34\u0e37\u0e36','ไใโ','\u0e39\u0e38','\u0e48\u0e49\u0e4a\u0e4b','าว','ณถฌ','\u0e31\u0e49\u0e4c','\u0e47\u0e49\u0e4a'];
// One way only: ำ is easy to take for า, but a grid that asks for every า shouldn’t hold one that is part of ำ.
// The rare ones are listed the same way, so they don’t crowd out the common look-alikes of an everyday letter.
const LOOK1={'\u0e33':'าะ','ณ':'น','ภ':'ฎฤ','ญ':'ณฌ','ฉ':'นณค','ฐ':'ธร','ๆ':'กฤ','ฎ':'ฏภถ','ฏ':'ฎภฐ','ฆ':'มซ','ฑ':'ทฆ','ฒ':'ตณฌ','ฌ':'ญ','ฬ':'พฟ','ฤ':'ถภ'}, twins=c=>new Set((LOOK.filter(g=>g.includes(c)).join('')+(LOOK1[c]||'')).replaceAll(c,''));
// Symbols that can’t stand alone: they are shown on a silent อ
const HUNG=/[\u0e31\u0e33-\u0e3a\u0e47-\u0e4e]/;
const char=c=>HUNG.test(c)?`<span class="car">อ${c}</span>`:c;
// Wrong answers for a symbol: look-alikes you have met, then others you have met, and only then the next few to be taught.
function decoys(l,f,ok=()=>true){const sort=x=>x.kind?sounded(x)?1:2:0,t=twins(l.c),m=shuffle(LETTERS.filter(x=>x!==l&&met(x.c)&&ok(x))),a=[...m.filter(x=>t.has(x.c)),...m.filter(x=>!t.has(x.c)&&sort(x)===sort(l)),...m.filter(x=>!t.has(x.c)&&sort(x)!==sort(l))],own=others([],f,l,3,a);
 return own.length>1?own:[...own,...others(LETTERS.filter(x=>x!==l&&!met(x.c)&&ok(x)).slice(0,4),f,l,2-own.length)]}
const FACES=['','sans','serif'], lettering=(c,s)=>S.set.signs?'sans':run(c,s)>1?FACES[Math.random()*3|0]:'';
const KIND={vowel:'a vowel',tone:'a tone mark',short:'a mark that shortens',silent:'a mark that silences',repeat:'a mark that repeats a word'}, sounded=l=>!l.kind||l.kind==='vowel'; // the other kinds change a sound but have none of their own
const meansOf=l=>l.of?`${esc(l.name.split(' ')[1])} means ${esc(l.of)}`:'';
const REPEAT='ๆ'; // means “say that again”: it says something only next to the word it follows
const readableBy=(w,f)=>w.syl.length>0&&w.syl.every(s=>!s.hidden&&[...s.th].every(f));
const readable=w=>readableBy(w,knows);
const nextLetter=()=>LETTERS.findIndex(l=>!knows(l.c));
const letterOpen=i=>i<=nextLetter()||nextLetter()<0;
// The gradual word: known consonants replace their romanised letters; a syllable turns fully Thai once all of it is known.
function tokens(w){if(!w.syl.length)return [{t:w.rom}];const out=[];let prev=null;
 for(const s of w.syl){const full=!s.hidden&&[...s.th].every(knows)&&(s.th!==REPEAT||!!prev);if(prev!==null&&!(prev&&full))out.push({t:'-'});
  if(full)out.push({t:s.th,th:1});else for(const m of s.rom.matchAll(/\{([^:]+):(.)\}|[^{]+/g))out.push(m[2]?(knows(m[2])?{t:m[2],th:1}:{t:m[1]}):{t:m[0]});prev=full}
 return out}
const hy=w=>`<span class="hy" aria-label="${esc(w.rom)}">${tokens(w).map(x=>x.th?`<b lang="th">${esc(x.t)}</b>`:esc(x.t)).join('')}</span>`;
const sign=id=>tokens(BY[id]).map(x=>`<tspan${x.th?' class="th"':''}>${esc(x.t)}</tspan>`).join('');
const glyph=l=>l.mark?`<span class="car">อ${l.c}</span>`:l.c;
function unlockReads(){let n=0;for(const w of RW)if(readable(w)&&!S.cards[w.id+'.read']&&(w.id.startsWith('r_')||S.intro[w.id]||S.sort[w.id]&&S.sort[w.id].v!=='new'))S.cards[w.id+'.read']=fresh(now()+(n++/10|0)*DAY)} // ten at once at most, in case many symbols open together

