// The end of build.sh. Always: writes store/privacy-policy.html, the policy for the app as a page of its own, with its gaps still marked in [SQUARE BRACKETS].
// With "app" and a folder: makes the app version there and writes nothing else. The tests use this.
// With "app": makes build/app/ and build/privacy-policy.html, with the gaps filled from store/details.json.
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),at=(...p)=>path.join(root,...p),read=f=>fs.readFileSync(at(f),'utf8');
const services=read('src/01a-services.js'),line=/^const OWNER=(\{.*\});$/m,blankOwner=(0,eval)('('+line.exec(services)[1]+')');
const policyHtml=new Function('esc',read('src/74b-privacy.js')+'\nreturn policyHtml')(s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'));
const page=o=>`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Yak Rian: privacy policy</title>
<!-- MADE BY build.sh from src/74b-privacy.js: change it there. The app shows the same words. -->
<style>:root{color-scheme:light dark}body{max-width:42rem;margin:0 auto;padding:24px 20px 60px;font:17px/1.6 system-ui,sans-serif;overflow-wrap:anywhere}h1{font-size:1.7rem;line-height:1.25}h2{font-size:1.2rem;margin:2rem 0 .4rem}li{margin:.35rem 0}</style></head>
<body><h1>Yak Rian: privacy policy</h1>
${policyHtml(true,o,'h2').replace(/<(h2|ul|p)>/g,'\n<$1>').trim()}
</body></html>
`;
const to=process.argv[3]?path.resolve(process.argv[3]):at('build/app');
if(!process.argv[3])fs.mkdirSync(at('store'),{recursive:true}),fs.writeFileSync(at('store/privacy-policy.html'),page(blankOwner));
if(process.argv[2]==='app'){
 const own=!process.argv[3]&&fs.existsSync(at('store/details.json'))?JSON.parse(read('store/details.json')):{},owner={...blankOwner};for(const k in own){if(!(k in owner))throw Error('store/details.json: nothing is called '+k);owner[k]=String(own[k])}
 const once=(s,a,b)=>{const n=s.split(a).length-1;if(n!==1)throw Error(`"${a}" is there ${n} times, not once`);return s.replace(a,()=>b)};
 fs.rmSync(to,{recursive:true,force:true});fs.cpSync(at('game'),to,{recursive:true,filter:f=>!f.startsWith(at('game/snd'))}); // the recording in game/snd may not be used in anything sold
 let js=once(read('game/app.js'),'const APP_VERSION=false;','const APP_VERSION=true;');js=once(js,line.exec(services)[0],`const OWNER=${JSON.stringify(owner)};`);fs.writeFileSync(path.join(to,'app.js'),js);
 let html=once(read('game/index.html'),'content="width=device-width,initial-scale=1"','content="width=device-width,initial-scale=1,viewport-fit=cover"').replace(/<meta name="claude:search"[^>]*>\n?/,'');if(/claude/i.test(html))throw Error('index.html still names Claude');fs.writeFileSync(path.join(to,'index.html'),html);
 if(!process.argv[3])fs.writeFileSync(at('build/privacy-policy.html'),page(owner));
 const gaps=Object.entries(owner).filter(([,v])=>/^\[|^$/.test(v)).map(([k])=>k);console.log(`build/app: ${fs.readdirSync(to,{recursive:true,withFileTypes:true}).filter(f=>f.isFile()).length} files.${gaps.length?` Still to fill in, in store/details.json: ${gaps.join(', ')}.`:''}`)}
