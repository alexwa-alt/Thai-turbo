// On a touch screen a word you can tap in a line of text is 48px tall to a finger, wrapped lines included, and the laptop is left as it was.   node tapheight.js
const {run,seed}=require('./lib.js');
// how many pixels above and below each word's middle actually land on it
const heights=p=>p.evaluate(()=>[...document.querySelectorAll('#body .sub button.w, #body button.rw')].filter(b=>b.getClientRects().length).map(b=>{b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect(),x=r.left+r.width/2,c=r.top+r.height/2;let n=0;for(let y=Math.round(c)-45;y<c+45;y++){const e=document.elementFromPoint(x,y+.5);if(e&&(e===b||b.contains(e)))n++}return n}));
const LINE={th:'วันนี้อากาศร้อนมาก อยากกินน้ำแข็ง',rom:'wan-níi aa-gàad ráwn mâak, yàag gin náam-khǎeng',en:'It is very hot today and I want ice.'};
run(async({open,ok})=>{for(const [name,phone,w] of [['phone',1,390],['narrow',1,320],['laptop',0,1100]]){
 const g=await open({phone:!!phone,state:seed({symbols:80,set:{sp:3,rd:5,me:'m',lvl:'new'}})}),{p,ev}=g;await p.setViewportSize({width:w,height:phone?700:850});
 const check=async what=>{await p.waitForTimeout(700);const h=await heights(p),min=Math.min(...h);
  if(phone)ok(`${name}: ${what}: every word is 48px tall to a finger`,h.length>0&&min>=47,`${h.length} words, shortest ${min}`);else ok(`${name}: ${what}: the mouse target is as it was`,h.length>0&&min<47,`shortest ${min}`);
  ok(`${name}: ${what}: nothing sticks out sideways`,await p.evaluate(()=>document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1))};
 await ev(l=>sheet('x','Lines',tapLine(l)),LINE);await check('a line that wraps');
 await ev(l=>sheet('x','Lines',hardLine(l)),LINE);await check('hidden words');
 await ev(async()=>{await more();readOpen(MORE.chapters[0].id)});await check('a story chapter');
 if(phone){await ev(l=>sheet('x','Lines',tapLine(l)),LINE);const word=p.locator('#body .sub button.w').nth(1),r=await word.boundingBox();
  await p.touchscreen.tap(r.x+r.width/2,r.y-2);await p.waitForTimeout(300);ok(name+': a finger just above a word opens its meaning',await word.getAttribute('aria-expanded')==='true'&&await p.locator('#body .gl:visible').count()===1);await g.shot('tapheight-'+name)}
 await p.context().close()}});
