/* ---------- the warm-up before a story, offered in Just practise: a few of its words, and its refrain ---------- */
// The shape follows the game's learning loop (see the notes on how new words are taught): the story's problem first, one word at a time,
// each brought back from memory with other things in between, then a line put together from its words. Level 3 and up try first, and are
// taught only what they missed. A story's words and steps are in data/tales.js (MORE.tales.books[id].warm).
let tw=null; // {id, book, l (the steps left), i, shown, put (tiles placed), missed}
const twWord=k=>({rom:k,...tw.book.warm.words[k]});
function tlWarmOffer(id){const book=MORE.tales.books[id],w=book.warm;if(!w)return tlOpen(id);
 sheet('tale-warm',book.title[2],`<p class="lead">${esc(w.hook)}</p><p>Learn ${Object.keys(w.words).length} words from the story first? It takes about two minutes.</p>
  <button class="go" data-act="tale-warm-go" data-id="${id}">Learn the words first</button><button class="soft wide" data-act="tale-warm-skip" data-id="${id}">Go straight to the story</button>`)}
function twStart(id){const book=MORE.tales.books[id],first=spLevel()>=3;
 // level 3 and up: a go at each word first. Meeting it follows only if it didn't come back
 tw={id,book,i:0,l:first?[...Object.keys(book.warm.words).map(k=>['recall',k,1]),...book.warm.steps.filter(s=>s[0]==='build')]:[...book.warm.steps]};twPaint()}
function twLine(s){const [,th,rom,en,words]=s;return {th,rom,en,words:words.split(' ')}}
function twPaint(){const s=tw.l[tw.i];tw.shown=false;tw.put=0;if(!s)return twDone();
 const count=`<p class="kick center">${tw.i+1} of ${tw.l.length}</p>`,skip='<button class="link" data-act="tale-warm-skip" data-id="'+tw.id+'">Skip to the story</button>';
 let body;
 if(s[0]==='meet'){const w=twWord(s[1]),l={th:w.th,rom:w.rom,en:w.en};
  body=`<h3>A new word</h3>${w.pic?`<img class="tw-pic" src="${tw.book.art}${w.pic}.webp" alt="">`:''}<div class="ex">${spk(w.th)}<div class="tale-line">${tapLine(l)}<b>${esc(w.en)}</b></div></div>
   <p>${esc(tlSay(w.rom))}</p>${w.note?`<p class="hint">${esc(w.note)}</p>`:''}${unsure(l)}<h3>Now you say it</h3>${hearMine(l)||'<p class="hint">Say it aloud.</p>'}<button class="go" data-act="tale-warm-next">Next</button>`}
 else if(s[0]==='recall'){const w=twWord(s[1]);body=`<h3>Can you remember?</h3>${w.pic?`<img class="tw-pic" src="${tw.book.art}${w.pic}.webp" alt="">`:''}<p class="ask">${esc(w.en)}</p><p>Say it in Thai, then check.</p>
   <button class="go" data-act="tale-warm-show">Show the answer</button><div id="after" role="status"></div>`}
 else{const l=twLine(s),tiles=shuffle(l.words.map((k,i)=>({k,i})));tw.line=l;body=`<h3>Put the line together</h3><p class="ask">${esc(l.en)}</p><p class="tw-built" role="status" aria-live="polite"></p>
   <div class="tw-tiles">${tiles.map(t=>`<button class="soft" data-act="tale-warm-tile" data-k="${esc(t.k)}">${esc(t.k)}</button>`).join('')}</div><div id="after" role="status"></div>`}
 sheet('tale-warm','Before the story',`${count}${body}<p class="center">${skip}</p>`)}
function twShow(b){const w=twWord(tw.l[tw.i][1]),l={th:w.th,rom:w.rom,en:w.en};b.hidden=true;
 $('#after').innerHTML=`<div class="ex">${spk(w.th)}<div class="tale-line">${tapLine(l)}</div></div><p class="hint">${esc(tlSay(w.rom))}</p><p>Did you have it?</p><div class="tw-tiles"><button class="go" data-act="tale-warm-had" data-v="1">I had it</button><button class="soft" data-act="tale-warm-had" data-v="0">Not yet</button></div>`;say(w.th)}
function twHad(b){const [,k,first]=tw.l[tw.i];
 // missed: meet it (if it was a first try), and have another go a little later
 if(b.dataset.v!=='1'){if(first)tw.l.splice(tw.i+1,0,['meet',k]);if(!tw.l.slice(tw.i+1).some(s=>s[0]==='recall'&&s[1]===k&&!first))tw.l.splice(Math.min(tw.l.length,tw.i+3),0,['recall',k,0])}
 tw.i++;twPaint()}
function twTile(b){const l=tw.line;if(b.dataset.k!==l.words[tw.put]){$('#after').innerHTML='<p class="note">Not that one yet. Say the line to yourself, and try another.</p>';return}
 b.disabled=true;tw.put++;$('.tw-built').textContent=l.words.slice(0,tw.put).join(' ');$('#after').innerHTML='';
 if(tw.put<l.words.length)return;const line={th:l.th,rom:l.rom,en:l.en};
 $('#after').innerHTML=`<p><b>That’s it.</b> Say the whole line with the voice.</p><div class="ex">${spk(l.th)}<div class="tale-line">${tapLine(line)}</div></div>${hearMine(line)}<button class="go" data-act="tale-warm-next">Next</button>`;say(l.th)}
// The words go into your reviews, so that they come back on another day
function twDone(){const ws=Object.keys(tw.book.warm.words).map(twWord),lines=tw.book.warm.steps.filter(s=>s[0]==='build');
 // each word is kept with the line it was built in, where there is one
 for(const w of ws){const x=tapped(w.rom,w.th);if(x)addToReviews(x,w.rom,twLine(lines.find(s=>s[1].includes(w.th))||lines[0]))}
 sheet('tale-warm','Ready for the story',`<p class="lead">Listen out for these.</p><div class="wlist">${ws.map(w=>`<div>${spk(w.th)}<span><b>${esc(w.rom)}</b><br>${esc(w.en)}</span></div>`).join('')}</div><p class="hint">They’ll come back in your reviews.</p><button class="go" data-act="tale-warm-skip" data-id="${tw.id}">Open the story</button>`)}
Object.assign(EXTRA,{'tale-warm-go':b=>twStart(b.dataset.id),'tale-warm-skip':b=>{const id=b.dataset.id;tw=null;$('#sheet').close();tlOpen(id)},
 'tale-warm-next':()=>{tw.i++;twPaint()},'tale-warm-show':twShow,'tale-warm-had':twHad,'tale-warm-tile':twTile});
