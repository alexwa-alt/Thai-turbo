/* ---------- a Grammar Quest set in your own living room, drawn as the place screen draws it ---------- */
// A quest step whose pic is the name of a room here shows that room: the view behind the window, your own paint and the things
// you've bought, lit with its side walls and ceiling (src/65-rooms.js). The people in the step's fig stand in it, placed in the
// painting's own 2000 by 1120. Where the lighting can't run it is the plain painting, as on the place screen.
const GQROOMS=new Set(['hliving']);
let gqr=null,gqLit=null; // the room built for the quest being played, and its own connection to the graphics chip
// The page is redrawn at every answer, so it only leaves a space, and the one room is moved into it. The light never restarts.
const gqRoom=(s,small)=>{queueMicrotask(gqRoomFill);return `<div class="gq-pic gq-room${small?' low':''}" data-room="${s.pic}" data-fig="${esc(JSON.stringify(s.fig||[]))}" aria-hidden="true"></div>`};
function gqRoomFill(){const box=$('#body .gq-room');if(!box||box.firstChild)return;const p=box.dataset.room,night=isNight(),row=dcRow(p),
 things=thingsIn(p),key=[p,night,dcHas(row)?dcKey(p,row,night):'',things.map(t=>t[0]).join()].join(' ');
 if(gqr?.key!==key){const own=ownRoom(p,night),el=document.createElement('div');el.className='gq-stage';
  el.innerHTML=`<div class="gq-in"><div class="live"></div><svg viewBox="0 0 1000 560" aria-hidden="true"><image href="${own||`art/${p}-${night?'night':'day'}.webp`}" width="1000" height="560" class="gq-flat"/><g>${things.map(([i,x,y])=>`<g transform="translate(${x} ${y})">${pic(i)}</g>`).join('')}</g></svg><div class="live folk gq-folk"><div class="in"></div></div></div>`;
  gqr={p,key,el,fig:''};paintLive(el.querySelector('.live'),PANES[p]?p:'',night)}
 const fig=box.dataset.fig;if(gqr.fig!==fig){gqr.fig=fig;gqr.el.querySelector('.gq-folk>.in').innerHTML=JSON.parse(fig).map(gqFig).join('')}
 box.append(gqr.el);gqLight(gqr)}
// The painting lies under the things so that they can be drawn over it. Once the lit picture is up it takes the painting's place.
async function gqLight(r){if(r.busy||r.on||!litCan(r.p)||litNone)return r.on&&gqRun(r);r.busy=1;
 try{const row=dcRow(r.p),room=artAs(r.p),[sheet,x,y]=ROOMCUT[room].at,src=dcHas(row)?await dcPic(r.p,row,false):`art/${room}-day.webp`,[a,cut]=await Promise.all([src.startsWith('art/')?grab(src,1):litImage(src),grab(`art/roomcut-${sheet}.webp`,1)]);
  if(gqr!==r)return;gqLit??=litSetup();if(!gqLit)return;const K=gqLit,c=Object.assign(document.createElement('canvas'),{width:1000,height:560});c.getContext('2d').drawImage(cut,x,y,1000,560,0,0,1000,560);
  K.tex(0,a);K.tex(1,c);Object.assign(K,{room,out:false,L:null,feet:[]});r.el.prepend(K.cv);r.el.classList.add('gq-lit');r.on=1;
  // shadows under the people and the things
  K.feet=[...JSON.parse(r.fig||'[]').map(([,x,y])=>[x,y,58]),...thingsIn(r.p).map(([id,x,y])=>[x*2,y*2,(SIZE(id)?.[0]||90)*.42*(y>420?1:-1)])].sort((a,b)=>b[2]-a[2]).slice(0,16);
  litDraw(K,0,true);K.cv.classList.add('on');gqRun(r)}
 catch(e){console.warn(e)}finally{r.busy=0}}
function gqRun(r){if(r.running)return;r.running=1;let last=0;const loop=t=>{const K=gqLit;if(gqr!==r||!r.el.isConnected||!$('#sheet').open){r.running=0;return}requestAnimationFrame(loop);
 if(document.hidden||t-last<30)return;const gap=last?t-last:33;last=t;litDraw(K,Math.min(.1,gap/1000))};requestAnimationFrame(loop)}
