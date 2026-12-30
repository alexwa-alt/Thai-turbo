// Paints the people in paint14.js only: node folk2.js && python3 folk.py
const {chromium}=require('playwright'),fs=require('fs');const O=__dirname+'/work/live/';fs.mkdirSync(O,{recursive:true});
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:2000,height:1120}});p.on('pageerror',e=>console.log(e.message));await p.setContent('<style>*{margin:0}svg{display:block}</style><div id=o></div>');
 for(const f of ['parts.js','paint.js','items.js','items2.js','items3.js','items4.js','items5.js','items6.js','items7.js','paint2.js','paint3.js','paint4.js','paint5.js','paint6.js','paint7.js','paint12.js','paint14.js'])await p.addScriptTag({path:__dirname+'/'+f});
 const spr=await p.evaluate(()=>Object.fromEntries(Object.keys(FOLK2).map(k=>[k,SPR5[k].slice(0,4)])));fs.writeFileSync(O+'folk.json',JSON.stringify(spr));
 for(const k in spr){const [w,h]=spr[k];await p.evaluate(({k,w,h})=>{const s=SPR5[k];document.querySelector('#o').innerHTML=`<svg width=${w} height=${h} viewBox="0 0 ${w} ${h}"><defs>${DEFS}</defs><g transform="translate(${s[2]} ${s[3]})">${s[4]()}</g></svg>`},{k,w,h});await p.screenshot({path:O+k+'.png',omitBackground:true,clip:{x:0,y:0,width:w,height:h}})}
 await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
