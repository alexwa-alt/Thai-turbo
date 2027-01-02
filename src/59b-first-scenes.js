/* ---------- the first visit, after the conversation: the two phrases for when you're stuck are needed the moment they're taught, then a friend is called over, and the coins buy a first cup ---------- */
// The lines are in data/welcome.js (FIRSTSCENES). Saved: keep('welcome').sc, the scene still to be played, so that closing part-way loses nothing.
const FS_ORDER=['noisy','fast','new','call','cup'], FS_NAME={noisy:'The noisy street',fast:'The fast talker',new:'Somewhere new',call:'Call your friend',cup:'Your first cup'};
let fs=null; // {at: the scene, i: which turn of it, put: tiles placed, order: how things are laid out, out: what just went wrong, or 1 once it has gone right}
const fsWho=()=>welTalk().who, fsLines=()=>FIRSTSCENES.talks[welNeed().talk];
const fsPhrase=n=>asHer(STUCK[n][0]); // 0 is “I don’t understand”, 1 is “Could you say that again?”
const fsTiles=()=>{const end=asHer(L('ไหมครับ','mái khráb?',''));return [['อีกที','ìig tee'],['ได้','dâai'],[end.th,end.rom]]};
const fsCard=()=>{const k=welKept().sc;return `<button class="wel-next" data-act="fs"><img src="${thumbOf(k==='cup'?'cafe':welTalk().place)}" width="400" height="224" alt=""><span><small>Your next small step</small><strong>${FS_NAME[k]}</strong><em>${k==='cup'?(giftDue('gaewgaafae')?'There’s a present for you':'You have enough coins for it'):'Carry on where you left off'}</em></span></button>`};
// Faces and the cup live in the sheets of small pictures, which may still be on their way
function fsGo(at){sprites(2).then(()=>{if(fs&&screen==='firstsc'&&$('#sheet').open)fsPaint()}).catch(()=>{});fs={at,i:0,put:0,out:'',order:Math.random()<.5?[0,1]:[1,0]};welPut({sc:at});save();render();fsPaint(1)}
const fsStart=()=>fsGo(welKept().sc||'noisy');
const fsTurn=i=>{fs.i=i;fs.out='';fs.order=Math.random()<.5?[0,1]:[1,0];fsPaint(1)};

/* pictures */
const fsSvg=(label,body,cls='')=>`<svg class="fs-pic ${cls}" viewBox="0 0 320 140" role="img" aria-label="${label}">${body}</svg>`;
const fsInk='stroke="#4a2c20" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const fsCup=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M16 5q13-1 11 8t-13 9" fill="none" ${fsInk}/><path d="M-18 0h34v20q0 13-13 13h-8q-13 0-13-13z" fill="#fff8ea" ${fsInk}/><ellipse cx="-1" cy="1" rx="15" ry="4" fill="#7a4a28"/><path d="M-6-8q-5-6 0-11M5-8q-5-6 0-11" fill="none" stroke="#d9a336" stroke-width="3" stroke-linecap="round"/></g>`;
const fsMilk=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-17 40v-46l11-15h12l11 15v46zM-17-6h34" fill="#e9f4f6" ${fsInk}/><path d="M-13 10h26v16h-26z" fill="#2f8f83"/></g>`;
const FS_NOD={
 cups:()=>fsSvg('A tray with five cups of coffee',`<path d="M16 112h288" stroke="#d9a336" stroke-width="7" stroke-linecap="round"/>${[50,104,160,216,270].map((x,i)=>`<g class="fs-drop" style="--d:${i*.18}s">${fsCup(x,75)}</g>`).join('')}`),
 milk:()=>fsSvg('Five cartons of milk',`<path d="M16 120h288" stroke="#d9a336" stroke-width="7" stroke-linecap="round"/>${[60,110,160,210,260].map((x,i)=>`<g class="fs-drop" style="--d:${i*.18}s">${fsMilk(x,74)}</g>`).join('')}`),
 sea:()=>fsSvg('A taxi beside the sea',`<rect width="320" height="140" rx="14" fill="#ffd9a0"/><circle cx="250" cy="62" r="22" fill="#f2a03a"/><path d="M0 70h320v70H0z" fill="#3f8fae"/><path d="M20 90q12-8 24 0t24 0M210 100q12-8 24 0t24 0M110 82q12-8 24 0t24 0" fill="none" stroke="#e9f4f6" stroke-width="3"/><path d="M0 112h320v28H0z" fill="#e8c98a"/><g class="fs-come"><path d="M70 118v-14h14l12-14h34l12 14h16v14z" fill="#e8588f" ${fsInk}/><circle cx="90" cy="119" r="9" fill="#4a2c20"/><circle cx="138" cy="119" r="9" fill="#4a2c20"/></g>`),
 hair:()=>fsSvg('A head with almost no hair left',`<path d="M112 140q6-34 48-34t48 34" fill="#6a5aa0" ${fsInk}/><circle cx="160" cy="66" r="42" fill="#f0c49c" ${fsInk}/><path d="M146 30v-9M160 27v-12M173 31l3-9" fill="none" stroke="#2b1c18" stroke-width="3" stroke-linecap="round"/><circle cx="146" cy="66" r="3.500" fill="#2b1c18"/><circle cx="174" cy="66" r="3.500" fill="#2b1c18"/><ellipse cx="160" cy="87" rx="7" ry="8" fill="#7a2a22"/>${[[60,112,-30],[82,126,40],[240,118,20],[262,106,-50],[222,132,70]].map(([x,y,r],i)=>`<path class="fs-drop" style="--d:${i*.15}s" transform="translate(${x} ${y}) rotate(${r})" d="M-12 0q8-10 24-3q-14 0-24 3z" fill="#2b1c18"/>`).join('')}`)};
// What drowns the words out. Indoors it is children rushing the counter ('kids'), or a tuk-tuk seen through a window. On the street the tuk-tuk keeps to the road, behind the driver
const FS_TUK='<img class="fs-tuk" src="art/dtugdtug.webp" width="384" height="320" alt="">';
const FS_KIDS=[0,1,2].map(k=>`<span class="fs-kid" style="--k:${k}"><img src="art/kid${k}.webp" width="220" height="300" alt=""></span>`).join('');
// Indoors the tuk-tuk is only seen through a window: [left, top, width, height] as percentages of the painting. The shop has no painted window, so it borrows the cafe’s.
const FS_WIN={cafe:[69.25,15.6,21.1,27.2],salon:[71.4,15.6,19,25],super:[47,28.5,21.1,27.2]};
const fsStreet=(place,noisy)=>{const w=FS_WIN[place],kids=noisy==='kids',tuk=noisy&&!kids?FS_TUK:'',bg=src=>`<img class="fs-bg" src="${src}" width="400" height="224" alt="">`;
 return `<div class="fs-street ${noisy?'fs-noisy':''}">${place==='taxi'?`${bg(`art/l-taxi-${isNight()?'night':'day'}.webp`)}${tuk}<img class="fs-man" src="art/chai.webp" width="280" height="430" alt="">`:`${bg(thumbOf(place))}<span class="fs-win" style="left:${w[0]}%;top:${w[1]}%;width:${w[2]}%;height:${w[3]}%${place==='super'?`;background-image:url(${thumbOf('cafe')})`:''}">${tuk}</span>${kids?FS_KIDS:''}`}${noisy?`<b class="fs-brm" aria-hidden="true">${kids?'yay yay':'brrrm'}</b>`:''}</div>`};
// Your friend across the road, and the dog who thinks it was him
const fsRoad=who=>{const dog=who==='dog',came=who==='friend';return fsSvg(dog?'A dog trots up to you, and your friend hasn’t moved':came?'Your friend has come over':'Your friend is across the road, looking the other way',`<rect width="320" height="140" rx="14" fill="#bfe3e6"/><path d="M0 92h320v48H0z" fill="#8a7a6a"/><path d="M10 117h50M90 117h50M170 117h50M250 117h50" stroke="#fff8ea" stroke-width="5"/>
 <g transform="translate(36 ${came?100:104})"><circle cy="-46" r="14" fill="#f0c49c" ${fsInk}/><path d="M-17 14v-26q0-18 17-18t17 18v26z" fill="#6a5aa0" ${fsInk}/></g>
 <g class="${came?'fs-come':''}" transform="translate(${came?86:270} ${came?100:84})"><circle cy="-46" r="14" fill="#d9a05a" ${fsInk}/><path d="M-14-52q4-16 22-10q8 5 6 14q-10-8-28-4z" fill="#2b1c18"/><path d="M-17 14v-26q0-18 17-18t17 18v26z" fill="#e8588f" ${fsInk}/>${came?`<path d="M14-18l14-18" ${fsInk}/>`:''}</g>
 ${dog?`<g class="fs-trot"><g transform="translate(96 108)"><path d="M-22 6v16M-8 6v16M14 6v16M27 6v16" ${fsInk}/><path d="M-30-6q4-12 22-10h30q14 2 12 16t-16 12h-34q-16-2-14-18z" fill="#d9a05a" ${fsInk}/><circle cx="-30" cy="-16" r="14" fill="#d9a05a" ${fsInk}/><path d="M-38-26l-10-6 2 14zM-22-28l8-8 2 14z" fill="#8f5a34" ${fsInk}/><circle cx="-35" cy="-18" r="2.500" fill="#2b1c18"/><circle cx="-44" cy="-12" r="3.500" fill="#2b1c18"/><path class="fs-wag" d="M34-8q14-8 10-22" fill="none" ${fsInk}/></g></g>`:''}`)};

/* the lines */
const fsSmudge=(l,how)=>`<div class="them">${FACE(fs.at==='new'?fsElse():fsWho(),how?'puzzled':'')}<div><p class="fs-smudge fs-${how}" aria-hidden="true">${esc(l.rom)}</p><span class="sr">You can’t make out what is said.</span></div></div>`;
const fsHeard=(l,who=fsWho())=>lineBox(who,l,{en:true,open:true})+unsure(l);
const fsWord=(th,rom,en)=>`<div class="ex">${spk(th,1,rom)}<div><b class="rom">${esc(rom)}</b><br>${esc(en)}</div></div>`;
const fsMine=(l,rec=1)=>`<div class="me sc-me"><div class="lines">${spk(l.th)}${tapLine(l)}</div><small>${esc(l.en)}</small></div>${rec?hearMine(l):''}`;
const fsElse=()=>welNeed().talk==='ride'?'fon':'chai';
const fsBtn=(t,a='fs-next',more='')=>`<button class="go" data-act="${a}" ${more}>${t}</button>`;
const fsNote=()=>fs.out?`<p class="note">${fs.out}</p>`:'';

const FS={
 noisy(){const l=fsLines().noisy,more=fsPhrase(1),tiles=fsTiles(),t=welTalk(),din=t.place==='taxi'?1:'kids';switch(fs.i){
  case 0:return {say:null,h:`${fsStreet(t.place,din)}${fsSmudge(l,0)}<p class="lead">${din==='kids'?'Some children rush in, all shouting at once,':'A tuk-tuk roars past,'} and you don’t catch a word.</p>${fsBtn('Ask to hear it again')}`};
  case 1:return {h:`${fsStreet(t.place,din)}<p class="lead">You already know <b>mái?</b> and <b>${asHer(L('ครับ','khráb','')).rom}</b>. Here are the two new pieces. Tap each one.</p>${fsWord('อีกที','ìig tee','one more time')}${fsWord('ได้','dâai','can')}${fsBtn('Put them together')}`};
  case 2:return {h:`<p class="ask">Ask: “Could you say that again?”</p><div class="fs-built" role="status">${tiles.map((x,i)=>`<b class="${i<fs.put?'on':''}">${i<fs.put?esc(x[1]):''}</b>`).join('')}</div><div class="opts one">${[2,0,1].map(i=>`<button data-act="fs-tile" data-i="${i}" ${i<fs.put?'disabled class="yes"':''}><b>${esc(tiles[i][1])}</b></button>`).join('')}</div>${fsNote()}`};
  case 3:return {h:`${fsSmudge(l,0)}<p class="ask">Now ask for it again. Say it from memory, out loud.</p>${fs.out?`${fsMine(more)}${fsBtn(`Ask ${PEOPLE[fsWho()].name}`)}`:`<p class="ans">${esc(more.en)}</p>${fsBtn('I’ve said it','fs-show')}`}`};
  case 4:return {say:[l.th,.8],h:`${fsStreet(t.place,din)}${fsSmudge(l,1)}<p class="lead">It’s slower, and some of it gets through. Ask once more.</p>${fsBtn(esc(more.rom))}`};
  default:return {say:[l.th,.75],h:`${fsStreet(t.place,0)}${fsHeard(l)}<p class="lead">Got it. That phrase works as many times as you need it.</p>${fsBtn('Carry on','fs-on')}`}}},
 fast(){const f=fsLines(),l=f.fast,no=fsPhrase(0),t=welTalk();switch(fs.i){
  case 0:return {say:[l.th,1.5],h:`${fsStreet(t.place,0)}${fsSmudge(l,0)}<p class="lead">Now it all comes out at once, very fast.</p><button class="soft wide" data-act="fs-again">Hear that again</button>${fsBtn('What can you do?')}`};
  case 1:return {h:`${fsSmudge(l,0)}<p class="lead">One new piece. <b>mâi</b> you know: it means no, or not.</p>${fsWord('เข้าใจ','kâo-jai','understand')}<p class="ask">What do you do?</p><div class="opts one"><button data-act="fs-nod" data-v="0"><b>Nod and smile</b></button><button data-act="fs-nod" data-v="1"><b>${esc(no.rom)}</b></button></div>`};
  case 2:return {h:`${FS_NOD[f.pic]()}<p class="lead">${f.nod}</p>${fsBtn('Try that again','fs-back')}`};
  default:return {say:[l.th,.75],h:`${fsStreet(t.place,0)}${fsMine(no)}${fsHeard(l)}<p class="lead">This time it comes slowly, with plenty of pointing.</p>${fsBtn('Carry on','fs-on')}`}}},
 new(){const who=fsElse(),E=FIRSTSCENES.else[who],want=fs.i<2?1:0,l=want?E.noisy:E.fast,me=fsPhrase(want),noisy=want,street=fsStreet(who==='chai'?'taxi':'super',noisy&&fs.i<1),name=esc(PEOPLE[who].name);
  if(fs.i%2)return {say:[l.th,.75],h:`${street}${fsMine(me)}${fsHeard(l,who)}${fsBtn('Carry on',fs.i<3?'fs-next':'fs-on')}`};
  return {say:want?null:[l.th,1.5],h:`${street}${fsSmudge(l,0)}<p class="lead">${want?`${name} says something as a tuk-tuk goes by.`:`${name} says a lot, very fast.`}</p>${fs.out==='look'||fs.out.length>4?`<p class="ask">Which did you say?</p><div class="opts one">${fs.order.map(n=>`<button data-act="fs-which" data-v="${n}"><b>${esc(fsPhrase(n).rom)}</b></button>`).join('')}</div>${fs.out==='look'?'':fsNote()}`:`<p class="ask">What do you say? Say it out loud before you look.</p>${fsBtn('I’ve said it','fs-look')}`}`}},
 call(){const maa=asHer(L('มา','maa','come')),dog=L('หมา','mǎa','dog'),two=[maa,dog],mute=silent();switch(fs.i){
  case 0:return {h:`${fsRoad('')}<p class="lead">Your friend is across the road. In Thai the tune of a word is part of the word. Listen to these two.</p><ul class="ears">${[[maa,'m','Level'],[dog,'r','Dips, then climbs']].map(([x,t,s])=>`<li>${spk(x.th,0,x.rom)}<span><b class="rom sm">${x.rom}</b> <small>${x.en}</small></span><i>${tnCurve(t)}</i><em>${s}</em></li>`).join('')}</ul>${fsBtn('Call your friend over')}`};
  case 1:return {h:`${fsRoad(fs.out?'dog':'')}<p class="ask">${mute?'Which shape means come?':'Listen to both. Which one means come?'}</p><div class="fs-two">${fs.order.map((n,k)=>`<div>${mute?tnCurve(n?'r':'m'):spk(two[n].th,1,`sound ${k+1}`)}<button data-act="fs-shout" data-v="${n}">Shout this one</button></div>`).join('')}</div>${fs.out?'<p class="note">That was <b>mǎa</b>, dog. He’s delighted. Try the other one.</p>':''}`};
  default:return {say:[maa.th,1],h:`${fsRoad('friend')}<p class="lead"><b>maa</b>, come. Your friend heard you. Now say it yourself, nice and level.</p>${fsWord(maa.th,maa.rom,maa.en)}${hearMine(maa)}${fsBtn('Carry on','fs-on')}`}}},
 cup(){const h=HOMEWARE.find(x=>x.id==='gaewgaafae'),gift=giftDue(h.id),can=!S.own[h.id]&&(gift||coins()>=h.price);return {h:`<div class="fs-cup">${thumb(h.id)}</div>${can?`<p class="lead">${gift?'The café has a present for your first thing for home. Say thank you in Thai, then paint it any colour you like.':`You have ${coins()} coins, which is enough for your first thing for home. You ask for it in Thai, then paint it any colour you like.`}</p><button class="go" data-act="fs-buy">${gift?'Go and get it':'Go and buy it'}</button><button class="soft wide" data-act="fs-later">Later</button>`:`<p class="lead">That’s your first visit done.</p><button class="go" data-act="fs-later">Carry on</button>`}`}}};
// say: [the line to read out, how fast beside the usual]. turn: a new turn starts at the top and reads its line
function fsPaint(turn){const x=FS[fs.at](),k=FS_ORDER.indexOf(fs.at),y=$('#body').scrollTop;
 sheet('firstsc',FS_NAME[fs.at],`<div class="fs"><div class="bar" aria-hidden="true"><i style="width:${(k+Math.min(fs.i,4)/5)/FS_ORDER.length*100}%"></i></div>${x.h}</div>`);steady('#body .fs button:not(.spk)');
 if(!turn)$('#body').scrollTop=y;else if(x.say)say(...x.say);if(fs.out)$('#body .note')?.scrollIntoView({block:'nearest'})}
Object.assign(EXTRA,{fs:fsStart,'fs-next':()=>fsTurn(fs.i+1),'fs-on':()=>fsGo(FS_ORDER[FS_ORDER.indexOf(fs.at)+1]),'fs-back':()=>fsTurn(1),
 'fs-tile':b=>{const i=+b.dataset.i,t=fsTiles();say(t[i][0]);if(i!==fs.put){fs.out=fs.put?'Not that one yet. What comes next?':'Not first. Start with “one more time”.';return fsPaint()}fs.out='';fs.put++;if(fs.put<t.length)return fsPaint();fsPaint();const k=fs;setTimeout(()=>{if(fs===k&&fs.i===2&&screen==='firstsc'){fsTurn(3);say(fsPhrase(1).th)}},1300)},
 'fs-show':()=>{fs.out=1;fsPaint();say(fsPhrase(1).th)},
 'fs-again':()=>say(fsLines().fast.th,1.5),'fs-nod':b=>fsTurn(b.dataset.v==='1'?3:2),
 'fs-look':()=>{fs.out='look';fsPaint()},
 'fs-which':b=>{const want=fs.i<2?1:0;if(+b.dataset.v!==want){fs.out=`That one means “${STUCK[+b.dataset.v][0].en}” ${want?'You missed it, so ask to hear it again.':'Saying it again just as fast won’t help.'}`;return fsPaint()}
  fs.i++;fs.out='';if(fs.i===3)stuckLearnt();fsPaint(1)},
 'fs-shout':b=>{const dog=b.dataset.v==='1';say(dog?'หมา':'มา');if(dog){fs.out=1;return fsPaint()}if(!welKept().called){welPut({called:1});reward(5);save()}fsTurn(2)},
 'fs-buy':()=>{welPut({sc:''});save();render();buyIt('gaewgaafae')},'fs-later':()=>{welPut({sc:''});save();render();closeSheet()}});
$('#sheet').addEventListener('close',()=>{if(screen==='firstsc'){hush();render()}});
