/* ---------- people in the background, small things that move, and the short exchanges you can have with some of them ---------- */
// What is in each place, and what people say, is in data/background.js. Nobody here is one of the PEOPLE, and nothing they say comes from Claude.
// Saved: keep('bg.log') {by:{exchange:{times: times finished, d: the day it last paid coins}}}.
const BG_PAY=5;
let bg=null; // the place on show: {place, el, id: the exchange on offer, done, slid}
let bx=null; // the exchange being had: {id, way, i, log, o: the replies to choose from, at:'pick'|'say'|'shown', said}
const bgLog=id=>keep('bg.log').by?.[id]||{times:0}, bgWay=id=>{const w=MORE.exchanges[id].ways;return w[bgLog(id).times%w.length]};
const bgHeld=()=>document.hidden||$('#sheet').open||!!$('.stage.unseen')||!!hunt;
// Counts only the time you could be watching. false once the place has been left.
const bgWait=async(me,s)=>{for(let t=0;t<s*5;){if(bg!==me)return false;await pause(200);if(!bgHeld())t++}return bg===me};
const bgSpeech='<span class="says"><svg viewBox="0 0 46 34" aria-hidden="true"><path d="M12 2H34Q44 2 44 13T34 24H22L13 33L15 24H12Q2 24 2 13T12 2Z" fill="#fffaf0" stroke="#d9a336" stroke-width="2.6"/><g fill="#b93a2a"><circle cx="13" cy="13" r="2.8"/><circle cx="23" cy="13" r="2.8"/><circle cx="33" cy="13" r="2.8"/></g></svg></span>';
// One figure, in a box whose bottom middle is where they stand
const BOX=[230,310,115,282], bgPart=p=>part(...BOX,p);
function bgFigure(c,o){const w=c.id,sit=/^z(sit|chair)$/.test(w),parts=[...sit?[]:[[w+'l',2,-98,1,'legb'],[w+'l',2,-98,1,'lega']],...c.reach?[[c.arm,10,-168,1,'reach']]:[],[w,0,0],...c.reach?[]:c.arm?[[c.arm,-4,-130,1,'sip']]:sit?[]:[[w+'a',-4,-172,1,'arm']]];
 const [bw,bh,ox,oy]=BOX,s=o.s,at=`left:${pct((o.x-ox*s)/20)};top:${pct((o.y-oy*s)/11.2)};width:${pct(bw*s/20)};aspect-ratio:${bw}/${bh}`,talk=o.talk,tag=talk?'button':'div';
 return `<${tag} class="bg-p ${o.cls||''}" style="${at}" ${talk?`data-act="bg-talk" data-id="${talk}" aria-label="Talk to ${esc(MORE.exchanges[talk].who.replace(/^[AT]/,m=>m.toLowerCase()))}: ${esc(MORE.exchanges[talk].title)}"`:'aria-hidden="true"'}><span class="bg-in"><i class="shade"></i><span class="bg-in ${o.face<0?'flip':''}">${parts.map(bgPart).join('')}</span></span>${talk?bgSpeech.replace('class="says"',`class="says" style="top:${w==='zsit'?1:-13}%"`):''}</${tag}>`}
const bgThings=d=>(d.lamp||[]).map(([x,y,w,h,c,s])=>`<i class="lamp ${w>100?'wide':''}" style="left:${pct(x/20)};top:${pct(y/11.2)};width:${pct(w/20)};height:${pct(h/11.2)};background:${c};--d:${s}s"></i>`).join('')+(d.steam||[]).map(([x,y,s],i)=>vapour(x,y,s,i)).join('')+(d.drip||[]).map(([x,y],i)=>`<i class="dripb" style="left:${pct(x/20)};top:${pct(y/11.2)};--w:-${i*.6}s"></i>`).join('')+(d.fan?ceiling(...d.fan):'');
// Who has something to say this time: whichever exchange you've had least
const bgPick=d=>[...d.sits||[],...d.walks?.who||[]].flatMap(c=>c.talk||[]).sort((a,b)=>bgLog(a).times-bgLog(b).times)[0]||'';
function paintBackground(){const d=on('people')&&place!=='home'&&self.MORE?.places?.[place];
 if(!d){if(bg){bg.el.remove();bg=null}return}
 if(bg?.place===place&&bg.still===still())return;
 const kept=bg?.place===place?bg:null;bg?.el.remove();const el=document.createElement('div');el.className='live folk';$('#scene').append(el);
 const me=bg={place,el,still:still(),id:kept?kept.id:bgPick(d),done:kept?.done,slid:kept?.slid};
 el.innerHTML=bgThings(d)+(d.sits||[]).map((c,i)=>{const [x,y]=me.slid&&c.moves||[c.x,c.y];return bgFigure(c,{...c,x,y,cls:c.moves?'slid':'',talk:!me.done&&c.talk?.includes(me.id)&&me.id})}).join('')+'<div class="bg-walk"></div>';
 sprites(2).catch(()=>{});if(d.walks)bgStroll(me,d.walks)}
// One person at a time comes in, looks round and leaves. The one with something to say comes first. With movement off, that person just stands there.
async function bgStroll(me,w){const put=(c,x,face)=>{const h=me.el.querySelector('.bg-walk');h.innerHTML=bgFigure(c,{...w,x,face,cls:'bg-w',talk:!me.done&&c.talk?.includes(me.id)&&me.id});return h.firstChild};
 const list=[...w.who].sort((a,b)=>!!b.talk?.includes(me.id)-!!a.talk?.includes(me.id));
 if(me.still)return void put(list[0],w.stops[0][0],1);
 for(let n=0;;n++){if(!await bgWait(me,n?4+chance(n+9)*7:.6))return;const c=list[n%list.length],e=put(c,w.from,1),flip=e.querySelector('.bg-in .bg-in');let x=w.from;
  const go=async to=>{flip.classList.toggle('flip',to<x);e.classList.add('going');const cq=v=>`${((v-w.from)/20).toFixed(2)}cqw 0`,a=e.animate({translate:[cq(x),cq(to)]},{duration:Math.abs(to-x)/190*1000,fill:'forwards'});x=to;
   while(a.playState!=='finished'){if(bg!==me)return false;bgHeld()?a.pause():a.playState==='paused'&&a.play();await pause(120)}e.classList.remove('going');return bg===me};
  for(const [to,s] of w.stops){if(!await go(to))return;if(!await bgWait(me,s))return}
  if(!await go(w.from))return;e.remove()}}

/* the exchange itself: from speaking level 3 you say your part before you see it, and below that you choose it */
const bgMine=l=>({...asHer({th:l.th,rom:l.rom,en:l.en})}), bgTurn=()=>bx.way.say[bx.i];
const bgFace=id=>{const d=Object.values(MORE.places).flatMap(p=>[...p.sits||[],...p.walks?.who||[]]).find(c=>c.talk?.includes(id)),k=d.id,[w,h,ax,ay]=SIZE(k),dy=k==='zsit'?42:0;return `<svg class="bgface" viewBox="${ax-40} ${ay-262+dy} 90 90" aria-hidden="true"><image href="${SRC(k)}" width="${w}" height="${h}"/></svg>`};
function bgTalk(id){if(!bg||!MORE.exchanges[id])return;bx={id,way:bgWay(id),i:0,log:[],at:'',said:''};bgOn()}
// Plays their lines up to your next turn
function bgOn(){let l;while((l=bgTurn())&&!l.me){bx.log.push(l);bx.i++;say(l.th)}
 if(!l)return bgEnd();bx.said='';bx.at=gets('folk')?'say':'pick';bx.o=shuffle([[bgMine(l),1],[bgMine(l.no),0]]);bgPaint()}
function bgPaint(){const x=MORE.exchanges[bx.id],l=bgTurn(),mine=l&&bgMine(l),who=esc(x.who);
 const turn=bx.at==='pick'?`<p class="ask">What do you say?</p><div class="opts one">${bx.o.map(([o,ok],i)=>`<button data-act="bg-pick" data-i="${i}" data-ok="${ok}"><b>${esc(o.rom)}</b>${gets('en')?`<small>${esc(o.en)}</small>`:''}</button>`).join('')}</div>`
  :bx.at==='say'?`<p class="ask">Say this in Thai</p><div class="card"><p class="ans">${esc(l.en)}</p></div>${sayBox()}<button class="go" data-act="bg-said">I’ve said it</button>`
  :`<p class="ask">${bx.said?'Yours, and one way to say it':'One way to say it'}</p>${bx.said?`<p class="hint">You said: ${esc(bx.said)}</p>`:''}<div class="card"><div class="lines mid">${spk(mine.th)}${tapLine(mine)}</div><p>${esc(mine.en)}</p>${unsure(l)}</div><button class="go" data-act="bg-next">Carry on</button>${bx.said===null?'':'<button class="soft wide" data-act="bg-again">Say it again</button>'}`;
 sheet('people',x.title,`<p class="goal">${esc(x.goal)}</p><div class="log">${bgLines()}</div><div class="ez-turn">${turn}<div id="after" role="status"></div></div>`);
 const b=$('#body');b.scrollTop=bx.log.length?1e6:0;if(bx.at==='pick')steady('[data-act=bg-pick]');else if(bx.at==='say')steady('[data-act=bg-said]');else{steady('.ez-turn>button');b.querySelector('.go').focus({preventScroll:true})}}
const bgLines=()=>bx.log.map(l=>l.mine?`<div class="me sc-me"><div class="lines">${spk(l.th)}${tapLine(l)}</div><small>${esc(l.en)}</small></div>`:`<div class="them">${bgFace(bx.id)}<div><b class="rwho">${esc(MORE.exchanges[bx.id].who)}</b><div class="lines">${spk(l.th)}${tapLine(l)}</div>${gets('en')||silent()?`<p>${esc(l.en)}</p>`:`<details class="bgen"><summary>In English</summary><p>${esc(l.en)}</p></details>`}${unsure(l)}</div></div>`).join('');
function bgPickReply(b){if(bx.at!=='pick')return;const [o,ok]=bx.o[+b.dataset.i];if(!ok){b.disabled=true;b.classList.add('no');bx.slip=1;$('#after').innerHTML=`<p class="note">That means “${esc(o.en)}” It doesn’t fit here.</p>`;return showAfter()}
 tried(!bx.slip);bx.slip=0;bx.said=null;bx.at='shown';bgPaint();say(o.th)}
function bgNext(){bx.log.push({...bgMine(bgTurn()),mine:1});bx.i++;bgOn()}
function bgEnd(){const {id,way}=bx,was=bgLog(id),pays=was.d!==today();setKeep('bg.log',{by:{...keep('bg.log').by,[id]:{times:was.times+1,d:today()}}});bump('people');if(pays)reward(BG_PAY);save();
 if(bg){bg.done=1;if(way.moves)bg.slid=1}
 sheet('people',MORE.exchanges[id].title,`<div class="log">${bgLines()}</div><p class="lead">${esc(way.end)}</p>${pays?`<p class="hint">${BG_PAY} coins earned.</p>`:''}<button class="go" data-act="close">Done</button>`);steady('#body>.go');$('#body').scrollTop=1e6;$('#body .go').focus({preventScroll:true})}
// Back in the scene: the speech mark goes, and a borrowed chair crosses the room
function bgAfter(){if(!bg?.done)return;for(const b of bg.el.querySelectorAll('button.bg-p')){b.querySelector('.says')?.remove();b.disabled=true;b.setAttribute('aria-hidden','true')}
 if(document.activeElement===document.body||document.activeElement?.matches('.folk *'))$('#places [aria-current]')?.focus({preventScroll:true});
 const c=bg.slid&&MORE.places[bg.place].sits.find(c=>c.moves),e=c&&bg.el.querySelector('.slid');if(e){const [bw,,ox,oy]=BOX,[x,y]=c.moves;e.style.left=pct((x-ox*c.s)/20);e.style.top=pct((y-oy*c.s)/11.2)}}
$('#sheet').addEventListener('close',()=>{if(bx&&!$('#sheet').open){bx=null;stopMic();setTimeout(bgAfter)}});
feature({id:'people',title:'People in the background',about:'Passers-by in the coffee shop and the pharmacy, and short exchanges with some of them',ready:()=>paintBackground(),
 act:{'bg-talk':b=>bgTalk(b.dataset.id),'bg-pick':bgPickReply,'bg-next':bgNext,'bg-again':()=>{bx.at='say';bgPaint()},'bg-said':()=>{stopMic();bx.said=$('#try')?.value.trim()||'';bx.at='shown';bgPaint();say(bgMine(bgTurn()).th)}}});
