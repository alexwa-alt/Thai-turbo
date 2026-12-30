/* ---------- who am I talking to? What to call people, and yourself. Answers are graded: fits, fine but not quite, raises an eyebrow ---------- */
// asHer: a line of the player's own, for players who say chǎn and khâ. asShe looks at the whole line; here one line can hold both a call and a statement
// (pêe khá, … khâ), so each ending is decided by what stands next to it: khá before a comma (but not “, dtàe”, but) or question mark and after ná, sì, lâ, máng and rǒe, otherwise khâ.
function asHer(l){if(S.set.me!=='f')return l;const end=[];
 const rom=l.rom.replace(/(?:(\S+) )?khráb([,?]?)/g,(m,w,p,at)=>{const q=p&&!/^ dtàe/.test(l.rom.slice(at+m.length))||/^(ná|sì|lâ|máng|rǒe)$/.test(w);end.push(q?'คะ':'ค่ะ');return `${w?w+' ':''}${q?'khá':'khâ'}${p}`}).replace(/(^|\s)phǒm(?=[\s.,?!]|$)/g,'$1chǎn');
 let i=0;const th=(rom!==l.rom&&/phǒm/.test(l.rom)?l.th.replaceAll('ผม','ฉัน'):l.th).replace(/ครับ/g,()=>end[i++]);return {...l,th,rom}}
// Bold for the words that aren't in every version, so the difference is easy to see.
const oddOnes=(l,all)=>{const k=r=>r.normalize('NFC').toLowerCase().match(/\p{L}[\p{L}\p{M}'’-]*/gu)||[],sets=all.map(x=>new Set(k(x.rom)));return esc(l.rom).split(' ').map(t=>{const w=k(t)[0];return w&&!sets.every(s=>s.has(w))&&!/^kh(ráb|á|â)$/.test(w)?`<b>${t}</b>`:t}).join(' ')};
// The next n: never seen first, then missed, then so-so, then the ones seen longest ago. Each is kept as <key>.<id>: g is 0 missed, 1 fine, 2 right.
const nextUp=(key,l,n=7)=>{const v=x=>{const k=keep(`${key}.${x.id}`);return k.t?[1+(k.g||0),k.t]:[0,0]};return shuffle(l).map(x=>[x,v(x)]).sort((a,b)=>a[1][0]-b[1][0]||a[1][1]-b[1][1]).slice(0,n).map(x=>x[0])};
const metOf=(key,l)=>l.filter(x=>keep(`${key}.${x.id}`).t).length;

const WHO_G={yes:'Fits well',stiff:'Fine, but a bit stiff',close:'Fine, but a bit familiar',near:'Fine, but not the usual word',no:'Would raise an eyebrow'};
const stranger='<svg viewBox="0 0 56 62" class="face who-anon" aria-hidden="true"><rect width="56" height="62"/><circle cx="28" cy="25" r="11"/><path d="M7 62c0-15 9-23 21-23s21 8 21 23z"/></svg>';
let wh=null;
const whoHere=p=>(self.MORE?.who||[]).filter(s=>s.place===p);
function whoStart(){const l=MORE.who,n=metOf('who',l);
 sheet('who','Who am I talking to?',`<p class="lead">Thai has many words for “you” and “I”. The right one depends on age, job and how well you know each other. Look at the person, then pick what you’d say.</p><button class="go" data-act="who-go">${n?'Play seven more':'Start with seven people'}</button><p class="hint">${n} of ${l.length} people met. New ones and ones you missed come first.</p>
 <h3>A quick guide</h3><p class="note">If you’re not sure, pêe and a smile will get you through almost anything.</p><div class="wlist">${MORE.whoGuide.map(g=>`<div>${spk(g.th)}<span><b>${esc(g.rom)}</b><br>${esc(g.en)}<br>${unsure(g)}</span></div>`).join('')}</div>`)}
function whoGo(p){const near=p?nextUp('who',whoHere(p)):[],rest=nextUp('who',MORE.who.filter(s=>!near.includes(s)));wh={p,l:[...near,...rest].slice(0,7),i:0,right:0,fine:0};whoCard()}
function whoCard(){const s=wh.l[wh.i];if(!s)return whoEnd();
 wh.first=null;wh.over=false;wh.o=shuffle(S.set.me==='f'&&s.fo||s.o.map(asHer));
 sheet('who-q',`Person ${wh.i+1} of ${wh.l.length}`,`<div class="who-p">${s.face?FACE(s.face):stranger}<div><strong>${esc(s.who)}</strong><ul>${s.f.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>
 <p class="who-s">${esc(s.s)}</p><p class="ask">${esc(s.ask||'What do you say?')}<small>“${esc(s.want)}”</small></p>
 <div class="opts one who-o">${wh.o.map((o,i)=>`<button data-act="who-pick" data-i="${i}" data-g="${o.g}"><span class="who-l">${oddOnes(o,wh.o)}</span><span class="who-w" hidden></span></button>`).join('')}</div><div id="after" role="status"></div>`);steady('[data-act=who-pick]')}
const whoShow=b=>{const o=wh.o[b.dataset.i],w=b.querySelector('.who-w');w.innerHTML=`<em>${WHO_G[o.g]}</em> ${esc(o.why)}`;w.hidden=false;b.classList.add('who-'+(o.g==='yes'||o.g==='no'?o.g:'mid'));b.classList.toggle('yes',o.g==='yes');return o};
function whoPick(b){const s=wh.l[wh.i],was=!b.querySelector('.who-w').hidden,o=whoShow(b);say(o.th);if(was)return;
 if(wh.over)return;
 if(wh.first===null){wh.first=o.g==='yes'?2:o.g==='no'?0:1;setKeep('who.'+s.id,{g:wh.first});if(wh.first===2)wh.right++;if(wh.first===1)wh.fine++}
 if(o.g==='no'){$('#after').innerHTML=`<p class="who-r">${WHO_G.no}. ${esc(o.why)} Try another.</p>`;return}
 wh.over=true;const best=o.g==='yes'?o:wh.o.find(x=>x.g==='yes');if(best!==o)whoShow(document.querySelector(`.who-o [data-i="${wh.o.indexOf(best)}"]`));
 $('#after').innerHTML=`<p class="who-r">${WHO_G[o.g]}. ${esc(o.why)}</p>${best!==o?'<p class="hint">This one fits better:</p>':''}<div class="ex">${spk(best.th)}<div>${tapLine(best)}${esc(best.en)}<br>${unsure(best)}</div></div><p class="hint">Tap the other lines to see how they’d come across.</p><button class="go" data-act="who-next">Next</button>`;
 const n=$('#after .go');n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'})}
// The finish is the drill's own, so coins and the weekly goal are counted in one place.
function whoEnd(){const {l,right,fine,p}=wh;dr={title:'Who am I talking to',items:l,right,again:()=>whoGo(p),done:()=>fine?`<p class="lead">${fine===1?'One more was':fine+' more were'} fine to say, just not the best fit.</p>`:''};drillDone()}
feature({id:'who',title:'Who am I talking to?',group:'Speak',sub:()=>{const n=self.MORE?.who?metOf('who',MORE.who):0;return n?`${n} of ${MORE.who.length} people met`:'What to call people, and yourself'},
 ready(){for(const [r,th,en] of glossRows(MORE.whoFirst)){const k=wkey(r);(DICT[k]??=[]).unshift({th,en})}},
 start:whoStart,here:p=>{const n=whoHere(p).length;return n?'Pick the right word for “you” and “I”':''},startHere:p=>whoGo(p),
 act:{'who-go':()=>whoGo(),'who-pick':whoPick,'who-next':()=>{wh.i++;whoCard()}}});
