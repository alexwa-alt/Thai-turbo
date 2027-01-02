/* ---------- the short lesson: talk first, then learn only what was missing. For conversations outside a story ---------- */
// A lesson with short:1 has who, place, can, why, words (a list for each of levels 1, 2, and 3 and up), and, if you like, how (pictures) and reply. No activity, hand action or last part.
// Somebody who walks up to a person wants to talk, so that's what the first button does, at every level. Words first is the second button.
// Saved like the others: words once they've been gone over, and join and twist when there's nothing left to learn.
const shortDone=id=>loopHas(id,'twist');
function shortOpen(id,part,then,go,asked){const L=loopOf(id),t=talkOf(id),had=loopTalked(id),un=loopNew(id);if(part!=='words')return startTalk(id,1);
 if(!go&&!had)return sheet('before',t.title,`${loopCan(L)}<p class="lead">${esc(roleOf(t).you)}</p><p class="goal">In the conversation: ${esc(t.goal)}</p>${S.set.me?'':`<div class="ways"><h3>How do you speak?</h3>${wayPick()}</div>`}<button class="go" data-act="short-talk" data-id="${id}">Talk to ${esc(PEOPLE[t.who].name)}</button>${un.length?`<button class="soft wide" data-act="loop-go" data-id="${id}" data-part="words" data-then="talk" data-on="1" data-asked="1">Learn the words first</button><p class="hint">Talk first if you like. Afterwards you’ll go over only the words you were missing.</p>`:''}`);
 travel(L.place);if(!un.length){loopMark(id,'words');return shortLearnt(id,had?'':then||'talk')}
 const lv=loopLv(),r=L.reply?.[Math.min(lv,2)-1];lp={id,part:'words',lv,l:[...un.map((w,i)=>({k:'try',w,note:had&&!i?'You got through it. These are the words that would have helped.':''})),...r?[{k:'say',l:r.l,ask:r.ask,art:r.art||L.art}]:[]],i:0,at:'ask',slips:0,said:[],done:new Set(),then:had?'':then||'talk'};loopShow()}
// The words have been gone over: on to the conversation, or that's the end of it
function shortLearnt(id,then){lp=null;goalTick('loop');render();if(then==='talk')return loopReady(id,loopLv());shortEnd(id);reward(5);save();sheet('done','That’s what was missing',`${loopProof(loopOf(id),[],loopLv())}<ul class="tally"><li><strong>5</strong> coins earned</li></ul>${qFoot()}`)}
const shortEnd=id=>{loopMark(id,'join');loopMark(id,'twist');soloOn=''};
EXTRA['short-talk']=b=>{const id=b.dataset.id;easyFor()?easyStart(id,0,1,playLevel()===1?'1':''):startTalk(id,1)};
