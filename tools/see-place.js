// Screenshots a place as a player sees it: node tools/see-place.js [--phone] [--time day|jade|sunset|night] <id> [<id> …]
// An id is a place (hliving, bank, super, market …) or an area (house, town, village, upcountry). Pictures go to build/see/<id>.png.
// Use this, never a file in game/art/: a room on screen is put together as it runs (the view behind the window, the lit painting
// with its side walls and ceiling, then the things and people), so no one file holds it. A browser with no graphics chip, like
// this one, is normally given the plain flat painting instead; the switches below ask for the real thing.
const fs=require('fs'),path=require('path'),{run,seed}=require('../tests/lib.js');
const args=process.argv.slice(2),take=f=>{const i=args.indexOf(f);return i<0?null:args.splice(i,f==='--phone'?1:2)},phone=!!take('--phone'),time=take('--time')?.[1]||'day',out=path.join(__dirname,'../build/see');
if(!args.length){console.error('Name at least one place or area, for example: node tools/see-place.js hliving bank');process.exit(1)}
run(async({open,ok})=>{fs.mkdirSync(out,{recursive:true});
 const g=await open({phone,state:seed({set:{sp:4,lvl:'good',me:'m',still:false}})});
 await g.ev(()=>{self.glowAnyway=1;litSlow=litNone=areaSlow=glowSlow=false});
 for(const id of args){
  const kind=await g.ev(id=>AREAS[id]?'area':PLACES.some(p=>p.id===id)?'place':'',id);
  if(!kind){ok(id+': no such place or area',false,await g.ev(()=>[...Object.keys(AREAS),...PLACES.map(p=>p.id)].join(' ')));continue}
  await g.ev((id,kind,time)=>{skySet({look:time,rain:0});kind==='area'?goHome(id):goPlace(id)},id,kind,time);
  const ready=kind==='area'?'.hero .live canvas':'#scene:is(.roomlit,.outlit) .litcv.on';
  const live=await g.p.waitForSelector(ready,{timeout:60000}).then(()=>true,()=>false);
  await g.p.waitForTimeout(2500); // the fade in
  const file=path.join(out,id+'.png');await g.p.locator(kind==='area'?'.hero':'#scene').first().screenshot({path:file});
  ok(id+(live?': '+file:': only the plain painting came up, so do not trust '+file),live);
 }
});
