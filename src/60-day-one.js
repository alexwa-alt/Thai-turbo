/* ---------- day one: how to read the spellings and hear the tones, what to say when you're stuck, and the numbers one to ten ---------- */
// All three stay open to everyone. The spellings are linked from every new word, and the other two are on the Learn page.
// Saved: keep('dayone') {stuck: 1 once the two phrases have been met, nums: 1 once a round of the numbers is finished}.
const dayOne=()=>keep('dayone'), stuckDone=()=>!!dayOne().stuck, numsDone=()=>!!dayOne().nums;
const EARS=[['m',L('มา','maa','come'),'No mark. The voice stays level.'],['l',L('ไก่','gài','chicken'),'It starts low and sinks a little.'],['f',L('ข้าว','kâaw','rice'),'It starts high and drops.'],['h',L('น้ำ','náam','water'),'It drifts up and ends high.'],['r',L('หมา','mǎa','dog'),'It dips, then climbs.']];
const EARS_AS=[['dt','between a d and a t',L('ตา','dtaa','eye')],['bp','between a b and a p',L('ไป','bpai','go')],['ng','as in “sing”, even at the start of a word',L('เงิน','ngoen','money')],['aa','two letters the same, so hold it longer',L('ยา','yaa','medicine')]];
// Pairs that differ only in the tone, or nearly
const EARS_TRY=[[L('ไกล','glai','far'),L('ใกล้','glâi','near')],[L('มา','maa','come'),L('หมา','mǎa','dog')],[L('ข้าว','kâaw','rice'),L('ขาว','kǎaw','white')]];
let ear=null; // {from: where to go back to, i: which pair, n: which of the two is played}
async function ears(b){const first=!!b?.dataset.first,from=screen==='meet'&&meet?'meet':screen==='loop'&&lp?'loop':first?'first':'';if(!self.MORE){sheet('wait','How to read the spellings','<p class="lead">Fetching it…</p>');try{await more()}catch{}if(screen!=='wait')return;if(!self.MORE)return sheet('wait','How to read the spellings','<p class="err" role="alert">That didn’t load. Check your connection and try again.</p>')}
 ear={from,i:0,n:Math.random()<.5?0:1};const row=(l,extra)=>`<li>${spk(l.th)}<span><b class="rom sm">${esc(l.rom)}</b> <small>${esc(l.en)}</small></span>${extra}</li>`;
 sheet('ears','How to read the spellings',`<p class="lead">In Thai the tune of a word is part of the word. The mark over a vowel tells you the tune. Tap each one and copy it.</p>
 <ul class="ears">${EARS.map(([t,l,s])=>row(l,`<i>${tnCurve(t)}</i><em>${s}</em>`)).join('')}</ul>
 <h3>Four sounds that English spells differently</h3><ul class="ears two">${EARS_AS.map(([k,s,l])=>`<li>${spk(l.th)}<span><b class="rom sm">${esc(l.rom)}</b> <small>${esc(l.en)}</small></span><em><b>${k}</b>: ${s}</em></li>`).join('')}</ul>
 ${silent()?'':'<h3>Can you hear the difference?</h3><div id="eartry"></div>'}
 <p class="hint">Nobody gets these right on the first day. People will usually understand you from the rest of the sentence.</p><button class="go" data-act="ears-done">${from==='meet'||from==='loop'?'Back to the new word':from==='first'?'Carry on':'Done'}</button>`);earTry()}
function earTry(){const el=$('#eartry');if(!el)return;const p=EARS_TRY[ear.i];el.innerHTML=p?`<p class="ears-q">${spk(p[ear.n].th,1)}<span>Tap to hear one of these. Which is it?</span></p><div class="opts">${p.map((l,i)=>`<button data-act="ears-pick" data-ok="${i===ear.n?1:0}"><b class="ez-w">${esc(l.rom)}</b><small>${esc(l.en)}</small></button>`).join('')}</div><div id="after" role="status"></div>`:'<p class="note">That’s all three. Hearing the difference comes first, and saying it follows.</p>'}
function earPick(b){const p=EARS_TRY[ear.i],ok=b.dataset.ok==='1';if(!ok){b.disabled=true;b.classList.add('no');$('#after').innerHTML='<p class="note">Not that one. Play it again and listen for where the voice goes.</p>';return say(p[ear.n].th)}
 for(const x of document.querySelectorAll('#eartry .opts button'))x.disabled=true;b.classList.add('yes');$('#after').innerHTML=`<p class="note">Yes, that was <b>${esc(p[ear.n].rom)}</b>, ${esc(p[ear.n].en)}.</p><button class="soft wide" data-act="ears-next">${ear.i<EARS_TRY.length-1?'Another pair':'Finish'}</button>`;$('#after button').focus({preventScroll:true})}
const earsDone=()=>{const f=ear?.from;ear=null;f==='meet'&&meet?meetCard():f==='loop'&&lp?loopPaint():f==='first'&&!stuckDone()?stuckPage():closeSheet()};

/* what to say when you're stuck */
const STUCK=[[L('ไม่เข้าใจครับ','mâi kâo-jai khráb','I don’t understand.'),'c_kaojai'],[L('อีกทีได้ไหมครับ','ìig tee dâai mái khráb?','Could you say that again?'),'c_iig']];
function stuckPage(){sheet('stuck','When you’re stuck',`<p class="lead">You’ll need these two before anything else. Tap each one, and say it with the voice.</p>${STUCK.map(([l])=>{const s=asHer(l);return `<div class="ex">${spk(s.th,1)}<div>${tapLine(s)}${esc(l.en)}${hearMine(s)}</div></div>`}).join('')}<p class="note">With either of these, a conversation carries on in Thai. It doesn’t have to stop and switch to English.</p><button class="go" data-act="day-stuck-done">I can say them</button>`);say(asHer(STUCK[0][0]).th)}
function stuckEnd(){const had=stuckDone();if(!had){for(const [,id] of STUCK)introduce(word(id));reward(5)}setKeep('dayone',{...dayOne(),stuck:1});save();render();closeSheet();if(!had)toast('You earned 5 coins. Both phrases will come back in your reviews.')}

/* one to ten: look and listen, then ten quick questions */
const TEN=[...NUM.map(([th,rom],i)=>({th,rom,en:String(i+1),n:i+1})),{th:'สิบ',rom:'sìb',en:'10',n:10}];
const nums=()=>sheet('nums','Numbers one to ten',`<p class="lead">Prices, floors, times and phone numbers are all made of these. Tap them in order, then try them mixed up.</p><div class="nums">${TEN.map(x=>`<button data-act="nums-say" data-n="${x.n}"><b>${x.n}</b><span>${esc(x.rom)}</span></button>`).join('')}</div><button class="go" data-act="nums-go">Try them</button>`);
// The first half by ear, the second the other way round
function numsGo(){const l=shuffle(TEN),items=[...l.slice(0,5).map(x=>({x,ear:1})),...shuffle(TEN).slice(0,5).map(x=>({x}))],near=(x,n=3)=>shuffle(TEN.filter(y=>y!==x)).slice(0,n);
 drill({id:'nums',title:'Numbers one to ten',items,again:numsGo,card:({x,ear})=>({ask:ear?'Which number is it?':'How do you say this?',body:`<div class="card">${ear?spk(x.th,1)+(silent()?`<div class="rom">${esc(x.rom)}</div>`:''):`<div class="nums-big">${x.n}</div>`}</div>`,opts:[[ear?x.n:esc(x.rom),1],...near(x).map(y=>[ear?y.n:esc(y.rom),0])]}),
  say:({x,ear})=>ear?x.th:'',miss:()=>'<p class="note">Not that one.</p>',after:({x})=>{say(x.th);return `<p class="note"><b>${x.n}</b> is <b>${esc(x.rom)}</b>.</p>`},done:()=>{setKeep('dayone',{...dayOne(),nums:1});render();return ''}})}
Object.assign(EXTRA,{ears,'ears-pick':earPick,'ears-next':()=>{ear.i++;ear.n=Math.random()<.5?0:1;earTry();const q=$('#eartry .spk');if(q){q.focus({preventScroll:true});say(EARS_TRY[ear.i][ear.n].th)}},'ears-done':earsDone,'day-stuck':stuckPage,'day-stuck-done':stuckEnd,nums,'nums-go':numsGo,'nums-say':b=>say(TEN[b.dataset.n-1].th)});
