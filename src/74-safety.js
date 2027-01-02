/* ---------- the age check, agreeing to the AI, reporting what it said, deleting everything, and the pages behind them in the Menu ---------- */
// Saved: keep('ok.age') {a:1} once you've said you are 18 or over. keep('ok.ai') {a: the number of the terms agreed to, or 0 after Not now or turning it off}.
// A backup code never carries either of them (src/10-setup.js). On this device only: AGEKEY, when somebody said they were under 18.
const AI_TERMS=2; // add one when something new is sent, or it goes to somebody new, so that everybody is asked again
const AGEKEY='naa-dee-age';
const ageOk=()=>keep('ok.age').a===1, aiOk=()=>keep('ok.ai').a===AI_TERMS, aiNo=()=>keep('ok.ai').a===0, aiAsked=()=>aiOk()||aiNo();
const aiWord=()=>APP_VERSION&&!sample?'Not connected':aiOk()?'On':aiNo()?'Off':'You’ll be asked before anything is sent';

/* a sheet above everything else, which stays until it is answered */
document.body.insertAdjacentHTML('beforeend','<dialog id="gate" aria-labelledby="gt"><div class="top"><h2 id="gt"></h2></div><div id="gbody" tabindex="-1"></div></dialog>');
const GATE=$('#gate');let gateIs='', gateShut=null; // which one is open, and what closing it with Escape means. Without that it can't be closed
function gate(name,title,html,shut){gateIs=name;gateShut=shut||null;$('#gt').textContent=title;$('#gbody').innerHTML=html;if(!GATE.open)GATE.showModal();$('#gbody').scrollTop=0;$('#gbody').focus({preventScroll:true})}
function gateEnd(){gateIs='';gateShut=null;if(GATE.open)GATE.close();$('#gbody').innerHTML=''}
GATE.addEventListener('cancel',e=>{e.preventDefault();gateShut?.()});
GATE.addEventListener('close',()=>{if(gateIs&&!GATE.open)gateShut?gateShut():GATE.showModal()}); // some browsers let a second Escape through. This arrives late, so another question may have opened since
// The policy, over whatever was being asked, and back again
const gatePolicy='<button class="link" data-act="gate-policy">Read the privacy policy</button>';let gateBack=null;
function gateRead(){const was=[gateIs,$('#gt').textContent,gateShut];const l=[...$('#gbody').childNodes];gateBack=()=>{gateBack=null;gate(was[0],was[1],'',was[2]);$('#gbody').replaceChildren(...l);$('#gbody [data-act=gate-policy]')?.focus()};
 gate(was[0],'Privacy policy',`<button class="soft wide" data-act="gate-back">Back</button><div class="policy">${policyHtml(APP_VERSION,OWNER)}</div><button class="go" data-act="gate-back">Back</button>`,()=>gateBack())}

/* 18 or over */
const ageWait=[];const afterAge=f=>ageOk()?f():ageWait.push(f); // what has to wait until the question is answered
const ageYoung=()=>{try{const t=+localStorage.getItem(AGEKEY);return !!t&&Math.abs(now()-t)<DAY}catch{return false}};
// Called at each redraw, because progress can arrive from online, or belong to somebody else who has just signed in
function ageGate(){if(wiped||hosted()&&!settled&&!ageOk()&&!ageYoung())return; // on a new device the answer may still be on its way from online. It's waited for a few seconds at most (settle1), and choices are held meanwhile
 if(ageOk()){if(gateIs==='age'){gateEnd();setTimeout(()=>{for(const f of ageWait.splice(0))f()})}return}if(gateIs==='age')return;if(ageYoung())return ageNo();
 gate('age','Are you 18 or over?',`<p class="lead">Yak Rian is for adults. You talk with characters played by AI, and what they say can’t all be checked beforehand.</p>${nothingYet()?'':'<p>This is asked once. Your progress is safe.</p>'}<button class="go" data-act="age-yes">I’m 18 or over</button><button class="soft wide" data-act="age-young">I’m under 18</button><p class="center">${gatePolicy}</p>`)}
const ageSure=()=>gate('age','Are you sure?','<p class="lead">If you’re under 18, you can’t use Yak Rian yet.</p><button class="go" data-act="age-back">Go back</button><button class="soft wide" data-act="age-no">Yes, I’m under 18</button>');
function ageNo(){gate('age','Come back when you’re 18',`<p class="lead">Yak Rian is only for people aged 18 or over, so it stops here.</p><p>${nothingYet()?'Nothing about you has been sent anywhere.':'The progress saved here hasn’t been changed.'} You can close ${wd('this page','the app')} now.</p>`)}

/* using the AI */
let aiJob=null;
// Resolves once the player has agreed. Throws {code:'no_consent'} if they'd rather not. src/01a-services.js waits for this before every request.
function askAI(){if(aiOk())return Promise.resolve();return aiJob??=new Promise((yes,no)=>{const end=a=>{setKeep('ok.ai',{a});gateEnd();a?yes():no({code:'no_consent'})};aiEnd=end;
 gate('ai','May the game use AI?',`<p class="lead">This part of the game is played by AI. To answer you, it has to be sent what you write.</p>
 <h3>What is sent</h3><ul><li>What you write${wd(' or say','')} here, and the conversation so far</li><li>Your levels, and whether you speak as a man or a woman does</li><li>Some of the words you know, and corrections you’ve had</li><li>Your partner’s name, in the family story, if you gave one</li></ul>
 <h3>Where it goes</h3><p>${wd('To Anthropic, the company that makes the AI, which is called Claude. It goes through your own Claude account.','To the app’s own server, and from there to Anthropic, the company in the United States that makes the AI.')}</p>
 <p>The AI can be wrong, and so can its Thai. Leave out private things, such as card numbers and ID numbers.</p>
 <p class="hint">If you choose Not now, nothing is sent, and everything that doesn’t need AI still works. You can change your mind in the Menu, under Use of AI.</p><p class="center">${gatePolicy}</p><div class="pair"><button data-act="ai-no">Not now</button><button data-act="ai-yes">Agree</button></div>`,()=>end(0))}).finally(()=>{aiJob=aiEnd=null;if($('#sheet').open&&screen==='chat'&&chat&&!chat.busy)paintChat()})}
let aiEnd=null;
const aiAsk=why=>`<p class="note">${why}</p><button class="go" data-act="ai-on">Read about it, and choose</button>`;
function aiPage(){const on1=aiOk();sheet('ai','Use of AI',`<p class="lead">${APP_VERSION&&!sample?'The AI isn’t connected in this copy of the app, so nothing is sent.':on1?'You’ve agreed that the game may use AI.':aiNo()?'The AI is off. Nothing is sent to it.':'You haven’t been asked yet. Nothing has been sent.'}</p>
 <p>The AI plays the people in conversations, gives you feedback, sets the scene for your own situations, suggests better phrases in Tell it again, comments on your reading of a story, writes the report for your teacher and explains some words. It’s made by Anthropic.</p><p>Everything else works without it. At the first two speaking levels, conversations are written beforehand and don’t use AI.</p>
 ${on1?'<button class="go" data-act="ai-off">Turn it off</button><p class="hint">Nothing more is sent after that. What was sent before isn’t called back. The privacy policy says how long it’s kept.</p>':APP_VERSION&&!sample?'':'<button class="go" data-act="ai-on">Read about it, and choose</button>'}
 <button class="soft wide" data-act="privacy">Privacy policy</button><button class="soft wide" data-act="menu">Back to the Menu</button>`)}
const aiOn=()=>askAI().catch(()=>{}).then(()=>{if(screen==='ai'&&$('#sheet').open)aiPage()});
function aiOff(){setKeep('ok.ai',{a:0});aiPage();toast('The AI is off.')}

/* reporting something the AI said */
const flagLine=l=>[l?.th,l?.rom,l?.en].filter(Boolean).join('\n');
const flagScene=t=>[t.title,t.you,t.goal,t.check,flagLine(t.open),...[...t.hear||[],...t.say||[],...Object.values(t.own||{})].map(flagLine),...(t.turns||[]).flatMap(x=>[flagLine(x.line),flagLine(x.again)]),t.end].filter(Boolean).join('\n');
const flagBtn=(what,text,label='Report this reply')=>`<button class="link flagit" data-act="ai-flag" data-what="${esc(what)}" data-text="${esc(String(text).slice(0,4000))}">${label}</button>`;
const FLAGS=['The Thai is wrong or unnatural','It’s rude, upsetting or unsafe','Something else'];let fl=null;
// The same page serves Something’s wrong in the Menu (fl.bug), for a fault or a line the AI didn’t write.
const BUGS=['It broke or got stuck','The Thai or English looks wrong','Something else'], flagWhys=()=>fl.bug?BUGS:FLAGS, flagHead=()=>fl.bug?'Something’s wrong':'Report this reply';
// A reply is reported over the top of the chat. A fault report is a page of the Menu, like the others.
const flagShow=(title,html)=>fl.bug?sheet('wrong',title,html):gate('flag',title,html,flagShut), flagBody=()=>fl.bug?'#body':'#gbody';
const flagText=()=>[fl.bug?'YAK RIAN: SOMETHING’S WRONG':'YAK RIAN: REPORT ABOUT AN AI REPLY',fl.what,'',fl.text,'',`Reason: ${flagWhys()[fl.why]??'not given'}`,...fl.note?[`Note: ${fl.note}`]:[],`Date: ${today()}`].join('\n');
function flagOpen(b){fl={what:b.dataset.what,text:b.dataset.text,why:null,note:''};flagPaint()}
// What you last tapped, so a fault can be followed. Held while the page is open and never saved. Only the names of buttons: nothing you typed.
const TAPS=[];document.addEventListener('click',e=>{const d=e.target.closest?.('[data-act]')?.dataset;if(!d||/^(menu|wrong|close|flag)/.test(d.act))return;TAPS.push(d.act+(d.id?' '+d.id:''));if(TAPS.length>8)TAPS.shift()},true);
const faults=()=>(self.ERRS||[]).map(e=>`${e.d} ${e.m}${e.at?` (${e.at})`:''}${e.v?`, version ${e.v}`:''}`);
function wrongOpen(){fl={bug:1,what:`Version ${BUILT}`,text:[`Place: ${place}`,`Last taps: ${TAPS.join(', ')||'none'}`,`Screen: ${innerWidth} by ${innerHeight}`,`Device: ${/\(([^)]*)\)/.exec(navigator.userAgent)?.[1]||'unknown'}`,...faults().length?['Recent errors:',...faults()]:['Recent errors: none']].join('\n'),why:null,note:''};flagPaint()}
function flagPaint(msg=''){const can=canReport();
 flagShow(flagHead(),`<p class="kick">${esc(fl.what)}</p>${fl.bug?'<p>These details go with your report.</p>':''}<blockquote class="flagq">${esc(fl.text).replace(/\n/g,'<br>')}</blockquote><h3>What’s wrong${fl.bug?'':' with it'}?</h3><div class="opts one">${flagWhys().map((t,i)=>`<button data-act="flag-why" data-i="${i}" aria-pressed="${fl.why===i}" class="${fl.why===i?'yes':''}">${t}</button>`).join('')}</div>
 <label class="ownask">${fl.bug?'What were you doing, and what happened?':'Anything to add?'} You can leave this empty.<textarea id="flagnote" rows="2" maxlength="500" autocomplete="off">${esc(fl.note)}</textarea></label>
 ${can?`<p class="hint">What you see here is all that’s sent. It goes to ${esc(OWNER.name)}, who runs the app.</p>`:`<p class="note">${wd('Reports can’t be sent from this page. Copy it instead, and send it to the person who shared the game with you.',`Reports can’t be sent from the app yet. Copy it instead, and send it to ${esc(OWNER.contact)}.`)}</p>`}
 <p class="err" id="flagmsg" role="alert">${msg}</p>${can?'<button class="go" data-act="flag-send">Send the report</button>':''}<button class="${can?'soft wide':'go'}" data-act="flag-copy">Copy the report</button><textarea id="flagcopy" readonly rows="6" aria-label="The report" hidden></textarea><button class="soft wide" data-act="flag-shut">Close</button>`)}
const flagShut=()=>{const bug=fl?.bug;fl=null;bug?closeSheet():gateEnd()};
async function flagSend(b){const me=fl;if(fl.why===null)return void($('#flagmsg').textContent='Choose what’s wrong with it first.');b.disabled=true;b.textContent='Sending…';const ok=await sendReport({what:fl.what,text:fl.text,reason:flagWhys()[fl.why],note:fl.note,at:new Date().toISOString()});if(fl!==me)return void toast(ok?'Your report was sent.':'Your report wasn’t sent.');
 if(!ok)return flagPaint('That wasn’t sent. Try again, or copy it instead.');flagShow('Thank you','<p class="lead" role="status">Your report was sent.</p><button class="go" data-act="flag-shut">Close</button>')}
async function flagCopy(b){const t=flagText();try{await navigator.clipboard.writeText(t);b.textContent='Copied. It hasn’t been sent'}catch{const c=$('#flagcopy');c.value=t;c.hidden=false;c.focus();c.select();$('#flagmsg').textContent='Copying was blocked here. The report is selected below, so copy it yourself.'}}
document.addEventListener('input',e=>{if(e.target.id==='flagnote'&&fl)fl.note=e.target.value.trim()});

/* deleting everything */
// The other "Start again" buttons begin one chat, quest or painting again. This is the only thing that removes progress.
function wipePage(msg=''){sheet('wipe','Delete my data',`<p class="lead">This removes everything the game keeps about you ${wd('in this browser','on this phone')}:</p><ul><li>your progress, coins, home and paintings</li><li>your own situations, conversations, corrections and notes</li><li>${wd('recordings you’ve added','any recordings')}</li><li>your settings and your answers about age and AI</li></ul>
 ${hosted()?'<p>If a copy is saved with your account, that goes too, with your place in a shared week and your voice note. If you’ve played on another device, delete it there as well, or its copy will be saved again.</p>':''}
 <p>What was already sent to the AI isn’t deleted from here. The privacy policy says how long it’s kept${wd('',' and how to ask')}.</p><p><b>It can’t be undone.</b></p><button class="soft wide" data-act="backup">Make a copy first</button>
 <label class="ownpriv"><input type="checkbox" id="wipeok"><span><b>I understand that my progress will be gone</b></span></label><p class="err" id="wipemsg" role="alert">${msg}</p><button class="go" data-act="wipe-now" disabled>Delete everything</button><button class="soft wide" data-act="menu">Keep my progress</button>`)}
document.addEventListener('change',e=>{if(e.target.id==='wipeok')$('[data-act=wipe-now]').disabled=!e.target.checked});
// The copy online goes first. If it can't be reached, nothing at all is deleted, or it would all come back at the next visit.
async function wipeOnline(saved){if(!hosted()||!uid)return true;let db;try{db=await service('db')}catch{return !saved}if(!db)return true;
 for(const d of [...frIn()||keep('friends.goal').in?['goal/'+uid]:[],'notes/'+uid,`data/users/${uid}/state`])try{await db.doc(d).delete()}catch(e){if(saved&&d.startsWith('data/')||!frNever(e))return false} // frNever: this account can't save there, so there is nothing of theirs to delete
 return true}
async function wipeNow(b){if(!$('#wipeok')?.checked)return;b.disabled=true;b.textContent='Deleting…';clearTimeout(timer);const held=ref;ref=null;
 if(!await wipeOnline(!!held)){ref=held;return wipePage('Your copy online couldn’t be deleted, so nothing has been deleted yet. Check your connection and try again.')}
 try{await vaClear()}catch{if(self.indexedDB)try{await new Promise((r,n)=>{const q=indexedDB.deleteDatabase('bai-nai-voices');q.onsuccess=r;q.onerror=q.onblocked=n})}catch{ref=held;return wipePage('The recordings couldn’t be deleted, so your progress hasn’t been either. Close the game, open it and try again.')}}
 stopMic();hush();wiped=true;let left=false;
 try{const who=local.who(),others=uid&&who&&who!==uid; // somebody else who has signed in here keeps theirs
  for(const k of Object.keys(localStorage)){if(!k.startsWith('naa-dee-'))continue;const of=/^naa-dee-v1(?:-chats|-notes)?\.(.+)$/.exec(k)?.[1];if(of?of!==uid:others&&(k===KEY||k===KEY+'-who'))continue;localStorage.removeItem(k)}}catch{left=true}
 S=blank();chat=null;ownSecret=null;ptKept={};
 gate('wiped',left?'Part of it is still here':'Your data is deleted',`<p class="lead">${left?`${wd('This browser','This phone')} didn’t let the game delete everything. You can clear it in ${wd('the browser’s settings','your phone’s settings, or by deleting the app')}.`:'Nothing about you is kept here any more.'}</p><button class="go" data-act="wipe-done">Start from the beginning</button>`,()=>location.reload())}
// Another tab still holding the old progress would write it back
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue===null&&!wiped){wiped=true;location.reload()}});

/* the pages in the Menu */
const privacyPage=()=>sheet('privacy','Privacy policy',`<div class="policy">${policyHtml(APP_VERSION,OWNER)}</div><button class="soft wide" data-act="menu">Back to the Menu</button>`);
async function creditsPage(){try{await more()}catch{}const L=self.MORE?.licences;sheet('credits','Credits',`<p class="lead">Yak Rian uses fonts and code that other people have shared.</p>
 <h3>Fonts</h3><ul>${FONTS.map(([n,who])=>`<li><b>${n}</b>, by ${who}</li>`).join('')}</ul><p>All five are under the SIL Open Font License 1.1. They were cut down to the letters the game uses.</p>${L?`<details><summary>Read the font licence</summary><pre class="licence">${esc(L.fonts)}</pre></details>`:''}
 <h3>Code</h3>${APP_VERSION?'':'<p><b>lamejs</b>, under the LGPL, turns a reading into an MP3. It’s fetched from jsDelivr only when you make one.</p>'}<p><b>ts-fsrs</b>, by Open Spaced Repetition, decides when each word comes back for review. It’s under the MIT License.</p>${L?`<details><summary>Read the code licence</summary><pre class="licence">${esc(L.code)}</pre></details>`:''}
 ${L?'':'<p class="err" role="alert">The licences didn’t load. Check your connection and open this page again.</p>'}<h3>Everything else</h3><p>The pictures were drawn for the game. The Thai was written with the help of AI, and some of it hasn’t been checked by a Thai speaker yet.</p><button class="soft wide" data-act="menu">Back to the Menu</button>`)}
const FONTS=[['Mali','Cadson Demak'],['Charm','Cadson Demak'],['Kanit','Cadson Demak'],['Noto Sans Thai Looped','the Noto Project'],['Noto Serif Thai','the Noto Project']];
Object.assign(EXTRA,{'gate-policy':gateRead,'gate-back':()=>gateBack?.(),'age-yes':()=>{try{localStorage.removeItem(AGEKEY)}catch{}setKeep('ok.age',{a:1});ageGate()},'age-young':ageSure,'age-back':()=>{gateIs='';ageGate()},'age-no':()=>{try{localStorage.setItem(AGEKEY,now())}catch{}ageNo()},
 'ai-yes':()=>aiEnd?.(AI_TERMS),'ai-no':()=>aiEnd?.(0),'ai-on':aiOn,'ai-off':aiOff,ai:aiPage,privacy:privacyPage,credits:creditsPage,wipe:()=>wipePage(),'wipe-now':wipeNow,'wipe-done':()=>location.reload(),
 'ai-flag':flagOpen,wrong:wrongOpen,'flag-why':b=>{fl.why=+b.dataset.i;const b1=flagBody(),y=$(b1).scrollTop;flagPaint();$(b1).scrollTop=y;$(`${b1} [data-i="${fl.why}"]`).focus({preventScroll:true})},'flag-send':flagSend,'flag-copy':flagCopy,'flag-shut':flagShut});
