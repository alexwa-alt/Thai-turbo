/* ---------- the practice panel for a page of a storybook: one line at a time, to hear, look up, record, check and see the tones of ---------- */
let tp=null; // {id, page, n (the line)}
const tlLine=()=>{const l=tl.book.pages[tp.page-1][tp.n];return {th:l[0],rom:l[1],en:l[2],words:l[3].split(' '),roms:l[1].match(/\p{L}[\p{L}\p{M}-]*/gu)}};
// Which of a line's words are in what the microphone wrote: the most words that can be found in order, none overlapping
function tlMatch(text,words){let s=text.replace(/[^\u0e01-\u0e3a\u0e40-\u0e4e]/g,'');
 for(const w of words)s=s.replaceAll(w+'ๆ',w+w); // a word said twice may be written once with ๆ
 const memo=new Map(),best=(i,from)=>{if(i===words.length)return {n:0,got:[]};const k=i+' '+from;if(memo.has(k))return memo.get(k);
  const skip=best(i+1,from),at=s.indexOf(words[i],from);let b={n:skip.n,got:[false,...skip.got]};
  if(at>=0){const next=best(i+1,at+words[i].length);if(next.n+1>b.n)b={n:next.n+1,got:[true,...next.got]}}
  memo.set(k,b);return b};
 return best(0,0).got}
// The tone a romanised syllable is written with
const tlTone=rom=>{const m=rom.normalize('NFD').match(/[\u0300\u0301\u0302\u030c]/)?.[0];return {'\u0300':'l','\u0301':'h','\u0302':'f','\u030c':'r'}[m]||'m'};
// “Sounds like “hen”, a female chicken, with a rising tone: …” for a word of a book. The tone comes from the word's marks, so the two can't disagree
function tlSay(rom){const k=wkey(rom),like=MORE.tales.sounds[k];if(!like)return '';const t=k.split(/[- ]/).map(p=>tlTone(p)),name=x=>({m:'mid',l:'low',f:'falling',h:'high',r:'rising'}[x]);
 return `Sounds like ${like}. `+(t.length===1?`Say it with a ${name(t[0])} tone: ${HC_TONE[t[0]].replace(/^./,c=>c.toLowerCase())}`:`Tones: ${t.map(name).join(', then ')}.`)}
// Words of one syllable, each once: the tone line draws one shape at a time
const tlToneWords=l=>l.words.map((th,i)=>({th,rom:wkey(l.roms[i])})).filter((w,i,a)=>!w.rom.includes('-')&&a.findIndex(x=>x.th===w.th)===i).map(w=>({...w,en:meaning(w.rom,w.th),t:tlTone(w.rom)}));
function tlHelp(n=tl.player.line?.()||0){const page=tl.player.page();if(!page)return;tp={id:tl.id,page,n:Math.min(n,tl.book.pages[page-1].length-1)};tlPaint()}
function tlPaint(){if(tlHow==='ai')return tlPaintAI();const L=tl.book.pages[tp.page-1],l=tlLine(),shown=tlShown(L[tp.n]),tones=pmCan()?tlToneWords(l):[];
 sheet('tale-help','Practise this page',`${L.length>1?`<div class="tale-lines">${L.map((x,i)=>`<button data-act="tale-line" data-n="${i}" aria-pressed="${i===tp.n}">Line ${i+1}</button>`).join('')}</div>`:''}
  <div class="ex">${spk(l.th)}<div class="tale-line">${tlTag(tl.book,tp.page,tp.n)}${tapLine(l)}</div></div><p class="hint">Tap a word for its meaning.</p>
  <p><button class="link" data-act="flip" data-t="${esc(l.en)}">Show the English</button></p>${checked(l.th)?'':`<p class="hint">No Thai speaker has checked this story yet. ${unsure(l)}</p>`}
  <h3>How to say it</h3><ul class="tale-say">${l.roms.map(r=>wkey(r)).filter((r,i,a)=>a.indexOf(r)===i).map(r=>`<li><b>${esc(r)}</b> ${esc(tlSay(r))}</li>`).join('')}</ul><p class="hint">Compared with British English. This gets you close: listen to the Thai to copy it exactly.</p>
  <h3>Say it, then listen back</h3>${hearMine(l,Math.min(20,Math.max(6,Math.ceil(2+.5*l.roms.length))))||'<p class="hint">Recording needs a microphone and a Thai voice on this device.</p>'}
  ${canListen()?`<h3>Which words come through?</h3><p class="hint">Press a microphone, say the line, then press it again. Speech-to-text guesses, so it can miss a word you said well, or accept a wrong tone.</p>
  <div class="say"><input id="tale-heard" readonly aria-label="What was heard" placeholder="What was heard">${dict?'<button data-act="mic" data-for="tale-heard" data-e="claude" aria-pressed="false">Claude</button>':''}${SR?'<button data-act="mic" data-for="tale-heard" data-e="device" aria-pressed="false">Browser</button>':''}</div><button class="go" data-act="tale-check">Check</button><div id="tale-result" role="status"></div>`:''}
  ${tones.length?`<h3>See your tones</h3><div class="tn-pick">${tones.map(w=>`<button data-act="tale-tone" data-th="${esc(w.th)}">${esc(w.rom)}<small>${esc(w.en)}</small></button>`).join('')}</div>`:''}
  <button class="soft wide" data-act="close">Back to the story</button>`);
 $('#sheet').classList.add('tale-side')}
async function tlCheck(){const box=$('#tale-heard');if(!box)return;if(mic.on){stopMic();for(let i=0;i<25&&mic.on;i++)await new Promise(r=>setTimeout(r,100))}if(!box.isConnected)return;
 const out=$('#tale-result'),l=tlLine();
 if(!box.value.trim())return void(out.innerHTML='<p>Press a microphone and say the line first.</p>');
 if(!/[\u0e01-\u0e2e]/.test(box.value))return void(out.innerHTML='<p>That didn’t come out as Thai. Try again, a little slower and close to the microphone.</p>');
 const got=tlMatch(box.value,l.words),n=got.filter(Boolean).length,missed=l.words.map((th,i)=>({th,rom:wkey(l.roms[i])})).filter((w,i)=>!got[i]).filter((w,i,a)=>a.findIndex(x=>x.th===w.th)===i);
 out.innerHTML=n===l.words.length?'<p><b>All the words came through.</b></p>'
  :`<p><b>${n} of ${l.words.length} words came through.</b> Listen to these and try again.</p>${missed.map(w=>`<div class="ex">${spk(w.th)}<div><b>${esc(w.rom)}</b> <small>${esc(meaning(w.rom,w.th))}</small><br><span class="hint">${esc(tlSay(w.rom))}</span>${tapped(w.rom,w.th)?`<br><button class="link" data-act="tale-keep" data-th="${esc(w.th)}" data-rom="${esc(w.rom)}">Practise this word</button>`:''}</div></div>`).join('')}`;
 out.scrollIntoView({block:'nearest'})}
function tlKeep(b){const l=tlLine(),x=tapped(b.dataset.rom,b.dataset.th);if(x)b.outerHTML=`<span class="hint">${addToReviews(x,b.dataset.rom,l)}</span>`}
Object.assign(EXTRA,{'tale-help':()=>tlHelp(),'tale-line':b=>{tp.n=+b.dataset.n;tlPaint();$('#sheet .tale-lines [aria-pressed=true]')?.focus({preventScroll:true})},'tale-check':tlCheck,'tale-keep':tlKeep,
 'tale-tone':b=>pmOpen({words:tlToneWords(tlLine()),first:b.dataset.th,back:'tale-back'}),'tale-back':()=>tlPaint()});
// The panel turns with the book on a phone held upright, and stands up again once it's closed
$('#sheet').addEventListener('close',()=>{if(!$('#sheet').open)$('#sheet').classList.remove('tale-side')});
// New words in the box: the old result no longer fits
$('#body').addEventListener('input',e=>{if(e.target.id==='tale-heard')$('#tale-result').innerHTML=''});
