/* ---------- something to do with your hands, a different one in each lesson of the loop ---------- */
// What's said, and what's right, comes from MORE.hands in data/loop-hands.js. Each go is a turn of the kind 'hand', added after the activity. What you hear decides what your hands should do.
// HDKIND[kind] = {draw(b, open): the picture, tap(b, id): a thing in it was pressed, grab(b, point, id, parts): something to carry while a finger is down, or nothing, move(b, held, point), drop(b, held, point)}
// Everything that can be dragged can also be pressed: the thing and then the place, or only the place. Those are real buttons, so the keyboard and a screen reader get them too.
// b.s is how far you've got: {at: where things are now, slip: the last wrong move, still to be seen in the picture}
const hdOf=L=>Object.keys(MORE.loops).find(k=>MORE.loops[k]===L);
const loopHand=(L,lv)=>{const H=MORE.hands?.[hdOf(L)];if(!H)return [];hdWords();
 return loopAt(H.at,lv).map((r,i)=>({see:'',...r,k:'hand',p:H,h:H.kind,set:H.set,who:H.who,i}))};

// Called once with all the turns of a part. From level 3 the activity comes in the second part, so what follows it does too
function loopAround(l,L,part,lv){if(part==='join'&&lv===3)return [...l,...loopHand(L,lv)];const id=hdOf(L),C=MORE.scenes?.[id],i=l.findIndex(t=>t.k==='see');if(part!=='words'||!C)return l;
 const t=loopScene(L,lv),had=keep('loop.did')[t.at(-1).mem],w=t.find(t=>t.miss).miss,play=!had&&!loopHas(id,'words')&&i>=0;if(!had&&!play)return l;
 for(const x of l)if((x.k==='new'||x.k==='try')&&loopW(x.w).rom===w)x.note=C.got;if(!play)return l;l[i].note=C.see;return [...l.slice(0,i),...t,...l.slice(i)]}
// A scene is played once, before the problem that starts a lesson. It comes from MORE.scenes
const loopScene=(L,lv)=>{const C=MORE.scenes?.[hdOf(L)];hdWords();return C?loopAt(C.at,lv).map(t=>({...t,...t.lines&&{q:t.lines[0],i:1}})):[]};
const hdWords=()=>{if(MORE.handAlso){Object.assign(MORE.also,MORE.handAlso);delete MORE.handAlso}};

/* drawing */
// A button inside a picture. w and h are the part you can press: 56 is about 44 pixels on a phone
const hdB=(on,id,name,x,y,w,h,art,more='')=>`<g class="hd" data-id="${esc(id)}" ${on?`role="button" tabindex="0" data-act="hand" aria-label="${esc(name)}" ${more}`:''} transform="translate(${x} ${y})"><rect class="hd-hit" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="10"/><g class="hd-art">${art}</g></g>`;
const hdPadlock=(x,y,s,open)=>lpAt(x,y,s,`<path d="M-13-4V-16${open?'Q-13-32 2-32Q15-32 16-20':'Q-13-30 0-30Q13-30 13-16V-4'}" fill="none" stroke="#2b1c18" stroke-width="10" stroke-linecap="round"/><path d="M-13-4V-16${open?'Q-13-32 2-32Q15-32 16-20':'Q-13-30 0-30Q13-30 13-16V-4'}" fill="none" stroke="#c9d2d4" stroke-width="5" stroke-linecap="round"/><rect x="-22" y="-6" width="44" height="34" rx="6" fill="#d8a53a" ${lpInk}/><circle cy="9" r="4.500" fill="#2b1c18"/><path d="M0 9v9" stroke="#2b1c18" stroke-width="4"/>`);
const hdFloor=(y,c='#a8713f')=>`<path d="M-400 ${y}h1220v${460-y}h-1220Z" fill="${c}"/>`, hdBird=(x,y)=>lpAt(x,y,1,`<path d="M-16 2Q-14-14 2-14Q8-24 18-20Q24-16 22-10L30-7L21-4Q18 12 0 12Q-10 12-16 2L-28 6L-24-3Z" fill="#6a5aa0" ${lpInk}/><circle cx="15" cy="-13" r="2.400" fill="#fff"/><path d="M-2 12v7M6 11v8" ${lpInk}/>`);
const hdDrop=(n,x,y)=>(n===3?[-14,0,14]:[0]).map((a,i)=>`<path transform="translate(${x+a} ${y+(i%2?-5:3)})" d="M0-15Q13 3 0 12Q-13 3 0-15Z" fill="#4fa3c4" stroke="#1f4d66" stroke-width="2"/>`).join('');
const hdKeys=(...l)=>l.map(([x,y,r=0,s=.55])=>lpTurn(x,y,r,pic('gunjae',0,0,s))).join('');

const HDKIND={};
/* turn: a key or a tap, taken round to one of a few places */
const HDTURN={
 key:{at:[210,142],r:138,go:{lock:[-62,'Turn it to the left, to lock'],open:[62,'Turn it to the right, to open']},say:'A cupboard door with a key in it',icon:(k,x,y)=>hdPadlock(x,y,1,k==='open'),
  back:(b,open)=>{const s=b.s,ajar=s.at==='open'&&(open||b.from==='open'||s.slip),rack=[60,115,170,225,280,335].map((x,i)=>[x+15,64+i%2*12]).concat([88,143,198,253,308].map((x,i)=>[x+15,150+i%2*12]));return open&&ajar?`<rect x="30" y="14" width="360" height="224" rx="8" fill="#5a3522" ${lpInk}/><path d="M50 58h320M50 144h320" stroke="#d8a53a" stroke-width="4"/>${hdKeys(...rack)}<rect x="300" y="192" width="62" height="36" rx="4" fill="#3f8f5a" ${lpInk}/><circle cx="318" cy="210" r="8" fill="#d9a05a"/><circle cx="341" cy="210" r="8" fill="#d9a05a"/>`:`<rect x="20" y="8" width="380" height="236" rx="8" fill="#b9793a" ${lpInk}/><rect x="36" y="24" width="348" height="204" rx="5" fill="#c98a4b" ${lpInk}/>`},
  front:(b,open)=>b.s.slip==='open'?`<g class="hd-fall">${hdKeys([40,232,70],[96,246,-40],[150,236,100],[262,244,60],[318,234,-80],[380,244,20],[206,250,-10])}</g>`:b.s.slip?'<path d="M138 74l-14-14M282 74l14-14M128 210l-16 10M292 210l16 10" stroke="#b93a2a" stroke-width="6" stroke-linecap="round"/>':'',
  hide:(b,open)=>open&&b.s.at==='open',
  knob:()=>`<circle r="52" fill="#e6d3a0" ${lpInk}/><circle r="38" fill="none" stroke="#b9791a" stroke-width="2"/><g transform="rotate(180)"><path d="M-13-6Q-13-14 0-14T13-6V66Q13 88 0 88T-13 66Z" fill="#d8a53a" ${lpInk}/><path d="M-13-6Q-24-66 0-66T13-6Z" fill="#d8a53a" ${lpInk}/><circle cy="70" r="6" fill="#5a3522"/><path d="M0-52V-16" stroke="#b9791a" stroke-width="3"/></g>`},
 tap:{at:[150,154],r:112,go:{off:[-74,'Turn it off'],low:[0,'Turn it on a little'],full:[74,'Turn it right up']},say:'A tap over a basin',
  icon:(k,x,y)=>`<circle cx="${x}" cy="${y}" r="27" fill="#fffaf0" ${lpInk}/>${hdDrop(k==='full'?3:1,x,y)}${k==='off'?`<path d="M${x-17} ${y-17}l34 34" stroke="#b93a2a" stroke-width="5" stroke-linecap="round"/>`:''}`,
  back:b=>`<path d="M-400-200H820V190H-400Z" fill="#cfe3e2"/><path d="M-400 60H820M-400 125H820M30-20V190M95-20V190M160-20V190M225-20V190M290-20V190M355-20V190" stroke="#b3cfcd" stroke-width="2"/>${hdFloor(190,'#9fc4c2')}<path d="M150 154H330Q352 154 352 176" fill="none" stroke="#2b1c18" stroke-width="25"/><path d="M150 154H330Q352 154 352 176" fill="none" stroke="#c9d2d4" stroke-width="20"/>${b.s.at==='off'?'':b.s.at==='low'?lpWater('M352 188V232',4):lpWater('M352 188V232',17)}<path d="M282 222H416Q410 268 350 268T282 222Z" fill="#fffaf0" ${lpInk}/>`,
  front:b=>b.s.slip==='full'?`${lpDrops([300,200,1.8],[404,190,1.8],[322,150,1.4],[388,140,1.5],[278,236,1.4])}<g class="hd-fall">${lpTurn(300,232,-14,`<rect x="-26" y="-8" width="40" height="16" rx="4" fill="#d9503f" ${lpInk}/><path d="M14-10h12v20h-12Z" fill="#ffe08a" ${lpInk}/>`)}</g>`:b.s.slip?lpDrops([352,204,1]):'',
  hide:()=>0,
  knob:()=>`<circle r="34" fill="#dfe5e6" ${lpInk}/>${[45,135,225,315].map(a=>`<g transform="rotate(${a})"><rect x="-9" y="-50" width="18" height="38" rx="9" fill="#dfe5e6" ${lpInk}/></g>`).join('')}<circle r="19" fill="#4f8fc0" ${lpInk}/><path d="M0-19V-46" stroke="#b93a2a" stroke-width="7" stroke-linecap="round"/>`}};
HDKIND.turn={ask:b=>b.set==='key'?'Turn the key, or tap a padlock':'Turn the tap, or tap a drop',set:b=>{b.s={at:b.from}},say:b=>HDTURN[b.set].say,
 draw(b,open){const T=HDTURN[b.set],[x,y]=T.at,on=!open&&lp.at==='ask';return `${T.back(b,open)}${open?'':`<path d="${hdArc(T)}" fill="none" stroke="#2b1c18" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" opacity=".6"/>`}${T.hide(b,open)?'':`<g class="hd-knob" transform="translate(${x} ${y}) rotate(${T.go[b.s.at][0]})">${T.knob()}</g>${Object.entries(T.go).filter(([k])=>!open||k===b.is).map(([k,[a,name]])=>{const [u,v]=hdOn(T,a);return hdB(on,k,name,u,v,62,66,T.icon(k,0,0))}).join('')}`}${T.front(b,open)}`},
 tap(b,id){b.s.at=id;hdTry(id)},
 grab(b,p){const [x,y]=HDTURN[b.set].at,d=Math.hypot(p.x-x,p.y-y);return d>12&&d<100?{a:hdAngle(b,p),from:HDTURN[b.set].go[b.s.at][0]}:null},
 move(b,c,p){const g=Object.values(HDTURN[b.set].go).map(x=>x[0]);let d=hdAngle(b,p)-c.a;c.now=Math.max(Math.min(...g)-8,Math.min(Math.max(...g)+8,(c.now??c.from)+((d+540)%360-180)));c.a=hdAngle(b,p);const [x,y]=HDTURN[b.set].at;$('#hand .hd-knob').setAttribute('transform',`translate(${x} ${y}) rotate(${c.now})`)},
 drop(b,c){const to=Object.entries(HDTURN[b.set].go).sort((m,n)=>Math.abs(m[1][0]-c.now)-Math.abs(n[1][0]-c.now))[0][0];if(to===b.s.at)return hdPaint();b.s.at=to;hdTry(to)}};
const hdOn=(T,a)=>[T.at[0]+T.r*Math.sin(a*Math.PI/180),T.at[1]-T.r*Math.cos(a*Math.PI/180)], hdAngle=(b,p)=>Math.atan2(p.x-HDTURN[b.set].at[0],HDTURN[b.set].at[1]-p.y)*180/Math.PI;
const hdArc=T=>{const g=Object.values(T.go).map(x=>x[0]),[a,z]=[hdOn({...T,r:T.r-36},Math.min(...g)),hdOn({...T,r:T.r-36},Math.max(...g))];return `M${a}A${T.r-36} ${T.r-36} 0 0 1 ${z}`};

/* rub: wet labels. Rubbing cleans one, and pressing a clean one chooses it */
const HDMUD=[...Array(15)].map((_,i)=>[(i%5-2)*23+(i*7%5-2)*2,((i/5|0)-1)*24+(i*3%4-2)*2]);
HDKIND.rub={ask:b=>b.tags.every(t=>b.s.mud[t].size)?'Rub a label clean':'Tap the one he means, or clean another',set:b=>{b.s={mud:Object.fromEntries(b.tags.map(t=>[t,new Set(HDMUD.keys())]))}},say:()=>'Wet boxes by the front door',
 x:(b,i)=>b.tags.length===2?120+i*180:78+i*132,
 draw(b,open){const w=112;return `<path d="M-400-200H820V170H-400Z" fill="#a9b8b6"/><path d="M40-10l-12 34M120 4l-12 34M214-8l-12 34M306 6l-12 34M392-6l-12 34M80 40l-8 22M260 44l-8 22M350 46l-8 22" stroke="#dbe9ea" stroke-width="3" stroke-linecap="round"/>${hdFloor(170,'#7f8f8c')}${lpPool(210,224,190,20)}${b.tags.map((t,i)=>{const m=b.s.mud[t],x=HDKIND.rub.x(b,i),clean=!m.size,off=open&&t!==b.is,slip=b.s.slip===t;
  return hdB(!open,t,clean?`This label says ${t==='Mǔu'?'khun Mǔu':t}. Choose it`:`Label ${i+1}, covered in mud. Rub it clean`,x,140,124,150,`<g opacity="${off?.35:1}"><path d="M-58-50H58V66H-58Z" fill="#b9793a" ${lpInk}/><path d="M-58-50L-46-68H46L58-50Z" fill="#d39a5a" ${lpInk}/>${slip?[['#f08fb4',-30],['#6fb7d0',2],['#f3c34a',32]].map(([c,x],i)=>lpTurn(x,-66,i%2?14:-12,`<path d="M-9-20H9V6Q10 12 20 15Q26 20 22 26Q16 29 2 27Q-10 25-9 12Z" fill="${c}" ${lpInk}/>`)).join(''):''}<rect x="${-w/2}" y="-38" width="${w}" height="76" rx="4" fill="#fff8e6" ${lpInk}/>${t==='Mǔu'?lpText('khun',0,-6,21,'#5a3522')+lpText('Mǔu',0,24,27,'#5a3522'):lpText(t,0,11,t.length>6?25:31,'#5a3522')}</g><g>${[...m].map(k=>`<ellipse data-m="${k}" cx="${HDMUD[k][0]}" cy="${HDMUD[k][1]}" rx="17" ry="16" fill="${k%3?'#6a5038':'#7a5f45'}"/>`).join('')}</g>`)}).join('')}`},
 wipe(b,t,p,x){const m=b.s.mud[t],g=$(`#hand .hd[data-id="${t}"]`);for(const k of [...m])if(!p||Math.hypot(HDMUD[k][0]+x-p.x,HDMUD[k][1]+140-p.y)<21){m.delete(k);g.querySelector(`[data-m="${k}"]`)?.remove()}if(m.size<4)m.clear()},
 tap(b,t){if(!b.s.mud[t].size)return hdTry(t);HDKIND.rub.wipe(b,t);hdPaint();HDKIND.rub.tell()},
 tell(){const a=$('#body .hd-ask');if(a)a.textContent=HDKIND.rub.ask(loopNow())},
 grab:()=>({}),
 move(b,c,p){b.tags.forEach((t,i)=>{if(b.s.mud[t].size)HDKIND.rub.wipe(b,t,p,HDKIND.rub.x(b,i))})},
 drop(b){hdPaint();HDKIND.rub.tell()}};

/* pull: one thing, along its own track. Down a counter, or a drawer towards you */
const HDCOUNTER={card:['Your card',()=>pic('bad',0,26,.95)],money:['A hundred-baht note',()=>lpAt(0,0,.72,lpNote(0,0,-3))],key:['A key with a tag on it',()=>lpAt(-14,4,.8,pic('gunjae',0,30,.8)+lpTag(24,-4,'818'))]};
const HDDRAWER={head:'headache',belly:'stomach',cough:'cough',tooth:'toothache'}, HDINSIDE={head:`<rect x="-34" y="-12" width="68" height="16" fill="#3f6fa0" ${lpInk}/>`,cough:`<rect x="-30" y="-12" width="60" height="16" rx="6" fill="#7a3a22" ${lpInk}/><rect x="28" y="-9" width="16" height="10" fill="#fffaf0" ${lpInk}/>`,tooth:`<path d="M-44-4H26" stroke="#2b1c18" stroke-width="9" stroke-linecap="round"/><path d="M-44-4H26" stroke="#6fb7d0" stroke-width="5" stroke-linecap="round"/><path d="M8-6v-8M14-6v-8M20-6v-8" stroke="#2b1c18" stroke-width="3"/>`,belly:`<rect x="-34" y="-12" width="68" height="16" fill="#8a5a9c" ${lpInk}/>`};
const HDPULL={
 window:{ask:'Slide it to him, or tap it',say:'A counter, with a gap under the glass',ids:b=>b.things,far:150,way:[-1,0],at:(b,id)=>[332,b.things.length===2?[82,178][b.things.indexOf(id)]:[48,128,208][b.things.indexOf(id)]],size:[112,70],name:id=>HDCOUNTER[id][0],
  back:b=>`<path d="M-400-200H820V460H-400Z" fill="#b98a4e"/><path d="M130-20V272" stroke="#2b1c18" stroke-width="13"/><path d="M130-20V272" stroke="#c9e3e6" stroke-width="8"/><path d="M-400-200H124V460H-400Z" fill="#8fb4ad"/>${pic('mana',56,296,1.12)}${b.things.map(id=>{const y=HDPULL.window.at(b,id)[1];return `<path d="M276 ${y}H156m13-9l-13 9 13 9" fill="none" stroke="#7a4f24" stroke-width="4" stroke-linecap="round"/>`}).join('')}`,
  art:(id,b,out)=>HDCOUNTER[id][1]()},
 drawers:{ask:'Pull it open, or tap it',say:'Four drawers, with a picture on each',ids:()=>['head','belly','tooth','cough'],far:34,way:[0,1],at:(b,id)=>[[115,305][HDPULL.drawers.ids().indexOf(id)%2],[68,180][HDPULL.drawers.ids().indexOf(id)/2|0]],size:[172,92],name:id=>`The drawer with a picture of ${{head:'a sore head',belly:'a sore stomach',tooth:'a sore tooth',cough:'somebody coughing'}[id]}`,
  back:b=>`<rect x="14" y="8" width="392" height="236" rx="8" fill="#23684f" ${lpInk}/>${HDPULL.drawers.ids().map(id=>{const [x,y]=HDPULL.drawers.at(b,id);return `<rect x="${x-88}" y="${y-46}" width="176" height="94" rx="4" fill="#3a2b24"/>${lpAt(x,y-24,1,HDINSIDE[id])}`}).join('')}`,
  art:id=>`<rect x="-86" y="-44" width="172" height="90" rx="5" fill="#f3e2c0" ${lpInk}/><rect x="-74" y="-33" width="70" height="68" rx="5" fill="#fff8e6" stroke="#c9a56a" stroke-width="2"/>${lpAt(-39,2,.84,LPICON[id])}<rect x="16" y="-6" width="50" height="14" rx="7" fill="#c9ced1" ${lpInk}/>`}};
HDKIND.pull={ask:b=>HDPULL[b.set].ask,set:b=>{b.s={}},say:b=>HDPULL[b.set].say,
 draw(b,open){const P=HDPULL[b.set];return P.back(b)+[...P.ids(b)].sort((x,y)=>(x===b.s.at)-(y===b.s.at)).map(id=>{const [x,y]=P.at(b,id),out=b.s.at===id;return hdB(!open,id,P.name(id),x+(out?P.way[0]*P.far:0),y+(out?P.way[1]*P.far:0),...P.size,P.art(id,b,out))}).join('')},
 tap(b,id){b.s.at=id;hdTry(id)},
 grab(b,p,id){return id?{id,p}:null},
 move(b,c,p){const P=HDPULL[b.set],[x,y]=P.at(b,c.id);c.d=Math.max(0,Math.min(P.far,(p.x-c.p.x)*P.way[0]+(p.y-c.p.y)*P.way[1]));$(`#hand .hd[data-id="${c.id}"]`).setAttribute('transform',`translate(${x+P.way[0]*c.d} ${y+P.way[1]*c.d})`)},
 drop(b,c){if((c.d||0)<HDPULL[b.set].far*.6)return hdPaint();HDKIND.pull.tap(b,c.id)}};

/* place: carry a thing to where it belongs. b.is = {thing: place}, and there may be more than one */
const hdShirt=c=>lpAt(0,-34,.72,`<path d="M-24 0L-58 18L-46 46L-32 38V88H32V38L46 46L58 18L24 0Q0 14-24 0Z" fill="${c}" ${lpInk}/><path d="M0 12V88" stroke="#2b1c18" stroke-width="1.600"/>`);
const HDTHING={shirt:['The pink shirt',()=>hdShirt('#f08fb4')],blue:['The blue shirt',()=>hdShirt('#6fa8d6')],hat:['The pink hat',()=>LPPINK+lpPink(pic('muag',0,8,.8))],towel:['The pink towel',()=>`<path d="M-26-32H26V32H-26Z" fill="#f4a9c4" ${lpInk}/><path d="M-26 18H26M-26-20H26" stroke="#c94f80" stroke-width="4"/>`],
 socks:['The socks',()=>[[-16,'#f08fb4'],[14,'#fffaf0']].map(([x,c])=>`<path transform="translate(${x} -28)" d="M-9 0H9V32Q10 38 20 41Q26 46 22 52Q16 55 2 53Q-10 51-9 38Z" fill="${c}" ${lpInk}/>`).join('')],
 bag:['The bag',()=>pic('grabpao',0,28,.62)],pillow:['The pillow',()=>pic('mohn',0,24,.74)],cat:['The cat',()=>pic('cat',0,30,1.15)]};
const HDPLACE={
 line:{ask:'Drag it, or tap it and then the line',say:'A washing line over a basket',places:{line:[210,72,400,120,'The washing line']},home:(b,i)=>[[92,210,328][i],204],spot:(b,id)=>[[92,210,328][b.things.indexOf(id)],78],
  back:()=>`<path d="M-400-200H820V460H-400Z" fill="#bfe3e6"/><path d="M-400 158H820V460H-400Z" fill="#8fb86a"/><path d="M-60 34Q210 58 480 34" fill="none" stroke="#5a3522" stroke-width="4"/><path d="M26 172H394L372 262H48Z" fill="#c98a4b" ${lpInk}/><path d="M34 196H386M40 220H380" stroke="#8f5a28" stroke-width="3" stroke-dasharray="14 8"/>`,
  mark:'<path d="M-190-36V44H190V-36" fill="none" stroke="#2b1c18" stroke-width="2.500" stroke-dasharray="4 9" stroke-linecap="round" opacity=".45"/>',
  put:(b,id,x,y,bad)=>`<path d="M${x-15} ${y-44}v17M${x+15} ${y-44}v17" stroke="#2b1c18" stroke-width="9" stroke-linecap="round"/><path d="M${x-15} ${y-44}v17M${x+15} ${y-44}v17" stroke="#f3c34a" stroke-width="5" stroke-linecap="round"/>${bad?hdBird(x+4,y-52):''}`},
 chairs:{ask:'Drag it, or tap it and then the place',say:'An old chair mended with tape, and a new one with its price tag on',places:{'on-old':[188,108,92,62,'On the old chair'],'under-old':[188,206,92,62,'Under the old chair'],'on-new':[336,108,92,62,'On the new chair'],'under-new':[336,206,92,62,'Under the new chair']},home:(b,i)=>[60,[86,194][i]],spot:(b,id,at)=>{const [x,y]=HDPLACE.chairs.places[at],n=b.things.filter(t=>b.s.at[t]===at);return [x+(n.length>1?(n.indexOf(id)*2-1)*18:0),y-(at[0]==='o'?-6:0)]},
  back:()=>`${hdFloor(196)}<ellipse cx="60" cy="226" rx="52" ry="10" fill="#8f5a34"/><path d="M12 128H108" stroke="#7a4a26" stroke-width="9" stroke-linecap="round"/>${[[188,'old'],[336,'new']].map(([x,k])=>`<ellipse cx="${x}" cy="238" rx="66" ry="9" fill="#000" opacity=".16"/><path d="M${x-42} 140V20H${x+42}V140" fill="none" stroke="#2b1c18" stroke-width="15" stroke-linejoin="round"/><path d="M${x-42} 140V20H${x+42}V140" fill="none" stroke="${k==='old'?'#9a5f33':'#e0a85a'}" stroke-width="10" stroke-linejoin="round"/><path d="M${x-42} 48H${x+42}" stroke="${k==='old'?'#9a5f33':'#e0a85a'}" stroke-width="12"/><path d="M${x-46} 146V236M${x+46} 146V236" stroke="#2b1c18" stroke-width="15" stroke-linecap="round"/><path d="M${x-46} 146V236M${x+46} 146V236" stroke="${k==='old'?'#8a5229':'#d0984a'}" stroke-width="10" stroke-linecap="round"/><rect x="${x-58}" y="138" width="116" height="20" rx="5" fill="${k==='old'?'#9a5f33':'#e0a85a'}" ${lpInk}/>`).join('')}${[[143,186,-6],[234,198,8],[146,44,80]].map(([x,y,r])=>lpTurn(x,y,r,`<rect x="-14" y="-8" width="28" height="16" rx="2" fill="#c3c9cb" ${lpInk}/>`)).join('')}${lpTag(366,38,'฿990')}`,
  mark:'<rect x="-40" y="-26" width="80" height="52" rx="10" fill="none" stroke="#2b1c18" stroke-width="2.500" stroke-dasharray="4 8" stroke-linecap="round" opacity=".5"/>',
  put:(b,id,x,y,bad)=>bad?`<path d="M${x-40} ${y-22}l-12-9M${x+40} ${y-22}l12-9M${x} ${y-36}v-13" stroke="#b93a2a" stroke-width="5" stroke-linecap="round"/>`:''}};
HDKIND.place={ask:b=>HDPLACE[b.set].ask,set:b=>{b.s={at:{}}},say:b=>HDPLACE[b.set].say,
 where(b,id){const P=HDPLACE[b.set],at=b.s.at[id];return at?P.spot(b,id,at):P.home(b,b.things.indexOf(id))},
 draw(b,open){const P=HDPLACE[b.set],s=b.s;return `${P.back(b)}${open?'':Object.entries(P.places).map(([k,[x,y,w,h,name]])=>hdB(1,k,name,x,y,w,h,P.mark,'data-place="1"')).join('')}${b.things.map(id=>{const [x,y]=HDKIND.place.where(b,id),at=s.at[id],set=at&&s.slip!==id;return `${hdB(!open&&!set,id,HDTHING[id][0]+(at?`, ${P.places[at][4].toLowerCase()}`:''),x,y,70,66,HDTHING[id][1](),`aria-pressed="${s.up===id}"`)}${at?P.put(b,id,x,y,s.slip===id):''}`}).join('')}`},
 tap(b,id){const s=b.s;if(s.up&&s.up!==id&&s.at[id])id=s.at[id];if(!HDPLACE[b.set].places[id]){s.up=s.up===id?'':id;return hdPaint()}if(!s.up)return hdTell('Pick something up first.');HDKIND.place.put(b,s.up,id)},
 put(b,id,at){const s=b.s;if(s.slip&&s.slip!==id)delete s.at[s.slip];s.slip=s.up='';s.at[id]=at;if(b.is[id]!==at)return hdTry(null,id);const left=Object.keys(b.is).filter(k=>s.at[k]!==b.is[k]);if(!left.length)return hdTry(1);hdPaint();hdTell('That’s one of them.')},
 grab(b,p,id){return HDTHING[id]&&(!b.s.at[id]||b.s.slip===id)?{id,p,at:HDKIND.place.where(b,id)}:null},
 move(b,c,p){c.x=c.at[0]+p.x-c.p.x;c.y=c.at[1]+p.y-c.p.y;const g=$(`#hand .hd[data-id="${c.id}"]`);g.setAttribute('transform',`translate(${c.x} ${c.y})`);g.classList.add('hd-up')},
 drop(b,c){const to=Object.entries(HDPLACE[b.set].places).find(([,[x,y,w,h]])=>Math.abs(c.x-x)<w/2&&Math.abs(c.y-y)<h/2);if(!to)return hdPaint();HDKIND.place.put(b,c.id,to[0])}};

/* pad: type a number. The number keys work as well */
HDKIND.pad={ask:'Type the number, then press OK',set:b=>{b.s={n:''}},
 html(b,open){const s=b.s,key=(id,t)=>`<button class="hd-key" data-act="hand" data-id="${id}">${t}</button>`;return `<div class="hd-pad" id="hand" role="group" aria-label="A machine with number keys"><p class="hd-lcd ${s.slip?'bad':''}" role="status"><small>${s.slip||open?'Now serving':'Your number'}</small><b>${s.n||'–'}</b></p>${open?'':`<div class="hd-keys">${[1,2,3,4,5,6,7,8,9,0].map(n=>key(n,n)).join('')}${key('back','Clear')}${key('ok','OK')}</div>`}</div>`},
 tap(b,id){const s=b.s;if(id==='ok'){if(s.n)hdTry(s.n);return}if(s.slip||id==='back')s.n=s.slip='';if(id!=='back'&&s.n.length<4)s.n+=id;hdPaint()}};

/* pour: hold the jug down, and let go when there's enough */
const HDFULL={low:.17,half:.5,full:.92,over:1.06}, hdY=v=>218-v*150;
HDKIND.pour={ask:'Hold the jug, or tap a glass on the right',set:b=>{b.s={v:0}},say:()=>'A jug, and a glass with marks up the side',hold:1,
 draw(b,open){const s=b.s,on=!open;return `${hdFloor(206)}<path d="M-400-200H820V206H-400Z" fill="#4a5078"/>${pic('mohn',30,214,1.2)}<g class="hd" data-id="jug"><rect class="hd-hit" x="66" y="34" width="140" height="180"/><g class="hd-jug" transform="translate(134 124) rotate(${s.pour?34:0})"><path d="M-44-62H40L58-74V-46L44-34L50 78H-50Z" fill="#cfe6ea" fill-opacity=".85" ${lpInk}/><path d="M-46-8H45L49 74H-48Z" fill="#6fb7d0" opacity=".85"/><path d="M-46-40Q-84-40-80 4T-50 40" fill="none" stroke="#2b1c18" stroke-width="13"/><path d="M-46-40Q-84-40-80 4T-50 40" fill="none" stroke="#cfe6ea" stroke-width="8"/></g></g><g class="hd-stream" ${s.pour?'':'hidden'}>${lpWater('M232 96Q262 96 264 130V206',7)}</g>
  <path d="M226 48H316L306 222H236Z" fill="#e6f4f6" fill-opacity=".35" ${lpInk}/><clipPath id="hd-glass"><path d="M228 50H314L305 220H237Z"/></clipPath><rect class="hd-water" clip-path="url(#hd-glass)" x="220" width="110" y="${hdY(s.v)}" height="190" fill="#6fb7d0" opacity=".9"/><path d="M240 62l7 140" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>${s.slip==='over'?lpPool(270,226,120,16)+lpDrops([216,90,1.3],[330,96,1.3],[340,150,1.2]):''}
  ${[['full','A full glass'],['half','Half a glass'],['low','A drop at the bottom']].map(([k,name])=>hdB(on,k,name,350,k==='low'?hdY(.1):hdY(HDFULL[k]),76,61,`<path d="M-30 0H-12" stroke="#fff1cf" stroke-width="5" stroke-linecap="round"/><path d="M-6-17H22L18 17H-2Z" fill="#e6f4f6" ${lpInk}/><path d="M${k==='full'?-5:k==='half'?-4:-3} ${{full:-11,half:1,low:10}[k]}H${{full:21,half:20,low:19}[k]}L18 16H-2Z" fill="#6fb7d0"/>`)).join('')}`},
 tap(b,id){if(HDFULL[id]===undefined||id==='jug')return;b.s.v=HDFULL[id];hdTry(id)},
 grab(b,p,id){if(id!=='jug')return null;const s=b.s;s.slip='';s.v=0;const c={t:setInterval(()=>{if(!$('#hand .hd-water')||lp?.l[lp.i]!==b)return clearInterval(c.t);s.v+=.014;$('#hand .hd-water').setAttribute('y',hdY(Math.min(1,s.v)));if(s.v>HDFULL.over)hdLet()},30)};$('#hand .hd-jug').setAttribute('transform','translate(134 124) rotate(34)');$('#hand .hd-stream').removeAttribute('hidden');return c},
 move(){},
 drop(b,c){clearInterval(c.t);const v=b.s.v;if(v<.07){b.s.v=0;hdPaint();return hdTell('Keep holding it down.')}const to=v>=HDFULL.over?'over':v<.3?'low':v<.72?'half':'full';b.s.v=Math.min(v,1);hdTry(to)}};

/* scrape: push what mustn't be eaten off the plate with a knife, and keep the rest */
const HDBITS=[[142,84],[232,72],[180,148],[268,140],[106,142],[222,196]];
HDKIND.scrape={ask:'Push it off with the knife, or tap it',say:()=>'A plate of supper',set:b=>{b.s={bits:HDBITS.map(([x,y],i)=>({id:b.bits[i%2],x,y,n:i}))}},
 draw(b,open){const s=b.s;return `${hdFloor(-200,'#c9a77a')}<ellipse cx="188" cy="140" rx="160" ry="106" fill="#fffaf0" ${lpInk}/><ellipse cx="188" cy="138" rx="136" ry="86" fill="none" stroke="#3f8f8a" stroke-width="4"/><path d="M88 128Q118 74 188 82T292 122Q300 176 206 196T88 128Z" fill="#fffdf4" stroke="#d8cbae" stroke-width="2"/>
  ${s.bits.map(p=>{const [x,y]=p.off?[p.off==='x'?378:372+p.n%2*26,34+p.n*36]:[p.x,p.y];return hdB(!open&&!p.off,'b'+p.n,p.id==='gung'?`Shrimp ${(p.n>>1)+1}`:`Egg ${(p.n>>1)+1}`,x,y,62,62,p.id==='gung'?lpShrimp:`<ellipse rx="27" ry="21" fill="#fffef8" ${lpInk}/><circle cx="2" cy="-1" r="10" fill="#f2b233" stroke="#b9791a" stroke-width="2"/>${p.off&&s.slip?'<circle cx="-2" cy="-4" r="1.800" fill="#2b1c18"/><circle cx="6" cy="-4" r="1.800" fill="#2b1c18"/>':''}`)}).join('')}${open?'':`<g class="hd-knife" transform="translate(${s.knife||[352,214]})"><path d="M-8-10Q-22-70-4-96Q10-70 8-10Z" fill="#dfe5e6" ${lpInk}/><rect x="-9" y="-12" width="18" height="70" rx="8" fill="#5a3522" ${lpInk}/></g>`}`},
 tap(b,id){const p=b.s.bits[+id.slice(1)];if(!p)return;HDKIND.scrape.back(b);p.off=1;HDKIND.scrape.look(b)},
 back(b){for(const p of b.s.bits)if(p.off&&p.id!==b.is){p.off=0;[p.x,p.y]=HDBITS[p.n]}b.s.slip=''},
 look(b){const l=b.s.bits,bad=l.find(p=>p.off&&p.id!==b.is);if(bad)return hdTry(bad.id);const left=l.filter(p=>p.id===b.is&&!p.off).length;if(!left)return hdTry(b.is);hdPaint();hdTell(left===1?'One more.':`${left} more.`)},
 grab(b,p){return {p,k:[352,214]}},
 move(b,c,p){const dx=p.x-c.p.x,dy=p.y-c.p.y;c.p=p;if(!c.on){c.on=1;for(const q of b.s.bits)if(q.off&&q.id!==b.is){HDKIND.scrape.back(b);const g=$(`#hand .hd[data-id="b${q.n}"]`);g?.setAttribute('transform',`translate(${q.x} ${q.y})`)}}$('#hand .hd-knife').setAttribute('transform',`translate(${p.x} ${p.y+60})`);
  for(const q of b.s.bits)if(!q.off&&Math.hypot(q.x-p.x,q.y-p.y)<30){q.x+=dx;q.y+=dy;if(((q.x-188)/160)**2+((q.y-140)/106)**2>1)q.off=1;$(`#hand .hd[data-id="b${q.n}"]`).setAttribute('transform',`translate(${q.x} ${q.y})`)}},
 drop(b){b.s.bits.some(p=>p.off)?HDKIND.scrape.look(b):hdPaint()}};

/* ladle: out of the pan and into your bowl, for as long as you like. She has something to say about each one */
HDKIND.ladle={ask:b=>b.s.n?'Drag it again, or tap your bowl to stop':'Drag the ladle, or tap the pan',say:()=>'A pan of porridge, and a bowl',set:b=>{b.s={n:0}},
 draw(b,open){const n=open?3:b.s.n,on=!open;return `${lpTable(196)}${lpAt(362,54,.42,'<g>'+lpEgg(0,0,1)+'</g>')}${lpAt(238,54,.5,lpFish(0,0,1))}${hdB(on,'pan','Ladle some porridge into the bowl',118,150,196,150,lpPan(0,0,1))}${hdB(on&&b.s.n,'bowl','Stop there',312,166,150,104,lpPorridge(0,0,1,n))}${open?'':`<g class="hd-ladle" transform="translate(${HDLADLE})"><path d="M0 0L34-98" stroke="#2b1c18" stroke-width="13" stroke-linecap="round"/><path d="M0 0L34-98" stroke="#c9ced1" stroke-width="7" stroke-linecap="round"/><path d="M-32-6H32Q28 24 0 24T-32-6Z" fill="#c9ced1" ${lpInk}/><ellipse cy="-6" rx="32" ry="9" fill="#fffaf0" ${lpInk}/></g>`}`},
 tap(b,id){if(id==='bowl')return HDKIND.ladle.end(b);b.s.n++;b.q=b.lines[b.s.n];if(b.s.n===3)return HDKIND.ladle.end(b);b.also=null;b.see='';loopPaint();$('#hand [data-id=pan]').focus({preventScroll:true});say(b.q.th)},
 end(b){b.ok=b.any[b.s.n-1];hdTry(1);if(b.s.n===3)say(b.q.th)},
 grab:(b,p)=>p.x<230?{p}:null,
 move(b,c,p){c.x=p.x;$('#hand .hd-ladle').setAttribute('transform',`translate(${p.x} ${p.y})`)},
 drop(b,c){c.x>236?HDKIND.ladle.tap(b,'pan'):hdPaint()}};
const HDLADLE=[112,112];
// Something said to you with a last word you don't catch. The rest can be tapped for its meaning; that word can't, and nor can the whole line. None of the lesson's own words have been taught yet
LOOPDO.aside={say:b=>b.q,paint(b,open,{next}){b.also??=loopAlso({...loopOf(lp.id),words:[[],[],[]]},b.q,null,lp.lv);const l={th:b.q.th,rom:b.q.rom,dash:w=>w===b.miss?`<i class="hd-lost">${esc(w)}</i>`:''};
  return `<p class="lead lp-note">${esc(b.see)}</p><div class="them">${FACE(b.who)}<div><div class="lines">${spk(l.th)}${tapLine(l)}</div></div></div>${alsoLine(b.also)}<p class="note lp-ok">${esc(b.lost)}</p>${next()}`}};

/* a go */
const hdBox=(b,open)=>HDKIND[b.h].html?.(b,open)||`<svg class="hd-stage" id="hand" viewBox="0 0 420 252" role="group" aria-label="${esc(HDKIND[b.h].say(b))}">${`<rect class="lp-wall" x="-400" y="-200" width="1220" height="700"/>`+HDKIND[b.h].draw(b,open)}</svg>`;
const hdAsk=b=>{const a=HDKIND[b.h].ask;return typeof a==='function'?a(b):a}, hdTell=t=>{const n=$('#body .hd-note');n.innerHTML=t;n.classList.remove('note')};
LOOPDO.hand={art:1,say:b=>b.q,paint(b,open,{next}){if(!b.s)HDKIND[b.h].set(b);b.also??=loopAlso(loopOf(lp.id),b.q,null,lp.lv);
  return `${hdBox(b,open)}${open?'':`<p class="hint hd-ask">${hdAsk(b)}</p><p class="lead lp-note hd-note" role="status">${esc(b.i?b.see:b.p.how)}</p>`}${earBox(loopEar(b),b.who,b.q,open?{en:1,mood:'glad',shown:1}:{})}${open?unsure(b.q):alsoLine(b.also)}${open?`<p class="note lp-ok">${esc(b.ok)}</p>${next()}`:`${b.hint?`<p class="hint">${esc(b.hint)}</p>`:''}<button class="soft wide" data-act="loop-next">Leave this one out</button>`}`},
 on(b,open){if(!open)$('#hand').addEventListener('pointerdown',hdDown)}};
// Draws the picture again, and keeps the keyboard where it was
function hdPaint(){const b=loopNow(),box=$('#hand'),f=box.contains(document.activeElement)&&document.activeElement.dataset.id,t=document.createElement('div');t.innerHTML=hdBox(b,false);box.innerHTML=t.firstElementChild.innerHTML;if(f)(box.querySelector(`[data-act][data-id="${f}"]`)||box.querySelector('[data-act]'))?.focus({preventScroll:true})}
// ans is what your hands said. thing: what was moved, when that's what went wrong. Then no may be keyed by where it was put
function hdTry(ans,thing){const b=loopNow(),k=thing||ans;if(ans===1||ans===b.is){b.s.slip='';tried(!lp.miss);loopScore({...b,k:'play'},!lp.miss);return loopShown()}
 b.s.slip=k;hdPaint();const t=(b.no?.[thing&&b.s.at[thing]]??b.no?.[k]??b.p?.no?.[k]??b.no?._??b.p?.no?._??(b.h==='pad'?'“Number {n},” says the machine. Nobody gets up. There’s nobody here.':'Listen again.')).replace('{n}',b.s.n);hdTell(esc(t));$('#body .hd-note').classList.add('note');lp.miss++;if(!loopEar(b))loopFace(b.who,'puzzled');say(b.q.th)}

/* fingers and the mouse */
// The listeners for moving are on the window: the thing under the finger may be drawn again before it's let go
let hdIn=null,hdHeld=0;
const hdPoint=e=>{const m=$('#hand').getScreenCTM();return {x:(e.clientX-m.e)/m.a,y:(e.clientY-m.f)/m.d}};
function hdDown(e){const b=loopNow();if(hdIn||e.button||lp.at!=='ask'||!HDKIND[b.h].grab)return;const el=e.target.closest('.hd'),c=HDKIND[b.h].grab(b,hdPoint(e),el?.dataset.id);if(c)hdIn={b,c,id:e.pointerId,x:e.clientX,y:e.clientY,moved:HDKIND[b.h].hold}}
function hdMove(e){const h=hdIn;if(!h||e.pointerId!==h.id)return;if(!lp||loopNow()!==h.b||!$('#hand'))return hdIn=null;if(!h.moved&&Math.hypot(e.clientX-h.x,e.clientY-h.y)<8)return;h.moved=1;HDKIND[h.b.h].move(h.b,h.c,hdPoint(e))}
// Letting go after a drag isn't also a press
function hdLet(){const h=hdIn;hdIn=null;if(!h?.moved||!lp||loopNow()!==h.b||screen!=='loop')return;hdHeld=1;setTimeout(()=>{hdHeld=0},80);HDKIND[h.b.h].drop(h.b,h.c)}
addEventListener('pointermove',hdMove);addEventListener('pointerup',e=>{if(hdIn?.id===e.pointerId)hdLet()});
addEventListener('pointercancel',e=>{const h=hdIn;if(h?.id!==e.pointerId)return;hdIn=null;clearInterval(h.c.t);if(h.b.s.v)h.b.s.v=0;if(screen==='loop'&&lp&&loopNow()===h.b)hdPaint()});
document.addEventListener('keydown',e=>{if(screen==='loop'&&lp?.at==='ask'&&loopNow().h==='pad'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){if(/^\d$/.test(e.key))HDKIND.pad.tap(loopNow(),e.key);else if(e.key==='Backspace')HDKIND.pad.tap(loopNow(),'back')}});
EXTRA.hand=el=>{const b=loopNow();if(hdHeld||lp.at!=='ask'||b.k!=='hand')return;HDKIND[b.h].tap(b,el.dataset.id)};
