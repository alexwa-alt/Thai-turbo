/* ---------- moving between levels: how you are getting on, one suggestion at a time, and Easier or Harder for just this turn ---------- */
// The game never changes your level by itself. It keeps the answers you gave at this level, right first time or not, and offers a move.
// Saved: moves.s3 is speaking level 3, moves.r2 reading level 2: {from: when you started at it, l:[one row per day and device {k, d, r:'1101…'}]}.
// moves: {at: when you last answered a suggestion, wait: days to leave you alone, no: {'s+':1}}. moves.left: {n: conversations in a row closed early, at: the last one}.
// words: how many words somebody should have met before level 2, and before level 3, is suggested
const MOVE={words:[0,80,250,0,0],up:.85,down:.6,enough:40,days:3,last:30,week:7,no:14,left:2};
const mvKey=k=>`moves.${k}${k==='s'?spLevel():rdLevel()}`;
const mvRows=k=>{const x=keep(mvKey(k)),f=(x.from||0).toString(36);return (x.l||[]).filter(r=>r.k.endsWith('.'+f))};
// ok: right first time. kind: s for speaking and listening, r for reading. Turns made easier or harder don't count.
function tried(ok,kind='s'){if(bend||ord?.bent&&screen==='order')return;const key=mvKey(kind),x=keep(key),k=`${today()}.${device()}.${(x.from||0).toString(36)}`,l=(x.l||[]).filter(r=>r.k!==k),r=(x.l||[]).find(r=>r.k===k);
 S.x[key]={...x,l:[...l,{k,d:today(),r:((r?.r||'')+(ok?1:0)).slice(-80)}].slice(-20),t:now()}}
const READSKILL=new Set(['read','lword']), triedCard=(k,ok)=>{const s=parts(k)[1];tried(ok,SYM.has(s)||READSKILL.has(s)?'r':'s')};
const ratio=s=>s?[...s].filter(c=>c==='1').length/s.length:0;
function leftEarly(c){if(!c||c.done||c.bend||keep('moves.left').at===c.at)return;setKeep('moves.left',{n:(keep('moves.left').n||0)+1,at:c.at})}
// What to suggest now, or nothing
function moveFor(){const m=keep('moves');if(!on('moves')||!S.set.lvl||firstOn()||m.at&&now()-m.at<(m.wait||MOVE.week)*DAY)return null;
 for(const k of ['s','r']){if(k==='r'&&!S.set.rd)continue;const lv=k==='s'?spLevel():rdLevel(),rows=mvRows(k),all=rows.map(r=>r.r).join(''),end=all.slice(-MOVE.last),no=m.no||{};
  const low=k==='r'?2:1,ready=k==='s'?wordsMet()>=MOVE.words[lv]:lv===2&&LETTERS.filter(l=>knows(l.c)).length>=24||lv>2&&LETTERS.every(l=>knows(l.c));
  if(lv>low&&!no[k+'-']&&(end.length===MOVE.last&&ratio(end)<MOVE.down||k==='s'&&(keep('moves.left').n||0)>=MOVE.left))return {k,to:lv-1,d:'-'};
  if(lv<5&&(k==='s'||lv>1)&&ready&&!no[k+'+']&&all.length>=MOVE.enough&&new Set(rows.map(r=>r.d)).size>=MOVE.days&&ratio(all)>=MOVE.up)return {k,to:lv+1,d:'+'}}
 return null}
const MOVES={'s+':['','','you finish your own replies, and hear a line before you read it','English is hidden until you ask for it, and you answer people in your own words','people use a wider range of everyday words','people talk to you as they would to another Thai person'],
 's-':['','you choose what to say from two replies','every line has English under it','people keep to short, common lines','help is only a tap away'],
 'r+':['','','','you read whole words, with the sounds a tap away','you read sentences first and check the sounds after','stories come in script only'],
 'r-':['','','you practise one symbol at a time','the sounds are a tap away','you can check the sounds and the meaning']};
const mvName=m=>m.k==='s'?`speaking level ${m.to}, ${SPEAKS[m.to-1].n}`:`reading level ${m.to}, ${READS5[m.to-1][0]}`;
const moveCard=()=>{const m=moveFor();return m?`<div class="hello mv"><div><strong>${m.d==='+'?`Ready for ${mvName(m)}?`:`Would ${mvName(m)}, suit you better?`}</strong><span>${m.d==='+'?'You’ve been getting most things right first time.':'The last few goes looked like hard work.'} At level ${m.to}, ${MOVES[m.k+m.d][m.to]}. You keep everything you’ve learnt.</span></div><p><button data-act="move-yes">Try it</button><button class="soft" data-act="move-later">Not now</button><button class="link" data-act="move-never">Don’t suggest this again</button></p></div>`:''};
// Every change of level goes through here. The older setting is written too, for a device with an older copy. A voice speed you chose yourself is left alone.
function newLevel({sp,rd}){const was=S.set.lvl?spLevel():0,set={...S.set,t:now()};
 if(sp){Object.assign(set,{sp,lvl:OLDLVL[sp]});if(sp!==was&&S.set.rate===(was?usual(was):.85))set.rate=usual(sp)}
 const read=rd&&rd!==S.set.rd;
 // Symbols marked as known only because of an answer in setup, never practised, become lessons again for somebody who now wants to learn them one at a time.
 if(read&&rd===2&&nextLetter()<0)for(const l of LETTERS){const g=S.gr[l.c];if(g?.kept&&!g.first&&!g.r&&!S.cards[l.c+'.letter']?.reps)S.gr[l.c]={...g,ok:0,met:0,kept:0,z:now(),t:now()}}
 if(rd)set.rd=rd;S.set=set;for(const k of [sp&&sp!==was&&'s',read&&'r'])if(k&&(was||k==='r'))S.x[mvKey(k)]={from:now(),l:[],t:now()};if(sp&&sp!==was)S.x['moves.left']={n:0,t:now()};if(read)settle()}
const answered=(wait,o)=>{setKeep('moves',{at:now(),wait,...o});render()};
Object.assign(EXTRA,{'move-yes':()=>{const m=moveFor();if(!m)return render();newLevel(m.k==='s'?{sp:m.to}:{rd:m.to});answered(MOVE.week);toast(`You’re at ${mvName(m)}. You can change it in the Menu at any time.`)},
 'move-later':()=>{setKeep('moves.left',{n:0});answered(MOVE.no);toast('All right. Your level stays as it is.')},'move-never':()=>{const m=moveFor();answered(MOVE.week,m&&{no:{...keep('moves').no,[m.k+m.d]:1}});toast('It won’t be suggested again. You can still change your level in the Menu.')}});
feature({id:'moves',title:'Level suggestions',about:'Offers a new level when things look too easy or too hard.'});

/* Easier and Harder: this turn only. bend is in src/05b, and goes back to 0 as soon as you leave the activity */
const BENDS={hunt:['meaning','listen','once'],scene:['choices','en','first']};
const bendTo=lv=>{bend=lv-spLevel()};
// The next level in that direction that would make a difference here, or 0
const bendNext=(k,d)=>{const at=playLevel();for(let v=at+d;v>0&&v<6;v+=d)if(BENDS[k].some(g=>GETS[g][v-1]!==GETS[g][at-1]))return v;return 0};
const chatNext=(d,easy)=>{if(easy){const v=ez.how+d;return v<3?v:sample?3:0}const at=playLevel(),v=at+d;return v>5?0:d<0&&at<=3?ownTalk(chat.id)?0:Math.min(2,at):v};
// Orders get shorter or longer first. Past three things, you hear them only once; before one thing, the numbers are written out.
const orderNext=d=>d<0?gets('once')?4:ord.lv>1?ord.lv-1:playLevel()>1?1:0:ord.lv<3?ord.lv+1:gets('once')?0:5;
const nextFor=(k,d)=>k==='chat'||k==='easy'?chatNext(d,k==='easy'):k==='order'?orderNext(d):bendNext(k,d);
const bendLinks=k=>`<p class="bend">${[[-1,'Easier'],[1,'Harder']].filter(([d])=>nextFor(k,d)>0).map(([d,t])=>`<button class="link" data-act="bend" data-k="${k}" data-d="${d}">${t}</button>`).join('')}</p>`;
EXTRA.bend=b=>{const k=b.dataset.k,d=+b.dataset.d,v=nextFor(k,d);if(!v)return;
 if(k==='hunt'){bendTo(v);render();return huntSay()}
 if(k==='scene'){bendTo(v);return sceneNext()}
 if(k==='order'){if(v>3||d<0&&ord.lv===1)bendTo(v);else ord.lv=v;ord.bent=1;return nextOrder()}
 if(k==='easy'){const id=ez.id;bendTo(v);return v<3?easyStart(id,1,1):keptChat(id)?carryOn(id):startTalk(id,1)}
 chat.draft=$('#line')?.value||'';if(d<0&&playLevel()<=3){const id=chat.id;keepChat(chat);chat=null;bendTo(v);return easyStart(id,1,1)}
 chat.bend=v-spLevel();paintChat();toast(d<0?'The next lines will be simpler.':'The next lines will be harder.')};
