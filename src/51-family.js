/* ---------- a side story: meeting your partner's family ---------- */
// The player types their partner's name and says whether it's a man or a woman. game/family.js and data/family.js hold {N}, {he}, {him}, {his} and {gender} where those belong; famFill() puts them in.
const FAMILY=STORIES.find(x=>x.id==='family'), PARTNER='inlaws.who';
const partner=()=>keep(PARTNER), famDone=()=>!toDo(FAMILY);
const GENDERS={m:['a man','he','him','his','A man'],f:['a woman','she','her','her','A woman'],x:['neither a man nor a woman, so use they and them in English','they','them','their','Neither of these']};
const cleanName=t=>String(t||'').replace(/[^\p{L}\p{M}\p{N} .'’-]/gu,'').replace(/\s+/g,' ').trim().slice(0,20).trim();
const HOLES=/\{(N|gender|[Hh]e|[Hh]im|[Hh]is)\}/g, famLines=new Map(); // each object with holes in its text: what the text was before they were filled
let famNow='';
function famScan(o){if(!o||typeof o!=='object')return;for(const k in o){const v=o[k];if(typeof v==='string'){if(v.search(HOLES)>=0){if(!famLines.has(o))famLines.set(o,{});famLines.get(o)[k]=v}}else famScan(v)}}
function famFill(again){const p=partner(),name=cleanName(p.name),is=GENDERS[p.is]?p.is:'x',key=name+'/'+is;if(!again&&key===famNow)return;famNow=key;
 const w=GENDERS[is],cap=t=>t[0].toUpperCase()+t.slice(1),put=(m,h,i,all)=>h==='N'?name||(i&&!/[.?!]\s$/.test(all.slice(0,i))?'your partner':'Your partner'):h==='gender'?w[0]:(x=>/^H/.test(h)?cap(x):x)(w[['he','him','his'].indexOf(h.toLowerCase())+1]);
 for(const [o,l] of famLines)for(const k in l)o[k]=l[k].replace(HOLES,put);
 if(is==='x')delete LIKE.faen;else LIKE.faen='faen_'+is}
famScan([PEOPLE,PLACES,FAMILY_TALKS,FAMILY]);

/* who your partner is: asked before the story starts, and changed from its page */
let asking=null;
function partnerSheet(from){const p=partner();asking={is:GENDERS[p.is]?p.is:'',from};
 sheet('partner','Your partner',`<p class="lead">${from==='log'?'The story uses these from now on.':'This story is about meeting your partner’s family. A made-up partner is fine.'}</p><h3><label for="pname">What do you call them?</label></h3><div class="say"><input id="pname" maxlength="20" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="A name or nickname" value="${esc(cleanName(p.name))}"></div><h3 id="pis">Your partner is</h3><div class="opts one" role="group" aria-labelledby="pis">${Object.entries(GENDERS).map(([k,w])=>`<button data-act="partner-is" data-v="${k}" aria-pressed="${asking.is===k}" class="${asking.is===k?'yes':''}"><b>${w[4]}</b></button>`).join('')}</div>
 <p class="hint" id="pmsg" role="status"></p><button class="go" data-act="partner-save">${from==='log'?'Save':'Start the story'}</button><p class="hint">The name is saved with your progress. Claude sees it when you have a conversation in the game.</p>`)}
function partnerIs(b){asking.is=b.dataset.v;for(const x of $('#body').querySelectorAll('[data-act=partner-is]')){const y=x===b;x.setAttribute('aria-pressed',y);x.classList.toggle('yes',y)}$('#pmsg').textContent=''}
function partnerSave(){if(screen!=='partner')return;const name=cleanName($('#pname').value);if(!name){$('#pmsg').textContent='Type a name first.';return $('#pname').focus()}if(!asking.is){$('#pmsg').textContent='Choose one of the three.';return $('[data-act=partner-is]').focus()}
 setKeep(PARTNER,{name,is:asking.is});famFill();render();asking.from==='log'?storyLog('family'):storyOn({dataset:{id:'family'}})}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.id==='pname'){e.preventDefault();partnerSave()}});

/* its card on the home screen. While you're playing it, the card there leads back to the main story instead */
function sideCard(){const x=FAMILY,p=S.st[x.id],main=STORIES.find(y=>!y.side&&toDo(y));if(replay())return '';
 const card=(face,small,title,text,a,verb,off)=>`<h3 class="sec">${small}</h3><div class="sidecard">${FACE(face)}<div class="tx"><strong>${esc(title)}</strong><span>${esc(text)}</span></div><button class="yes" data-act="${a}" data-id="${x.id}">${verb}</button>${off?`<div class="tl"><button class="link" data-act="side-off">Not now</button></div>`:''}</div>`;
 if(TALE()===x&&!S.set.storyOff)return main?card(main.face,'Main story',main.title,'It’s where you left it.','story-main','Go back to it'):'';
 if(famDone()||!p&&keep('inlaws.card').off)return '';
 return p?card(x.face,'Side quest',x.title,`${taleStatus(x)}. It’s where you left it.`,'story-on','Carry on'):card(x.face,'Side quest',x.ask,x.tease,'story-on','Start this one',1)}
// Leaving the side story, or finishing it, puts the main story back as it was: the same one, and paused if you had paused it.
function mainAgain(){setReplay({on:0});S.set={...S.set,story:S.set.main||'',storyOff:!!S.set.mainOff,t:now()};save()}
function toMain(){mainAgain();if($('#sheet').open)closeSheet();else render();toast('Back to the main story. Meeting the family is where you left it.')}

/* the house: who is in, and your own plate once you have one */
PARTS.family={jaan:()=>pic('y_rack')+(famDone()?pic('y_plate',125,-4,.94):'')};
Object.defineProperty(PLACED,'family',{enumerable:true,get:()=>({list:FAMILY_ROOM,who:FAMILY_WHO[Math.min(5,S.st.family?.e??5)].split(' ').map((w,i)=>[w,i?700:812,i?500:506])})});
const FAMILY_ROOM=[['jaan',205,206],['y_bplaaraa',84,391],['y_namprig',196,391],['y_chohnglaang',310,391],['ruubtaai',906,290],['y_suea',400,516,400,524],['y_gabkaao',370,490,370,494],['y_turian',92,508],['padlom',612,462,612,466],['y_baipad',540,512],['y_sanim',640,514]];
DECOR.family=()=>pic('y_dog',905,540);
DECOR.hkitchen=()=>famDone()?pic('y_plate',208,170,1.1):'';

/* the scenes, to play again */
const famScenes=()=>FAMILY.eps.flatMap(e=>e.steps.filter(s=>s.t==='scene').map(s=>({...s,ep:e}))), famPlayed=()=>famScenes().filter(s=>keep('cafe.scene')[s.id]);
feature({id:'inlaws',can:()=>famPlayed().length>0,title:'Family scenes',group:'Choosing what to say',sub:()=>famPlayed().length?`${famPlayed().length} of ${famScenes().length} to play again`:'Choose what to say, from “Meeting the family”',
 start(){const l=famPlayed();sheet('scenes','Family scenes',l.length?`<p class="lead">Moments from meeting the family. People talk, and you choose what to say.</p><div class="rows">${l.map(s=>`<button data-act="scene-go" data-id="${s.id}"><strong>${esc(MORE.family.scenes[s.id].title)}</strong><small>With ${esc(PEOPLE[s.with].name)}, from “${esc(s.ep.title)}”</small></button>`).join('')}</div>`
  :`<p class="lead">When you’ve played a scene in this story, you can play it again here. People talk, and you choose what to say.</p><button class="go" data-act="story-log" data-id="family">See the story</button>`)},
 ready(){const C=MORE.family,rows=t=>t.trim().split('\n').map(r=>r.split('|'));
  for(const [id,ex,exr,exe] of rows(C.ex)){const w=BY[id];Object.assign(w,{ex,exr,exe,draft:1});if(spoken==='f'){w.own=[ex,exr];[w.ex,w.exr]=asShe(ex,exr)}}
  for(const [id,note] of rows(C.notes))BY[id].note=note;LINKS.push(...C.links);
  for(const t of FAMILY_TALKS){const {you,idea,brief,open}=C.talks[t.id];Object.assign(t,{brief,open});ROLES[t.id]={you,idea}}
  for(const e of FAMILY.eps)Object.assign(e,C.eps[e.id],{fresh:1});famScan([FAMILY_TALKS.map(t=>[t,ROLES[t.id]]),FAMILY.eps,C.scenes]);famFill(1)},
 act:{'partner-is':partnerIs,'partner-save':partnerSave,'partner-edit':()=>partnerSheet('log'),'story-main':toMain,'side-off':()=>{setKeep('inlaws.card',{off:1});render();toast('Put away. It’s in the Menu under Stories when you want it.')}}});
