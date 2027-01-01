// Paints the fisherman who rows down the river on the home picture (src/62b-fisherman.js): node rower.js && python3 rower.py
// Two parts side by side in one picture, 540 by 250: the boat with his legs (360 wide), then the rest of him with his oar (180 wide).
// Both are drawn round the same point, the middle of the boat at the water. He faces left, the way the water runs.
const {chromium}=require('playwright'),fs=require('fs');const O=__dirname+'/work/live/';fs.mkdirSync(O,{recursive:true});
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:540,height:250},deviceScaleFactor:1.5});p.on('pageerror',e=>console.log(e.message));await p.setContent('<style>*{margin:0}svg{display:block}</style><div id=o></div>');
 for(const f of ['parts.js','paint.js','items.js','items2.js','items3.js','paint2.js','paint3.js'])await p.addScriptTag({path:__dirname+'/'+f});
 await p.evaluate(()=>{const skin='#c08a5e',indigo='#3f6390',indigoD='#2f4c74',sand='#d8bd8c';
  const boat=f('woodD','M-170-46C-120-26-60-20 0-20C64-20 116-28 160-54C140-22 90-6 0-6C-80-6-140-16-170-46Z',{line:K})
   +f(sand,'M96-92L124-88L118-14H100L104-58L92-14H74L82-70Z')+f(skin,'M100-34L119-32L118-10H100ZM78-32L95-32L92-10H74Z')
   +f('straw','M-74-14C-84-40-72-50-50-50S-18-40-26-14Z')+line('M-79-30H-22M-76-40H-24M-64-49V-14M-50-50V-14M-36-49V-14','#8a5a2c',1.8)+f('#e8e0cc','M-70-50Q-50-60-30-50Q-50-44-70-50Z')
   +f('#7fa9a3','M-8-14C-10-30 10-38 26-30C42-34 50-22 48-14Z')+line('M-2-22L14-32M8-16L34-30M24-16L44-26M2-30L16-16M18-34L36-16',G,1.4)
   +line('M-134-30V-74Q-134-84-124-84',K,3.4)+f('gold','M-130-82H-116L-113-62H-133Z',{line:K,w:2})+line('M-123-88V-82',K,2.4)
   +f('wood','M-172-48C-126-22-70-12 0-12C70-12 122-22 162-56L168-48C150 2 104 26 0 28C-96 28-146 4-172-48Z',{line:K})+line('M-150-22C-96 6-50 8 0 8C56 8 108 2 148-24',G,2.8);
  const man=f('straw','M34-120L40-125L150-8L144-2Z',{line:K,w:2})+f('wood','M138-10L148-16L186 34L170 44Z',{line:K,w:2})
   +f(indigoD,'M92-138C74-134 62-124 58-108L70-100C76-112 84-118 96-120Z')+f(skin,'M60-110L70-102L56-90L46-98Z')
   +f(indigo,'M78-142C92-150 108-146 114-134C120-118 122-100 120-84H88C90-100 80-120 78-142Z')+f('#b93a2a','M86-94H121V-82H87Z')+line('M92-94V-82M100-94V-82M108-94V-82M116-94V-82','#f2e2c0',1.6)
   +f(skin,'M84-142L98-144V-154H84Z',{none:1})+f(skin,'M100-168C102-154 94-146 84-147C76-148 72-152 72-157L69-160L72-165C74-176 98-180 100-168Z')+line('M77-162h4M74-153q4 2 7 0',K,2)+f('#e9e4da','M96-168C102-164 101-154 97-151L93-158Z',{none:1})
   +f(indigo,'M88-138C100-140 108-130 104-118L82-94L72-103L86-120Z')+f(skin,'M83-102L74-110L58-100L50-109L44-103L56-89Z')
   +f('straw','M44-168L82-198C86-201 90-200 93-197L124-160C98-170 70-174 44-168Z',{line:K})+line('M84-198L64-171M88-199L90-168M90-198L110-165','#8a5a2c',1.6);
  document.querySelector('#o').innerHTML=`<svg width=540 height=250 viewBox="0 0 540 250"><defs>${DEFS}</defs><g transform="translate(180 205)">${boat}</g><g transform="translate(344 205)">${man}</g></svg>`});
 await p.screenshot({path:O+'rower.png',omitBackground:true});await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
