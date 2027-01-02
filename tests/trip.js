// Plays the road trip from the offer after the housewarming to the last night, with a stand-in for Claude. node trip.js [m]   (m = phone)
// Until the painted pictures arrive, it plays a copy of the game in which older pictures stand in for the missing ones.
const QUICK_TAPS=20; // the pause after each turn is off here (pages.js)
const fs=require('fs'),os=require('os'),path=require('path'),G=path.resolve(__dirname,'../game'),phone=process.argv[2]==='m';
const D=fs.mkdtempSync(path.join(os.tmpdir(),'trip-'));process.on('exit',()=>fs.rmSync(D,{recursive:true,force:true}));
const has=f=>fs.existsSync(G+'/art/'+f+'.webp'),read=f=>fs.readFileSync(G+'/'+f,'utf8');
fs.mkdirSync(D+'/art');for(const f of fs.readdirSync(G))if(f!=='art'&&f!=='snd')fs.cpSync(G+'/'+f,D+'/'+f,{recursive:true});for(const f of fs.readdirSync(G+'/art'))fs.symlinkSync(G+'/art/'+f,D+'/art/'+f);
const stand=(a,b)=>{if(!has(a))fs.symlinkSync(`${G}/art/${b}.webp`,`${D}/art/${a}.webp`)},stub=[];
const THINGS={vans:'rodtuu rodtua dtaaraangwelaa chohngkaaidtua maanang grabpaobpee kohngfaag naaligaa',roadside:'bpamnaamman yaangalai maeraeng krueangyon bpaai taangyaeg saalaa kwaai',guest:'bple mung pukao rabiang faichaai gohngfai dtonson gaanaam'},WHO={som:'mint',dam:'dtom',kaeo:'jiab'},ROOM={vans:'garage',roadside:'garage',guest:'hliving'};
const scene=read('scene.js'),places=read('places.js'),hubs=read('hubs.js');
for(const w in WHO)if(!scene.includes(`${w}:{name`)){stand(w,WHO[w]);stub.push(`CAST.${w}={name:PEOPLE.${w}.name};HEADS.${w}=HEADS.${WHO[w]};TALK.${w}=TALK.${WHO[w]};PIC.${w}=PIC.${WHO[w]};`)}
for(const p in THINGS){if(places.includes(` ${p}:{`))continue;for(const d of ['day','night'])for(const t of ['','t-'])stand(`${t}${p}-${d}`,`${t}${ROOM[p]}-${d}`);
 THINGS[p].split(' ').forEach(i=>{if(!scene.includes(`"${i}"`)){stand(i,'graba');stub.push(`PIC.${i}=PIC.graba;`)}});
 stub.push(`PLACED.${p}={list:[${THINGS[p].split(' ').map((i,n)=>`['${i}',${90+n%4*170},${n<4?300:480}]`)}],who:[['${Object.keys(WHO)[Object.keys(ROOM).indexOf(p)]}',860,500]]};`)}
if(!hubs.includes('upcountry')){for(const d of ['day','night'])for(const k of [`t-upcountry-${d}`,...['','-1','-2'].map(n=>`l-upcountry-${d}${n}`)])stand(k,k.replace('upcountry','village'));stub.push(`AREAS.upcountry={name:'Upcountry',rom:'dtàang-jang-wàd',head:'Where upcountry?',unit:'places',line:L('จะแวะที่ไหนก่อนดี','jà wáe têe-nǎi gòhn dee?','Where shall we stop first?'),alt:'x'};AREA_ART.upcountry=AREA_ART.village;TIMES.upcountry=TIMES.village;LIVE.upcountry=LIVE.village;`)}
fs.appendFileSync(D+'/hubs.js','\n'+stub.join('\n'));
let app=read('app.js');if(!/areaOf=id=>[^,]*\.area/.test(app))app=app.replace(/areaOf=id=>([^,]*),/,(m,x)=>`areaOf=id=>PLACES.find(p=>p.id===id)?.area||(${x}),`);fs.writeFileSync(D+'/app.js',app);
process.env.D=D;const {run,seed}=require('./lib.js');
const reply=i=>typeof i==='string'?{outcome:'It worked out.',fixes:[],words:[]}:null;

// Does whatever the open activity asks, the right way, until it is finished.
const solve=async p=>{for(let i=0;i<260;i++){const r=await p.evaluate(()=>{const q=s=>document.querySelector(s),c=s=>{const b=q(s);if(b&&!b.disabled){b.dispatchEvent(new MouseEvent('click',{bubbles:true}));return 1}},all=[NOTES_WORDS,NEW_WORDS,READ_WORDS,...Object.values(PLACE_WORDS)].join('\n').split('\n').map(r=>r.split('|'));
  if(!q('#sheet').open){if(q('#hunt').hidden)return 'closed';const th=q('#hunt .spk').dataset.t.replace(/อยู่ไหน$/,''),w=all.find(r=>r[1]?.replace(/[/*]/g,'')===th);return c(`#scene .thing[data-id="${w[0]}"]`)?'':'cannot find '+th}
  if(q('#body .goods')){if(c('[data-act=order-next]'))return '';const t=q('#body .lines .spk').dataset.t,N=['หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า'];for(const id of [...document.querySelectorAll('#body [data-act=more]')].map(b=>b.dataset.id)){const g=GOODS[id],k=N.findIndex(n=>t.includes(g.th+n+g.cth));for(let z=0;z<=k;z++)c(`#body [data-act=more][data-id=${id}]`)}c('[data-act=order-give]');return q('#body .good')?'':'order not accepted: '+t}
  if(q('#body svg .look')){const th=q('#body .lines .spk').dataset.t,r=Object.values(SPOTS).flatMap(l=>l.map((s,i)=>[s,i])).find(([s,i])=>th.endsWith('อยู่'+s[2])&&q(`#body .look[data-i="${i}"]`)?.getAttribute('aria-label')==='Look '+s[4]);return r&&c(`#body .look[data-i="${r[1]}"]`)?'':'no spot'}
  for(const s of ['job-next','write-show','meet-next','next','spot-next','trace','reveal-say'])if(c(`#body [data-act=${s}]`))return '';
  if(c('#body [data-act=grade][data-r="3"]')||c('#body [data-act=pick][data-ok="1"]')||c('#body [data-act=fault-pick][data-ok="1"]'))return '';return 'stop'});if(r)return r;await p.waitForTimeout(12)}return 'went on for ever'};

// A part of a lesson, to its end, saying yes to everything and choosing the right answers
const {right}=require('./hands.js'),lesson=async g=>{if(await g.p.locator('#body [data-act=loop-go]').count())await g.act('loop-go');for(let i=0;i<120&&await g.ev(()=>screen==='loop');i++){await g.p.waitForTimeout(QUICK_TAPS);if(await g.ev(()=>loopNow().k==='hand'&&lp.at==='ask')){await right(g);continue}
  const r=await g.ev(()=>{const B=(a,x='')=>{const b=[...document.querySelectorAll(`#sheet [data-act="${a}"]${x}`)].find(b=>!b.disabled);b?.dispatchEvent(new MouseEvent('click',{bubbles:true}));return b},b=loopNow();return !!(B('loop-next')||B('loop-said')||B('loop-do')||B('loop-open')||B('loop-had','[data-v="1"]')||B('loop-pick','[data-ok="1"]')||b.tap&&B('loop-tap',`[data-id="${b.tap}"]`))});if(!r)return 'stuck at '+await g.ev(()=>loopNow().k)}return await g.ev(()=>screen==='loop')?'went on for ever':''};

run(async({open,ok})=>{const eps=17,party={e:eps,s:-1,n:0,alt:null,k:[],t:5};
 const g=await open({phone,reply,state:seed({st:{party},words:['suea','kwaai'],days:{'2026-12-01':{'hliving.hunt':1,'mall.hunt':1,'clinic.hunt':1,'hbed.where':1}},talks:{p_toast:{n:1,t:5}}})}),{p}=g,shot=(n,x=g)=>x.shot('trip-'+(phone?'m-':'')+n);
 const card=()=>p.innerText('#story');p.setDefaultTimeout(12000);p.setDefaultNavigationTimeout(30000);
 ok('offered once the housewarming is over',/Dtây has a week off/.test(await card())&&/A new story/i.test(await card()));await p.waitForTimeout(800);await shot('offer');
 let last='',talks=[],wide=0;const NAMES={},steps=new Set();
 for(let i=0;i<150;i++){const s=(await g.st()).st.trip;if(s?.e>=9)break;const key=JSON.stringify(s);if(key===last){ok('moves on',0,key+await card());break}last=key;
  wide+=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);await p.click('#story [data-act=story]');await p.waitForTimeout(60);
  if(await p.locator('#body [data-act=story-start]').count()){const t=await g.text(),e=(await g.st()).st.trip.e;NAMES[e]=await p.innerText('#st');if(!e||e===3||e===6)await shot('intro'+e);if(e===1)ok('old activities have to be done again',!await p.locator('#body .steps .did').count(),t.slice(0,80));await g.act('story-start');await p.waitForTimeout(60)}
  else if(await p.locator('#body [data-act=story-end]').count()){const e=s.e;if(e===0)ok('nobody is invited to a party that is over',!/party/.test(await g.text()));await shot('end'+e);await g.act('story-end',':not([data-stop])');await p.waitForTimeout(60);if(e===8)break;await p.click('.top [data-act=close]');continue}
  if(await g.ev(()=>taleStep()?.t==='loop')){steps.add('Lesson');const r=await lesson(g);if(r){ok('the lesson plays',0,r);break}await p.click('.top [data-act=close]');continue}
  if(await p.locator('#body [data-act=talk-now]').count()){await g.act('talk-now');await p.waitForTimeout(40)}
  if(await p.locator('#line').count()){const n=await p.innerText('#st');talks.push(n);if(talks.length===3||n==='Tell us everything')await shot('chat'+talks.length);await p.fill('#line','ขอโทษครับ');await g.act('send');await p.waitForTimeout(100);await g.act('debrief');await p.waitForTimeout(120);await p.click('.top [data-act=close]');continue}
  const kind=await p.evaluate(()=>document.querySelector('#sheet').open?document.querySelector('#st').textContent.replace(/ \d.*/,''):'Hunt');if(!steps.has(kind)){steps.add(kind);await p.waitForTimeout(300);await shot('step-'+kind.split(' ')[0])}
  const r=await solve(p);if(!/^(stop|closed)$/.test(r)){ok('activity works',0,kind+': '+r);break}if(await p.locator('#sheet[open]').count())await p.click('.top [data-act=close]')}
 ok('ten story conversations, each reached once',talks.length===10&&new Set(talks).size===10,talks.join(' | '));ok('nine episodes',Object.keys(NAMES).length===9,Object.values(NAMES).join(' | '));ok('a mix of activities',steps.size>=4,[...steps].join(' | '));ok('never wider than the screen',!wide);
 await p.waitForTimeout(700);await shot('last');const end=await g.text();ok('the last night, with the people from this story',/The last night/.test(end)&&/Lung Dam/.test(end)&&!/karaoke/.test(end));
 const a=await g.st();ok('saved: trip finished, housewarming untouched',a.st.trip.e===9&&a.st.party.e===eps);await p.click('.top [data-act=close]');ok('the café is offered next',/Pêe Wǎan has quit her job/.test(await card()));
 const pr=await p.evaluate(()=>T.prompts.filter(Array.isArray).map(x=>x[0].content)),of=k=>pr.find(x=>x.includes(k))||'';
 ok('characters know this story, not the other one',/You bought it/.test(of('three bird-watchers to the wrong one'))&&!/planning a housewarming/.test(pr.join()));ok('the last talk knows the whole trip',/counted your backpack/.test(of('at the campfire'))&&/green mangoes/.test(of('at the campfire')));
 await p.click('header [data-act=menu]');ok('the Menu lists both as finished',(await p.locator('#body [data-act=story-log]').allInnerTexts()).filter(t=>/Finished/.test(t)).length===2);
 await g.act('story-log','[data-id=party]');await g.act('story-party');ok('the party picture has no trip people in it',!/Lung Dam|Bpâa Gâew/.test(await g.text()));
 await p.click('.top [data-act=close]');await p.click('header h1 button');await p.click('#home [data-act=area][data-id=upcountry]');ok('three places upcountry',await p.locator('#home .cards [data-act=go]').count()===3);await p.waitForTimeout(500);await shot('area');
 for(const id of ['vans','roadside','guest']){await p.click(await p.locator('#home').isHidden()?`#places [data-id=${id}]`:`#home [data-id=${id}]`);await p.waitForTimeout(50);await p.click('#visit [data-act=visit-talk]');const c=await p.locator('#body [data-act=talk]').count();ok(id+' has its own conversations as well',c>=3,c);await p.click('.top [data-act=close]')}

 // Starting the trip from the Menu halfway through the housewarming, and going back again
 const h=await open({phone,reply,state:seed({st:{party:{e:10,s:1,n:2,alt:null,k:[],t:5}}})}),q=h.p,menu=async id=>{await q.click('header [data-act=menu]');await h.act('story-log',`[data-id=${id}]`)};
 ok('the housewarming comes first',/housewarming/i.test(await q.innerText('#story')));await menu('trip');ok('the trip can be opened early',/Start the story/.test(await h.text())&&!/Guest list/.test(await h.text()));await shot('early',h);await h.act('story-on');await q.waitForTimeout(80);ok('and begins',await q.innerText('#st')==='A week off');await h.act('story-start');await q.waitForTimeout(50);
 await q.reload();await q.waitForTimeout(500);ok('the choice is remembered',/road trip/i.test(await q.innerText('#story')));
 await q.click('header [data-act=menu]');ok('the other one is paused',/Paused in chapter \d/.test(await q.innerText('#body [data-act=story-log][data-id=party]')));await h.act('story-log','[data-id=party]');await h.act('story-on');await q.waitForTimeout(80);const b=await h.st();ok('back to the housewarming where it was',b.st.party.e===10&&b.st.party.n===2&&b.st.trip.e===0);
 ok('shared words and comparisons are joined in',await q.evaluate(()=>ALSO.vans.includes('naaligaa')&&ALSO.clinic.includes('aicough')&&ALSO.clinic.includes('malaengtohd')&&LINKS.some(g=>g.title==='Giving directions')));
 const bad=await q.evaluate(()=>{const ids=new Set([NOTES_WORDS,NEW_WORDS,...Object.values(PLACE_WORDS)].join('\n').split('\n').map(r=>r.split('|')[0]));return [...Object.values(TRIP_ALSO).flat(),...TRIP_LINKS.flatMap(g=>g.m.map(x=>x.id)),...['vans','roadside','guest'].flatMap(p=>PLACED[p].list.map(x=>x[0]))].filter(x=>!ids.has(x))});ok('every shared or painted word exists',!bad.length,bad);
});
