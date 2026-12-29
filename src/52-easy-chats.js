/* ---------- easy chats: what the two beginner levels do in place of a free conversation. Two exchanges, no Claude ---------- */
// The lines are in data/easy.js. This list is here as well, because the daily challenges are chosen before that file has arrived.
// Level 1 picks a reply, then says it from the English. Level 2 fills in the missing word, then says the whole reply.
const EASY=new Set('p_key p_parcel p_train p_leak p_pink p_card p_chair hbed p_med p_rash kwaai mango shop soup truck back plan storm fair p_visa p_hair mall p_short p_burnt p_noise p_toast'.split(' '));
let ez=null; // ez: the chat being played. k: which of your two replies. at: pick, say or shown
const easyFor=id=>EASY.has(id)&&gets('easy');
const ezMine=l=>({...asHer(l),mine:1}), ezRow=()=>MORE.easy[ez.id], ezWant=()=>ezMine(ezRow()[ez.k?'b':'a']);
function easyStart(id,again,asked){const t=talkOf(id);if(!S.set.me&&!asked)return sheet('before',t.title,`<div class="ways"><h3>How do you speak?</h3>${wayPick()}</div><button class="go" data-act="easy-go" data-id="${id}" data-asked="1">Start the conversation</button>`);if(!self.MORE?.easy)return easyFetch(t);if(!again)travel(talkAt(t));chat=null;ez={id,k:0,at:'pick',how:gets('easy'),log:[{who:t.who,l:t.open}],right:0,slips:0};easyDeal();easyPaint();say(t.open.th)}
async function easyFetch(t){sheet('wait',t.title,'<p class="lead">Fetching it…</p>');try{await more();if(screen==='wait')easyStart(t.id,0,1)}catch{if(screen==='wait')sheet('wait',t.title,`<p class="err" role="alert">That didn’t load. Check your connection and try again.</p><button class="go" data-act="easy-go" data-id="${t.id}">Try again</button>`)}}
const gapParts=(l,g)=>{const r=l.rom.normalize('NFC'),w=g.normalize('NFC'),i=(' '+r+' ').search(new RegExp(`[ ]${w}(?=[ .,?!])`));return [r.slice(0,i),r.slice(i+w.length)]};
// The choices for this turn. Wrong replies were picked by hand. Wrong words come from other chats: the English of the whole reply is on screen, so only one word can be right.
function easyDeal(){const r=ezRow(),b=ez.k?'b':'a';ez.slips=0;
 if(ez.how===1){const [id,k]=r['n'+b].split('.');ez.o=shuffle([[ezWant(),1],[ezMine(MORE.easy[id][k]),0]])}
 else{const g=r['g'+b],all=[...new Set(Object.values(MORE.easy).flatMap(x=>[x.ga,x.gb]))].filter(x=>x!==g&&!` ${r[b].rom} `.includes(` ${x} `));ez.o=shuffle([[g,1],...shuffle(all).slice(0,2).map(x=>[x,0])])}}
function easyPaint(){const t=talkOf(ez.id),l=ezWant(),name=esc(PEOPLE[t.who].name),[a,z]=ez.how===2?gapParts(l,ezRow()[ez.k?'gb':'ga']):[];
 const turn=ez.at==='pick'?ez.how===1?`<p class="ask">What do you say back?</p><div class="opts one">${ez.o.map(([x,ok],i)=>`<button data-act="easy-pick" data-i="${i}" data-ok="${ok}"><b>${esc(x.rom)}</b><small>${esc(x.en)}</small></button>`).join('')}</div>`
   :`<p class="ask">Finish your reply</p><div class="card"><p class="ez-gap">${esc(a)}<i>…</i>${esc(z)}</p><p class="ans">${esc(l.en)}</p></div><div class="opts trio">${ez.o.map(([x,ok],i)=>`<button data-act="easy-pick" data-i="${i}" data-ok="${ok}"><b class="ez-w">${esc(x)}</b></button>`).join('')}</div>`
  :ez.at==='hear'?`<p class="ask">That’s it. Listen, and say it with the voice.</p><div class="card"><div class="lines mid">${spk(l.th)}${tapLine(l)}</div><p>${esc(l.en)}</p>${unsure(ezRow()[ez.k?'b':'a'])}</div><button class="go" data-act="easy-hide">Now say it from memory</button>`
  :ez.at==='say'?`<p class="ask">Say this to ${name}, out loud</p><div class="card"><p class="ans">${esc(l.en)}</p></div><button class="go" data-act="easy-show">I’ve said it</button><button class="soft wide" data-act="easy-back">Let me see it again</button>`
  :`<p class="ask">Was it like this?</p><div class="card"><div class="lines mid">${spk(l.th)}${tapLine(l)}</div><p>${esc(l.en)}</p></div><button class="go" data-act="easy-next">Yes, carry on</button><button class="soft wide" data-act="easy-hide">Say it again</button>`;
 sheet('easy',t.title,`<p class="goal">${esc(ROLES[t.id].you)}</p><div class="log">${ez.log.map(x=>x.who==='me'?`<div class="me sc-me"><div class="lines">${spk(x.l.th)}${tapLine(x.l)}</div><small>${esc(x.l.en)}</small></div>`:`<div class="them">${FACE(x.who)}<div><b class="rwho">${name}</b><div class="lines">${spk(x.l.th)}${tapLine(x.l)}</div><p>${esc(x.l.en)}</p>${x.new?unsure(x.l):''}</div></div>`).join('')}</div><div class="ez-turn">${turn}<div id="after" role="status"></div></div>`);
 const b=$('#body');b.scrollTop=1e6;if(ez.at==='pick')steady('[data-act=easy-pick]');else{steady('.ez-turn>button');b.querySelector('.go').focus({preventScroll:true})}}
function easyPick(b){const [x,ok]=ez.o[+b.dataset.i];if(ez.at!=='pick')return;
 if(!ok){ez.slips++;b.disabled=true;b.classList.add('no');if(x.th)say(x.th);$('#after').innerHTML=`<p class="note">${ez.how===1?`That means “${esc(x.en)}” It doesn’t fit here.`:`Not that one. Look at the English again.`}</p>`;return showAfter()}
 if(!ez.slips)ez.right++;ez.at='hear';easyPaint();say(ezWant().th)}
function easyNext(){ez.log.push({who:'me',l:ezWant()});if(ez.k)return easyEnd();const r=ezRow();ez.log.push({who:talkOf(ez.id).who,l:r.v,new:1});ez.k=1;ez.at='pick';easyDeal();easyPaint();say(r.v.th)}
// Counts as the conversation, for the story, the challenges and your coins. The chat's own words that were in your replies count as met.
function easyEnd(){const t=talkOf(ez.id),r=ezRow(),used=t.words.filter(w=>(r.a.th+r.b.th).includes(BY[w].th));for(const w of used)if(!known(w))introduce(BY[w],talkAt(t));else expose(w,talkAt(t));
 const pay=countTalk({id:t.id,at:-1,msgs:[],used,heard:0},t),e=ez;ez=null;render();
 sheet('done','How it turned out',`<div class="them">${FACE(t.who)}<div><p>${esc(r.end)}</p></div></div><ul class="tally"><li><strong>${e.right} of 2</strong> right first time</li><li><strong>${pay}</strong> coins earned</li></ul>${patOffer(r.p,[r.a,r.b])}${qFoot()}<button class="link ez-more" data-act="easy-go" data-id="${t.id}">Do this one again</button>${sample?` <button class="link ez-more" data-act="easy-free" data-id="${t.id}">Try it as a free chat</button>`:''}`)}
Object.assign(EXTRA,{'easy-go':b=>easyStart(b.dataset.id,0,b.dataset.asked),'easy-pick':easyPick,'easy-hide':()=>{ez.at='say';easyPaint();hush()},'easy-back':()=>{ez.at='hear';easyPaint();say(ezWant().th)},'easy-show':()=>{ez.at='shown';easyPaint();say(ezWant().th)},'easy-next':easyNext,
 'easy-free':b=>startTalk(b.dataset.id,0,1)});
