/* ---------- voice out ---------- */
let noVoiceTold=false, tts=null, dict=null, sample=null, voices=[], audioFailed=false;
// Phones can list a basic Thai voice ahead of a better download, so the better one goes first.
const betterVoice=v=>/enhanced|premium/i.test(v.name+' '+v.voiceURI)?1:0;
const loadVoices=()=>{try{voices=speechSynthesis.getVoices().filter(v=>/^th/i.test(v.lang)).sort((a,b)=>betterVoice(b)-betterVoice(a))}catch{voices=[]}};
loadVoices();try{speechSynthesis.addEventListener('voiceschanged',()=>{loadVoices();if($('#sheet').open&&screen==='sound')soundCheck()})}catch{}
function deviceSay(t,rate){return new Promise((ok,no)=>{if(!voices.length)return no({code:'no_voice'});speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=voices[0];u.lang='th-TH';u.rate=rate;u.onend=()=>ok();u.onerror=e=>/cancel|interrupt/.test(e.error)?ok():no({code:e.error});speechSynthesis.speak(u)})}
const claudeSay=(t,rate)=>tts?tts.speak(t,{language:'th',rate:Math.max(.7,rate)}):Promise.reject({code:'no_voice'});
const canSpeak=()=>S.set.voice==='claude'?!!tts:S.set.voice==='device'?voices.length>0:voices.length>0||!!tts;
// Only the newest line asked for is ever said. A voice can be slow to start, and one asked for a new line may say the old one first,
// so whatever is under way is stopped, and given a moment to let go, before the next begins
let sayN=0,sayBusy=null,sayQuiet=null;
async function say(t,x=1){const n=++sayN;stopMic();vcStop();leFile?.pause();const r=voiceRate()*x, dev=S.set.voice==='device'||(S.set.voice==='auto'&&voices.length>0);
 if(sayBusy){sayBusy.old=1;sayBusy=null;try{speechSynthesis.cancel()}catch{}
  const q=sayQuiet=Promise.race([Promise.resolve().then(()=>tts?.stop()).catch(()=>{}),new Promise(r=>setTimeout(r,400))]).then(()=>new Promise(r=>setTimeout(r,60))).then(()=>{if(sayQuiet===q)sayQuiet=null})}
 if(sayQuiet)await sayQuiet;
 if(n!==sayN)return;const me=sayBusy={};
 try{await (dev?deviceSay(t,r):claudeSay(t,r));if(!me.old)audioFailed=false}catch(e){if(e?.code!=='stopped'&&!me.old){audioFailed=true;if(e?.code==='no_gesture')toast('Tap the speaker to hear it.');else if(!noVoiceTold){noVoiceTold=true;if(dev?tts:voices.length)toast('That voice isn’t working. Choose another in the Menu, under Sound and voices.');else voiceHelp()}}}
 if(sayBusy===me)sayBusy=null}
const hush=()=>{sayN++;vcStop();try{speechSynthesis.cancel()}catch{}try{tts?.stop().catch(()=>{})}catch{}};

/* ---------- voice in ---------- */
let mic={on:false};
const MIC_OFF=wd('Microphone access is off for this page. You can type instead.','Microphone access is off. You can turn it on in your phone’s settings, or type instead.');
const canListen=()=>!!dict||!!SR;
function stopMic(){if(!mic.on)return;try{mic.stop()}catch{}}
function listen(into,btn,engine){ // must run straight from a click
 if(mic.on){stopMic();return}
 if((engine||(dict?'claude':'device'))==='claude'&&!aiOk())return void askAI().then(()=>toast('Press the microphone again to speak.'),()=>{}); // what you say goes to the AI's makers too
 hush();if(into.readOnly&&into.value){into.value='';into.dispatchEvent(new Event('input',{bubbles:true}))} // a box you can't type in starts afresh each time
 const base=into.value?into.value.trim()+' ':'';let done='';const use=engine||(dict?'claude':'device');
 const end=msg=>{if(!mic.on)return;mic.on=false;mic.off?.forEach(f=>f());btn.classList.remove('rec');btn.setAttribute('aria-pressed','false');if(msg)toast(msg)};
 const show=t=>{into.value=(base+t).trim();into.dispatchEvent(new Event('input',{bubbles:true}))};
 mic={on:true};btn.classList.add('rec');btn.setAttribute('aria-pressed','true');
 const why=c=>({not_granted:MIC_OFF,'not-allowed':MIC_OFF,unavailable:'Thai speech input isn’t available here. You can type instead.','language-not-supported':'Thai speech input isn’t available here. You can type instead.','no-speech':'I didn’t hear anything. Try again.'}[c]||(/^(stopped|viewer_stopped|dismissed|aborted|hidden)$/.test(c)?'':'Listening stopped. Try again, or type instead.'));
 if(use==='claude'){mic.stop=()=>dict.stop().catch(()=>{});
  mic.off=[dict.onPartial(e=>show(done+e.text)),dict.onFinal(e=>{done+=e.text;show(done)}),dict.onState(e=>{if(e.state==='idle')end(why(e.reason||'stopped'))})];
  dict.start({language:'th'}).catch(e=>{const other=e.code==='unavailable'&&SR&&!engine;if(other)dict=null;end(other?'That didn’t start. Press the microphone again to use your browser’s own listening.':why(e.code))})}
 else{const r=new SR();r.lang='th-TH';r.interimResults=true;r.continuous=true;mic.stop=()=>r.stop();
  r.onresult=e=>show([...e.results].map(x=>x[0].transcript).join(''));r.onerror=e=>end(why(e.error));r.onend=()=>end();try{r.start()}catch{end('Listening couldn’t start. Try again.')}}}

