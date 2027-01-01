/* ---------- a story with a player of its own: 2B2's paper theatre (src/tales/2b2), fetched when the book is opened ---------- */
// It answers to the same things as tlPlayer in src/77 (job, stop, page) plus line(), so the shelf, the Practise panel and the recordings work the same.
const tlJobs={};
const tlScript=src=>tlJobs[src]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete tlJobs[src];s.remove();no(new Error(src))};document.head.append(s)});
function tlPaper(root,book,at,onPage){
 const shell=root.querySelector('.tale-view'),bar=shell.querySelector('.tale-bar'),btn=n=>bar.querySelector(`[data-tale="${n}"]`),help=shell.querySelector('.tale-help'),end=shell.querySelector('.tale-end');
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches||!!S.set.still;
 let player=null,dead=false,english=false,above=tlAboveCan()&&!S.set.talehide,hide;
 const wake=()=>{bar.classList.remove('away');clearTimeout(hide);hide=setTimeout(()=>{bar.classList.add('away');if(bar.contains(document.activeElement))shell.focus({preventScroll:true})},2500)};
 const showEnd=on=>{end.hidden=!on;btn('next').disabled=on;if(on){help.hidden=true;end.querySelector('.go').focus({preventScroll:true})}};
 const told=(i,{first,walking,ended})=>{shell.dataset.page=i;btn('prev').disabled=first;help.hidden=!i||ended;btn('thai').hidden=!i||!tlAboveCan();if(i&&!walking&&!ended)onPage(i)};
 btn('prev').onclick=()=>{wake();player?.back()};
 btn('next').onclick=()=>{wake();player?.next()};
 btn('again').onclick=()=>{wake();showEnd(false);player?.replay()};
 btn('en').onclick=e=>{wake();english=!english;e.currentTarget.setAttribute('aria-pressed',english);player?.refresh()};
 btn('thai').onclick=e=>{wake();above=!above;setS('talehide',above?0:1);e.currentTarget.setAttribute('aria-pressed',above);player?.refresh()};
 btn('sound').onclick=e=>{wake();const on=player?.sound();if(on===undefined)return;e.currentTarget.textContent=on?'Sound on':'Sound off';e.currentTarget.setAttribute('aria-pressed',!on)};
 btn('en').setAttribute('aria-pressed',false);btn('thai').setAttribute('aria-pressed',above);
 root.addEventListener('pointermove',wake);
 const fonts=Promise.all(["500 50px 'Noto Sans Thai Looped'"].map(f=>document.fonts.load(f,'ก'))).catch(()=>{});
 const job=tlScript(book.art+'art.js').then(()=>tlScript(book.art+'player.js')).then(()=>fonts).then(()=>{if(dead)return;
  player=self.TalePaper({root,shell,book,at,still,solo:tlHow==='solo',parts:tlParts,inThai,thaiPic:tlThaiPic,esc,above:()=>above,english:()=>english,onPage:told,onEnd:showEnd,onTap:()=>{wake();tlFull(shell)}});
  wake();return player.job});
 return {job,page:()=>player?.page()||0,line:()=>player?.line()||0,stop(){dead=true;clearTimeout(hide);root.removeEventListener('pointermove',wake);player?.stop()}}}
