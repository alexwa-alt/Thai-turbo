/* ---------- hearing tones: first check that the voice can be trusted, then listen. Content: data/tones.js. The mirror is in 23b-pitch.js ---------- */
const tnWords=()=>MORE.tones.sets.flat(), tnWord=th=>tnWords().find(w=>w.th===th), tnName=t=>MORE.tones.shapes[t][0], tnDoes=t=>MORE.tones.shapes[t][1];
// The line for a tone, as an SVG path in a box w by h with a margin p
const tnPath=(t,w,h,p=8)=>{const q=MORE.tones.shapes[t][2].map(([x,y])=>[p+x*(w-2*p),h-p-y*(h-2*p)]);return `M${q[0]}`+(q.length===2?`L${q[1]}`:`Q${2*q[1][0]-(q[0][0]+q[2][0])/2},${2*q[1][1]-(q[0][1]+q[2][1])/2} ${q[2]}`)};
const tnCurve=t=>`<svg class="tn-curve" viewBox="0 0 160 84" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="160" y1="42" y2="42"/><path d="${tnPath(t,160,84)}"/></svg>`;
const tnCard=w=>`<div>${tnCurve(w.t)}<b class="pickword">${esc(w.rom)}</b><span>${esc(w.en)}</span><small>${tnName(w.t)}: ${tnDoes(w.t)}</small>${spk(w.th)}${unsure(w)}</div>`;

/* the voice: each one is checked and remembered separately */
const tnVoices=()=>[...(voices.length?[{v:'device',key:'device '+(voices[0].voiceURI||voices[0].name),name:'your device’s voice'}]:[]),...(tts?[{v:'claude',key:'claude',name:wd('Claude’s voice','the app’s own voice')}]:[])];
const tnVoice=()=>{const l=tnVoices(),v=S.set.voice;return v==='auto'?l[0]:l.find(x=>x.v===v)}; // the same choice say() makes
const tnMark=v=>v&&(keep('tones.check').by||{})[v.key], tnPass=v=>(tnMark(v)?.right||0)>=9;
let tnc=null; // the check under way: {v, l:[{w,heard,ok}], spare}
function tnCheck(){const v=tnVoice();if(!v)return tnHome();const C=MORE.tones.check,met=th=>{const w=RW.find(w=>w.th===th);return w&&known(w.id)?1:0},l=[],spare={};
 for(const t in C){const o=shuffle(C[t].split(' ')).sort((a,b)=>met(b)-met(a));l.push(...o.slice(0,2));spare[t]=o.slice(2)}
 tnc={v,spare,l:shuffle(l).map(th=>({w:tnWord(th)}))};
 sheet('tones-check','Check the voice',`<p class="lead">A computer voice can get tones wrong, and then it would teach you the wrong thing. Play these ten words you already know. Does each one sound the way Thai people say it?</p><div class="tn-check">${tnc.l.map((_,i)=>`<div id="tnc${i}">${tnRow(i)}</div>`).join('')}</div><div id="tnr" role="status"></div>`);tnCount()}
const tnRow=i=>{const {w,ok,heard}=tnc.l[i];return `${spk(w.th).replace('data-act="speak"',`data-act="tones-hear" data-i="${i}"`).replace('Play the Thai audio',`Play ${esc(w.rom)}`)}<span><b>${esc(w.rom)}</b> ${esc(w.en)}${tnc.spare[w.t].length&&ok===undefined?`<button class="link" data-act="tones-swap" data-i="${i}" aria-label="I don’t know ${esc(w.rom)}">I don’t know this one</button>`:''}</span><span class="tn-yn" role="group" aria-label="${esc(w.rom)}">${[[1,'Sounds right'],[0,'Sounds wrong']].map(([k,t])=>`<button data-act="tones-mark" data-i="${i}" data-k="${k}" aria-pressed="${ok===k}" ${heard?'':'disabled'}>${t}</button>`).join('')}</span>`};
const tnRedo=(i,sel)=>{$('#tnc'+i).innerHTML=tnRow(i);$(`#tnc${i} ${sel}`)?.focus({preventScroll:true})};
function tnCount(){const n=tnc.l.filter(x=>x.ok!==undefined).length;$('#tnr').innerHTML=n<10?`<p class="hint">${n?`${n} of 10 marked.`:'Play a word, then mark it. If you aren’t sure, play it to a Thai friend.'}</p>`:'<button class="go" data-act="tones-result">See the result</button>';if(n===10)$('#tnr .go').scrollIntoView({block:'nearest'})}
function tnResult(){const right=tnc.l.filter(x=>x.ok).length;setKeep('tones.check',{by:{...keep('tones.check').by,[tnc.v.key]:{right,wrong:tnc.l.filter(x=>!x.ok).map(x=>x.w.th),d:today()}}});render();tnHome()}

/* which two tones get mixed up: {pair:{n asked, w missed, r recent}} where r runs from 0 (never lately) to 1 */
const tnPair=(a,b)=>[a,b].sort().join(''), tnMix=()=>keep('tones.mix').by||{}, tnHeavy=p=>.3+3*(tnMix()[p]?.r??.4);
const tnNote=(p,miss)=>{const o=tnMix()[p]||{n:0,w:0,r:.4};setKeep('tones.mix',{by:{...tnMix(),[p]:{n:o.n+1,w:o.w+(miss?1:0),r:o.r*.75+(miss?.25:0)}}})};
const tnWorst=()=>Object.entries(tnMix()).filter(([,x])=>x.w&&x.r>.25).sort((a,b)=>b[1].r-a[1].r)[0]?.[0];
// Picks n, with the pairs you mix up coming up most. Each pair gets its share however many words it has
function tnDraw(l,n,one){const many={};for(const x of l)many[x.p]=(many[x.p]||0)+1;const seen=new Set();
 return l.map(x=>[Math.random()**(many[x.p]/tnHeavy(x.p)),x]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]).filter(x=>!seen.has(one(x))&&seen.add(one(x))).slice(0,n)}
const tnLine=l=>({l,w:tnWord(l.w),bad:tnWord(l.bad),p:tnPair(tnWord(l.w).t,tnWord(l.bad).t)});
const tnEnd=()=>{const p=tnWorst();return p?`<h3>The two you mix up most</h3><div class="tn-vs">${[...p].map(t=>`<div>${tnCurve(t)}<b>${tnName(t)}</b><small>${tnDoes(t)}</small></div>`).join('')}</div><p class="hint">These will come up more often until you hear them apart.</p>`:''};
const tnReady=()=>tnPass(tnVoice())||(tnHome(),false);
function tnWhich(){if(!tnReady())return;const all=MORE.tones.sets.flatMap((s,i)=>s.flatMap((a,j)=>s.slice(j+1).map(b=>({i,a,b,p:tnPair(a.t,b.t)}))));
 const items=shuffle(tnDraw(all,10,x=>x.i)).map(x=>{const two=shuffle([x.a,x.b]),third=shuffle(MORE.tones.sets[x.i].filter(w=>w!==x.a&&w!==x.b)).slice(0,Math.random()<.5?1:0);return {w:two[0],l:[...two,...third],missed:new Set()}});
 drill({id:'tones',title:'Which word',items,say:x=>x.w.th,again:tnWhich,done:tnEnd,
  card:x=>({ask:'Which word did you hear?',body:`<div class="card">${spk(x.w.th,1)}<p class="note">Play it as often as you like</p>${tnMute(x.w)}</div>`,one:1,opts:x.l.map(w=>[`<b data-th="${esc(w.th)}">${esc(w.rom)}</b><small>${esc(w.en)}</small>`,w===x.w])}),
  miss:(x,b)=>{const w=tnWord(b.querySelector('b').dataset.th);x.missed.add(w);say(x.w.th);return `<div class="tn-miss">${tnCurve(w.t)}<p><b>${esc(w.rom)}</b> ${tnDoes(w.t)}. The one you heard doesn’t. Listen again.</p></div>`},
  after:x=>`<div class="tn-vs">${x.l.map(tnCard).join('')}</div>`,
  score:x=>{if(!silent())for(const w of x.l)if(w!==x.w)tnNote(tnPair(x.w.t,w.t),x.missed.has(w))}})}
function tnSpot(){if(!tnReady())return;const items=shuffle(tnDraw(MORE.tones.lines.map(tnLine),10,x=>x.l.th)).map(x=>({...x,ok:Math.random()<.5})),heard=x=>x.ok?x.l.th:x.l.swap;
 drill({id:'tones',title:'Right or wrong',items,say:heard,again:tnSpot,done:tnEnd,
  card:x=>({keep:1,ask:'The speaker wants to say:',body:`<div class="card"><p class="ans">${esc(x.l.en)}</p>${spk(heard(x),1)}<p>Listen for <b>${esc(x.w.rom)}</b>, ${esc(x.w.en)}</p>${tnMute(x.ok?x.w:x.bad)}</div>`,opts:[['Right word',x.ok],['Wrong tone',!x.ok]]}),
  miss:x=>{say(heard(x));return '<p class="note">Listen once more, then tap the other answer.</p>'},
  after:x=>`<p class="note">${x.ok?`Yes, that was <b>${esc(x.w.rom)}</b>, as it should be. With the wrong tone it could be <b>${esc(x.bad.rom)}</b>, ${esc(x.bad.en)}.`:`What you heard was <b>${esc(x.bad.rom)}</b>, ${esc(x.bad.en)}. It should be <b>${esc(x.w.rom)}</b>, ${esc(x.w.en)}.`}</p><div class="tn-vs">${[x.w,x.bad].map(tnCard).join('')}</div><h3>The right way</h3><div class="ex">${spk(x.l.th)}<div>${tapLine(x.l)}${esc(x.l.en)}<br>${unsure(x.l)}</div></div>`,
  score:(x,first)=>{if(!silent())tnNote(x.p,!first)}})}

// With no sound, the shape stands in for it, and nothing is noted about your ear
const tnMute=w=>silent()?`<div class="tn-mute"><p class="note">No sound is playing, so here is the shape of what was said.</p>${tnCurve(w.t)}</div>`:'';

/* screens */
const tnAct=(a,t,s,x='')=>`<button data-act="${a}" ${x}><strong>${t}</strong><small>${s}</small></button>`;
function tnHome(){const v=tnVoice(),m=tnMark(v),ok=tnPass(v),rest=tnVoices().filter(x=>x.key!==v?.key),name=v&&v.name[0].toUpperCase()+v.name.slice(1);
 const other=rest.map(x=>`<button class="go" data-act="tones-voice" data-v="${x.v}">${tnPass(x)?'Use':'Try'} ${x.name}</button>`).join('');
 const top=!v?`<p class="lead">You need a Thai voice to listen to, and none is working here. ${rest.length?'Another one is available.':wd('Try another browser or device, or add a Thai voice in your device’s settings.','You can add a Thai voice in your phone’s settings, where it reads text aloud.')}</p>${other}<button class="soft wide" data-act="sound">Sound and voices</button>`
  :!m?`<p class="lead">The same sound can be several different words, depending on whether your voice rises, falls or stays level. Before you practise hearing that, check that the voice gets it right.</p><button class="go" data-act="tones-check">Check the voice</button><p class="hint">Ten words you already know. It takes about two minutes.</p>`
  :!ok?`<p class="lead">You marked ${10-m.right} of the ten words as wrong: <b>${m.wrong.map(th=>esc(tnWord(th)?.rom||'')).join(', ')}</b>. That’s useful to know. ${name} isn’t reliable enough for tones, so practising with it could teach you the wrong ones. It’s still fine for the rest of the game.</p>${other||'<p class="hint">'+wd('No other Thai voice was found here. A different browser or device may have a better one.','No other Thai voice was found. You may be able to add a better one in your phone’s settings, where it reads text aloud.')+'</p>'}<button class="soft wide" data-act="tones-check">Check this voice again</button>`
  :`<p class="lead">You checked ${v.name} and it gets tones right. Ten questions a round.</p><div class="rows">${tnAct('tones-which','Which word was it?','The same sound with two or three tones')}${tnAct('tones-spot','Right or wrong tone?','A whole line, with one word to listen for')}${on('wt')?tnAct('wt','Tones inside words','And sounds that are easy to mix up'):''}</div>${tnEnd()}`;
 sheet('tones','Hearing tones',`${top}<h3>The five tones</h3><div class="tn-five">${Object.keys(MORE.tones.shapes).map(t=>`<div>${tnCurve(t)}<b>${tnName(t)}</b><small>${tnDoes(t)}</small></div>`).join('')}</div><h3>Look and compare</h3><div class="rows">${tnAct('tones-list','Words that differ only in tone',`${MORE.tones.sets.length} sets, with their shapes`)}${pmCan()?tnAct('pitch','See your own voice','Say a word and see its shape. No marks'):''}</div>${pmCan()?'':'<p class="hint">You could also see the shape of your own voice, '+wd('but this browser or app doesn’t offer a microphone.','but the microphone isn’t available.')+'</p>'}${ok?'<button class="soft wide" data-act="tones-check">Check the voice again</button>':''}`)}
function tnList(){const ok=tnPass(tnVoice());sheet('tones-list','Compare the tones',`<p class="lead">In each set, only the tone changes. Every word is a real one.${ok?'':' Check the voice before you trust how these sound.'}</p>${MORE.tones.sets.map(s=>`<div class="tn-set">${s.map(w=>`<div>${tnCurve(w.t)}<span><b>${esc(w.rom)}</b> ${esc(w.en)}<small>${tnName(w.t)}</small></span>${ok?spk(w.th):''}</div>`).join('')}</div>`).join('')}<button class="soft wide" data-act="tones">Back</button>`)}
feature({id:'tones',title:'Hearing tones',group:'Listen',sub:()=>tnPass(tnVoice())?'Same sound, different word':'Starts with a check of the voice',start:tnHome,act:{tones:tnHome,'tones-check':tnCheck,'tones-result':tnResult,'tones-which':tnWhich,'tones-spot':tnSpot,'tones-list':tnList,
 'tones-hear':b=>{const i=+b.dataset.i,x=tnc.l[i];if(!x.heard){x.heard=1;tnRedo(i,'.spk')}say(x.w.th)},
 'tones-mark':b=>{const i=+b.dataset.i,k=+b.dataset.k;tnc.l[i].ok=k;tnRedo(i,`[data-k="${k}"]`);tnCount()},
 'tones-swap':b=>{const i=+b.dataset.i,t=tnc.l[i].w.t;if(!tnc.spare[t].length)return;tnc.l[i]={w:tnWord(tnc.spare[t].shift())};tnc.l.forEach((x,j)=>j!==i&&x.w.t===t&&tnRedo(j,'none'));tnRedo(i,'.spk')},
 'tones-voice':b=>{setS('voice',b.dataset.v);audioFailed=false;tnPass(tnVoice())?tnHome():tnCheck()}}});
