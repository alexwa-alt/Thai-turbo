// The help screen for a device with no Thai voice (src/06d).   node voice-help.js [folder for screenshots]
const {run,seed}=require('./lib.js');const dir=process.argv[2];
run(async({open,ok})=>{
 for(const o of [{phone:true,n:'phone'},{phone:true,dark:true,n:'phone-dark'},{n:'laptop'}]){
  const g=await open({...o,state:seed()}),{p}=g,T=o.n+' ';
  const shot=async n=>{if(dir){await p.evaluate(()=>document.querySelector('#toast').classList.remove('on'));await p.waitForTimeout(600);await p.screenshot({path:`${dir}/${o.n}-${n}.png`})}};
  const help=()=>g.ev(()=>!!document.querySelector('#voicehelp')?.open);
  await p.evaluate(()=>{self.keepVoiceHelp=true});
  await g.ev(()=>{Object.defineProperty(navigator,'userAgent',{configurable:true,get:()=>'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)'});soundCheck()});
  ok(T+'no button while a voice works',!await p.$('#sheet [data-act="voice-help"]'));
  await g.ev(async()=>{tts=null;voices=[{name:'x'}];speechSynthesis.speak=u=>u.onerror({error:'x'});noVoiceTold=false;tts={speak:async()=>{},stop:async()=>{}};await say('กา')});
  ok(T+'another voice to turn to: a message, not the help',!await help()&&(await p.innerText('#toast')).includes('Choose another'));
  await g.ev(()=>{tts=null;voices=[];noVoiceTold=false;audioFailed=false;soundCheck()});
  await shot('1-sound-and-voices');
  await g.ev(()=>say('กา'));
  ok(T+'shown when nothing can speak',await help());
  const text=await p.innerText('#voicehelp');
  ok(T+'iPhone steps first, with silent mode',/On an iPhone or iPad[\s\S]*Silent mode may mute/.test(text)&&!text.includes('Install voice data'));
  ok(T+'nothing sticks out sideways',await p.$eval('#voicehelp .vh-body',e=>e.scrollWidth<=e.clientWidth));
  if(o.phone)ok(T+'buttons are tall enough',await p.$$eval('#voicehelp button,#voicehelp summary',l=>l.every(e=>e.getBoundingClientRect().height>=44)));
  await shot('2-help');
  await p.click('#voicehelp summary');ok(T+'other devices are there',(await p.innerText('#voicehelp')).includes('Install voice data'));
  await shot('3-help-others');
  await p.click('#voicehelp [data-act="voice-try"]');await p.waitForTimeout(300);
  ok(T+'says there is still no voice',(await p.innerText('#vh-said')).includes('Still no Thai voice'));
  await p.click('#voicehelp .soft[data-act="voice-close"]');
  ok(T+'closing goes back to where you were',!await help()&&await g.ev(()=>screen==='sound'&&$('#sheet').open));
  await g.ev(()=>say('กา'));ok(T+'not shown a second time by itself',!await help());
  await g.act('voice-help');ok(T+'but can be opened again',await help());
  await p.keyboard.press('Escape');ok(T+'Escape closes only the help',!await help()&&await g.ev(()=>$('#sheet').open));
  await g.act('voice-help');await g.ev(()=>{tts={speak:async t=>{T.said.push(t)},stop:async()=>{}}});
  await p.click('#voicehelp [data-act="voice-try"]');await p.waitForTimeout(300);
  ok(T+'says so once a voice works',(await p.innerText('#vh-said')).includes('all set'));
  await p.click('#voicehelp .top [data-act="voice-close"]');await p.waitForTimeout(400);
  ok(T+'the button goes once a voice works',!await p.$('#sheet [data-act="voice-help"]'));
 }});
