/* ---------- people in the background, small things that move, and the short exchanges you can have with some of them ---------- */
// What is in each place, and what people say, is in data/background.js. Nobody here is one of the PEOPLE, and nothing they say comes from Claude.
// Saved: keep('bg.log') {by:{exchange:{times: times finished, d: the day it last paid coins}}}.
const BG_PAY=5;
let bg=null; // the place on show: {place, el, id: the exchange on offer, done, slid}
let bx=null; // the exchange being had: {id, way, i, log, o: the replies to choose from, at:'pick'|'say'|'shown', said}
const bgLog=id=>keep('bg.log').by?.[id]||{times:0}, bgWay=id=>{const w=MORE.exchanges[id].ways;return w[bgLog(id).times%w.length]};
const bgHeld=()=>document.hidden||$('#sheet').open||!!$('.stage.unseen')||!!hunt||!!document.activeElement?.closest('.folk .bg-w'); // whoever has the keyboard on them waits
// Counts only the time you could be watching. false once the place has been left.
const bgWait=async(me,s)=>{for(let t=0;t<s*5;){if(bg!==me)return false;await pause(200);if(!bgHeld())t++}return bg===me};
const bgSpeech='<span class="says"><svg viewBox="0 0 46 34" aria-hidden="true"><path d="M12 2H34Q44 2 44 13T34 24H22L13 33L15 24H12Q2 24 2 13T12 2Z" fill="#fffaf0" stroke="#d9a336" stroke-width="2.6"/><g fill="#b93a2a"><circle cx="13" cy="13" r="2.8"/><circle cx="23" cy="13" r="2.8"/><circle cx="33" cy="13" r="2.8"/></g></svg></span>';
// One figure, in a box whose bottom middle is where they stand
const BOX=[230,310,115,282], bgPart=p=>part(...BOX,p);
// still:1 is one whole picture. A sitting figure has no separate legs.
function bgFigure(c,o){const w=c.id,sit=/^z(sit|sitm|chair)$/.test(w),parts=c.still?[[w,0,0]]:[...sit?[]:[[w+'l',2,-98,1,'legb'],[w+'l',2,-98,1,'lega']],...c.reach?[[c.arm,10,-168,1,'reach']]:[],[w,0,0],...c.reach?[]:c.arm?[[c.arm,-4,-130,1,'sip']]:sit?[]:[[w+'a',-4,-172,1,'arm']]];
 const [bw,bh,ox,oy]=BOX,s=o.s,at=`left:${pct((o.x-ox*s)/20)};top:${pct((o.y-oy*s)/11.2)};width:${pct(bw*s/20)};aspect-ratio:${bw}/${bh}`,talk=o.talk,tag=talk?'button':'div';
 return `<${tag} class="bg-p ${o.cls||''}" style="${at}" ${talk?`data-act="bg-talk" data-id="${talk}" aria-label="Talk to ${esc(MORE.exchanges[talk].who.replace(/^[AT]/,m=>m.toLowerCase()))}: ${esc(MORE.exchanges[talk].title)}"`:'aria-hidden="true"'}><span class="bg-in"><i class="shade"></i><span class="bg-in ${o.face<0?'flip':''}">${parts.map(bgPart).join('')}</span></span>${talk?bgSpeech.replace('class="says"',`class="says" style="top:${/^zsitm?$/.test(w)?1:-13}%"`):''}</${tag}>`}
// The things that move (x and y on the 2000 by 1120 picture). Sizes inside them are in cqw: 1cqw is 20 of the picture. css/57-background.css moves them.
const bgU=n=>+(n/20).toFixed(3)+'cqw', bgAt=(k,x,y,w,h,css='',html='')=>`<i aria-hidden="true" class="bg-t bg-${k}" style="left:${pct(x/20)};top:${pct(y/11.2)};width:${pct(w/20)};height:${pct(h/11.2)};${css}">${html}</i>`;
const bgSvg=(v,html,c='')=>`<svg class="${c}" viewBox="${v}" preserveAspectRatio="none" aria-hidden="true">${html}</svg>`;
const BG_BEAT='M0 26H22L27 22L32 26H40L44 30L50 6L56 36L61 26H72Q79 17 86 26H100';
const BG_TV=['<path fill="#8fb2b8" d="M0 0H40V30H0z"/><circle cx="30" cy="8" r="4" fill="#f1d58a"/><path fill="#6f8a5c" d="M0 19Q10 9 21 18T40 15V30H0z"/>','<path fill="#d9a878" d="M0 0H40V30H0z"/><path fill="#8c4a37" d="M10 30Q10 17 20 17T30 30z"/><circle cx="20" cy="12" r="5.500" fill="#f0cfa6"/>','<path fill="#5d6f8a" d="M0 0H40V30H0z"/><path fill="#c9785a" d="M0 17H40V22H0z"/><path fill="#3f5a52" d="M0 22H40V30H0z"/>'];
const BG_RAYS=['M0 0L-44-20M0 0L-18-44M0 0L22-38M0 0L46-12M0 0L34 22M0 0L-30 26','M0 0L-46 4M0 0L-32-36M0 0L4-48M0 0L38-30M0 0L44 14M0 0L-12 30'];
const BG_THING={
 num:([x,y,w,h,v,s,bg,c])=>bgAt('num',x,y,w,h,`background:${bg};color:${c};font-size:${bgU(Math.min(h*.72,w*1.5/Math.max(2,...v.map(n=>String(n).length))))};--n:${v.length};--d:${v.length*s}s`,`<b style="height:${v.length*100}%">${v.map(n=>`<span>${esc(String(n))}</span>`).join('')}</b>`),
 doors:([x,y,w,h,c])=>bgAt('doors',x,y,w,h,`--c:${c}`,'<b></b><b></b>'),
 mist:([x,y,w,h])=>bgAt('mist',x,y,w,h,'',[0,1,2,3].map(i=>`<b style="left:${i*20}%;top:${[30,8,42,18][i]}%;--w:-${i*2.7}s"></b>`).join('')),
 spark:([x,y,s])=>bgAt('spark',x-s/2,y-s/2,s,s,'',BG_RAYS.map(d=>bgSvg('-50 -50 100 100',`<path d="${d}" stroke="#f08a2c" stroke-width="5" stroke-dasharray="0 11 30 99" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#ffe9a0" stroke-width="2.200" stroke-dasharray="0 14 22 99" stroke-linecap="round" fill="none"/><circle r="7" fill="#fff6cf"/>`)).join('')),
 screen:([x,y,w,h,k])=>bgAt('screen '+k,x,y,w,h,'',k==='tv'?BG_TV.map(p=>bgSvg('0 0 40 30',p)).join(''):k==='beat'?bgSvg('0 0 200 40',`<path d="${BG_BEAT}"/><path d="${BG_BEAT}" transform="translate(100 0)"/>`):k==='text'?`<b>${[78,56,86,40,68,82,78,56,86,40,68,82].map(n=>`<u style="width:${n}%"></u>`).join('')}</b>`:''),
 glint:([x,y,w,h,r=0])=>bgAt('glint',x,y,w,h,`border-radius:${r}%`,'<b></b>'),
 hand:([x,y,l,s,c])=>bgAt('hand',x,y,0,0,`--c:${c};--d:${s}s`,`<b style="height:${bgU(l*1.25)};top:${bgU(-l)}"></b><u></u>`),
 spin:([x,y,s,k])=>bgAt('spin '+k,x-s/2,y-s/2,s,s,'',k==='drum'?bgSvg('-50 -50 100 100','<circle r="46" fill="#55666c"/><path fill="#b7624a" d="M-36 8Q-30-14-8-6T6 18Q-6 40-24 30T-36 8z"/><path fill="#d9c493" d="M2-34Q28-38 34-14T18 2Q4-8-6-18T2-34z"/><path fill="#6f8f86" d="M10 16Q34 4 38 20T16 40Q2 34 10 16z"/><path fill="none" stroke="#f3ead6" stroke-width="3" stroke-linecap="round" opacity=".7" d="M-28-22Q-18-34-4-36M20 28L30 16"/>')+bgSvg('-50 -50 100 100','<circle r="45" fill="#cfe0df" fill-opacity=".14" stroke="#cfc6b2" stroke-width="7"/><circle r="48.500" fill="none" stroke="#5a2c1c" stroke-width="2.400"/><path fill="none" stroke="#fffaf0" stroke-width="4.500" stroke-linecap="round" opacity=".55" d="M-31-14Q-25-28-11-33"/>','glass')
   :bgSvg('-50 -50 100 100',`<circle r="44" fill="none" stroke="#5a2c1c" stroke-width="3" opacity=".65"/><path stroke="#5a2c1c" stroke-width="3.200" stroke-linecap="round" d="${[0,1,2,3].map(i=>{const a=i*Math.PI/4,p=`${(43*Math.cos(a)).toFixed(1)} ${(43*Math.sin(a)).toFixed(1)}`;return `M${p}L${p.replace(/[^ ]+/g,n=>-n)}`}).join('')}"/><circle r="9" fill="#d9a336" stroke="#5a2c1c" stroke-width="3"/>`)),
 ripple:([x,y,w])=>bgAt('ripple',x-w/2,y-w*.17,w,w*.34,'','<b></b><b></b><b></b>'),
 sway:([x,y,w,h,a,s])=>bgAt('sway',x,y,w,h,`--a:${a}deg;--d:${s}s`)};
// The scene's painting as it is now, day or night: the back wall of a room, or the layers of an outdoor picture
const bgPainting=()=>{const u=$('#scene').style.backgroundImage.match(/url\("?([^")]+)/)?.[1];return u?[u]:[...document.querySelectorAll('#scene>.live:not(.folk,.bg-under)>img.full')].map(i=>i.getAttribute('src'))};
// Each swaying piece is that part of the painting laid exactly over itself, under the things you tap. Until the picture has come, the painting behind simply shows.
function bgSwayFill(me,list){const from=bgPainting();me.under.querySelectorAll('.bg-sway').forEach((e,i)=>{const [x,y,w,h]=list[i];
 Promise.all(from.map(u=>grab(u))).then(()=>{e.innerHTML=from.map(u=>`<img alt="" src="${u}" style="left:${pct(-x/w*100)};top:${pct(-y/h*100)};width:${pct(2e5/w)};height:${pct(112e3/h)}">`).join('')}).catch(()=>{})})}
const bgThings=d=>['doors','screen','num','glint','spin','hand','ripple','mist','spark'].flatMap(k=>(d[k]||[]).map(BG_THING[k])).join('')+(d.lamp||[]).map(([x,y,w,h,c,s])=>`<i class="lamp ${w>100?'wide':''}" style="left:${pct(x/20)};top:${pct(y/11.2)};width:${pct(w/20)};height:${pct(h/11.2)};background:${c};--d:${s}s"></i>`).join('')+(d.steam||[]).map(([x,y,s],i)=>vapour(x,y,s,i)).join('')+(d.drip||[]).map(([x,y,c],i)=>`<i class="dripb" style="${c?`background:${c};`:''}left:${pct(x/20)};top:${pct(y/11.2)};--w:-${i*.6}s"></i>`).join('')+(d.fan?ceiling(...d.fan):'');
// Who has something to say this time: whichever exchange you've had least
const bgPick=d=>[...d.sits||[],...d.walks?.who||[]].flatMap(c=>c.talk||[]).sort((a,b)=>bgLog(a).times-bgLog(b).times)[0]||'';
// The café has people of its own once it has opened
const bgKey=()=>place==='newcafe'&&cafeOpen()&&self.MORE?.places?.cafeopen?'cafeopen':place;
function paintBackground(){const key=bgKey(),d=on('people')&&place!=='home'&&self.MORE?.places?.[key];
 const drop=()=>{bg?.el.remove();bg?.under?.remove()};
 if(!d){drop();bg=null;return}
 // Drawn again if the light or the painting has changed, so a swaying piece is always a copy of what is behind it
 const art=bgPainting().join(),night=isNight()||art.includes('-night');
 if(bg?.key===key&&bg.still===still()&&bg.night===night&&bg.art===art)return;
 const kept=bg?.key===key?bg:null;drop();const el=document.createElement('div');el.className=night?'live folk night':'live folk';$('#scene').append(el);
 const me=bg={place,key,night,art,el,still:still(),id:kept?kept.id:bgPick(d),done:kept?.done,slid:kept?.slid};
 el.innerHTML=bgThings(d)+(d.sits||[]).map((c,i)=>{const [x,y]=me.slid&&c.moves||[c.x,c.y];return bgFigure(c,{...c,x,y,cls:c.moves?'slid':'',talk:!me.done&&c.talk?.includes(me.id)&&me.id})}).join('')+'<div class="bg-walk"></div>';
 sprites(2).catch(()=>{});if(d.sway){me.under=document.createElement('div');me.under.className='live bg-under';me.under.innerHTML=d.sway.map(BG_THING.sway).join('');$('#scene .fg').before(me.under);bgSwayFill(me,d.sway)}if(d.walks)bgStroll(me,d.walks)}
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
// The head of whoever is talking. Sitting figures and the child are shorter, so their heads are measured from the top of their pictures.
const BG_HEAD={zsit:[12,-10],zsitm:[12,-10],zkid:[0,6]};
const bgFace=id=>{const d=Object.values(MORE.places).flatMap(p=>[...p.sits||[],...p.walks?.who||[]]).find(c=>c.talk?.includes(id)),k=d.id,[w,h,ax,ay]=SIZE(k),[x,y]=BG_HEAD[k]?[ax-52+BG_HEAD[k][0],BG_HEAD[k][1]]:[ax-40,ay-262];return `<svg class="bgface" viewBox="${x} ${y} 90 90" aria-hidden="true"><image href="${SRC(k)}" width="${w}" height="${h}"/></svg>`};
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
 if(bg?.id===id){bg.done=1;if(way.moves)bg.slid=1}
 sheet('people',MORE.exchanges[id].title,`<div class="log">${bgLines()}</div><p class="lead">${esc(way.end)}</p>${pays?`<p class="hint">${BG_PAY} coins earned.</p>`:''}<button class="go" data-act="close">Done</button>`);steady('#body>.go');$('#body').scrollTop=1e6;$('#body .go').focus({preventScroll:true})}
// Back in the scene: the speech mark goes, and a borrowed chair crosses the room
function bgAfter(){if(!bg?.done)return;for(const b of bg.el.querySelectorAll('button.bg-p')){b.querySelector('.says')?.remove();b.disabled=true;b.setAttribute('aria-hidden','true')}
 if(document.activeElement===document.body||document.activeElement?.matches('.folk *'))$('#places [aria-current]')?.focus({preventScroll:true});
 const c=bg.slid&&MORE.places[bg.key].sits?.find(c=>c.moves),e=c&&bg.el.querySelector('.slid');if(e){const [bw,,ox,oy]=BOX,[x,y]=c.moves;e.style.left=pct((x-ox*c.s)/20);e.style.top=pct((y-oy*c.s)/11.2)}}
$('#sheet').addEventListener('close',()=>{if(bx&&!$('#sheet').open){bx=null;stopMic();setTimeout(bgAfter)}});
feature({id:'people',title:'People in the background',about:'People and small things moving in the places you visit, and short exchanges with some of them',ready:()=>paintBackground(),
 act:{'bg-talk':b=>bgTalk(b.dataset.id),'bg-pick':bgPickReply,'bg-next':bgNext,'bg-again':()=>{bx.at='say';bgPaint()},'bg-said':()=>{stopMic();bx.said=$('#try')?.value.trim()||'';bx.at='shown';bgPaint();say(bgMine(bgTurn()).th)}}});
