/* node render.js OUTDIR : save each code-drawn piece as a PNG. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const out=process.argv[2];fs.mkdirSync(out,{recursive:true});const b=await chromium.launch(),p=await b.newPage();
 await p.goto('file://'+path.join(__dirname,'code.html'));
 for(const n of await p.evaluate(()=>Object.keys(DRAW))){const t=Date.now(),u=await p.evaluate(n=>DRAW[n]().toDataURL(),n);
  fs.writeFileSync(path.join(out,'code-'+n+'.png'),Buffer.from(u.split(',')[1],'base64'));console.log(n,Date.now()-t,'ms')}
 await b.close()})();
