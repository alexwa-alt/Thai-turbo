// Every place has a way out: a door or a signpost that leads back to the page of its area.   node wayout.js
const {run,seed}=require('./lib.js');
run(async({ok,open})=>{await Promise.all([[true,false],[false,true]].map(async([phone,dark])=>{const T=phone?'phone':'laptop, dark, everything bought',g=await open({phone,dark,state:seed({set:{sp:4,lvl:'good',me:'m'}})}),p=g.p,bad=[];
  if(!phone)await g.ev(()=>{for(const h of HOMEWARE)S.own[h.id]=1;save()});
  const all=await g.ev(()=>PLACES.map(x=>[x.id,areaOf(x.id),AREAS[areaOf(x.id)].name]));
  for(const [id,area,name] of all){await g.ev(id=>goPlace(id),id);await p.waitForTimeout(60);const way=p.locator('#scene .wayout');if(await way.count()!==1){bad.push(id+' has '+await way.count());continue}
   if(await way.getAttribute('aria-label')!=='Way out: back to '+name)bad.push(id+' name');
   // how much of it can really be tapped, once people and things are standing in front
   await g.ev(()=>$('#scene .wayout').scrollIntoView({block:'center',inline:'center'}));await p.waitForTimeout(150); // the arrow at the edge of the picture goes once you reach the end
   const look=()=>g.ev(()=>{const w=$('#scene .wayout');const r=w.getBoundingClientRect(),hits=[];for(let y=1;y<24;y++)for(let x=1;x<12;x++){const X=r.left+r.width*x/12,Y=r.top+r.height*y/24;if(document.elementFromPoint(X,Y)?.closest('.wayout,.waysign'))hits.push([X,Y])}
    const s=$('#scene .waysign text').getBoundingClientRect(),read=[.1,.3,.5,.7,.9].filter(k=>document.elementFromPoint(s.left+s.width*k,s.top+s.height/2)?.closest('.wayout,.waysign')).length;const b=$('#scene .waysign rect').getBoundingClientRect(),pic=$('#scene').getBoundingClientRect(),whole=$('#scene .waysign text').textContent==='taang-òhg'&&b.left>=pic.left-2&&b.right<=pic.right+2;const over=[.1,.3,.5,.7,.9].map(k=>document.elementFromPoint(s.left+s.width*k,s.top+s.height/2)).filter(e=>e&&!e.closest('.wayout,.waysign')).map(e=>e.outerHTML.slice(0,90));return {whole,n:hits.length,at:hits[hits.length>>1],read,over}});let spot=await look();for(let i=0;i<20&&spot.read<5;i++){await p.waitForTimeout(150);spot=await look()}
   if(spot.n<30)bad.push(`${id} only ${spot.n} of 253`);if(!spot.whole)bad.push(id+' sign cut off');if(spot.read<5)bad.push(id+' sign covered '+spot.read+' '+spot.over[0]);if(!spot.at)continue;
   await p.mouse.click(...spot.at);await p.waitForTimeout(60);const r=await g.ev(()=>[place,area]);if(r[0]!=='home'||r[1]!==area)bad.push(id+' went to '+r)}
  ok(`${T}: all ${all.length} places have one, and it leads to the right page`,!bad.length,bad.join('; '));
  await g.ev(()=>goPlace('cafe'));await p.focus('#scene .wayout');await p.keyboard.press('Enter');ok(T+': works from the keyboard',await g.ev(()=>place==='home'&&area==='town'));
  await g.ev(()=>startHunt('super',3));ok(T+': not there while you’re looking for things',await p.locator('#scene .wayout').count()===0);await p.click('#hunt [data-act=hunt-stop]');await p.waitForTimeout(100);ok(T+': and back afterwards',await p.locator('#scene .wayout').count()===1);await p.close()}))});
