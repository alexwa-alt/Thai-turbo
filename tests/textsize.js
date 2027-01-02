// The Text size setting (src/15c-text-size.js): chosen in the Menu, writing grows as far as twice the size, it is kept on the device and in place before the game's code arrives, and nothing sticks out sideways.   node textsize.js
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{for(const phone of [true,false]){const name=phone?'phone':'laptop';
 const g=await open({phone,state:seed({words:['maa','bpai','dee','gai','kai'],earn:50})}),{p}=g;
 const size=s=>p.evaluate(s=>parseFloat(getComputedStyle(document.querySelector(s)).fontSize),s);
 const wide=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&(!document.querySelector('#sheet[open]')||document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1));
 const pick=async v=>{await p.click('header [data-act=menu]');await g.act('text-size-open');await g.act('text-size',`[data-v="${v}"]`)};
 ok(name+': standard to begin with',await size('body')===16&&await size('.q h2')<40);
 const head=await size('header h1 button'),title=await size('.q h2');
 for(const v of [1.25,1.5,1.75,2]){await pick(v);ok(`${name}: ${v*100}% grows the writing`,await size('body')===16*v&&await size('#body .lead')===17*v,await size('body'));ok(`${name}: ${v*100}% fits the screen`,await wide());await g.act('menu');ok(`${name}: ${v*100}% the Menu fits and names the size`,await wide()&&(await g.text()).includes(v*100+'%'));await g.act('close');
  for(const t of ['learn','explore','mine','today']){await p.click(`#tabs [data-id=${t}]`);await p.waitForTimeout(200);ok(`${name}: ${v*100}% ${t} fits`,await wide())}}
 ok(name+': headings stop at 48px and never shrink',await size('.q h2')===Math.max(title,Math.min(title*2,48)),await size('.q h2'));
 ok(name+': the bar along the top stays as it was',await size('header h1 button')===head);
 await g.shot('textsize-'+name);
 await p.reload();await p.waitForTimeout(800);ok(name+': still 200% after coming back',await size('body')===32);
 ok(name+': and it is set before the game’s code',await p.evaluate(()=>document.documentElement.style.getPropertyValue('--ts')==='2'&&document.documentElement.hasAttribute('data-big')));
 await pick(1);ok(name+': and back to standard',await size('body')===16&&await p.evaluate(()=>localStorage.getItem('naa-dee-text'))===null);}});
