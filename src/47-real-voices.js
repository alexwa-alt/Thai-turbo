/* ---------- real voices: people reading fast-ears lines, and the page they read from. data/voices.js says what there is; tools/voices.py makes it and game/voices/ ---------- */
// The sound is in game/voices/v1.mp3 for person 1, and v1n.mp3 for the same with street noise. Neither is in the public code, so the computer voice takes over whenever they can't be fetched.
var vcOn=null; // what is playing now
const vcBuf={},vcBad=new Set(),vcAt={};let vcCtx=null,vcNames={},vcAsked=0;
const vcFile=(p,noise)=>`voices/v${p}${noise?'n':''}.mp3`, vcOk=c=>!!c&&!vcBad.has(vcFile(c.p)), vcAny=()=>(self.MORE?.voices?.clips||[]).some(vcOk);
const vcOf=x=>vcOk(x.v)?x.v:null, vcNoise=()=>!!keep('voices.noise').on;
const vcWho=p=>typeof vcNames[p]==='string'&&vcNames[p]?`${esc(vcNames[p])}’s voice`:'A friend’s voice';
// The line as one of the people said it, if anybody has. k is its usual everyday form, under which progress is kept
function vcPick(x){const v=shuffle(MORE.voices.clips.filter(c=>c.k===x.fth&&vcOk(c)))[0];if(!v)return x;const y={...x,k:x.fth,v};if(v.fth)Object.assign(y,{fth:v.fth,from:v.from,note:v.note||'',gap:[x.gap[0],v.gap,[x.gap[2],x.gap[1]].find(g=>g!==v.gap&&g!==x.gap[0])]});vcAt[y.k+' '+v.p]=y;return y}
// First names come with the recordings, not with the code
function vcStart(){if(vcAsked||!MORE.voices.clips.some(c=>!c.own&&vcOk(c)))return;vcAsked=1;fetch('voices/names.json').then(r=>r.ok?r.json():{}).then(n=>{vcNames={...n,...vcNames};for(const e of document.querySelectorAll('.vc-who [data-p]'))e.innerHTML=vcWho(e.dataset.p)}).catch(()=>{})}
const vcGet=u=>vcBuf[u]??=(async()=>{for(let n=0;;n++)try{const r=await fetch(u,{signal:AbortSignal.timeout(12000)});if(!r.ok)throw 0;return await vcCtx.decodeAudioData(await r.arrayBuffer())}catch{if(n||!navigator.onLine){delete vcBuf[u];vcBad.add(u);throw new Error('no recording')}await again(0)}})();
function vcStop(){vcOn?.stop();vcOn=null}
// part: c careful, e everyday. Resolves when it has finished, or fails if the recording can't be had
// Sound may only be switched on by a tap, so a page that will play something later calls this from the tap before it
const vcWake=()=>{if(!vcCtx){vcCtx=new (self.AudioContext||self.webkitAudioContext)();try{navigator.audioSession.type='playback'}catch{}}return vcCtx.resume().catch(()=>{})}; // or an iPhone on silent plays nothing
async function vcPlay(c,part){hush();stopMic();let end;const me=vcOn={stop(){try{this.src?.stop()}catch{}end()}},over=new Promise(r=>end=r);
 const awake=vcWake();let b;if(part==='e'&&vcNoise()&&!vcBad.has(vcFile(c.p,1)))b=await vcGet(vcFile(c.p,1)).catch(()=>null);
 b??=await vcGet(vcFile(c.p));if(vcOn!==me)return;await Promise.race([awake,pause(600)]);if(vcOn!==me)return;if(vcCtx.state!=='running'){vcOn=null;return toast('Tap the speaker to hear it.')}
 const [s,e]=c[part],g=vcCtx.createGain(),t=vcCtx.currentTime;me.src=vcCtx.createBufferSource();me.src.buffer=b;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.03);g.gain.setValueAtTime(1,t+e-s-.03);g.gain.linearRampToValueAtTime(0,t+e-s);
 me.src.connect(g).connect(vcCtx.destination);me.src.onended=()=>{if(vcOn===me)vcOn=null;end()};me.src.start(t,s,e-s);return over}
// Says a fast-ears line with a person's voice if there is one, or the computer's
async function vcSay(x,part='e'){const c=vcOf(x);if(c)try{return await vcPlay(c,part)}catch{const l=document.querySelectorAll(`.vc-who[data-p="${c.p}"]`);for(const e of l)e.remove()}return say(part==='c'?x.th:x.fth)}
const vcSpk=(x,part,big)=>{const s=spk(part==='c'?x.th:x.fth,big);return vcOf(x)?s.replace('data-act="speak"',`data-act="vc-hear" data-k="${esc(x.k+' '+x.v.p)}" data-part="${part}"`):s};
const vcLabel=(x,tool)=>{const c=vcOf(x);return c?`<p class="vc-who" data-p="${c.p}"><span data-p="${c.p}">${vcWho(c.p)}</span>${tool&&!vcBad.has(vcFile(c.p,1))?`<button data-act="vc-noise" data-k="${esc(x.k+' '+c.p)}" aria-pressed="${vcNoise()}">With street noise</button>`:''}</p>`:''};

/* the page for the person reading */
const VC_HOW=[['อัดในห้องที่เงียบ ใช้แอปอัดเสียงในมือถือ ถือมือถือให้ห่างจากปากประมาณหนึ่งคืบ','Record in a quiet room with your phone’s voice recorder, held about a hand’s span from your mouth.'],
 ['อ่านทีละข้อตามลำดับ ข้อละสองรอบ ไม่ต้องอ่านเลขข้อ','Go down the list in order and read each line twice. Don’t read the numbers.'],
 ['รอบแรก อ่านช้า ๆ ชัด ๆ ตามตัวหนังสือ','First time: slowly and clearly, exactly as written.'],
 ['รอบที่สอง พูดเหมือนคุยกับเพื่อน เร็วเท่าที่พูดจริง จะใช้คำต่างจากที่เขียนนิดหน่อยก็ได้ ตัวอย่างในบรรทัดเล็กเป็นแค่แนวทาง','Second time: the way you’d say it to a friend, at your real speed. The words can change a little. The small line is only an example.'],
 ['เว้นประมาณสองวินาทีหลังพูดจบทุกรอบ','Leave about two seconds of silence after every reading.'],
 ['ถ้าพูดผิด หยุดแป๊บหนึ่ง แล้วอ่านข้อนั้นใหม่ทั้งสองรอบ','If you slip, pause, then read that line again, both times.'],
 ['เสร็จแล้วส่งไฟล์เสียงมา พร้อมข้อความยินยอมด้านล่าง','Send the recording back, with the message of agreement below.']];
const VC_YES=['ยินยอมให้นำเสียงที่อัดนี้ไปใช้ในเกมฝึกภาษาไทยเกมนี้ คนที่เล่นเกมจะได้ยินเสียงนี้ และจะขอให้ลบออกเมื่อไรก็ได้','I agree to this recording being used in this Thai-learning game. The people who play it will hear my voice. I can ask for it to be removed at any time.'];
const VC_NAME=['ชื่อเล่นที่ให้แสดงในเกม (ถ้าไม่อยากให้แสดงชื่อ เขียนว่า “ไม่แสดง”): ','First name or nickname to show in the game (or write “don’t show”): '];
const vcLines=()=>MORE.voices.lines.map(k=>MORE.fast.find(x=>x.fth===k)).map(x=>({th:x.th,eg:x.kind==='rl'?'':x.fth})); // with an r or l left out, the everyday spelling only looks like a mistake
function vcPage(){const l=vcLines(),two=([a,b])=>`<span lang="th">${a}</span><br><span class="hint">${b}</span>`;
 sheet('voice-page','Record your voice for the game',`<div class="vc-page"><p class="lead">For a Thai friend to read aloud. Copy it and send it to them, or hand them this screen.</p><button class="go" data-act="voice-copy">Copy it to send</button><button class="soft wide" data-act="va-page">Add a finished recording</button>
 <h3>${two(['วิธีอัดเสียง','How to record'])}</h3><ol>${VC_HOW.map(s=>`<li>${two(s)}</li>`).join('')}</ol>
 <h3>${two([`${l.length} ประโยค`,`The ${l.length} lines`])}</h3><ol class="vc-lines">${l.map((x,i)=>`<li><i>${i+1}</i><b lang="th">${esc(x.th)}</b>${x.eg?`<span lang="th">กับเพื่อน เช่น ${esc(x.eg)}</span>`:''}</li>`).join('')}</ol>
 <h3>${two(['ข้อความยินยอม','Message of agreement'])}</h3><div class="vc-yes"><p>${two(VC_YES)}</p><p>${two(VC_NAME)}</p></div><p class="hint">Copy this part into the message that comes with the recording, with the name filled in.</p><button class="soft wide" data-act="voice-yes">Copy the agreement only</button></div>`)}
const vcAgree=()=>`${VC_YES.join('\n')}\n\n${VC_NAME.join('\n')}`;
const vcText=()=>`วิธีอัดเสียง / How to record\n\n${VC_HOW.map((s,i)=>`${i+1}. ${s[0]}\n${s[1]}`).join('\n\n')}\n\n----------\n\n${vcLines().map((x,i)=>`${i+1}. ${x.th}${x.eg?`\n    (กับเพื่อน เช่น ${x.eg})`:''}`).join('\n\n')}\n\n----------\n\nข้อความยินยอม / Message of agreement\n\n${vcAgree()}`;
const vcCopy=async(b,t)=>{try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{toast('Copying was blocked here. Select the text instead.')}};
Object.assign(EXTRA,{'voice-copy':b=>vcCopy(b,vcText()),'voice-yes':b=>vcCopy(b,vcAgree()),
 'voice-page':async()=>{try{if(!self.MORE?.voices)sheet('wait','Record your voice for the game','<p class="lead">Fetching it…</p>');await more();vcPage()}catch{sheet('wait','Record your voice for the game','<p class="err" role="alert">That didn’t load. Check your connection and try again.</p><button class="go" data-act="voice-page">Try again</button>')}},
 'vc-hear':b=>vcSay(vcAt[b.dataset.k],b.dataset.part),
 'vc-noise':b=>{const v=!vcNoise();setKeep('voices.noise',{on:v});for(const e of document.querySelectorAll('[data-act=vc-noise]'))e.setAttribute('aria-pressed',v);vcSay(vcAt[b.dataset.k])}});
