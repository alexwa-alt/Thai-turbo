// The road trip's pictures: the fourth area on the home screen, its three places, their people, and the pictures' files.
// Works before the trip's words exist: it then plays with a copy of the game that has stand-in words.
const fs=require('fs'),path=require('path'),os=require('os');const G=process.env.D||path.join(__dirname,'../game');
const WANT={vans:'rodtuu rodtua dtaaraangwelaa chohngkaaidtua maanang grabpaobpee kohngfaag naaligaa',roadside:'bpamnaamman yaangalai maeraeng krueangyon bpaai taangyaeg saalaa kwaai',guest:'bple mung pukao rabiang faichaai gohngfai dtonson gaanaam'},WHO={vans:'som',roadside:'dam',guest:'kaeo'};
let made='';if(!/id:'vans'/.test(fs.readFileSync(G+'/trip.js','utf8'))){made=fs.mkdtempSync(os.tmpdir()+'/upcountry-');for(const f of fs.readdirSync(G))if(f!=='trip.js')fs.symlinkSync(path.join(G,f),made+'/'+f);
 fs.writeFileSync(made+'/trip.js',`const TRIP_LINKS=[],TRIP_GLOSS='';`+Object.entries(WANT).map(([p,l])=>`PLACE_WORDS.${p}=${JSON.stringify(l.split(' ').filter(i=>!['naaligaa','kwaai','gaanaam'].includes(i)).map(i=>`${i}|ก|{g:ก}aa|${i}|||||`).join('\n'))};PEOPLE.${WHO[p]}={name:'X',role:'X',place:'${p}'};PLACES.push({id:'${p}',name:'${p}',rom:'x',at:'x'});TALKS.push({id:'${p}',who:'${WHO[p]}',title:'X',words:[],goal:'X',brief:'X',open:L('ก','gaa','X')});`).join(''));process.env.D=made;process.on('exit',()=>fs.rmSync(made,{recursive:true,force:true}))}
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{for(const phone of [false,true])for(const dark of [false,true]){const n=(phone?'phone':'laptop')+(dark?' night':' day');const g=await open({phone,dark,state:seed({words:Object.values(WANT).join(' ').split(' ')})}),{p}=g;
  const wide=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),broken=()=>p.evaluate(()=>[...document.querySelectorAll('img,image')].filter(i=>{const u=i.getAttribute('src')||i.getAttribute('href');return /undefined$/.test(u)||u?.startsWith('data:image/gif')||i.naturalWidth===0&&i.complete}).length);
  await p.click('#tabs [data-id=explore]');const cards=await p.evaluate(()=>[...document.querySelectorAll('.cards.areas button')].map(b=>{const r=b.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top),Math.round(r.width)]}));
  ok(n+': three areas, '+(phone?'one above another':'side by side'),cards.length===3&&new Set(cards.map(c=>c[phone?0:1])).size===1,JSON.stringify(cards));ok(n+': home fits',await wide());
  await p.click('#home [data-act=area][data-id=upcountry]');await p.waitForFunction(()=>document.querySelector('#home .live').dataset.shown==='upcountry',null,{timeout:20000});await p.waitForLoadState('networkidle');
  ok(n+': area pictures',await broken()===0&&await wide());ok(n+': three place cards',await p.locator('#home .cards [data-act=go]').count()===3);
  for(const pl in WANT){await p.evaluate(x=>goPlace(x),pl);await p.waitForFunction(()=>SPRITE.kaeo&&document.querySelector('#scene .live img'),null,{timeout:20000});await p.waitForLoadState('networkidle');
   ok(`${n}: ${pl} pictures`,await broken()===0&&await wide(),await broken());
   const r=await p.evaluate(()=>{const pan=document.querySelector('.pan');pan.style.scrollBehavior='auto';const out={};
    for(const t of document.querySelectorAll('#scene .thing')){const c=t.getBoundingClientRect(),o=pan.getBoundingClientRect();pan.scrollLeft+=c.left+c.width/2-o.left-o.width/2;const b=t.getBoundingClientRect();let hits=0,all=0;
     for(let y=b.top+3;y<b.bottom;y+=6)for(let x=b.left+3;x<b.right;x+=6){all++;if(document.elementFromPoint(x,y)?.closest('.thing')===t)hits++}out[t.dataset.id]=hits*36}
    const T=[...document.querySelectorAll('#scene .tag')].map(e=>e.getBoundingClientRect()).filter(b=>b.width);const s=document.querySelector('#scene').getBoundingClientRect();
    return {out,tags:T.length,over:T.flatMap((a,i)=>T.slice(i+1).filter(b=>a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1)).length,off:T.filter(b=>b.left<s.left-1||b.right>s.right+1||b.bottom>s.bottom+1).length}});
   const ids=WANT[pl].split(' ');ok(`${n}: ${pl} has its eight things, each with room for a finger`,ids.every(i=>r.out[i]>=1200),JSON.stringify(r.out));ok(`${n}: ${pl} labels apart and inside`,r.tags>=8&&!r.over&&!r.off,JSON.stringify([r.tags,r.over,r.off]));
   ok(`${n}: ${pl} person`,await p.locator(`#scene [data-who="${WHO[pl]}"]`).count()===1&&/viewBox/.test(await p.evaluate(w=>FACE(w),WHO[pl])));}
  await p.close()}
 const files=fs.readdirSync(path.join(__dirname,'../game/art')).filter(f=>/^[lt]-(vans|roadside|guest|upcountry)-/.test(f));ok('every picture comes in all its times of day, and none is left over: 12 paintings and 10 cards',files.length===22,files.length)});
