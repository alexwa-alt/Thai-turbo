/* ---------- adding a friend's recording: choose the file, listen to each line, keep the ones that are right ---------- */
// Nothing here leaves the browser. It is kept in IndexedDB, a store for bigger things than localStorage takes, in one table with three kinds of row:
//   who/<id>       {id, name, at, step: goes up with every save, so a second tab can't write over it, i: line, j: next piece, P: pieces as [start, end] in hundredths of a second, hist: for going back, n: lines kept, done}
//   file/<id>      the recording as it came, only until it has been gone through
//   clip/<id>/<k>  {k: the line, c, e}: the careful and the everyday reading, as 16-bit sound
// The cutting is the same as in tools/voices.py, which does this for recordings that go out with the game to everybody.
const VA_SR=24000, VA_N=VA_SR/100, VA_MAX=80e6, VA_LONG=1200; // samples a second, samples in a hundredth, biggest file in bytes, longest recording in seconds
let va=null,vaDb,vaJob=null,vaNew=0; // the recording being gone through; the store; the file being opened; 1 when there are new lines for Fast ears to know about
const vaOpen=()=>vaDb??=new Promise((r,n)=>{const q=indexedDB.open('bai-nai-voices',1);q.onupgradeneeded=()=>q.result.createObjectStore('x');q.onsuccess=()=>{q.result.onclose=()=>vaDb=null;r(q.result)};q.onerror=()=>n(q.error)}).catch(e=>{vaDb=null;throw e});
const vaDo=async(mode,f)=>{let t;try{t=(await vaOpen()).transaction('x',mode)}catch(e){if(e?.name!=='InvalidStateError')throw e;vaDb=null;t=(await vaOpen()).transaction('x',mode)} // an iPhone drops the connection when it has been away a while
 return new Promise((r,n)=>{const q=f(t.objectStore('x'));t.oncomplete=()=>r(q?.result);t.onerror=t.onabort=()=>n(t.error||new Error('not saved'))})};
const vaAll=p=>IDBKeyRange.bound(p,p+'\uffff'), vaList=p=>vaDo('readonly',s=>s.getAll(vaAll(p)));
const vaDrop=id=>vaDo('readwrite',s=>{s.delete('who/'+id);s.delete('file/'+id);s.delete(vaAll(`clip/${id}/`))});
const vaClear=()=>vaDo('readwrite',s=>s.clear());
const vaRow=v=>{const {id,name,at,step,i,j,P,hist,n}=v;return {id,name,at,step,i,j,P,hist,n}};
// Saves a step, unless another tab has deleted this recording, finished it or gone further with it
const vaSave=(v,f)=>{const was=v.step;v.step++;return vaDo('readwrite',s=>{const q=s.get('who/'+v.id);q.onsuccess=()=>{if(q.result?.step!==was||q.result.done){v.lost=1;s.transaction.abort()}else f(s)};return q})};
const vaFail=async v=>{if(!v.lost)return vaSay('That couldn’t be saved. This device may be out of space.');if(va===v)va=null;if(/^va-(line|end)$/.test(screen)){vcStop();await vaPage();vaSay('That recording was changed in another tab. Start again from the list above.')}};
const vaName=w=>w.name?`${esc(w.name)}’s voice`:'A friend’s voice';

/* cutting it up */
const vaDbOf=v=>20*Math.log10(Math.max(v,1e-7));
const vaLoud=x=>Array.from({length:x.length/VA_N|0},(_,k)=>{let t=0;for(let i=k*VA_N;i<(k+1)*VA_N;i++)t+=x[i]*x[i];return vaDbOf(Math.sqrt(t/VA_N))});
// Every stretch of sound as [start, end], before short silences are bridged
function vaBursts(x){const R=vaLoud(x),at=i=>R[Math.min(R.length-1,Math.max(0,i))],L=R.map((_,i)=>(at(i-2)+at(i-1)+at(i)+at(i+1)+at(i+2))/5),s=[...L].sort((a,b)=>a-b),lo=s[s.length*.1|0],hi=s[s.length*.97|0],out=[];if(!(hi-lo>=8))return out;
 const cut=lo+Math.max(6,.3*(hi-lo));let from=-1;L.push(-999);L.forEach((v,i)=>{if(v>cut){if(from<0)from=i}else if(from>=0){out.push([from,i]);from=-1}});return out}
function vaPieces(b,gap){const o=[];for(const [s,e] of b)if(o.length&&s-o.at(-1)[1]<gap*100)o.at(-1)[1]=e;else o.push([s,e]);return o.filter(([s,e])=>e-s>=12)} // shorter than an eighth of a second is a click
// The silence that gives as many pieces as there should be. The middle one, if several do
function vaGap(b,want){const g=[...Array(45)].map((_,i)=>.3+.05*i),n=g.map(x=>Math.abs(vaPieces(b,x).length-want)),m=Math.min(...n);let run=[],cur=[];g.forEach((x,i)=>{cur=n[i]===m?[...cur,x]:[];if(cur.length>run.length)run=cur});return run[run.length>>1]}
// All the files as one stretch of sound, without the rumble below a voice, and where the sounds in it are
async function vaRead(files){const C=self.OfflineAudioContext||self.webkitOfflineAudioContext,parts=[],b=[];let at=0;
 for(const f of files){const d=await new C(1,VA_SR,VA_SR).decodeAudioData(f.slice(0)),o=new C(1,Math.max(1,Math.ceil(d.duration*VA_SR)),VA_SR),s=o.createBufferSource(),h=o.createBiquadFilter();h.type='highpass';h.frequency.value=70;s.buffer=d;s.connect(h).connect(o.destination);s.start();
  const x=(await o.startRendering()).getChannelData(0);b.push(...vaBursts(x).map(([s,e])=>[s+at,e+at]));const y=new Float32Array((Math.ceil(x.length/VA_N)+300)*VA_N);y.set(x);parts.push(y);at+=y.length/VA_N}
 const x=new Float32Array(at*VA_N);let i=0;for(const p of parts){x.set(p,i);i+=p.length}return {x,b}}
const vaLength=f=>new Promise(r=>{const a=document.createElement('audio'),u=URL.createObjectURL(f),end=()=>{clearTimeout(t);URL.revokeObjectURL(u);r(isFinite(a.duration)?a.duration:0)},t=setTimeout(end,4000);a.preload='metadata';a.onloadedmetadata=a.onerror=end;a.src=u}); // in seconds, or 0 if the browser can't tell
// One piece as two, at the longest silence inside it
function vaSplit([s,e]){const l=va.b.filter(([a,z])=>a>=s&&z<=e);let best=0,cut;for(let i=1;i<l.length;i++){const g=l[i][0]-l[i-1][1];if(g>best){best=g;cut=[[s,l[i-1][1]],[l[i][0],e]]}}return cut}
// One reading: a little room at each end, faded, and as loud as all the others
function vaTidy(x,[s,e]){const y=x.slice(Math.max(0,(s-8)*VA_N),(e+8)*VA_N),L=vaLoud(y),top=Math.max(...L),v=L.filter(l=>l>top-25),rms=vaDbOf(Math.sqrt(v.reduce((t,l)=>t+10**(l/10),0)/v.length)),g=Math.min(10**((-20-rms)/20),.84/Math.max(1e-6,y.reduce((m,s)=>Math.max(m,Math.abs(s)),0))),n=.02*VA_SR;
 return Int16Array.from(y,(s,i)=>s*g*Math.min(1,i/n,(y.length-1-i)/n)*32767)}
// Several readings end to end, with the time each one starts and stops
function vaTrack(l){const rest=.3*VA_SR,b=new AudioBuffer({length:l.reduce((n,a)=>n+a.length+rest,rest),sampleRate:VA_SR}),x=b.getChannelData(0);let at=0;return {b,t:l.map(a=>{for(let i=0;i<a.length;i++)x[at+i]=a[i]/32768;const t=[at/VA_SR,(at+a.length)/VA_SR];at+=a.length+rest;return t})}}
// Lets Fast ears play what has been kept. Each person is one track under a file name nobody ever fetches
async function vaJoin(){vaNew=0;try{const people=await vaList('who/'),tracks=[];for(const w of people){const l=w.n?await vaList(`clip/${w.id}/`):[];if(l.length)tracks.push([w,l,vaTrack(l.flatMap(r=>[r.c,r.e]))])}
  const V=MORE.voices;V.clips=V.clips.filter(c=>!c.own);for(const [w,l,{b,t}] of tracks){const p='own-'+w.id;vcBuf[vcFile(p)]=Promise.resolve(b);vcBad.add(vcFile(p,1));vcNames[p]=w.name;l.forEach((r,i)=>V.clips.push({k:r.k,p,own:1,c:t[2*i],e:t[2*i+1]}))}}catch{}} // no store in this browser: the computer voice carries on

/* the pages */
const vaLines=()=>MORE.voices.lines;
async function vaPage(){let l=[],bad=0;try{l=await vaList('who/')}catch{bad=1}
 sheet('va-page','Add a recording',bad?'<p class="err" role="alert">This browser won’t let the game keep a recording. A private window often causes that. Try an ordinary one.</p>':
 `<p class="lead">For when a friend has read the lines and sent you the sound file. You listen to each line and keep the ones that are right. After that, you’ll hear them in Fast ears instead of the computer voice.</p>
 ${l.length?`<h3>On this device</h3><div class="va-list">${l.map(w=>`<div><span><b>${vaName(w)}</b><small>${w.n||0} ${w.n===1?'line':'lines'} kept${w.done?'':`, ${vaLines().length-w.i} still to hear`}</small></span>${w.done?'':`<button class="soft" data-act="va-carry" data-id="${w.id}">Carry on</button>`}<button class="soft" data-act="va-drop" data-id="${w.id}" aria-label="Delete ${vaName(w)}">Delete</button></div>`).join('')}</div><h3>Add another</h3>`:''}
 <label class="fnlabel">Their first name or nickname<input id="vaname" maxlength="20" autocomplete="off" placeholder="Leave it empty for “A friend”"></label>
 <label class="ownpriv va-yes"><input type="checkbox" id="vayes"><span><b>They’ve agreed to this</b><small>They sent the message of agreement, or told you yes.</small></span></label>
 <input type="file" id="vafile" accept="audio/*,video/mp4,.m4a,.mp3,.wav,.ogg,.opus,.aac,.flac,.caf,.webm" multiple hidden><button class="go" data-act="va-pick">Choose the sound file</button><div id="after" role="status"></div>
 <p class="hint">On an iPhone, save the recording to Files first, then choose it from there.</p>
 <h3>Where it’s kept</h3><p>Only in this browser, on this device. It isn’t sent anywhere, so friends who play won’t hear it, and neither will you on another phone or laptop. It’s deleted if you clear this browser’s data, and some browsers also clear it when you haven’t played for a while.</p>
 <button class="soft wide" data-act="voice-page">See the lines to read</button>`)}
const vaSay=t=>{const a=$('#after');if(a){a.innerHTML=`<p class="err" role="alert">${t}</p>`;showAfter()}};
const vaWait=()=>{sheet('va-wait','Add a recording','<p class="lead" role="status">Finding the separate readings. This can take a minute.</p>');const me=vaJob={};return ()=>vaJob===me&&screen==='va-wait'}; // the answer says whether the player is still waiting for this one
async function vaTake(list){const stem=f=>f.name.replace(/\.\w+$/,''),files=[...list].sort((a,b)=>stem(a).localeCompare(stem(b),'en',{numeric:true})),name=$('#vaname').value.trim();if(!files.length)return;
 if(files.reduce((n,f)=>n+f.size,0)>VA_MAX)return vaSay('That file is too big. Thirty lines should take about five minutes to read. Ask for the sound on its own, without video.');
 const on=vaWait();let raw,got;const back=t=>{if(!on())return;vaPage().then(()=>{if(screen!=='va-page'||!$('#vaname'))return;$('#vaname').value=name;$('#vayes').checked=true;vaSay(t)})};
 let long=0;for(const f of files)long+=await vaLength(f);if(long>VA_LONG)return back('That recording is over 20 minutes long. Thirty lines should take about five. Ask for just the part with the lines.');if(!on())return;
 try{raw=await Promise.all(files.map(f=>f.arrayBuffer()));got=await vaRead(raw)}catch{return back('That file couldn’t be read as sound. Ask your friend to send it as an m4a, mp3 or wav file.')}
 const P=vaPieces(got.b,vaGap(got.b,2*vaLines().length));if(P.length<2)return back('No separate readings could be heard in that file. Check that it’s the right one, and that there’s a silence after each line.');
 if(!on())return;const v={id:Date.now().toString(36),name,at:now(),step:0,i:0,j:0,P,hist:[],n:0,x:got.x,b:got.b,found:P.length};
 try{await vaDo('readwrite',s=>{s.put(raw,'file/'+v.id);s.put(vaRow(v),'who/'+v.id)})}catch{return back('This browser has no room to keep the recording. Free some space on this device and try again.')}
 navigator.storage?.persist?.().catch(()=>{});if(on()){va=v;vaLine()}}
async function vaCarry(id){const on=vaWait();try{const w=await vaDo('readonly',s=>s.get('who/'+id)),raw=await vaDo('readonly',s=>s.get('file/'+id)),{x,b}=await vaRead(raw);if(!on())return;va={...w,x,b,found:w.P.length};vaLine()}catch{if(on()){await vaPage();vaSay('That recording couldn’t be opened. Close this and try again.')}}}
const vaOver=()=>va.i>=vaLines().length||va.j>=va.P.length;
// One line: the two sounds that should be it, and what to do if they aren't
function vaLine(){if(vaOver())return vaEnd();const of=vaLines().length,x=MORE.fast.find(f=>f.fth===vaLines()[va.i]),one=va.j+1>=va.P.length,{b,t}=vaTrack(va.P.slice(va.j,va.j+2).map(p=>vaTidy(va.x,p))),more=va.j+2<va.P.length;vcBuf[vcFile('try')]=Promise.resolve(b);va.now={p:'try',c:t[0],e:t[1]};
 va.shown=performance.now();const hear=(p,th)=>spk(th).replace('data-act="speak"',`data-act="va-hear" data-part="${p}"`),fix=(d,n)=>`<h4>The ${n} sound</h4><div class="acts"><button class="soft" data-act="va-fix" data-v="skip" data-d="${d}" ${more?'':'disabled'}>Not a line: skip it</button><button class="soft" data-act="va-fix" data-v="join" data-d="${d}" ${more?'':'disabled'}>Cut short: add the next one</button><button class="soft" data-act="va-fix" data-v="split" data-d="${d}">Two in one: split it</button></div>`;
 sheet('va-line','Check the recording',`<div class="bar" aria-hidden="true"><i style="width:${va.i/of*100}%"></i></div><p class="hint" id="vaat">Line ${va.i+1} of ${of}</p>${one?'<p class="note">Only one sound is left. If both readings are in it, split it.</p>':va.i||va.hist.length?'':`<p class="note">${va.found===2*of?`Both sounds will play. If one doesn’t match its words, open “Something’s not right”.`:`${va.found} readings found, and ${of} lines read twice would be ${2*of}. Somewhere they’ll get out of step. When they do, open “Something’s not right”.`}</p>`}
 <p class="ask">Is this what you hear?</p><div class="fe-pair va-pair" id="vawords"><div>${hear('c',x.th)}<div><small>First, slowly</small>${feTap({th:x.th,rom:x.rom,en:x.en},x.gap[0])}</div></div>${one?'':`<div>${hear('e',x.fth)}<div><small>Then, everyday</small>${feTap({th:x.fth,rom:x.from,en:x.en},x.gap[1])}</div></div>`}</div><p>${esc(x.en)}</p>
 ${one?'<button class="go" data-act="va-fix" data-v="split" data-d="0" aria-describedby="vaat vawords">Split it</button>':'<button class="go" data-act="va-keep" aria-describedby="vaat vawords">Yes, keep them</button>'}<button class="soft wide" data-act="va-leave">Leave this line out</button><p class="hint">Fast ears shows these words while the sound plays. If your friend used different ones, leave the line out.</p>
 ${one?'':`<details class="va-fix"><summary>Something’s not right</summary>${fix(0,'first')}${fix(1,'second')}<h4>The line</h4><div class="acts"><button class="soft" data-act="va-fix" data-v="miss">They didn’t read this one</button></div></details>`}
 ${va.hist.length?'<button class="soft wide" data-act="va-back">Undo the last step</button>':''}<div id="after" role="status"></div>`);steady('#body .go,#body .wide');$('#body .go').focus({preventScroll:true});vaBoth()}
async function vaBoth(){const me=va.now,on=()=>va?.now===me&&!me.tap&&screen==='va-line'&&$('#sheet').open;try{await vcPlay(me,'c');await pause(450);if(me.e&&on())await vcPlay(me,'e')}catch{}}
// Every step can be undone, and is saved before the next line is shown
async function vaStep(f,clip){if(!va||va.busy)return;const v=va,old=vaRow(v);v.busy=1;v.hist=[...v.hist,[v.i,v.j,v.P,v.n]].slice(-90);v.P=[...v.P];f(v);
 try{await vaSave(v,s=>{if(clip)s.put(clip,`clip/${v.id}/${clip.k}`);s.put(vaRow(v),'who/'+v.id)});if(clip)vaNew=1}catch{Object.assign(v,old);v.busy=0;return void vaFail(v)}
 v.busy=0;if(va===v&&screen==='va-line')vaLine()}
const vaKeep=()=>va&&!va.busy&&performance.now()-va.shown>300&&vaStep( // so a second press meant for the last line can't keep this one unheard
 v=>{v.i++;v.j+=2;v.n++},{k:vaLines()[va.i],c:vaTidy(va.x,va.P[va.j]),e:vaTidy(va.x,va.P[va.j+1])});
async function vaBack(){if(!va?.hist.length||va.busy)return;const v=va,old=vaRow(v);v.busy=1;const [i,j,P,n]=v.hist.at(-1);v.hist=v.hist.slice(0,-1);Object.assign(v,{i,j,P,n});
 try{await vaSave(v,s=>{if(i<old.i)s.delete(`clip/${v.id}/${vaLines()[i]}`);s.put(vaRow(v),'who/'+v.id)});vaNew=1}catch{Object.assign(v,old);v.busy=0;return void vaFail(v)}v.busy=0;if(va===v&&/^va-(line|end)$/.test(screen))vaLine()}
function vaEnd(){const of=vaLines().length,left=of-va.i,n=va.n;vcStop();
 sheet('va-end','Check the recording',`<p class="lead">${n?`${n} of the ${of} lines ${n===1?'is':'are'} ready, in ${va.name?vaName(va):'your friend’s voice'}.`:'You didn’t keep any lines.'}</p>${left?`<p>The recording ended with ${left} ${left===1?'line':'lines'} to go. If that’s wrong, undo the last step.</p>`:''}
 <button class="go" data-act="va-done">Finish</button><button class="soft wide" data-act="va-back">Undo the last step</button><p class="hint">${n?'Finishing deletes the full recording from this browser. Only the lines you kept stay.':'Finishing deletes the recording from this browser.'}</p><div id="after" role="status"></div>`)}
async function vaDone(){if(!va||va.busy)return;const v=va;v.busy=1;const was=v.step;try{await vaSave(v,s=>{s.delete('file/'+v.id);if(v.n)s.put({id:v.id,name:v.name,at:v.at,n:v.n,step:v.step,done:1},'who/'+v.id);else s.delete('who/'+v.id)})}catch{v.step=was;v.busy=0;return void vaFail(v)}
 va=null;await vaJoin();if(screen!=='va-end')return;if(v.n)feStart();else vaPage()}
$('#sheet').addEventListener('close',()=>{if($('#sheet').open)return;va=vaJob=null;delete vcBuf[vcFile('try')];if(vaNew)vaJoin()});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.repeat&&screen==='va-line')e.preventDefault()},true); // Enter held down answers once
document.addEventListener('change',e=>{if(e.target.id==='vafile'){vaTake(e.target.files);e.target.value=''}if(e.target.id==='vayes'&&e.target.checked&&$('#after'))$('#after').textContent=''});
Object.assign(EXTRA,{'va-page':async()=>{try{if(!self.MORE?.voices)sheet('wait','Add a recording','<p class="lead">Fetching it…</p>');await more();await vaPage()}catch{sheet('wait','Add a recording','<p class="err" role="alert">That didn’t load. Check your connection and try again.</p><button class="go" data-act="va-page">Try again</button>')}},
 'va-pick':()=>$('#vayes').checked?(vcWake(),$('#vafile').click()):vaSay('First check that your friend has agreed, and tick the box.'),
 'va-carry':b=>{vcWake();vaCarry(b.dataset.id)},'va-hear':b=>{if(va?.now){va.now.tap=1;vcPlay(va.now,b.dataset.part).catch(()=>{})}},'va-keep':vaKeep,'va-leave':()=>vaStep(v=>{v.i++;v.j+=2}),'va-back':vaBack,'va-done':vaDone,
 'va-fix':b=>{const k=b.dataset.v,d=+b.dataset.d,two=k==='split'&&va&&vaSplit(va.P[va.j+d]);if(k==='split'&&!two)return vaSay('There’s no silence in that sound to split it at. Skip the sound, then choose “They didn’t read this one”.');vaStep(v=>{const at=v.j+d;if(k==='miss')v.i++;else if(k==='skip')v.P.splice(at,1);else if(two)v.P.splice(at,1,...two);else v.P.splice(at,2,[v.P[at][0],v.P[at+1][1]])})},
 'va-drop':async b=>{if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Delete for good?';b.setAttribute('aria-label',b.textContent);return}try{await vaDrop(b.dataset.id)}catch{return vaSay('That couldn’t be deleted. Try again.')}await vaJoin();if(screen==='va-page'){await vaPage();toast('Deleted.')}}});
