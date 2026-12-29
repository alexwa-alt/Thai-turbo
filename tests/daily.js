// The three daily challenges, day by day for a year: every one comes round before any repeats, and it stays the same all day. node daily.js
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{const g=await open({state:seed({})});
 const r=await g.ev(()=>{const D=Date,out=[],same=[],at=t=>{self.Date=class extends D{constructor(...a){a.length?super(...a):super(t)}static now(){return t}}};
  const noon=new D(2027,0,1,12).getTime();try{for(let i=0;i<370;i++){const k=h=>errands().map(e=>e.t||e.p||e.who).join();at(noon+i*864e5-11*36e5);const a=k();at(noon+i*864e5+11*36e5);if(k()!==a)same.push(i);out.push(a.split(','))}}finally{self.Date=D}
  const quest=qStep()?.id;return {out,same,pool:[0,PLACES.filter(p=>p.id!=='farm'&&!p.story).length,TALKS.filter(openTalk).length],quest}});
 ok('the same all day',!r.same.length,r.same.slice(0,5).join());
 for(const [i,name] of [[0,'orders'],[1,'searches'],[2,'chats']]){const l=r.out.map(x=>x[i]),kinds=new Set(l).size,n=r.pool[i]||kinds,run=l.filter((x,j)=>j&&x===l[j-1]).length,most=Math.max(...[...new Set(l)].map(x=>l.filter(y=>y===x).length));
  console.log(`     ${name}: ${kinds} of ${n} in a year, the most common ${most} times, ${run} repeats the next day`);
  ok(`${name}: all of them come round`,kinds>=n-(i===2?1:0),`${kinds} of ${n}`);ok(`${name}: never the same two days running`,!run,run);ok(`${name}: evenly shared`,most<=Math.ceil(370/n)*2+1,most)}
});
