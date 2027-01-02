// The children who crowd the counter in the first visit’s noisy scene (src/59b-first-scenes.js). All run to the right. Run: node kids.js && python3 kids.py
const {chromium}=require('playwright'),fs=require('fs');const O=__dirname+'/work/live/';fs.mkdirSync(O,{recursive:true});
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:600,height:700}});p.on('pageerror',e=>{console.log(e.message);process.exit(1)});await p.setContent('<style>*{margin:0}svg{display:block}</style><div id=o></div>');
 for(const f of ['parts.js','paint.js','items.js','items2.js','items3.js','items4.js','items5.js','items6.js','items7.js','paint2.js','paint3.js','paint4.js','paint5.js','paint6.js','paint7.js'])await p.addScriptTag({path:__dirname+'/'+f});
 for(let k=0;k<3;k++){await p.evaluate(k=>{
  // [shirt, shorts or skirt, skin, its shade, which arm is up]
  const [top,low,skin,skd,up]=[['yel','#2c5068','#e2b388','#c58f63',1],['pink','#27695f','#d49a68','#b67a4c',2],['blue','#7d4a6c','#c98d5c','#a96d42',1]][k];
  const leg=(x,r)=>T(x,-78,.8,legOf(skin,'comb',1),r),arm=(x,r)=>T(x,-140,.82,armOf(top,skin),r);
  const hair=k===1?f('hair','M-30-204a19 19 0 1 0 6-34ZM30-210a19 19 0 1 0 4-32Z')+f('hair','M-34-198C-42-258 40-258 34-200C22-232-22-232-34-198Z'):f('hair',k?'M-30-206C-40-250 -14-262 0-248C12-266 44-244 32-214C18-232-14-230-30-206Z':'M-28-208C-34-254 40-258 34-212C22-232 0-230-28-208Z');
  const a=arm(-26,up===2?150:48)+leg(-14,38)+leg(14,-46)
   +f(top,'M-30-140Q-28-154-8-156H10Q30-152 32-138L30-92H-30Z')+f(low,k===1?'M-30-96H30L44-56Q0-44-44-56Z':'M-31-96H31L34-62H6L0-80L-6-62H-34Z')
   +T(0,32,1,headR(skin,skd,''))+T(0,32,1,hair)+arm(24,up===2?-150:-138);
  document.querySelector('#o').innerHTML=`<svg width=600 height=700 viewBox="-150 -320 300 350"><defs>${DEFS}</defs><g>${a}</g></svg>`},k);await p.screenshot({path:O+'kid'+k+'.png',omitBackground:true})}
 await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
