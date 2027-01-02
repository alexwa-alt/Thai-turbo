// The clickable grammar checklist (tools/grammar-page.js): made from the file, filters, search, opening and closing.
const {execFileSync}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
const {chromium}=(require('./pages.js'),require('playwright'));
(async()=>{
 const out=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'gp-')),'g.html');let bad=0;
 const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'ok  ':'FAIL',n,x)};
 console.log(String(execFileSync('node',[path.join(__dirname,'../tools/grammar-page.js'),out])).trim());
 const md=fs.readFileSync(path.join(__dirname,'../docs/learning/grammar-checklist.md'),'utf8');
 const [,yes,part,no,all]=md.match(/\*\*(\d+) covered, (\d+) partly, (\d+) not yet\*\*, out of (\d+)/).map(Number);
 const b=await chromium.launch(),errs=[];
 for(const [name,viewport,colorScheme] of [['phone',{width:390,height:844},'light'],['laptop',{width:1100,height:850},'dark']]){
  const p=await b.newPage({viewport,colorScheme});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
  await p.goto('file://'+out);
  const shown=()=>p.locator('.topic:visible').count(),open=()=>p.locator('.chapter[open]').count(),wide=()=>p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  ok(name+' starts closed',await open()===0&&await shown()===0);
  ok(name+' tallies',(await p.locator('.tallies b').allInnerTexts()).join()===[all,yes,part,no].join());
  await p.click('.chapter:nth-of-type(2)>summary');await p.click('.chapter[open] .topic>summary >> nth=0');
  ok(name+' a topic opens',await p.locator('.topic[open] .more').first().isVisible());
  for(const [m,n] of [['yes',yes],['part',part],['no',no]]){await p.click(`[data-show="${m}"]`);ok(name+' filter '+m,await shown()===n,await shown())}
  ok(name+' no sideways scroll, filtered',!await wide());
  await p.click('[data-show=""]');ok(name+' open chapters come back',await open()===1,await open());
  await p.fill('#find','yaa');ok(name+' search without accents finds “Don’t”',await p.locator('.topic:visible',{hasText:'“Don’t”'}).count()===1);
  await p.fill('#find','zzzz');ok(name+' nothing found',await p.locator('#none').isVisible()&&await shown()===0);
  await p.fill('#find','');await p.click('#fold');await p.waitForTimeout(100);
  if((await p.innerText('#fold'))==='Open all'){await p.click('#fold');await p.waitForTimeout(100)}
  ok(name+' open all',await shown()===all,await shown());
  await p.evaluate(()=>document.querySelectorAll('.topic').forEach(t=>t.open=true));
  ok(name+' no sideways scroll, all open',!await wide());
  await p.click('#fold');await p.waitForTimeout(100);ok(name+' close all',await open()===0);
  if(process.env.SHOTS){await p.screenshot({path:`${process.env.SHOTS}/${name}-closed.png`});await p.click('[data-show=no]');await p.locator('.topic:visible>summary').first().click();await p.screenshot({path:`${process.env.SHOTS}/${name}-notyet.png`})}
  await p.close();
 }
 console.log('ERRORS',errs);await b.close();process.exit(bad||errs.length?1:0);
})();
