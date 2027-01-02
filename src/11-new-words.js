/* ---------- 1. sort ---------- */
let sortHist=[];
function sortNext(){const l=unsorted(),w=l[0];if(!w){save();render();return sheet('done','All checked',`<p class="lead">The game now knows where to start.</p><ul class="tally">${[['know','You know well'],['shaky','To firm up'],['new','To learn']].map(([k,t])=>`<li><strong>${Object.values(S.sort).filter(x=>x.v===k).length}</strong> ${t}</li>`).join('')}</ul><button class="go" data-act="${due().length?'water':'close'}">${due().length?'Review the shaky ones':'Done'}</button>`)}
 sheet('sort',`Do you know this? ${l.length} left`,`<div class="card"><div class="rom">${hy(w)}</div>${spk(w.th)}<button class="soft" data-act="reveal">Show meaning</button><p class="ans" hidden>${esc(w.en)}</p></div>
 <div class="row3"><button data-act="sorted" data-v="new" data-id="${w.id}">New to me</button><button data-act="sorted" data-v="shaky" data-id="${w.id}">Shaky</button><button data-act="sorted" data-v="know" data-id="${w.id}">I know it</button></div><p class="hint">${sortHist.length?'<button class="link" data-act="unsort">Undo last</button> · ':''}Choose “I know it” only if you could use it in conversation.</p>`)}
function sorted(id,v){const was={};for(const s of ['hear','say','read'])was[s]=S.cards[`${id}.${s}`];S.sort[id]={v,t:now()};sortHist.push([id,was]);
 if(v==='know')for(const s of ['hear','say'])grade(`${id}.${s}`,R.Easy);
 if(v==='shaky')for(const s of ['hear','say'])S.cards[`${id}.${s}`]=was[s]?{...was[s],due:Math.min(was[s].due,now()),t:now()}:fresh(); // you may have met it already, in a conversation
 save();sortNext()}
function unsort(){const [id,was]=sortHist.pop()||[];if(!id)return;delete S.sort[id];for(const s in was)if(was[s])S.cards[`${id}.${s}`]={...was[s],t:now()};else delete S.cards[`${id}.${s}`];save();sortNext()}

/* ---------- 2. meet new words ---------- */
let meet=null;
// A beginner's card for a word whose full meaning takes some explaining: MORE.plain has the one meaning they need now
const plainWord=w=>w&&spLevel()<3&&self.MORE?.plain?.[w.id]?{...w,note:'',...MORE.plain[w.id]}:w;
const wordPic=id=>{const b=PIC[id];if(!b)return '';if(SMALL.has(id)||!SPRITE[id])sprites(2).catch(()=>{});return `<svg class="wpic" viewBox="${-b[2]/2-6} ${-b[3]/2-6} ${b[0]/2+12} ${b[1]/2+12}" aria-hidden="true">${pic(id)}</svg>`};
// Words close to ones you know come first, so the two can be compared while the old one is in mind. A beginner starts with the place's most useful words instead.
function startMeet(p,k){k=Math.min(k,gets('meet'));if(nudge(p,k))return;const top=spLevel()<3&&WELCOME.first[p]?.ids||[],l=(p==='common'?commonNext():[...new Set([...top.map(word),...placeWords(p)])]).filter(w=>!known(w.id)),q=(p==='common'||top.some(id=>!known(id))?l:gets('rare')?[...l].sort((a,b)=>b.syl.length-a.syl.length):[...l.filter(linked),...l.filter(w=>!linked(w))]).slice(0,k);if(p!=='common')travel(p);if(!q.length)return;meet={q,i:0,p};meetCard()}
// Under each new word: how to read the spelling, and a way past the words for somebody who knows them
const meetLinks=()=>`<p class="meet-l"><button class="link" data-act="ears">How do I read these spellings?</button>${meet.easy?`<button class="link" data-act="easy-go" data-id="${meet.then}" data-ready="1" data-asked="1">I know these. Start the conversation</button>`:''}</p>`;
function meetFor(id){const t=TALKS.find(x=>x.id===id);meet={q:t.words.filter(w=>!known(w)).map(word),i:0,p:talkAt(t),then:id};meetCard()}
function meetCard(){const w=plainWord(meet.q[meet.i]);if(!w){const all=meet.q,soft=meet.easy||meet.plain,odd=x=>soft&&(x.extra||isJob(x.id)),q=[...shuffle(all).map(x=>odd(x)?pcKey(x)+'.plain':x.id+(isJob(x.id)?'.job':'.hear')),...shuffle(all.filter(x=>soft||!isJob(x.id))).map(x=>odd(x)?pcKey(x)+'.plainb':x.id+'.back')]; // Thai to English, then English to Thai
  const fit=all.filter(x=>!x.extra&&linked(x)).flatMap(w=>{const g=linksOf(w.id).find(g=>knownIn(g).length>1),o=shuffle(knownIn(g).filter(x=>x.id!==w.id))[0];return [w.id+'.fit',o.id+'.fit']});
  const {then,easy,plain}=meet;mark('meet',meet.p);save();if(easy&&!q.length)return easyStart(then,0,1,1);if(plain&&!q.length){render();return sheet('done','New words met',`<p class="lead">You’re ready for the next step.</p>${qFoot()}`)}startSession([...q,...easy||plain?[]:shuffle([...new Set(fit)]).slice(0,6)],'New words: quick check',1);ses.then=then;ses.easy=easy;return}
 if(isJob(w.id)&&!meet.easy&&!meet.plain)return jwMeet(w);
 const near=linksOf(w.id).filter(g=>g.m.some(x=>x.id!==w.id&&known(x.id)));
 sheet('meet',`${meet.easy?'Before you talk: word':'New word'} ${meet.i+1} of ${meet.q.length}`,`<div class="card">${gets('picture')?wordPic(w.id):''}<div class="rom">${w.syl?hy(w):esc(w.rom)}</div>${spk(w.th,1)}<p class="ans">${esc(w.en)}</p>${w.cl?`<p class="note">Count them with <b>${esc(w.cl)}</b></p>`:''}${w.note?`<p class="note">${esc(w.note)}</p>`:''}</div>
 ${exBox(gets('taught')?shortEx(w):w)}${near.map(g=>`<div class="near"><h3>Close to words you know</h3><p class="note">${esc(g.note)}</p>${cmpRows(g.m.filter(x=>x.id===w.id||known(x.id)),w.id)}</div>`).join('')}<button class="go" data-act="meet-next">${meet.i+1<meet.q.length?'Next word':'Try them out'}</button>${meetLinks()}`);say(w.th)}
function meetNext(){const w=meet.q[meet.i];if(w.extra)lessonCard(w);else introduce(w,meet.p);save();meet.i++;meetCard()}

