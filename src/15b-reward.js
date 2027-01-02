/* ---------- the reward for a new thing at home: what the game keeps, and how the show is fetched ---------- */
// The show itself is src/reward/ (game/reward.js), fetched the first time it's wanted. If it can't be had, you get what was there before.
// S.x['new.<thing>'] = {t, on}: bought, and not yet tapped in its room.
const isNew=id=>!!S.x['new.'+id]?.on&&!!S.own[id], homeNew=p=>bought(p).some(h=>isNew(h.id));
const setNew=(id,on)=>{S.x['new.'+id]={t:now(),on};save()};
const newBadge=(x,y)=>`<g class="newtag" transform="translate(${x} ${y})" aria-hidden="true"><rect x="-27" y="-14" width="54" height="28" rx="14"/><text y="6" text-anchor="middle">New</text></g>`;
self.newTags=p=>hunt?'':bought(p).filter(h=>isNew(h.id)).map(h=>{const [x,y,w]=pcFrame(h);return newBadge(Math.min(968,x+w),Math.max(18,y-6))}).join('');
let rewardScript;
const rewardCode=()=>rewardScript??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='reward.js';s.onload=ok;s.onerror=()=>{s.remove();rewardScript=null;no(new Error('reward.js'))};document.head.append(s)});
// mode: 'full' after buying, 'short' after repainting, 'spot' to show where something is. Call it from the tap itself, so that an iPhone lets it make a sound.
// This file's names can't be seen from another, so the show is handed what it needs. S and vcCtx change, so they are asked for each time.
let rewardPlay;
function homeShow(mode,h,news,fail){if(S.set.fx!==false)vcWake();rewardCode().then(()=>(rewardPlay??=self.rewardMake({get S(){return S},get vcCtx(){return vcCtx},$,BY,say,wareName,roomOf,isNew,goPlace,closeSheet,render,storyGo}))(mode,h,news)).catch(()=>fail?.())}
