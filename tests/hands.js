// Something to do with your hands in each lesson of the loop (src/61d-loop-hands.js): every one at levels 1, 2 and 4, a wrong move first and then the right one.   node hands.js [tap, drag, keys, rest, scene or party]
// The party lessons' kinds are also tried on made-up goes (MADE below), whether or not any lesson uses them yet. party: what's theirs alone, and who's there and the dash's tray.
// Other tests borrow right(g, how), which does what the go on the screen asks for.
const QUICK_TAPS=20; // the pause after each turn is off here (pages.js)
const plan=b=>b.h==='ladle'?[['pan'],['pan'],['pan']]:b.h==='place'?Object.entries(b.is):b.h==='scrape'?b.s.bits.filter(q=>q.id===b.is).map(q=>['b'+q.n]):[[b.is]];
const now=g=>g.ev(()=>{const b=loopNow();return {h:b.h,set:b.set,is:b.is,from:b.from,tags:b.tags,things:b.things,boxes:b.boxes,guests:b.h==='place'&&b.set==='toast'?hdGuests(b):null,s:b.h==='scrape'?b.s:null}});
const press=async(g,id,how)=>{const l=g.p.locator(`#hand [data-act=hand][data-id="${id}"]`);if(how==='keys'){await l.focus();await g.p.keyboard.press(g.n=!g.n?'Enter':' ')}else if(how==='tap')await l.click({position:await l.evaluate(e=>{const r=e.getBoundingClientRect();return {x:r.width/2,y:r.height/2}}),force:true});else await l.dispatchEvent('click')};
// A finger on a phone, the mouse on a laptop. Points are in the picture's own numbers
const path=async(g,pts,wait)=>{const at=await g.ev(l=>{const m=$('#hand').getScreenCTM();return l.map(([x,y])=>[x*m.a+m.e,y*m.d+m.f])},pts),c=g.phone&&(g.cdp??=await g.p.context().newCDPSession(g.p)),t=(type,p)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:p?[{x:p[0],y:p[1]}]:[]}),m=g.p.mouse;
 if(c)await t('touchStart',at[0]);else{await m.move(...at[0]);await m.down()}
 for(let i=1;i<at.length;i++)for(let k=1;k<=5;k++){const p=[0,1].map(n=>at[i-1][n]+(at[i][n]-at[i-1][n])*k/5);c?await t('touchMove',p):await m.move(...p)}
 if(wait)await wait();if(c)await t('touchEnd');else await m.up();await g.p.waitForTimeout(100)};
const pour=(g,v)=>path(g,[[134,130]],()=>g.p.waitForFunction(v=>__ev('loopNow().s.v')>=v||__ev('lp.at')!=='ask'||!__ev('hdIn'),v,{polling:15}));
const drag=async(g,b,id,to)=>{if(b.h==='ladle')return path(g,[[112,112],[200,90],[310,150]]);if(b.h==='turn')await path(g,await g.ev(id=>{const b=loopNow(),T=HDTURN[b.set],a=T.go[b.s.at][0],z=T.go[id][0];return [0,1,2,3,4,5,6].map(i=>hdOn({...T,r:60},a+(z-a)*i/6))},id));
 else if(b.h==='rub'){const x=await g.ev(id=>HDKIND.rub.x(loopNow(),loopNow().tags.indexOf(id)),id);await path(g,[-28,-10,8,28].flatMap((y,i)=>i%2?[[x+56,140+y],[x-56,140+y]]:[[x-56,140+y],[x+56,140+y]]));await press(g,id,'tap')}
 else if(b.h==='pull')await path(g,await g.ev(id=>{const b=loopNow(),P=HDPULL[b.set],[x,y]=P.at(b,id);return [[x,y],[x+P.way[0]*P.far,y+P.way[1]*P.far]]},id));
 else if(b.h==='place')await path(g,await g.ev((id,to)=>{const b=loopNow();return [HDKIND.place.where(b,id),HDPLACE[b.set].places[to].slice(0,2)]},id,to));
 else if(b.h==='pour')await pour(g,{low:.15,half:.47,full:.88,over:9}[id]);
 else if(b.h==='scrape')await path(g,await g.ev(id=>{const q=loopNow().s.bits[+id.slice(1)];if(q.off)return [[20,20],[22,20]];const [u,v]=q.n===2?[0,1]:[q.x-188,q.y-140],d=Math.hypot(u,v);return [[q.x,q.y],[q.x+u/d*60,q.y+v/d*60],[q.x+u/d*125,q.y+v/d*125]]},id))};
// The party's: with a finger or the mouse
const party={stamp:(g,b,id)=>g.ev(id=>HDBOX[id].slice(0,2),id).then(to=>path(g,[[360,130],to],()=>g.p.waitForFunction(()=>__ev('lp.at')!=='ask'||!!__ev('loopNow().s.slip'),null,{polling:30}))),
 snip:async(g,b,id)=>{if(id==='none')return press(g,id,'tap');const y=await g.ev(id=>hdLen(loopNow(),id)-6,id);await path(g,[[70,y],[180,y],[292,y]])},
 rail:async(g,b,id)=>{for(let k=0;k<8;k++){const d=await g.ev(id=>loopNow().things.indexOf(id)-loopNow().s.i,id);if(!d)break;await path(g,[[220+Math.sign(d)*50,110],[220-Math.sign(d)*50,110]])}await path(g,[[210,100],[210,180]])},
 steer:(g,b,id)=>path(g,[[210,196],{left:[100,170],ahead:[214,80],right:[330,170]}[id]]),
 count:async(g,b,id)=>{for(let i=0;i<+id;i++)await path(g,[[70,190],[208,122]]);await press(g,'done','tap')},
 slide:async(g,b,id)=>{const x=await g.ev(()=>HDVOL[loopNow().s.v][0]);await path(g,[[x,206],[{off:90,low:210,high:330}[id],206]])}};
// The rail is slid to what you want before it's taken, and eggs are cracked one at a time
const front=async(g,id,how)=>{for(let k=0;k<8;k++){const d=await g.ev(id=>loopNow().things.indexOf(id)-loopNow().s.i,id);if(!d)break;await press(g,Math.abs(d)===1?id:d>0?'next':'prev',how)}};
const act=async(g,b,[id,to],how)=>{if(b.h==='count'&&how!=='drag'){for(let i=0;i<+id;i++)await press(g,'egg',how);return press(g,'done',how)}
 if(b.h==='rail'&&how!=='drag')await front(g,id,how);if(party[b.h]&&how==='drag')return party[b.h](g,b,id);
 if(b.h==='pad'){if(how==='keys')await g.p.keyboard.type(id);else for(const c of id)await press(g,c,how);await press(g,'ok',how==='drag'?'tap':how);return}
 if(how==='drag')return drag(g,b,id,to);await press(g,id,how);if(b.h==='rub'||to)await press(g,to||id,how)};
exports.right=async(g,how='quick')=>{const b=await now(g);for(const x of plan(b))await act(g,b,x,how)};
// Made-up goes, two of each. The Thai is borrowed from a real one
const MADE={stamp:[null,[{boxes:['photo','name','address','date','copy'],is:'photo'},{boxes:['name','date','copy'],is:'copy'}]],snip:[null,[{from:'long',is:'little'},{from:'long',is:'none'},{from:'long',is:'lot'}]],
 rail:[null,[{things:['shirt-white-big','shirt-white-small','shirt-black-big','shirt-black-small','shirt-pink-big'],is:'shirt-black-small'},{things:['trousers-white','dress-pink','hat-black'],is:'trousers-white'}]],
 steer:[null,[{is:'right',at:{left:'fruit',right:'fish',ahead:'tills'}},{is:'left',at:{left:'eggs',right:'rice',ahead:'drinks'}},{is:'ahead'}]],count:[null,[{is:'3'},{is:'6'}]],slide:[null,[{from:'high',is:'low'},{from:'low',is:'off'},{from:'off',is:'high'}]],
 toast:['toast',[{things:['glass'],is:{glass:'jiab'},guests:['jiab','naen','eg']},{things:['glass'],is:{glass:'bee'},guests:['nog','dtay','bee']}]]};
const made=(g,k)=>g.ev((k,set,goes)=>{self.real??=MORE.hands.p_key;const q=self.real.at[0][0].q;MORE.hands.p_key={who:'naen',kind:set?'place':k,set,how:'Made up for the test: '+k+'.',at:[goes.map((x,i)=>({q,see:i?'Made up: the next one.':'',ok:'That was the right one, then.',no:{_:'Something small and funny happens.'+(k==='count'?' You cracked {n}.':'')},...x}))]}},k,...MADE[k]);
if(require.main===module){const {run,seed}=require('./lib.js'),part=process.argv[2],HOWS=['tap','drag','keys'];
const at=(sp,more={})=>seed({st:{},...more,set:{sp,rd:1,lvl:['','new','new','some','good','good'][sp],me:'m'}});
const start=(g,id,lv)=>g.ev((id,lv)=>{closeSheet();loopOpen(id,lv>2?'join':'words','',1,1);const all=lp.l,h=all.filter(b=>b.k==='hand'&&b.h!=='ladle'),last=all.at(-1);lp.l=h;lp.i=0;loopShow();return {n:h.length,last:last.k,p:h.every(b=>b.p)}},id,lv);
run(async({open,ok})=>{
 const other=(l,b)=>[l.find(x=>x!==b.is&&x!==b.from)];
 const wrong=b=>b.h==='stamp'?other(b.boxes,b):b.h==='snip'?other(['lot','little','none'],b):b.h==='rail'?other([...b.things].reverse(),b):b.h==='steer'?other(['ahead','left','right'],b):b.h==='count'?[String(+b.is===1?2:+b.is-1)]:b.h==='slide'?other(['high','low','off'],b):b.set==='toast'?['glass',b.guests.find(x=>x!==b.is.glass)]:b.h==='turn'?[{key:['lock','open'],tap:['off','full','low'],vgas:['off','high','low'],tjack:['up','down','level'],fbow:['none','bit','low'],ffan:['off','one','two','three']}[b.set].find(k=>k!==b.is&&(b.set==='key'||k!==b.from))]:b.h==='rub'?[b.tags.find(t=>t!==b.is)]:b.h==='pad'?['81']:b.h==='pour'?[b.is==='full'?'low':'full']:b.h==='scrape'?['b'+b.s.bits.find(q=>q.id!==b.is).n]:null;
 const go=async(how,lv)=>{const phone=lv!==4,g=await open({phone,state:at(lv)}),{p,ev}=g;g.phone=phone;const ids=await ev(()=>Object.keys(MORE.loops).filter(k=>MORE.hands[k]));
  for(const name of [...ids,...Object.keys(MADE)]){const fake=MADE[name],id=fake?'p_key':name;if(fake)await made(g,name);const {n,last,p:mine}=await start(g,id,lv),bad=[];if(last!=='hand'||!mine)bad.push('the hands aren’t after the activity');if(n<2||n>3&&!fake)bad.push(n+' goes');
   for(let i=0;i<n;i++){await p.waitForTimeout(QUICK_TAPS);const b=await now(g),see=()=>ev(()=>$('#hand').innerHTML),was=await see(),y=await ev(()=>$('#body').scrollTop),note=await p.locator('#body .hd-note').innerText();
    const small=await ev(()=>[...document.querySelectorAll('#hand [data-act]')].filter(e=>{const r=e.getBoundingClientRect();return r.width<44||r.height<44||!(e.getAttribute('aria-label')||e.textContent).trim()}).map(e=>e.dataset.id).join());if(small)bad.push(`${i}: too small or no name: ${small}`);if(await ev(()=>$('#body').scrollWidth>$('#body').clientWidth))bad.push(i+': wide');
    // a wrong move first
    const no=wrong(b)||await ev(()=>{const b=loopNow(),t=(b.things||HDPULL.drawers.ids()).find(t=>b.h==='place'?!b.is[t]:t!==b.is);return b.h==='place'?[t||b.things[0],b.set==='line'?'line':Object.keys(HDPLACE[b.set].places).find(k=>k!==b.is[t||b.things[0]])]:[t]});
    const same=how==='drag'&&b.h==='turn'&&no[0]===b.from; // it can't be dragged to where it is already
    await act(g,b,no,same?'tap':how);const m=await ev(()=>({at:lp.at,miss:lp.miss,note:$('#body .hd-note')?.innerText,slip:loopNow().s.slip}));
    if(m.at!=='ask'||m.miss!==1||!m.slip)bad.push(`${i}: a wrong move wasn’t noticed ${JSON.stringify(m)} ${no}`);else if(m.note===note||m.note.length<15||/undefined|\{n\}/.test(m.note))bad.push(i+': nothing is said about it');if(was===await see())bad.push(i+': the picture doesn’t show it');if(how!=='keys'&&y!==await ev(()=>$('#body').scrollTop))bad.push(i+': the page scrolled');
    // Where the rest of the keyboard's presses go. Then the right one
    if(how==='keys'&&b.h!=='pad'&&!await ev(()=>$('#hand').contains(document.activeElement)))bad.push(i+': the keyboard lost its place');
    await exports.right(g,how);const e=await ev(()=>({at:lp.at,t:$('#body').innerText,en:loopNow().q.en,ok:loopNow().ok,n:document.querySelectorAll('#hand [data-act]').length}));if(e.at!=='shown')bad.push(i+': the right move wasn’t enough');else{if(!e.t.includes(e.en)||!e.t.includes(e.ok))bad.push(i+': no meaning');if(e.n)bad.push(i+': still going');await p.waitForTimeout(QUICK_TAPS);await g.act('loop-next')}}
   if(await ev(()=>screen==='loop'&&loopNow().k==='hand'))bad.push('didn’t end');ok(`${lv}: ${name} by ${how}`,!bad.length,bad.join('; '))}await p.close()};
 for(const how of HOWS)if(!part||part===how)await Promise.all([1,2,4].map(lv=>go(how,lv)));
 if(!part||part==='party')await Promise.all([[true,false],[false,true]].map(async([phone,dark])=>{const g=await open({phone,dark,state:at(1)}),{p,ev,act:hit}=g,w=phone?'phone':'laptop';g.phone=phone;
  const go=async k=>{await made(g,k);await start(g,'p_key',1);await p.waitForTimeout(QUICK_TAPS)},note=()=>p.innerText('#body .hd-note'),miss=()=>ev(()=>lp.miss),still=()=>ev(()=>document.getAnimations().filter(a=>a.effect.target.closest?.('#hand,.lp-tray')&&a.playState==='running').length);
  await go('stamp');await path(g,[[72,80]],()=>p.waitForTimeout(450));ok(w+': a stamp let go too soon hasn’t taken',!await miss()&&/Keep holding/.test(await note()));
  await path(g,[[72,80]],()=>p.waitForFunction(()=>__ev('lp.at')!=='ask',null,{polling:30}));ok(w+': held on a box, it takes by itself',await ev(()=>lp.at==='shown')&&!await still());
  await go('snip');await path(g,[[150,150],[180,150]]);ok(w+': half a snip isn’t an answer',!await miss()&&/Right across/.test(await note()));
  await go('rail');await path(g,[[280,110],[170,110]]);ok(w+': a swipe moves the rail and answers nothing',await ev(()=>loopNow().s.i===1&&!lp.miss));await p.focus('#hand [data-id=next]');await p.keyboard.press('Enter');ok(w+': the arrows do the same',await ev(()=>loopNow().s.i===2&&document.activeElement.dataset.id==='next'));
  await go('count');await press(g,'done','tap');ok(w+': nothing cracked isn’t an answer',!await miss()&&/Crack one/.test(await note()));await act(g,{h:'count'},['2'],'tap');ok(w+': it says what you cracked',/cracked 2/.test(await note()));await press(g,'egg','tap');ok(w+': and you start a new bowl',await ev(()=>loopNow().s.n===1));
  await go('toast');await ev(()=>{loopNow().no={naen:'Khun Naen was eating, and raises that instead.'}});await press(g,'naen','tap');ok(w+': a person can be tapped without the glass, and has their own line',/eating/.test(await note())&&await miss()===1);
  await ev(()=>{loopNow().no={glass:'Wrong person. The glass comes back to you.'}});await press(g,'eg','tap');ok(w+': or the glass has the line',/comes back/.test(await note()));await path(g,[[210,214],[76,92]]);ok(w+': and the glass can be carried again after',await ev(()=>lp.at==='shown'));
  for(const k of Object.keys(MADE)){await go(k);ok(`${w}: ${k} stays put, and doesn’t scroll sideways`,!await still()&&await ev(()=>$('#body').scrollWidth<=$('#body').clientWidth&&getComputedStyle($('#hand')).touchAction==='none'))}
  // Who's there, and a dash with things to get
  await ev(()=>{const o=['jiab','naen'].map(k=>({th:PEOPLE[k].name,rom:PEOPLE[k].name,en:PEOPLE[k].name})),q=(self.real??MORE.hands.p_key).at[0][0].q,r=x=>({q,o,ok:'So it is.',no:'It isn’t.',art:'meet',...x});
   MORE.loops.p_key.play={title:'Made up',how:'Made up for the test.',kind:'who',tray:['photo','copy','form','passport','pen','limes','garlic','chilli','fish sauce','eggs','rice'],rounds:[[r({who:'jiab',is:0,got:'photo'}),r({who:'naen',is:1,gone:'copy'})]]}});
  const seen=()=>ev(()=>{const e=$('#body .lp').cloneNode(true);e.querySelectorAll('.opts').forEach(x=>x.remove());return {html:e.innerHTML,text:e.textContent,q:$('#body .ask')?.textContent,tray:[...document.querySelectorAll('.lp-tray [aria-label]')].map(x=>x.getAttribute('aria-label')).join()}}),hidden=t=>!/Jíab|Naen|jiab|naen/.test(t.html+t.text);
  for(const lv of [1,4]){await ev(lv=>{setKeep('loop.miss',Object.fromEntries(Object.keys(keep('loop.miss')).map(k=>[k,0])));S.set.lvl=lv>2?'good':'new';loopOpen('p_key',lv>2?'join':'words','',1,1);lp.l=lp.l.filter(b=>b.p?.kind==='who');lp.i=0;loopShow()},lv);await p.waitForTimeout(QUICK_TAPS);
   let t=await seen();ok(`${w} ${lv}: nobody is given away before it starts`,hidden(t));await hit('loop-next');
   for(const [i,who] of [[0,'Bpâa Jíab'],[1,'Khun Naen']]){await p.waitForTimeout(QUICK_TAPS);t=await seen();ok(`${w} ${lv}: who ${i}: no face, no name`,hidden(t)&&t.q==='Who is it?',t.q);
    await hit('loop-pick','[data-ok="0"]');const bad=await seen();ok(`${w} ${lv}: who ${i}: nor after a wrong guess`,hidden({html:bad.html.replace(/<div id="after"[^]*?<\/div>/,''),text:''}));
    ok(`${w} ${lv}: the answers are on the screen`,await ev(()=>Math.max(...[...document.querySelectorAll('#body .opts button')].map(x=>x.getBoundingClientRect().bottom))<=innerHeight));
    await p.waitForTimeout(QUICK_TAPS);await hit('loop-pick','[data-ok="1"]');t=await seen();ok(`${w} ${lv}: who ${i}: then there they are`,/jiab|naen|Jíab|Naen|jíab/i.test(t.html)&&!t.html.includes('>?<'));
    ok(`${w} ${lv}: the tray fills in`,t.tray.startsWith('Photo: got')&&(i?/Copy: gone/:/Copy: not yet/).test(t.tray),t.tray);await p.waitForTimeout(QUICK_TAPS);await hit('loop-next')}
   ok(`${w} ${lv}: and the end of it shows them`,await ev(()=>loopNow().k==='outro'&&$('#body .lp-art image')!==null))}
  await p.close()}));
 if(!part||part==='rest'){const g=await open({phone:true,state:at(1)}),{p,ev,act:hit}=g;g.phone=true;
  await start(g,'p_leak',1);await p.waitForTimeout(QUICK_TAPS);await hit('loop-next');ok('one can be left out',await ev(()=>lp.i===1&&lp.at==='ask'));
  const coins=()=>ev(()=>S.earn),c=await coins();await p.waitForTimeout(QUICK_TAPS);await exports.right(g,'tap');ok('right first time earns a coin',await coins()===c+1);
  await p.waitForTimeout(QUICK_TAPS);await hit('loop-next');await p.waitForTimeout(QUICK_TAPS);await act(g,{h:'turn'},['low'],'tap');const d=await coins();await exports.right(g,'tap');ok('a second try earns none, and the go isn’t repeated',await coins()===d&&await ev(()=>lp.l.length===3));
  await start(g,'p_pink',1);await p.waitForTimeout(QUICK_TAPS);await press(g,'line','tap');ok('the place first: says what to do',/Pick something up/.test(await p.innerText('.hd-note'))&&await ev(()=>!lp.miss));await press(g,'hat','tap');ok('a thing you’ve picked up says so',await p.locator('#hand [data-id=hat][aria-pressed=true]').count()===1);
  await path(g,[[210,204],[210,160]]);ok('let go of in the wrong place, it goes back',await ev(()=>!lp.miss&&!loopNow().s.at.shirt));
  await start(g,'hbed',1);await p.waitForTimeout(QUICK_TAPS);await pour(g,9);ok('too long, and it goes over',/slipper/.test(await p.innerText('.hd-note')));await path(g,[[134,130]]);ok('a quick press isn’t an answer',await ev(()=>lp.miss===1)&&/Keep holding/.test(await p.innerText('.hd-note')));
  await ev(()=>{closeSheet();loopOpen('p_key','words')});ok('they come after the activity',await ev(()=>{const k=lp.l.map(b=>b.k);return k.indexOf('hand')>k.lastIndexOf('play')}));
  await start(g,'p_key',1);ok('silence shows the line',await ev(()=>$('#body .lines').innerText.includes('gun-jae')));await p.close()}
 if(!part||part==='scene')await Promise.all([1,2,4].map(async lv=>{const g=await open({phone:lv!==4,state:at(lv)}),{p,ev,act:hit}=g,bad=[];g.phone=lv!==4;const want={1:'gûng',2:'gûng-hâeng',4:'gûng-hâeng'}[lv];
  const from=async()=>{await ev(()=>{closeSheet();loopOpen('p_rash','words')});await p.waitForTimeout(QUICK_TAPS);if(await p.locator('#sheet [data-act=loop-go]').count())await hit('loop-go');if(await ev(()=>loopNow().k==='can')){await p.waitForTimeout(QUICK_TAPS);await hit('loop-next')}};
  const pick=async i=>{if(await p.locator('#sheet [data-act=loop-said]').count()){await p.waitForTimeout(QUICK_TAPS);await hit('loop-said')}await p.waitForTimeout(QUICK_TAPS);await hit('loop-pick',`[data-i="${i}"]`);return (await p.innerText('#sheet .lp-ok')).trim()};
  const run=async(i,stop)=>{await from();const said=[await ev(()=>lp.l.filter(t=>t.k!=='can').slice(0,6).map(t=>t.k).join())];said.push(await pick(i));await p.waitForTimeout(QUICK_TAPS);await hit('loop-next');
   for(const w of await p.locator('#sheet .taps .w').all())await w.click();const t=await p.innerText('#sheet'),btn=await p.locator('#sheet .taps .w').allInnerTexts(),html=await p.locator('#body').innerHTML();
   if(!t.includes(want)||btn.some(x=>/gûng/.test(x)))bad.push('the lost word can be tapped');if(/shrimp/i.test(html)||/Whole line/.test(t))bad.push('it’s given away');if(!/don’t catch that last word/.test(t))bad.push('it isn’t marked');
   await p.waitForTimeout(QUICK_TAPS);await hit('loop-next');await p.waitForTimeout(QUICK_TAPS);if(stop){await press(g,'pan','tap');await p.waitForTimeout(QUICK_TAPS);await press(g,'bowl','tap')}else for(let k=0;k<3;k++){await p.waitForTimeout(k?QUICK_TAPS:0);await (k===1?drag(g,{h:'ladle'}):press(g,'pan',k?'keys':'tap'))}
   said.push(await p.innerText('#sheet .lp-ok'));for(let k=0;k<2;k++){await p.waitForTimeout(QUICK_TAPS);await hit('loop-next');said.push(await pick(i))}return said};
  const a=await run(0,1);await ev(()=>{S.x['loop.did']={}});const b=await run(1,0);ok(lv+': five turns, and then what’s wrong',a[0]==='play,aside,hand,play,play,see'&&b[0]===a[0],a[0]);ok(lv+': every choice has its own result',a.slice(1).every((x,i)=>x.length>15&&x!==b[i+1]),JSON.stringify([a,b]));
  ok(lv+': the last word stays a mystery',!bad.length,bad.join());await p.waitForTimeout(QUICK_TAPS);await hit('loop-next');ok(lv+': the lesson doesn’t tell it again',/an hour ago/.test(await g.text())&&!/delicious/.test(await g.text()));
  ok(lv+': and it’s explained when it’s taught',await ev(w=>/didn’t catch/.test(lp.l.find(t=>(t.k==='new'||t.k==='try')&&loopW(t.w).rom===w).note),want));
  await from();ok(lv+': it’s played once',await ev(()=>lp.l.find(t=>t.k!=='can').k==='see'&&!lp.l.some(t=>t.k==='aside')));await p.close()}))});
}
