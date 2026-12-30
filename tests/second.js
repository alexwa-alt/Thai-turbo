// A lesson question you got wrong comes back once, in a later part or lesson, and is dropped once you get it right
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{
 for(const lv of ['new','ok']){const g=await open({state:seed({set:{sp:lv==='new'?1:2,rd:1,lvl:'new',me:'m'}})}),p=g.p,ev=g.ev;await ev(()=>bringFirst?.('x',()=>{}));await p.waitForFunction(()=>self.MORE?.loops);
  // every question that can be missed can be found again
  const lost=await ev(()=>Object.keys(MORE.loops).flatMap(id=>[1,2,3].flatMap(l=>loopTurns(id,l).filter(t=>t.o[t.is]===undefined).map(t=>id+l+t.q.rom))));ok('every one has its answer '+lost,!lost.length);
  const th=await ev(()=>{const t=loopTurns('p_key',loopLv())[0];setKeep('loop.miss',{[t.q.th]:'p_key'});loopOpen('p_leak','twist');return t.q.th});
  ok('it is brought up first',await ev(()=>lp.l[0].second&&loopNow().k==='outro'));await p.click('#sheet [data-act=loop-next]');
  ok('the same question',await ev(th=>loopNow().q.th===th&&loopNow().second,th));
  await p.click('#sheet [data-act=loop-pick][data-ok="0"]');await p.click('#sheet [data-act=loop-pick][data-ok="1"]');ok('missed again, so it stays, with its own lesson',await ev(th=>keep('loop.miss')[th]==='p_key',th));
  await ev(()=>loopOpen('p_leak','twist'));await p.click('#sheet [data-act=loop-next]');await p.click('#sheet [data-act=loop-pick][data-ok="1"]');ok('right, so it goes',await ev(th=>!keep('loop.miss')[th],th));
  ok('and the next part opens as usual',await ev(()=>{loopOpen('p_leak','twist');return !lp.l[0].second}));
  // whichever question it is, its pictures can be drawn
  ok('every one can be drawn again',await ev(()=>{const bad=[];for(const id in MORE.loops)for(const l of [1,2,3])for(const t of loopTurns(id,l)){S.x['loop.miss']={[t.q.th]:id};try{loopOpen('p_leak','twist');loopNext()}catch(e){bad.push(id+l+t.q.rom+e.message)}}S.x['loop.miss']={};closeSheet();return bad.join()})==='');
  // more than two: only two at a time, whichever lesson they're from
  ok('two at most, and one line before them',await ev(()=>{for(const id of ['p_key','p_card','p_rash'])setKeep('loop.miss',{[loopTurns(id,loopLv())[0].q.th]:id});return loopSecond().length})===3);
  ok('and they leave what is remembered alone',!await ev(()=>{const x=Object.keys(MORE.loops).map(id=>{loopTurns(id,1).forEach(t=>setKeep('loop.miss',{[t.q.th]:id}));return id});return x.some(()=>loopSecond().some(t=>t.mem))}));
  await p.close()}});
