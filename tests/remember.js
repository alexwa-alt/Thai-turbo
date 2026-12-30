// What they remember at the housewarming (storyParty in src/08, lines in data/remember.js): only what the save shows, from someone who is there, once each.
const {run,seed}=require('./lib.js');
const st=(e,k=[])=>({party:{e,s:-1,n:0,alt:null,k,t:5}}), mistakes={corridor:1,buffalo:1,toolbox:1,hat:'no',socks:'yes',cat:1,dance:1,fish:1,t:5};
run(async({open,ok})=>{for(const [name,phone,dark] of [['phone',1,0],['laptop',0,0],['phone dark',1,1],['laptop dark',0,1]]){
 const g=await open({phone:!!phone,dark:!!dark,state:seed({st:st(17),q:{q:9,s:-1,n:0},x:{'loop.did':mistakes}})}),{p,ev,act}=g;
 await ev(()=>storyParty('party'));await p.waitForTimeout(900);
 const rows=p.locator('#sheet .log .them');const n=await rows.count();
 ok(name+': three to five memories under the picture',/What they remember/.test(await g.text())&&n>=3&&n<=5,n);
 ok(name+': each beside a face',await rows.locator('.face').count()===n);
 ok(name+': nothing sticks out',await p.evaluate(()=>{const b=document.querySelector('#body');return b.scrollWidth<=b.clientWidth}));
 await g.shot('remember-'+name.replace(' ','-'));
 await p.evaluate(()=>document.querySelector('#body h3').scrollIntoView());await g.shot('remember-'+name.replace(' ','-')+'-lines');
 if(name==='phone'){
  // many parties, and every line checked against the save it came from
  const many=(times=300)=>ev(times=>{const g=guests(),all=[];for(let i=0;i<times;i++){const l=partyMemories(g);all.push({l,bad:l.length>5||new Set(l.map(x=>x[0])).size!==l.length||l.some(x=>!g.includes(x[0])||!x[1]||/[{}]|undefined/.test(x[1]))})}return {bad:all.filter(a=>a.bad).length,least:Math.min(...all.map(a=>a.l.length)),said:[...new Set(all.flatMap(a=>a.l.map(x=>x[1])))],g}},times);
  const has=(r,re)=>r.said.some(t=>re.test(t));
  let r=await many();ok('one each, from a guest, filled in',!r.bad&&r.least>=3,JSON.stringify([r.bad,r.least]));
  ok('every slip comes up sooner or later',[/corridor/,/buffalo/,/in boots/,/pink hat/,/rest of your socks/,/checks every chair/,/go dancing|dancing, in the park/,/fish/].every(re=>has(r,re)));
  ok('the choice you made, not the other one',has(r,/has come in the pink hat/)&&!has(r,/hat suited you|hid those pink socks/));
  // no mistakes: things done well, from what is saved
  await ev(()=>{delete S.x['loop.did'];S.talks={p_key:{n:3,t:5},p_train:{n:2,sk:1,t:5}};S.own={puangmaalai:5,giitaa:6};S.days={'2026-12-01':{},'2026-12-02':{},'2026-12-03':{},'2026-12-04':{}};S.x['coins.paid']={by:{puangmaalai:1,giitaa:340},t:5}});
  r=await many(600);ok('no mistakes: still three to five',!r.bad&&r.least===5);
  ok('and none of the slips',!has(r,/corridor|buffalo at the end|in boots|pink hat|your socks|pink socks|every chair|go dancing|about fish|brought you a fish/));
  ok('finished story, shopping, haggling, days and chats all come up',[/whole thing through/,/bought 2 things/,/less than the asking price/,/on 4 different days/,/Naen says the two of you have had 3 proper chats/].every(re=>has(r,re)),r.said.join(' | '));
  ok('a talk you skipped is not a chat',!has(r,/Maa-ná says the two of you/));
  ok('at least six things done well',r.said.length>=6,r.said.length);
  // a little played: nothing that didn't happen
  await ev(()=>{S.st={party:{e:3,s:-1,n:0,alt:null,k:['parcel'],t:5}};S.q={q:0,s:-1,n:0};S.talks={};S.own={};S.days={};delete S.x['coins.paid'];S.x['loop.did']={hat:'yes',cat:1,t:5}});
  r=await many();ok('only the parts played, by people who are there',!r.bad&&r.said.length===2&&has(r,/own flat/)&&has(r,/found your way back/),r.said.join(' | '));
  await ev(()=>{S.st={};delete S.x['loop.did']});r=await many(20);ok('nothing played, nothing remembered',!r.bad&&!r.said.length);
  await ev(()=>{delete MORE.remember;storyParty('party')});ok('without the lines the party still opens',/housewarming/i.test(await p.innerText('#sheet h2'))&&!/What they remember/.test(await g.text()));
  // before more.js has come: it says so, then shows the party
  await ev(()=>{closeSheet();S.st={party:{e:17,s:-1,n:0,alt:null,k:[],t:5}};self.keptMORE=self.MORE});
  ok('before the content has arrived it waits, then opens',await ev(()=>{const m=self.MORE,c=cafeHere;self.MORE=undefined;cafeHere=false;let done;try{done=storyParty('party')}catch(e){return e.message}const w=screen;self.MORE=m;cafeHere=c;return w})==='wait');
 }
 await p.close()}});
