// Something’s wrong in the Menu, the version number, and the notes of what broke.   node wrong.js   (SHOTS=1 keeps pictures)
const {run,seed}=require('./lib.js');
run(async({open,ok,errs})=>{const gate=g=>g.p.evaluate(()=>document.querySelector('#sheet').open?document.querySelector('#sheet').innerText:'');
 const wide=g=>g.p.evaluate(()=>{const b=document.querySelector('#body');return Math.max(b.scrollWidth-b.clientWidth,document.documentElement.scrollWidth-innerWidth)});
 const menu=g=>g.p.click('header [data-act=menu]'),hit=(g,a,x='')=>g.p.click(`#sheet [data-act="${a}"]${x}`);
 for(const phone of [true,false]){const w=phone?'phone':'laptop',g=await open({phone,permissions:['clipboard-read','clipboard-write'],state:seed({x:{'ok.age':{a:1,t:1}}})}),shot=async n=>process.env.SHOTS&&g.p.screenshot({path:`${__dirname}/s-wrong-${w}-${n}.png`});
  await menu(g);ok(w+': the Menu shows the version',/Version \d{4}-\d\d-\d\d · [0-9a-f]{4}/.test(await g.text()));await shot('menu');
  await g.act('wrong');let t=await gate(g);ok(w+': the report opens with the version and where you were',/Something’s wrong/.test(t)&&/Version \d{4}/.test(t)&&/Place: home/.test(t)&&/Recent errors: none/.test(t));ok(w+': nothing sticks out',await wide(g)<=0,await wide(g));
  await hit(g,'flag-why','[data-i="0"]');await g.p.fill('#flagnote','The shop stayed blank');await hit(g,'flag-copy');await g.p.waitForTimeout(150);const c=await g.p.evaluate(()=>navigator.clipboard.readText());await shot('report');
  ok(w+': the copy holds the reason and the note',/SOMETHING’S WRONG/.test(c)&&/Reason: It broke/.test(c)&&/Note: The shop stayed blank/.test(c),c);await hit(g,'flag-shut');ok(w+': and it closes',!await gate(g));
  // something breaks, twice over, and again after the page is opened afresh
  await g.p.evaluate(()=>{setTimeout(()=>{throw new Error('pretend fault')});setTimeout(()=>{throw new Error('pretend fault')});Promise.reject(new Error('pretend promise'))});await g.p.waitForTimeout(200);errs.length=0;
  await g.p.reload();await g.p.waitForTimeout(700);await menu(g);await g.act('wrong');t=await gate(g);ok(w+': what broke is still there after a reload',/pretend fault/.test(t)&&/pretend promise/.test(t),t);
  ok(w+': the same fault is listed once',t.split('pretend fault').length===2);await hit(g,'flag-shut');
  await g.p.evaluate(()=>{for(let i=0;i<9;i++)dispatchEvent(new ErrorEvent('error',{message:'n'+i}))});ok(w+': only the last five are kept',await g.p.evaluate(()=>JSON.parse(localStorage['naa-dee-errors']).length)===5)}});
