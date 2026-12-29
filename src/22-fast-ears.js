/* ---------- fast ears: what everyday-speed Thai leaves out. Lines and kinds of change in data/fast.js ---------- */
// What happened last time is kept for each line: {n: times heard, ear: understood first time, gap: shortened part found first time}
const FE_ROUND=7,feKey=x=>'fast.'+(x.k||x.fth),feOf=x=>keep(feKey(x)),feBad=x=>{const k=feOf(x);return !!k.n&&!(k.ear&&k.gap)};
const feVoice=()=>vcAny()?'<p class="hint">Some of these lines are said by real people, and it says so when they are. The rest are a computer voice reading a casual spelling.</p>':'<p class="hint">You’ll hear a computer voice reading a casual spelling, not a real person. It’s closer to real speech than the careful version, but people run their words together even more.</p>';
// up to three that went wrong, then ones never heard, then whatever was heard longest ago
function fePick(l){const old=(a,b)=>(feOf(a).t||0)-(feOf(b).t||0),bad=l.filter(feBad).sort(old),chk=keep('gaps.fast').w||{},fresh=shuffle(l.filter(x=>!feOf(x).n)).sort((a,b)=>(chk[a.fth]??.5)-(chk[b.fth]??.5)),rest=l.filter(x=>feOf(x).n&&!feBad(x)).sort(old);
 return shuffle([...bad.slice(0,3),...fresh,...bad.slice(3),...rest].slice(0,FE_ROUND))}
const feLine=(rom,g,h)=>{const i=` ${rom} `.indexOf(` ${g} `);return i<0?esc(rom):esc(rom.slice(0,i))+h(g)+esc(rom.slice(i+g.length))};
// a tappable line with the changed part marked
const feTap=(l,g)=>{const w=g.split(' '),s=tapLine({...l,plain:1});let i=0;return s.replace(/<button class="w"([^>]*)>([^<]*)<\/button>/g,(m,a,t)=>i<w.length&&t===w[i]&&(i||` ${l.rom} `.includes(` ${g} `))?(i++,`<button class="w fe-mark"${a}>${t}</button>`):m)};
const fePair=x=>`<div class="fe-pair">${vcLabel(x)}<div>${vcSpk(x,'c')}<div><small>Careful</small>${feTap({th:x.th,rom:x.rom,en:x.en},x.gap[0])}</div></div><div>${vcSpk(x,'e')}<div><small>Everyday</small>${feTap({th:x.fth,rom:x.from,en:x.en},x.gap[1])}</div></div>${x.note?`<p class="note">${esc(x.note)}</p>`:''}${unsure({th:x.fth,rom:x.from,en:x.en})}</div>`;
const feShow=x=>{const e=$('#fe-line');if(e)e.innerHTML=`<div class="rom sm">${esc(x.from)}</div>`};
function feGo(p){const l=MORE.fast.filter(x=>!p||x.at===p);let ear=0,gap=0;vcStart();const xs=fePick(l).map(vcPick);
 drill({id:'fast',title:'Fast ears',items:xs.flatMap(x=>[{x,q:'ear'},{x,q:'gap'}]),
  card:({x,q})=>q==='ear'?{ask:'What does it mean?',one:1,body:`<div class="card">${vcSpk(x,'e',1)}${vcLabel(x,1)}<div id="fe-line">${silent()&&!vcOf(x)?`<div class="rom sm">${esc(x.from)}</div>`:'<button class="link" data-act="fe-show">I can’t hear it. Show the line</button>'}</div></div>`,
    opts:[[esc(x.en),1],...unlike(MORE.fast,x).map(y=>[esc(y.en),0])]}
   :{ask:'What did they say in the gap?',one:1,body:`<div class="card">${vcSpk(x,'e',1)}${vcLabel(x,1)}<div class="rom sm">${feLine(x.from,x.gap[1],()=>'<span class="fe-gap" role="img" aria-label="gap"></span>')}</div><p>${esc(x.en)}</p></div>`,
    opts:x.gap.map((g,i)=>[`<b>${esc(g)}</b>`,i===1])},
  // if the voice turns out not to work, the line appears instead
  say:({x,q})=>{vcSay(x).then(()=>{if(q==='ear'&&dr?.items[dr.i]?.x===x&&audioFailed&&!vcOf(x))feShow(x)})},
  miss:({x,q},b)=>{vcSay(x);return `<p class="hint">${q==='gap'&&b.textContent===x.gap[0]?'That’s the careful form. Listen again for what they really said.':'Not that one. Listen again.'}</p>`},
  score:({x,q},first)=>{if(q==='ear'){ear+=first;setKeep(feKey(x),{n:(feOf(x).n||0)+1,ear:+first,gap:0})}else{gap+=first;setKeep(feKey(x),{gap:+first})}},
  after:({x,q})=>q==='gap'?fePair(x):'',
  done:()=>`<p class="lead">You understood ${ear} of ${xs.length} lines and found the shortened part in ${gap} of ${xs.length}, first time. Any you missed will come back soon.</p><button class="soft wide" data-act="fe-list">See what gets swallowed</button>`,
  again:()=>feGo(p)})}
function feStart(){const l=MORE.fast,n=l.filter(x=>feOf(x).n).length;
 sheet('fast','Fast ears',`<p class="lead">In everyday Thai, small words shrink, light first syllables drop off, and r and l go missing. Listen to a line with nothing on screen and work out what it means. Then find the part that was shortened.</p><em class="fe-bar"><i style="width:${n/l.length*100}%"></i></em><p class="kick">${n} of ${l.length} lines heard</p><button class="go" data-act="fe-go">Start with seven lines</button><button class="soft wide" data-act="fe-list">What gets swallowed</button>${feVoice()}`)}
function feList(){const K=MORE.fastKinds;vcStart();sheet('fast-list','What gets swallowed',`<p class="lead">Play the careful version, then the everyday one. The part that changes is marked.</p>${feVoice()}${Object.keys(K).map(k=>{const l=MORE.fast.filter(x=>x.kind===k);return `<details class="fe-kind"><summary>${esc(K[k][0])} <small>${l.length} lines</small></summary><p>${esc(K[k][1])}</p>${l.map(x=>`<h3>${esc(x.en)}</h3>${fePair(vcPick(x))}`).join('')}</details>`}).join('')}<button class="go" data-act="fe-go">Practise seven lines</button>`)}
feature({id:'fast',title:'Fast ears',group:'Listening',sub:()=>{const l=self.MORE?.fast,n=l?.filter(x=>feOf(x).n).length;return n?`${n} of ${l.length} lines heard`:'Understand Thai at everyday speed'},start:feStart,
 here:p=>MORE.fast.filter(x=>x.at===p).length>2?'Lines you might hear here, at everyday speed':'',startHere:feGo,
 // these sound the same as other words the dictionary already has, so this meaning has to come first
 ready:()=>{const first=(r,th,en)=>(DICT[wkey(r)]??=[]).unshift({th,en});for(const t of ['ไปละ','ถึงละ','อีกละ'])first('lá',t,'(short for láew: already)');first('chán','ชั้นไม่','(everyday sound of chǎn: I)')},
 act:{'fe-go':()=>feGo(),'fe-list':feList,'fe-show':()=>{dr.slips++;feShow(dr.items[dr.i].x)}}});
