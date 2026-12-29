/* ---------- subtitles that show only new and hard words: S.set.subs is true (all), 'hard' or false (off) ---------- */
// A word counts as learnt when it is being held in memory for a week or more, not when it has only been met. The polite endings and "I" have no card,
// so they are hidden once ten other words are learnt. A dash tapped three times is written out again until the word has been reviewed twice more.
// Saved: hard.n {Thai word: [taps, reviews done at the last tap]}
const HARD_DAYS=7, HARD_TAPS=3, HARD_FREE=new Set(['phǒm','chǎn','khráb','khâ','khá']);
const heldFor=id=>{const c=S.cards[id+(isJob(id)?'.job':'.hear')];return c?.state===2?c.stability||0:0};
let byRom=null;
const cardFor=(k,th)=>{if(!byRom){byRom=new Map;for(const w of RW){const r=wkey(w.rom);byRom.has(r)?byRom.get(r).push(w):byRom.set(r,[w])}}
 const l=(byRom.get(k)||[]).filter(w=>th.includes(w.th)).map(w=>w.id);for(const id in S.mine){const m=S.mine[id];if(!m.gone&&wkey(m.rom||'')===k&&th.includes(m.th))l.push(id)}return l.sort((a,b)=>heldFor(b)-heldFor(a))[0]};
const repsOf=id=>id?S.cards[id+(isJob(id)?'.job':'.hear')]?.reps||0:0, thOf=(id,k)=>id?word(id).th:k;
function hides(k,th){const id=cardFor(k,th);if(HARD_FREE.has(k)?Object.keys(S.cards).filter(c=>/\.(hear|job)$/.test(c)&&heldFor(parts(c)[0])>=HARD_DAYS).length<10:!id||heldFor(id)<HARD_DAYS)return false;const [n,r]=keep('hard.n')[thOf(id,k)]||[0,0];return n<HARD_TAPS||!!id&&repsOf(id)>=r+2}
// What has been opened on this screen, so a conversation that is drawn again leaves it open: {place, line: Set of word numbers, or 'all'}
let opened={at:'',l:{}};const openAt=()=>`${screen}|${place}|${hunt?.i??''}`;
const openFor=th=>opened.at===openAt()&&opened.l[th], openMark=(th,v)=>{if(opened.at!==openAt())opened={at:openAt(),l:{}};v==='all'||opened.l[th]==='all'?opened.l[th]='all':(opened.l[th]??=new Set).add(v)};
const lenOf=t=>Math.max(3,Math.min(14,[...t.normalize('NFC')].length));
function hardLine(l){const o=openFor(l.th);let i=-1,n=0;if(o==='all')return tapLine(l,hardTip());
 const h=tapLine({...l,dash:t=>{i++;if(o&&o.has(i)||!hides(wkey(t),l.th))return '';n++;return `<button class="w dash" data-act="undash" data-i="${i}" data-k="${esc(t)}" aria-label="Show word ${i+1}" style="--n:${lenOf(t)}"></button>`}},hardTip());
 return n?h.replace(/<\/div>$/,'<button class="link hard-all" data-act="undash-all">Show the whole line</button></div>'):h}
const hardTip=()=>S.set.tapped?'':'<span class="hint tip">Tap any word for its meaning</span>';
const lineOfBox=b=>{const {th,rom,en}=b.closest('.taps').dataset;return {th,rom,en}};
Object.assign(EXTRA,{undash:b=>{const l=lineOfBox(b),t=b.dataset.k,k=wkey(t),id=cardFor(k,l.th),key=thOf(id,k),[n,r]=keep('hard.n')[key]||[0,0],box=b.closest('.taps'),nb=b.parentNode;
  openMark(l.th,+b.dataset.i);const again=n>=HARD_TAPS;setKeep('hard.n',{[key]:[again?1:n+1,repsOf(id)]});b.outerHTML=wordBtn(t,l);const w=nb.querySelector('.w');w.focus({preventScroll:true});if(!box.querySelector('.dash'))box.querySelector('.hard-all')?.remove()},
 'undash-all':b=>{const l=lineOfBox(b),box=b.closest('.taps');openMark(l.th,'all');box.outerHTML=tapLine(l,hardTip()).replace('<b class="sub">','<b class="sub" data-now>');const s=$('[data-now]');s.removeAttribute('data-now');s.querySelector('.w')?.focus({preventScroll:true})}});
const subsPick=()=>{const v=S.set.subs==='hard'?'hard':S.set.subs?'on':'off';return `<fieldset class="subs3"><legend>Romanised subtitles when people speak</legend>${[['on','Every word'],['hard','Only new and hard words. The ones you’ve learnt are dashes'],['off','Off, until you ask']].map(([k,t])=>`<label class="set"><input type="radio" name="subs" value="${k}" ${k===v?'checked':''}> ${t}</label>`).join('')}</fieldset>`};
$('#sheet').addEventListener('close',()=>{opened={at:'',l:{}}});
