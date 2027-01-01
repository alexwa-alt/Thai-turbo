/* ---------- "Can it hear your Thai?" (Learn, Speak, and Sound and voices): compares what the microphone wrote with the line you were asked to say, and says what to change ---------- */
// The listening guesses real words, so a wrong tone shows up only when it was wrong enough to sound like another word. The words on screen say so.
// Each word: how it is written and said, then one tip for each part that can go wrong. start and vowel can hold a tip for one particular mistake, by what was heard.
const HC_LINE=[
 {th:'ไก่',rom:'gài',start:{k:'You let out a puff of air. Say the k in “skin”, not the k in “kin”.','':'Start with the k in “skin”: no puff of air.'},vowel:{'':'It’s one quick “ai”, as in “Thai”. Don’t stretch it.'}},
 {th:'ดี',rom:'dee',start:{'':'Start with the d in “dog”, and let your voice hum from the very start.'},vowel:{i:'Hold it for longer: “deee”.','':'It’s a long “ee”, as in “see”.'}},
 {th:'มาก',rom:'mâag',start:{'':'Start with your lips closed, as in “mark”.'},vowel:{a:'Hold the “aa” for longer before you stop it.','':'It’s a long “aa”, as in “father”.'},end:'Stop it short at the back of your mouth, as if you’re about to say a k. Don’t let the air out.'}];
const HC_TONE={m:'Keep your voice flat, from start to end.',l:'Start low in your voice and let it sink a little.',f:'Start high, then let it drop, like a firm “No.”',h:'Start fairly high and let it drift up at the end.',r:'Let it dip, then climb, like asking “Really?”'};
const HC_ON={},HC_END={};for(const [r,l] of Object.entries({g:'ก',k:'ขคฆ',ng:'ง',j:'จ',ch:'ฉชฌ',s:'ซศษส',d:'ดฎ',dt:'ตฏ',t:'ถทธฐฑฒ',n:'นณ',b:'บ',bp:'ป',p:'ผพภ',f:'ฝฟ',m:'ม',y:'ยญ',r:'ร',l:'ลฬ',w:'ว',h:'หฮ','':'อ'}))for(const c of l)HC_ON[c]=r;
for(const [r,l] of Object.entries({g:'กขคฆ',d:'จชซฎฏฐฑฒดตถทธศษส',b:'บปพฟภ',n:'นณญรลฬ',m:'ม',ng:'ง',i:'ย',o:'ว'}))for(const c of l)HC_END[c]=r;
// The vowel as written (what stands in front, a dash, the rest) and how the game spells it
const HC_VOW={'-ะ':'a','-ั':'a','-า':'aa','-ิ':'i','-ี':'ee','-ึ':'ue','-ื':'ue','-ือ':'ue','-ุ':'u','-ู':'uu','เ-':'e','เ-็':'e','เ-ะ':'e','แ-':'ae','แ-็':'ae','แ-ะ':'ae','โ-':'oh','โ-ะ':'o','-อ':'oh','-็อ':'oh','เ-าะ':'oh','เ-อ':'oe','เ-ิ':'oe','-ัว':'ua','-ว':'ua','เ-ีย':'ia','เ-ือ':'uea','ไ-':'ai','ใ-':'ai','เ-า':'ao','-ำ':'am'};
// One written syllable as sounds: {on, vow, end, t (tone)}. Null for anything the game's own spelling rules can't take apart.
function hcSounds(th){const p=spelt(th);if(!p)return null;let on=p.on;if(on.length>1&&on[0]==='ห')on=on[1];if(/^[สศซ]ร$/.test(on))on='ส';if(on==='ทร')on='ซ';
 let vow=HC_VOW[p.lead+'-'+p.vow],end=p.end?HC_END[p.end]:'';const t=toneOf(p);if(vow===undefined||end===undefined||!t)return null;
 if(vow==='ai')end='';if(end==='i'||end==='o'){vow=(vow==='oh'?'o':vow)+(end==='i'?/^u./.test(vow)?'y':'i':vow==='i'?'u':vow==='e'?'o':'w');end=''} // a glide belongs to the vowel: gaai, kaaw, suay
 return {on:[...on].map(c=>HC_ON[c]).join(''),vow,end,t}}
const hcRom=s=>withTone(s.on+s.vow+s.end,s.t);
// How far apart two syllables are. 0 is the same.
const hcFar=(a,b)=>(a.on===b.on?0:a.on[0]===b.on[0]?1:1.5)+(a.vow===b.vow?0:a.vow[0]===b.vow[0]?1:1.5)+(a.end===b.end?0:1)+(a.t===b.t?0:1);
// Lines up what was heard with the line, choosing where each syllable starts so that the two fit best. Thai has no spaces, so both are worked out together.
// Gives {rows:[{w, got (the heard syllable, or nothing)}], extra: how many Thai characters fitted nowhere}
function hcMatch(text,line=HC_LINE){const s=text.replace(/[^\u0e01-\u0e3a\u0e40-\u0e4e]/g,''),L=line.map(w=>hcSounds(w.th)),memo=new Map(),cut=[];
 for(let i=0;i<s.length;i++){cut[i]=[];for(let n=1;n<=8&&i+n<=s.length;n++){const th=s.slice(i,i+n),x=/^[\u0e31-\u0e3a\u0e47-\u0e4e]/.test(s[i+n]||'')?null:hcSounds(th);if(x)cut[i].push({th,n,...x})}}
 const best=(i,j)=>{const k=i*9+j;if(memo.has(k))return memo.get(k);let b;const take=(c,extra,row,next)=>{if(!b||c+next.c<b.c)b={c:c+next.c,extra:extra+next.extra,rows:row?[row,...next.rows]:next.rows}};
  if(i===s.length&&j===L.length)b={c:0,extra:0,rows:[]};
  if(j<L.length)take(2.6,0,{w:line[j]},best(i,j+1));
  if(i<s.length){take(1.6,1,null,best(i+1,j));if(j<L.length)for(const x of cut[i]){const d=hcFar(L[j],x);if(d<3&&(L[j].on[0]===x.on[0]||L[j].vow===x.vow))take(d,0,{w:line[j],got:x},best(i+x.n,j+1))}}
  memo.set(k,b);return b};
 return {thai:!!s,...best(0,0)}}
// One tip for one word: the first thing that went wrong, in the order it is said, with the tone last. Nothing when it was right.
function hcTip({w,got}){const s=hcSounds(w.th);if(!got)return 'It missed this one. Say it a little louder, and leave a small gap around it.';
 const to=(o,k)=>o[k]||o[''],l=[got.on!==s.on&&to(w.start,got.on),got.vow!==s.vow&&to(w.vowel,got.vow),got.end!==s.end&&(w.end||'Leave the end open. Don’t close it with another sound.'),
  got.t!==s.t&&`It heard a ${tnName(got.t).toLowerCase()} tone, and this is a ${tnName(s.t).toLowerCase()} one. ${HC_TONE[s.t]}`].filter(Boolean);return l.slice(0,2).join(' ')}
// The heard word as the game spells it, if it knows it, and its meaning
const hcName=g=>{const w=RW.find(w=>w.th===g.th),rom=w?bareRom(w.rom):hcRom(g);return {rom,en:w?.en||DICT[wkey(rom)]?.find(x=>x.th===g.th)?.en}};
// The page of tone lines, opened from here: the three words first, then its usual ones
const hcMirror=()=>pmCan()?'<button class="soft wide" data-act="heard-pitch">See your tones as a line</button>':'';
const hcWords=()=>[['ไก่','gài','chicken','l'],['ดี','dee','good','m'],['มาก','mâag','very','f']].map(([th,rom,en,t])=>({th,rom,en,t}));
const hcPitch=()=>pmOpen({words:[...hcWords(),...MORE.tones.mirror.map(tnWord)],first:HC_LINE[0].th});
function hcHtml(text){const m=hcMatch(text),off=m.rows.map(r=>({...r,tip:hcTip(r)})),bad=off.filter(r=>r.tip),polite=text.replace(/\s|ครับ|ค่ะ|คะ|นะ/g,''),more=hcMatch(polite).extra>1;
 if(!m.thai)return '<p>That didn’t come out as Thai. Try again, a little slower and close to the microphone.</p>';
 if(m.rows.filter(r=>!r.got).length>1&&m.extra>2)return `<p>That came out as something quite different. Listen first, then say the three words slowly.</p><div class="ex">${spk(HC_LINE.map(w=>w.th).join(''))}<b>${HC_LINE.map(w=>w.rom).join(' ')}</b></div>`;
 const extra=more?'<p class="hint">It heard something extra as well. Say just the three words, once.</p>':'';
 if(!bad.length)return `<p><b>It understood all three words.</b></p>${extra}<p class="hint">It can still put a wrong tone right by itself. To check your tones, look at your voice as a line.</p>${hcMirror()}`;
 return `<p><b>It understood ${['none','one','two'][3-bad.length]} of the three words.</b></p>${bad.map(({w,got,tip})=>{const h=got&&hcName(got);return `<div class="ex">${spk(w.th)}<div><b>${esc(w.rom)}</b>${got?` <small>It heard <b>${esc(h.rom)}</b>${h.en?`, ${esc(h.en)}`:''}</small>`:''}<br>${tip}</div></div>`}).join('')}${extra}<p class="hint">It’s guessing, so once may be its mistake. If you get the same tip twice, trust it.</p>${bad.some(r=>r.got&&r.got.t!==hcSounds(r.w.th).t)?hcMirror():''}`}
const hcShow=h=>{const e=$('#heardsay');if(e)e.innerHTML=h};
// Pressed while it is still listening: stop, and wait a moment for the last words to arrive
async function hcCheck(){const box=$('#heard');if(!box)return;if(mic.on){stopMic();for(let i=0;i<25&&mic.on;i++)await new Promise(r=>setTimeout(r,100))}if(!box.isConnected)return;
 hcShow(box.value.trim()?hcHtml(box.value):'<p>Press a microphone and say the three words first.</p>');$('#heardsay').scrollIntoView({block:'nearest'})}
EXTRA['heard-check']=hcCheck;EXTRA['heard-pitch']=hcPitch;
$('#body').addEventListener('input',e=>{if(e.target.id==='heard')hcShow('')}); // new words: the old advice no longer fits
// The check itself. It's under Sound and voices, and has a page of its own under Learn, Speak
const heardBox=()=>`<p>Press a microphone, say <b>gài dee mâag</b>, then press again to stop. It should write ไก่ดีมาก. Press Check to compare them.</p>
 <div class="say"><input id="heard" readonly aria-label="What was heard" placeholder="What was heard">${dict?'<button data-act="mic" data-for="heard" data-e="claude" aria-pressed="false">Claude</button>':''}${SR?'<button data-act="mic" data-for="heard" data-e="device" aria-pressed="false">Browser</button>':''}</div>${canListen()?'<button class="go" data-act="heard-check">Check</button><div id="heardsay" role="status"></div><p class="hint">It guesses the word you meant, so it can miss a wrong tone.</p>':'<p class="hint">'+wd('Speech input isn’t offered here. Try Chrome on a computer, or type.','Speech input isn’t available in the app.')+'</p>'}`;
feature({id:'heard',able:canListen,title:'Can it hear your Thai?',group:'Speak',sub:'Say three words, and find out which ones come across',about:'Listens to three words and says what to change.',
 start:()=>sheet('heard','Can it hear your Thai?',heardBox())});
feature({id:'mirror',able:pmCan,title:'See your tones',group:'Speak',sub:'Your voice as a line, beside the shape it should have',about:'Draws the rise and fall of your voice.',start:pmOpen});
