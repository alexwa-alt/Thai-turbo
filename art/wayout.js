// Paints the way out of a place (paint18.js) straight into game/art: node wayout.js
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),O=__dirname+'/work/';require('fs').mkdirSync(O,{recursive:true});
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:600,height:600}});p.on('pageerror',e=>console.log(e.message));await p.setContent('<style>*{margin:0}svg{display:block}</style><div id=o></div>');
 for(const f of ['parts','paint','items','items2','items3','items4','items5','items6','items7','paint2','paint3','paint4','paint6','paint8','paint5','paint7','paint9','paint18'])await p.addScriptTag({path:`${__dirname}/${f}.js`});
 for(const k of await p.evaluate(()=>Object.keys(WAYS))){const [w,h]=await p.evaluate(k=>{const [w,h,x,y,a]=WAYS[k];document.querySelector('#o').innerHTML=`<svg width=${w} height=${h} viewBox="0 0 ${w} ${h}"><defs>${DEFS}</defs><g transform="translate(${x} ${y})">${a()}</g></svg>`;return [w,h]},k);
  await p.screenshot({path:`${O}${k}.png`,omitBackground:true,clip:{x:0,y:0,width:w,height:h}});execFileSync('python3',['-c',`from PIL import Image;Image.open('${O}${k}.png').save('${__dirname}/../game/art/${k}.webp',quality=86,method=6)`])}
 await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
