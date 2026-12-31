/* ---------- the Learn page and what is behind its four doors, the My Thai page, and what the cards on Explore say ---------- */
const AREADO={town:'Shops, taxis, the clinic and more',house:'Cook, clean and fix things',village:'The farm, the market and the temple',upcountry:'A road trip into the hills'};
const CANDO={farm:'Look after the animals',market:'Buy fruit and bargain',kitchen:'Cook with Yaai',garage:'Get something mended',temple:'Make merit',bts:'Buy a ticket and find your way',super:'Find what’s on your list',salon:'Get your hair cut',cafe:'Order a drink',food:'Order lunch',condo:'Sort out your flat',taxi:'Give directions',mall:'Try things on',clinic:'See a doctor',pharm:'Ask for medicine',bank:'Open an account',gym:'Join, and work out',massage:'Say where it hurts',immig:'Extend your visa',hospital:'See a specialist',newcafe:'Help the shop open',hbath:'Get the pipes fixed',hkitchen:'Cook with a friend',hliving:'Have somebody round',hbed:'Talk to your neighbour',hlaundry:'Get your clothes washed',hdoor:'Collect a delivery',vans:'Buy a van ticket',roadside:'Get back on the road',guest:'Check in',family:'Meet everyone'};
// Learn has a next step, the trail of Grammar Quests (src/58) and four doors. Behind each door the activities sit in parts, by what they're for.
// An activity is named by its id. A name with * is one of the game's own ways to practise, and a pair is two activities that belong together, behind one button.
const DOORS=[{id:'listen',t:'Listen',s:'Fast Thai, and tones',pic:'beach',at:'78% 60%',parts:[['Everyday speed',['fast']],['The tune of a word',['pair:tones']]]},
 {id:'speak',t:'Speak',s:'Say it, and choose your words',pic:'market',at:'50% 78%',parts:[['Get ready for real life',['own','phrases']],['Say it out loud',['tell','pair:walk']],['Check how you sound',['heard','mirror']],['Choose your words',['who','formal','small']]]},
 {id:'read',t:'Read',s:'Symbols, signs and stories',pic:'gate',at:'100% 90%',parts:[['Symbol by symbol',['*lessons','rp']],['Real Thai',['signs','read']]]},
 {id:'words',t:'Words',s:'Everyday words, and counting',pic:'flat',at:'32% 100%',parts:[['Meet more words',['common','topics','family']],['Put them together',['together','count']]]}];
const PAIRS={tones:{t:'Tones',s:'The same sound with a different tune is a different word',l:[['tones','Start here. Two words that differ only in the tone: which one did you hear?'],['wt','Then this. Real words, said rightly or wrongly, and sounds that are easy to mix up.']]},
 walk:{t:'On a walk',s:'Say it without touching the screen. Ten lessons, or your own words',l:[['lessons','Ten lessons, in order. You’re asked for a line, you say it, and then you hear it.'],['walk','Your own words, in a round that never stops to ask you anything.']]},
 friends:{t:'Friends',s:'A week together, and voice notes',l:[['friends','A weekly goal you share, counted in days.'],['friendnotes','Hear a friend say something short, and guess what it was about.']]}};
const featOf=id=>FEATS.find(f=>f.id===id&&f.start&&on(id)&&able(f)), pairOf=k=>PAIRS[k].l.filter(([id])=>featOf(id));
const pgRow=(a,t,s,id)=>`<button data-act="${a}"${id?` data-id="${id}"`:''}><strong>${t}</strong><small>${s}</small></button>`;
const featRow=id=>{const f=featOf(id);return f?pgRow('feat',f.title,tooSoon(id)?'Easier once you know a few phrases. You can still try it':txt(f.sub),id):''};
const pairRow=k=>{const l=pairOf(k);return l.length>1?pgRow('pair',PAIRS[k].t,PAIRS[k].s,k):l.length?featRow(l[0][0]):''};
const symbolRow=()=>{const li=nextLetter(),L=LETTERS[li];return L&&reads('lessons')?pgRow('letter-next','Learn to read Thai',`Symbol ${li+1} of ${LETTERS.length}`):L&&!reads('script')?pgRow('read-begin','Learn to read Thai','Start with one symbol'):''};
const doorRow=x=>x==='*lessons'?symbolRow():x.startsWith('pair:')?pairRow(x.slice(5)):featRow(x);
function pairOpen(k){const p=PAIRS[k];sheet('pair',p.t,`<div class="rows one">${pairOf(k).map(([id,s])=>pgRow('feat',featOf(id).title,s,id)).join('')}</div>`)}
const partsHtml=l=>l.map(([t,rows])=>[t,rows.filter(Boolean).join('')]).filter(x=>x[1]).map(([t,h])=>`<h3>${t}</h3><div class="rows duo">${h}</div>`).join('');
const doorPic=d=>`background-image:url(art/q-${d.pic}.webp);background-position:${d.at}`;
const upTo=(t,n)=>`<button class="up2" data-act="tab" data-id="${t}">${n}</button>`;
function doorPage(d){return `<div class="doorpic" style="${doorPic(d)}" aria-hidden="true"></div>${upTo('learn','Learn')}<h2 class="pg">${d.t}</h2><div class="panel">${partsHtml(d.parts.map(([t,l])=>[t,l.map(doorRow)]))}</div>`}
// The first thing on the page, so nobody has to choose: a quest, or once those are all done, whatever has been left alone the longest
function nextUpCard(){const q=on('gq')&&self.MORE?gqNext():null;if(q)return gqNextCard(q);const t=nextTry(practiceList());return t?`<button class="nxt plain" data-act="try" data-f="${t.id}"><span><small>Next for you</small><strong>${t.title}</strong><span>${txt(t.sub)}</span></span></button>`:''}
function learnPage(){const d=DOORS.find(d=>d.id===sub);if(d)return doorPage(d);if(sub==='quests'&&self.MORE&&on('gq'))return gqPage();
 return `<h2 class="pg">Learn</h2>${nextUpCard()}${gqTrail()}<h3 class="pgh">Practise</h3><div class="doors">${DOORS.map(d=>`<button data-act="door" data-id="${d.id}"><i style="${doorPic(d)}"></i><strong>${d.t}</strong><small>${d.s}</small></button>`).join('')}</div>`}
/* My Thai: how you're getting on, what you look up, and the people who help */
const metWords=()=>allWords().filter(w=>known(w.id)).length;
function minePage(){const r=pgRow,w=metWords(),q=on('gq')&&self.MORE?MORE.quests:[],sm=similarAt().length,u=unsorted().length,nw=notesNew().length,tl=Object.values(S.tutor).filter(x=>!x.gone).length,g=featOf('goal'),lt=LETTERS.filter(l=>learnt(l.c)).length;
 const nums=[[w,`${w===1?'word':'words'} ${gapLast()?'you know':'you’ve met'}`],...q.length?[[`${q.filter(x=>gqKept(x.id).d).length} of ${q.length}`,'quests finished']]:[],...reads('script')?[[`${lt} of ${LETTERS.length}`,'symbols you can read']]:[]];
 return `<h2 class="pg">My Thai</h2><div class="panel nums3">${nums.map(([n,s])=>`<p><b>${n}</b><small>${s}</small></p>`).join('')}</div>
 ${g?`<button class="panel week" data-act="feat" data-id="goal"><strong>Your week</strong><small>${txt(g.sub)}</small></button>`:''}
 <div class="panel">${partsHtml([['Look something up',[r('book','Word book','Every word in the game'),featRow('phrases'),sm?r('similar','Similar words',`${sm} ${sm===1?'set':'sets'} to compare`):'',r('letters','Thai symbols',`${lt} of ${LETTERS.length} learnt`)]],
  ['Check-up',[featRow('check'),featRow('gaps'),u?r('sort','Check what you already know',`Tell the game which words are new. ${u} left`):nw?r('meet-notes','New starter words',`${nw} to meet`):'']],['With friends',[pairRow('friends')]],
  ['With a Thai teacher or friend',[on('report')?r('rep-open','Report for your teacher','What to practise, from your own chats, in Thai'):'',on('tutor')?r('feat','Check the Thai','For a Thai speaker to go through with you','tutor'):'',r('tutor-list','Questions for your tutor',tl?`${tl} saved`:'Nothing saved yet'),...APP_VERSION?[]:[r('voice-page','Record your voice for the game','Thirty short lines for a Thai friend to read'),r('va-page','Add a recording','Hear your friend in Fast ears')]]]])}</div>`}
// Three short pages for somebody new, at the start of the trail
function firstSteps(){sheet('steps','First steps',`<p class="lead">Three short pages that make everything else easier. Take them in any order.</p><div class="rows one">${pgRow('ears','How to read the spellings','The marks over the vowels, and dt and bp')}${pgRow('day-stuck','When you’re stuck',`Two phrases that keep a conversation going${stuckDone()?'. Done':''}`)}${pgRow('nums','Numbers one to ten',`For prices, floors and times${numsDone()?'. Done':''}`)}</div>`)}
Object.assign(EXTRA,{door:b=>goHome('','learn',b.dataset.id),pair:b=>pairOpen(b.dataset.id),steps:firstSteps});
// The part of the trail you've reached is the part you see
function learnReady(){const t=$('#home .trail'),x=t?.querySelector('.now');if(x)t.scrollLeft=Math.max(0,x.offsetLeft-t.clientWidth/2+x.offsetWidth/2)}
// This week's mission is something to do today, once you know enough to try it
const missionTile=()=>{const f=featOf('mission');return f&&!tooSoon('mission')?`<button data-act="feat" data-id="mission">${ICON.star}<span><strong>${f.title}</strong><small>${txt(f.sub)}</small></span></button>`:''};
// On Today, one activity to try instead of the whole list
// Something you'll really need to say soon is worth a place of its own on Today, once you know enough for it to help
const ownTile=()=>{const f=featOf('own');return f&&!tooSoon('own')?`<button data-act="feat" data-id="own">${ICON.talk}<span><strong>${f.title}</strong><small>Rehearse something you’ll need to do this week</small></span></button>`:''};
const tryTile=()=>{const t=nextTry(practiceList().filter(f=>f.id!=='own'||tooSoon('own')));return t?`<button data-act="try" data-f="${t.id}">${ICON.ear}<span><strong>${t.title}</strong><small>Something different to try</small></span></button>`:''};
