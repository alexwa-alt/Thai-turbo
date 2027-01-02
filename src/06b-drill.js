/* ---------- a run of tap-the-answer questions, shared by the extra activities ---------- */
// drill({id, title, items, card(x,i)->{ask, body, opts:[[html,right?1:0]…], one}, after(x)->html shown once right, miss(x)->html after a wrong tap,
//        say(x)->Thai to play as the card opens, score(x,firstTime), done({right,of})->extra html at the end, again()})
let dr=null;
// The second half of a double tap lands on the next question, so its answers take no taps for the first moment.
const steady=(sel='[data-ok]')=>{const l=[...document.querySelectorAll('#sheet '+sel)];for(const b of l)b.style.pointerEvents='none';setTimeout(()=>{for(const b of l)b.style.pointerEvents=''},self.steadyMs??300)};
// Wrong answers for x from a list in MORE, by their English. Never one that means the same: MORE.alike lists those that do.
const unlike=(pool,x)=>others(pool.filter(y=>!MORE.alike?.some(g=>g.includes(x.en)&&g.includes(y.en))),y=>y.en,x);
function drill(d){dr={...d,i:0,right:0,slips:0};drillCard()}
function drillCard(){const x=dr.items[dr.i];if(x===undefined)return drillDone();dr.slips=0;const c=dr.card(x,dr.i),o=c.keep?c.opts:shuffle(c.opts);
 sheet('drill',`${dr.title}: ${dr.i+1} of ${dr.items.length}`,`${c.ask?`<p class="ask">${c.ask}</p>`:''}${c.body||''}<div class="opts ${c.one?'one':''}">${o.map(([t,ok])=>`<button data-act="drill-pick" data-ok="${ok?1:0}">${t}</button>`).join('')}</div><div id="after" role="status"></div>`);steady();const s=dr.say?.(x);if(s)say(s)}
function drillPick(b){const x=dr.items[dr.i],ok=b.dataset.ok==='1';if(!ok){dr.slips++;b.disabled=true;b.classList.add('no');$('#after').innerHTML=dr.miss?.(x,b)||'';return showAfter()}
 b.classList.add('yes');document.querySelectorAll('#sheet .opts button').forEach(b=>b.disabled=true);if(!dr.slips)dr.right++;dr.score?.(x,!dr.slips);
 $('#after').innerHTML=(dr.after?.(x)||'')+'<button class="go" data-act="drill-next">Next</button>';const n=$('#after .go');n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'})}
function drillDone(){const d=dr,pay=d.items.length+d.right;reward(pay);bump('drill');goalTick('drill');save();render();
 sheet('drill',`${d.title}: finished`,`<ul class="tally"><li><strong>${d.right} of ${d.items.length}</strong> right first time</li><li><strong>${pay}</strong> coins earned</li></ul>${d.done?.({right:d.right,of:d.items.length})||''}${d.again?'<button class="go" data-act="drill-again">Another round</button>':''}<button class="soft wide" data-act="practice">More practice</button><button class="soft wide" data-act="close">Finish</button>`)}
Object.assign(EXTRA,{'drill-pick':drillPick,'drill-next':()=>{hush();dr.i++;drillCard()},'drill-again':()=>dr.again()});
