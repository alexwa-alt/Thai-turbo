// Contact sheets of a transition page at chosen moments, plus draw time. Look at every sheet.
//   NODE_PATH=$(npm root -g) node shots.js page.html '[[demo,[seconds,...]],...]' outdir
// The page must provide window.seek(demo,seconds) and window.render(seconds), and draw on <canvas id="c">.
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),crypto=require('crypto');
(async()=>{const [page,list,out='shots']=process.argv.slice(2);if(!page||!list){console.log('usage: node shots.js page.html \'[[0,[1,5,9]]]\' outdir');process.exit(1)}
fs.mkdirSync(out,{recursive:true});const S=JSON.parse(list),b=await chromium.launch(),p=await b.newPage({viewport:{width:900,height:520}}),errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto('file://'+path.resolve(page));const shots=[];
for(const [i,ts] of S)for(const t of ts)shots.push({i,t,u:await p.evaluate(([i,t])=>{seek(i,t);return document.getElementById('c').toDataURL('image/jpeg',.82)},[i,t])});
const ms=await p.evaluate(ids=>ids.map(i=>{seek(i,0);const t0=performance.now();for(let k=0;k<60;k++)render(k*.2);document.getElementById('c').getContext('2d').getImageData(0,0,1,1);return +((performance.now()-t0)/60).toFixed(1)}),S.map(s=>s[0]));
for(let k=0;k*8<shots.length;k++){const part=shots.slice(k*8,k*8+8);await p.setViewportSize({width:1602,height:Math.ceil(part.length/2)*378});
 await p.setContent('<body style="margin:0;background:#333;display:grid;grid-template-columns:repeat(2,800px);gap:2px;font:16px sans-serif">'+part.map(s=>`<div style="position:relative"><img width=800 src="${s.u}"><b style="position:absolute;left:4px;top:4px;color:#fff;background:#000a;padding:0 5px">${s.i} @ ${s.t}s</b></div>`).join(''));
 await p.waitForTimeout(250);await p.screenshot({path:`${out}/sheet${k}.png`})}
console.log('errors:',errs.length?errs:'none','| ms per frame:',ms.join(' '),'| pictures:',crypto.createHash('md5').update(shots.map(s=>s.u).join('')).digest('hex'));await b.close()})();
