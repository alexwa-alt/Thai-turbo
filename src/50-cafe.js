/* ---------- the café story: what the third storyline needs that the others don't ---------- */
// game/cafe.js holds what the first screen needs. The rest (scenes, examples, what each character knows) comes with more.js and is joined on in ready().
// It adds three kinds of step, a wait between its parts that you can always skip, and a shop that changes as the story goes on.
const CAFE=STORIES.find(x=>x.id==='cafe'), CAFE_IDS=WORDS.filter(w=>w.place==='newcafe').map(w=>w.id), CAFE_WAIT=3*DAY;
let cafeHere=false;
// The last episode you have opened: 0 before the story starts. The shop, its words and its pictures follow it.
const cafeAt=()=>{const p=S.st.cafe;return !p?0:Math.min(CAFE.eps.length-1,p.s<0?Math.max(0,p.e-1):p.e)}, cafeOpen=()=>cafeAt()>=4;
const later=w=>w.place==='newcafe'&&!known(w.id)&&CAFE_IDS.indexOf(w.id)>=12*(cafeAt()+1); // a word that belongs to an episode still to come
const cafeWords=s=>{if(s.in)return WORDS.filter(w=>w.place===s.in).slice(s.from,s.from+s.n).map(w=>w.id);const i=CAFE.eps.findIndex(e=>e.id===s.id)*12+(s.h||0)*6;return CAFE_IDS.slice(i,i+(s.rest?12:6))};
const serving=who=>SELLS[who]&&(PEOPLE[who].place!=='newcafe'||cafeAt()>={leng:1,wan:4,nuan:5}[who])&&SELLS[who]; // nobody at the café sells anything before their part in it
const CAFE_ROWS=CAFE_ROOM.trim().split('\n').map(r=>r.split(',').map(x=>{const [id,a,b]=x.split(' ');return ['k_'+id,+a,+b]}));
Object.defineProperty(PLACED,'newcafe',{enumerable:true,get:()=>({list:CAFE_ROWS[cafeAt()],who:CAFE_WHO[cafeAt()].split(' ').map((w,i)=>[w,i?688:800,i?508:504])})});
LOOKS.newcafe=()=>cafeOpen()?'cafeopen':'newcafe';

// Each step: what it says, whether it is done, and what its button does. The story card, the list of steps and storyGo ask here.
const STEPS={
 words:{text:s=>s.rest?`Meet the other words for ${s.of}`:`Learn ${['four','five','six'][(s.n||6)-4]} words for ${s.of}`,done:s=>cafeWords(s).every(known),go:s=>{travel(stepAt(s));meet={q:cafeWords(s).filter(id=>!known(id)).map(word),i:0,p:s.in||'newcafe'};meetCard()}},
 scene:{text:s=>s.with==='chai'?'Get through the first morning':`Decide what to say to ${PEOPLE[s.with].name}`,done:s=>!!keep('cafe.scene')[s.id],go:s=>sceneOpen(s.id)},
 read:{text:()=>`${reads('story')==='hear'?'Listen to':'Read'} the next page of Pêe Wǎan’s notebook`,done:s=>keep('read.done')[s.id]!==undefined,go:s=>{travel('newcafe');readOpen(s.id);if(reads('story')==='hear')playFrom(0)}}};
const notePages=()=>{const p=S.st.cafe;if(!p)return 0;return p.e+(p.s>=0&&CAFE.eps[p.e]?.steps.findIndex(s=>s.t==='read')<=p.s?1:0)};

/* parts: each opens a few days after the one before was finished, or straight away if you ask. Going back to a skipped chapter neither waits nor opens anything */
const PART=['one','two','three','four'], partKey=x=>x.id+'.part';
function taleWait(){if(replay())return null;const x=TALE(),p=x&&S.st[x.id],e=p&&x.eps[p.e];if(!e||p.s>=0||x.eps[p.e-1]?.ch===e.ch)return null;const c=x.chapters[e.ch-1],at=(p.t||0)+CAFE_WAIT;return !c?.wait||keep(partKey(x))['o'+e.ch]||now()>=at?null:{x,ch:e.ch,at,why:c.wait}}
const openPart=(x,ch)=>{if(x.chapters[ch-1]?.wait)setKeep(partKey(x),{['o'+ch]:1})};
const waitDay=at=>{const d=new Date(at),t=new Date(now()+DAY);return d.toDateString()===t.toDateString()?'tomorrow':at-now()<DAY?'later today':'on '+d.toLocaleDateString('en-GB',{weekday:'long'})};
const waitTitle=w=>`Part ${PART[w.ch]} opens ${waitDay(w.at)}`;
const waitCard=()=>{const w=taleWait();return `${FACE(w.x.face)}<div class="tx"><small>${esc(w.x.title)}, part ${PART[w.ch]}: ${esc(w.x.chapters[w.ch].title)}</small><strong>${waitTitle(w)}</strong><span>${esc(w.why)}</span></div><button class="yes" data-act="part-open">Open it now</button><div class="tl"><button class="link" data-act="story-log">Story so far</button><button class="link" data-act="story-off">Pause</button></div>`};
function waitSheet(){const w=taleWait();sheet('story',waitTitle(w),`<p class="lead">${esc(w.why)}</p><p class="note">There’s plenty to do until then. Your new words will come back in your reviews, and the shop is there to visit. You can also carry straight on.</p><button class="go" data-act="part-open">Open it now</button><button class="soft wide" data-act="close">I’ll wait</button>`)}

/* back after a week or more: two lines on where the story was. Any story */
const AWAY=7*DAY;
function whereWeGot(){const x=TALE(),p=taleP(),e=taleEp();if(!p||p.s<0&&!p.e||now()-(p.t||0)<AWAY)return '';
 if(e.village&&Object.keys(S.days).some(d=>now()-Date.parse(d)<AWAY&&Object.keys(S.days[d]).length))return ''; // the village doesn't note when you were last there, so go by any day you played
 const was=doneEps(x).filter(y=>!replay()||x.eps.indexOf(y)<p.e).at(-1)?.so||e.story||'';return `<div class="gotto"><p><b>Where we got to.</b> ${esc(was||x.tease)}</p><p><b>What’s next.</b> ${esc(taleLine().replace(/[.?!]?$/,m=>m||'.'))}</p></div>`}

/* for things that need more.js: fetch it first, say so meanwhile, and offer another go if it fails */
const lacks=x=>/^(cafe|family)$/.test(x.id)&&!cafeHere;
let wanting=null;
async function bringFirst(title,f){if(cafeHere)return f();wanting=[title,f];sheet('wait',title,'<p class="lead">Fetching it…</p>');
 try{await more();if(screen==='wait'&&wanting?.[1]===f)f()}catch{if(screen==='wait')sheet('wait',title,'<p class="err" role="alert">That didn’t load. Check your connection and try again.</p><button class="go" data-act="cafe-again">Try again</button>')}}

/* scenes: people talk to you, and you choose what to say. Works without Claude */
let sc=null;
const sceneMine=l=>({...asHer(l),mine:1}), sceneSet=()=>MORE.cafe.scenes[sc.id]||MORE.family.scenes[sc.id], sceneAt=id=>STORIES.flatMap(x=>x.eps).flatMap(e=>e.steps).find(s=>s.t==='scene'&&s.id===id)?.place||'newcafe';
function sceneOpen(id,again){if(!again)travel(sceneAt(id));sc={id,i:0,log:[],right:0,turns:0,slips:0};sceneNext()}
function sceneNext(){const l=sceneSet().lines[sc.i];if(!l)return sceneEnd();if(l.length===2){sc.log.push({who:l[0],l:l[1]});sc.i++;scenePaint();return say(l[1].th)}
 sc.turn=l;sc.slips=0;sc.said='';sc.o=shuffle([[l[1],1],l[2],l[3]].slice(0,gets('choices')).map(([x,why])=>({l:sceneMine(x),ok:why===1,why})));scenePaint();steady('[data-act=scene-pick]')}
const sceneBub=({who,l},open)=>who==='me'?`<div class="me sc-me"><div class="lines">${spk(l.th)}${tapLine(l)}</div>${wholeLine(l)}${unsure(l)}</div>`:`<div class="them">${FACE(who)}<div><b class="rwho">${esc(PEOPLE[who].name)}</b><div class="lines">${spk(l.th)}${S.set.subs||silent()?subs(l,open):`<div class="lf"><button class="link" data-act="show-line" data-th="${esc(l.th)}">Show the words</button><div hidden>${tapLine(l)}</div></div>`}</div>${wholeLine(l)}${unsure(l)}</div></div>`;
function scenePaint(){const t=sceneSet(),q=sc.turn;
 sheet('scene',t.title,`<div class="log">${sc.log.map(x=>sceneBub(x)).join('')}</div>${q&&gets('first')&&!sc.said?`<div class="sc-turn"><p class="ask">${esc(q[0])}</p><p class="hint">Say it aloud in your own words first.</p>${sayBox()}<button class="go" data-act="scene-said">I’ve said it. Show the choices</button><div id="after"></div>${bendLinks('scene')}</div>`:q?`<div class="sc-turn"><p class="ask">${esc(q[0])}</p>${sc.said.trim()?`<p class="hint">You said: ${esc(sc.said)}. Which is closest to it, and fits?</p>`:''}<div class="opts one">${sc.o.map((o,i)=>`<button data-act="scene-pick" data-i="${i}" data-ok="${o.ok?1:0}"><b>${esc(o.l.rom)}</b><small ${S.set.eng?'':'hidden'}>${esc(o.l.en)}</small></button>`).join('')}</div>${meansBtn()}<div id="after" role="status"></div>${bendLinks('scene')}</div>`:`${gets('first')&&sc.log.at(-1)?.who==='me'?hearMine(sc.log.at(-1).l):''}<button class="go" data-act="scene-next">Carry on</button>`}`);
 const b=$('#body');b.scrollTop=q?Math.max(0,b.querySelector('.sc-turn').offsetTop-b.offsetTop-190):1e6;if(!q)$('#body [data-act=scene-next]').focus({preventScroll:true})}
EXTRA['scene-said']=()=>{stopMic();const v=$('#try')?.value.trim();sc.said=v||' ';scenePaint();steady('[data-act=scene-pick]')};
function scenePick(b){const o=sc.o[b.dataset.i];if(!sc.turn)return;say(o.l.th);
 if(!o.ok){sc.slips++;b.disabled=true;b.classList.add('no');b.querySelector('small').hidden=false;$('#after').innerHTML=`<p class="note">${esc(o.why)}</p>`;return showAfter()}
 sc.turns++;tried(!sc.slips);if(!sc.slips)sc.right++;sc.log.push({who:'me',l:o.l});sc.turn=null;sc.i++;scenePaint()}
function sceneEnd(){const first=!keep('cafe.scene')[sc.id],pay=5+sc.right*2;reward(pay);bump('drill');setKeep('cafe.scene',{[sc.id]:now()});if(first)progress('scene',sc.id);else goalTick('drill');save();render();
 sheet('done','That went well',`<ul class="tally"><li><strong>${sc.right} of ${sc.turns}</strong> right first time</li><li><strong>${pay}</strong> coins earned</li></ul><button class="soft wide" data-act="scene-go" data-id="${sc.id}">Play it again</button>${qFoot()}`)}
function sceneList(){const d=keep('cafe.scene'),l=CAFE.eps.filter(e=>d[e.id]);
 sheet('scenes','Café scenes',l.length?`<p class="lead">Moments from the café story. People talk, and you choose what to say.</p><div class="rows">${l.map(e=>`<button data-act="scene-go" data-id="${e.id}"><strong>${esc(MORE.cafe.scenes[e.id].title)}</strong><small>With ${esc(PEOPLE[e.steps.find(s=>s.t==='scene').with].name)}, from “${esc(e.title)}”</small></button>`).join('')}</div>`
  :`<p class="lead">When you’ve played a scene in the café story, you can play it again here. People talk, and you choose what to say.</p><button class="go" data-act="story-log" data-id="cafe">See the café story</button>`)}

feature({id:'cafe',can:()=>CAFE.eps.some(e=>keep('cafe.scene')[e.id]),title:'Café scenes',group:'Speak',sub:()=>{const n=CAFE.eps.filter(e=>keep('cafe.scene')[e.id]).length;return n?`${n} of ${CAFE.eps.length} to play again`:'Choose what to say, from the café story'},start:sceneList,
 ready(){const C=MORE.cafe,rows=t=>t.trim().split('\n').map(r=>r.split('|'));
  for(const [id,ex,exr,exe] of rows(C.ex)){const w=BY[id];Object.assign(w,{ex,exr,exe,draft:1});if(spoken==='f'){w.own=[ex,exr];[w.ex,w.exr]=asShe(ex,exr)}}
  for(const [id,note] of rows(C.notes))BY[id].note=note;LINKS.push(...C.links);
  for(const t of CAFE_TALKS){const {you,idea,brief,open}=C.talks[t.id];Object.assign(t,{brief,open});ROLES[t.id]={you,idea}}
  for(const e of CAFE.eps)Object.assign(e,C.eps[e.id],{fresh:1});cafeHere=true},
 act:{'scene-next':sceneNext,'scene-pick':scenePick,'scene-go':b=>sceneOpen(b.dataset.id,1),'cafe-again':()=>bringFirst(...wanting),'part-open':()=>{const w=taleWait();if(w)openPart(w.x,w.ch);render();storyGo()}}});
