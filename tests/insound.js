// The sound always belongs to the question on screen, even with a voice that answers late and doesn't drop what it was asked for before (src/05-voices.js, src/41-gaps.js, src/22-fast-ears.js)
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{const st=v=>seed({set:{sp:4,lvl:'good',me:'m',voice:v}});
 for(const kind of ['claude','device']){const g=await open({state:st(kind)}),{p,ev}=g,n=kind+': ';
  // a slow voice: half a second to begin, half a second to speak. Asked for a second line while one is on its way, it says both, in turn, unless it was told to stop first and given a moment
  await ev(kind=>{self.H=[];let q=[],on=0,cur=null,flush=0;
   const go=()=>{if(on||!q.length)return;on=1;cur=q.shift();const c=cur;setTimeout(()=>{if(c.dead)return;H.push([c.t,$('#sheet .card [data-act=speak]')?.dataset.t]);setTimeout(()=>{if(c.dead)return;on=0;cur=null;c.ok();go()},500)},500)};
   const stop=()=>{for(const c of [cur,...q])if(c){c.dead=1;c.no({code:'stopped'})}q=[];cur=null;on=0;flush=performance.now()};
   if(kind==='claude'){tts={speak:t=>new Promise((ok,no)=>{q.push({t,ok,no});go()}),stop:async()=>stop()}}
   else{voices=[{lang:'th-TH'}];Object.defineProperty(self,'SpeechSynthesisUtterance',{value:function(t){this.t=t},configurable:true});
    Object.defineProperty(self,'speechSynthesis',{configurable:true,value:{getVoices:()=>voices,addEventListener(){},cancel(){if(cur||q.length)stop()},get speaking(){return !!on},get pending(){return q.length>0},speak(u){if(performance.now()-flush<20)return;q.push({t:u.t,ok:()=>u.onend?.(),no:e=>u.onerror?.({error:'canceled'})});go()}}})}},kind);
  await ev(()=>gapsFast());let all=1,given=1;
  // ten lines, answered at different moments: before it starts, while it speaks, and after
  for(let i=0;i<10;i++){const q=await ev(()=>{const x=gq.items[gq.i].x;return {t:x.fth,on:$('#sheet .card [data-act=speak]').dataset.t,o:[...document.querySelectorAll('#sheet .opts [data-ok="1"]')].map(b=>b.textContent),en:x.en}});if(q.t!==q.on||q.o.length!==1||q.o[0]!==q.en)given=0;
   await p.waitForTimeout([350,750,1200][i%3]);await p.click(i%2?'#sheet .opts [data-ok="0"]':'#sheet .opts [data-ok="1"]')}
  ok(n+'the right meaning is always there, once',given);await p.waitForTimeout(1300);
  const h=await ev(()=>H);ok(n+'every line you hear belongs to the question you can see',h.length>5&&h.every(([a,b])=>b===undefined||a===b),h.filter(([a,b])=>b!==undefined&&a!==b).length+' of '+h.length+' late');
  ok(n+'the voice isn’t taken for broken',await ev(()=>!audioFailed&&screen==='gaps-end'));
  ok(n+'what you chose is beside each one you missed',await p.locator('#sheet .wlist .hint').count()===5&&(await p.locator('#sheet .wlist .hint').allTextContents()).every(t=>/^You chose: ./.test(t)));
  await ev(()=>{H=[];say('หนึ่ง');say('สอง');say('สาม')});await p.waitForTimeout(1900);ok(n+'asked three times quickly, only the last is said',(await ev(()=>H.map(x=>x[0]))).join()==='สาม',(await ev(()=>H.map(x=>x[0]))).join())}
 const g=await open({state:st('auto')});ok('all 48 lines have their own meaning, and it is always offered',await g.ev(()=>new Set(MORE.fast.map(x=>x.en)).size===MORE.fast.length&&MORE.fast.every(x=>{const o=unlike(MORE.fast,x);return o.length===3&&o.every(y=>y.en!==x.en)})));
});
