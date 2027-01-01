/* ---------- hear yourself: record a line, and play it back beside the Thai ---------- */
// hearMine(line) is one small row, put wherever the Thai has just been shown for something you were asked to say aloud. It gives no mark, and nothing waits for it.
// The recording is held in memory only. It's never saved or sent, it's dropped when the sheet changes or closes, and the microphone's tracks are stopped as soon as it ends.
// Saved: keep('hear').told, once the line about that has been shown beside a working microphone.
const HM_MAX=6, HM_GAP=600, HM_PRIVATE='It stays on this screen, and it’s gone when you move on.';
const HM_WHY={NotFoundError:'No microphone was found on this device.',NotReadableError:'Another app may be using the microphone. Close it, then try again.',NotAllowedError:wd('The microphone isn’t allowed on this page. If you’ve just allowed it, try again.','The microphone is off for this app. You can turn it on in your phone’s settings, then try again.')};
let hm=null; // the one row in use: {row, at: ask, on or done, st, mr, id, parts, url, el, playing: '', both or mine, run}
const hmCan=()=>fnCan()&&!silent();
const hmMax=h=>+h?.row.dataset.max||HM_MAX;
const hmDot='<i class="hm-dot" aria-hidden="true"></i>';
function hmButtons(h){if(h?.at==='ask')return '<button class="soft" data-act="hm-stop">Starting… press to cancel</button>';
 if(h?.at==='on')return `<span class="hm-live">${hmDot}Recording <span class="hm-clock" aria-hidden="true">${hmMax(h)}</span></span><button class="soft" data-act="hm-stop">Stop</button>`;
 if(h?.at==='done')return `<button class="soft" data-act="hm-both">${h.playing==='both'?'Stop':'Play both'}</button><button class="soft" data-act="hm-me">${h.playing==='mine'?'Stop':'Just me'}</button><button class="soft" data-act="hm-rec">Again</button>`;
 return `<button class="soft" data-act="hm-rec">${hmDot}Record yourself</button>`}
// max: how many seconds a longer line may take
const hearMine=(l,max)=>l?.th&&hmCan()?`<div class="hm" data-th="${esc(l.th)}"${max?` data-max="${max}"`:''}><div class="hm-b">${hmButtons()}</div><p class="hm-note" role="status"></p></div>`:'';
// Keeps the keyboard on the button that was in use, or on the first one if that has gone
function hmPaint(row,h,note){const box=row.querySelector('.hm-b'),f=document.activeElement,had=box.contains(f)&&f.dataset.act;box.innerHTML=hmButtons(h);
 if(note!==undefined)row.querySelector('.hm-note').textContent=note;
 if(had!==false)(box.querySelector(`[data-act="${had}"]`)||box.querySelector('button')).focus({preventScroll:true});
 // the row can grow, and Yes and Not yet stay where they can be pressed
 document.querySelector('#body .lp .row2')?.scrollIntoView({block:'nearest'})}
function hmHalt(h){clearTimeout(h.cut);h.run++;if(h.el){h.el.onended=h.el.onerror=null;h.el.pause();h.el=null}}
function hmQuiet(note){const h=hm;if(!h?.playing)return;hmHalt(h);h.playing='';hmPaint(h.row,h,note)}
function hmDrop(){const h=hm;hm=null;if(!h)return;hmHalt(h);fnRelease(h);if(h.url)URL.revokeObjectURL(h.url);h.parts=[];if(h.row.isConnected)hmPaint(h.row,null,'')}
function hmFail(h,why){if(hm!==h)return fnRelease(h);hmDrop();hmPaint(h.row,null,why)}
async function hmRec(b){const row=b.closest('.hm');hmDrop();stopMic();hush();const first=!keep('hear').told,h=hm={row,at:'ask',parts:[],run:0,playing:''};hmPaint(row,h,first?HM_PRIVATE:'');steady('.hm button');
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true});if(hm!==h)return st.getTracks().forEach(t=>t.stop()); // moved on while the browser was asking
  h.st=st;const mr=h.mr=new MediaRecorder(st,{mimeType:fnAsk()});
  mr.ondataavailable=e=>{if(e.data?.size)h.parts.push(e.data)};
  mr.onstop=()=>{fnRelease(h);if(hm!==h)return;const blob=new Blob(h.parts,{type:mr.mimeType||fnAsk()});h.parts=[];if(!blob.size||performance.now()-h.t0<400)return hmFail(h,'That was too short to hear. Try again.');
   h.url=URL.createObjectURL(blob);h.at='done';hmPaint(row,h,first?HM_PRIVATE:'Recorded.');steady('.hm button')};
  mr.onerror=()=>hmFail(h,'The recording stopped by itself. Try again.');
  mr.start();h.t0=performance.now();h.at='on';if(first){setKeep('hear',{told:1});save()}
  h.id=setInterval(()=>{const left=hmMax(h)-(performance.now()-h.t0)/1000,c=row.querySelector('.hm-clock');if(c)c.textContent=Math.max(1,Math.ceil(left));if(left<=0)fnRelease(h)},200);
  hmPaint(row,h,first?HM_PRIVATE:'Recording.')}
 catch(e){hmFail(h,HM_WHY[e?.name]||'The microphone didn’t start. Try again.')}}
function hmStop(){const h=hm;if(!h)return;if(h.at==='ask')return hmDrop();fnRelease(h)}
// An iPhone only lets a sound start from a tap, so it is made and touched during the tap, before the Thai is spoken
function hmReady(h){const el=h.el=new Audio(h.url);el.play().catch(()=>{});el.pause();return el}
function hmMine(h,run){if(hm!==h||h.run!==run)return;const end=note=>{if(hm===h&&h.run===run)hmQuiet(note)},el=h.el;el.onended=()=>end();el.onerror=()=>end('That didn’t play. Try recording again.');
 h.cut=setTimeout(end,(hmMax(h)+2)*1000);el.play().catch(()=>end('That didn’t play. Tap it again.'))}
async function hmPlay(b,both){const h=hm,what=both?'both':'mine';if(!h||h.row!==b.closest('.hm')||h.at!=='done')return;const same=h.playing===what;hmQuiet();stopMic();hush();if(same)return;
 hmReady(h);const run=++h.run;h.playing=what;hmPaint(h.row,h,'');
 if(both){try{await Promise.race([say(h.row.dataset.th),new Promise(r=>setTimeout(r,(hmMax(h)+2)*1000))])}catch{}await new Promise(r=>setTimeout(r,HM_GAP))}
 hmMine(h,run)}
Object.assign(EXTRA,{'hm-rec':hmRec,'hm-stop':hmStop,'hm-both':b=>hmPlay(b,1),'hm-me':b=>hmPlay(b,0)});
// The microphone goes off and the recording goes with it when the sheet closes or shows something else. A hidden page stops recording and playing.
$('#sheet').addEventListener('close',hmDrop);new MutationObserver(()=>{if(hm&&!hm.row.isConnected)hmDrop()}).observe($('#body'),{childList:true,subtree:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&hm)hm.at==='done'?hmQuiet():hmDrop()});addEventListener('pagehide',hmDrop);
// Any other speaker button takes over from the playback
document.addEventListener('click',e=>{if(e.target.closest('.spk'))hmQuiet()},true);
