// A small harness for new tests. See tests/framework.js for an example.
//   const {run,seed}=require('./lib.js'); run(async({open,ok})=>{const g=await open({phone:true,state:seed({...})}); ...})
// open() gives {p (the Playwright page), act(name,extra) clicks a button in the open sheet, st() reads saved progress, shot(name), text(), ev(fn,...args) runs fn inside the game's own scope}
// Claude and the Thai voice are stand-ins. window.T.said lists what the voice was asked to say; window.T.prompts what Claude was asked.
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const D=process.env.D||__dirname+'/../game',ty={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp'};
const blank=()=>({v:1,cards:{},sort:{},intro:{},gr:{},own:{},days:{},fixes:{},tutor:{},mine:{},talks:{},x:{},seen:{},q:{q:0,s:-1,n:0},st:{},earn:0,spent:0,set:{subs:true,voice:'auto',rate:.85,signs:false,lvl:'good',me:'m',tapped:1,t:1}});
// seed({symbols:n, words:[ids], set:{}, ...}) makes saved progress: the first n symbols known, these words met
exports.seed=(o={})=>{const s=blank(),{symbols=0,words=[],set={},...rest}=o;s.symbols=symbols;for(const id of words){s.intro[id]=1;for(const k of ['hear','say'])s.cards[id+'.'+k]={due:9e12,stability:9,difficulty:5,elapsed_days:0,scheduled_days:9,learning_steps:0,reps:3,lapses:0,state:2,last_review:1,t:1}}Object.assign(s.set,set);return Object.assign(s,rest)};
exports.run=async f=>{const srv=http.createServer((q,r)=>fs.readFile(path.join(D,q.url==='/'?'index.html':q.url.split('?')[0]),(e,x)=>{r.writeHead(e?404:200,{'content-type':ty[q.url.split('?')[0].split('.').pop()]||'text/html'});if(x&&q.url.startsWith('/app.js')){x=String(x);const i=x.lastIndexOf('}');x=x.slice(0,i)+';self.__ev=s=>eval(s);'+x.slice(i)}r.end(x||'')})).listen(0);const url='http://localhost:'+srv.address().port,b=await chromium.launch(),errs=[];let bad=0;
 const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'ok  ':'FAIL',n,x)};
 const open=async(o={})=>{const c=await b.newContext({viewport:o.phone?{width:390,height:844}:{width:1100,height:850},isMobile:!!o.phone,hasTouch:!!o.phone,colorScheme:o.dark?'dark':'light',reducedMotion:'reduce',permissions:o.permissions||[]}),p=await c.newPage();p.setDefaultTimeout(12000);p.setDefaultNavigationTimeout(30000);p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/fonts\.g|ERR_/.test(m.text())&&errs.push(m.text()));
  await p.addInitScript(([s,json])=>{window.T={said:[],prompts:[]};if(s&&!sessionStorage.seeded){sessionStorage.seeded=1;localStorage['naa-dee-v1']=JSON.stringify(s)}
   window.claude={use:async n=>({user:{id:async()=>null},tts:{speak:async t=>{T.said.push(t)},stop:async()=>{}},sample:{json:async i=>{T.prompts.push(i);const r=json&&(0,eval)('('+json+')')(i);return r||{th:'ได้ค่ะ',rom:'dâai khâ',en:'Sure',used:[],translated:false,done:false}}}}[n]||null)}},[o.state||exports.seed(),o.reply?String(o.reply):'']);
  await p.goto(url);if(o.state?.symbols){await p.evaluate(n=>{const s=JSON.parse(localStorage['naa-dee-v1']);for(const l of LETTERS.slice(0,n))s.gr[l.c]={ok:5,met:1,kept:1,first:'2026-01-01',t:1};delete s.symbols;localStorage['naa-dee-v1']=JSON.stringify(s)},o.state.symbols);await p.reload()}
  await p.waitForTimeout(500);await p.evaluate(()=>new Promise((r,n)=>{let k=0;const t=setInterval(()=>{if(self.MORE){clearInterval(t);setTimeout(r,60)}else if(++k>80){clearInterval(t);n(new Error('more.js never came'))}},50)}));
  return {p,ev:(f,...a)=>p.evaluate(([f,a])=>__ev('('+f+')')(...a),[String(f),a]),act:(a,x='')=>p.click(`#sheet [data-act="${a}"]${x}`),st:()=>p.evaluate(()=>JSON.parse(localStorage['naa-dee-v1'])),shot:n=>p.screenshot({path:__dirname+'/'+n+'.png'}),text:()=>p.innerText('#sheet'),
   // answers a drill: right first time, except the questions listed in wrong
   drill:async(wrong=[])=>{const n=+(await p.innerText('#st')).match(/of (\d+)/)[1];for(let i=0;i<n;i++){if(wrong.includes(i))await p.locator('#sheet .opts [data-ok="0"]').first().click();await p.click('#sheet .opts [data-ok="1"]');await p.click('[data-act=drill-next]')}}}};
 try{await f({open,ok,errs})}catch(e){bad++;console.log('FAIL',e.message.slice(0,500))}
 // nothing may stick out sideways
 console.log('ERRORS',[...new Set(errs)]);await b.close();srv.close();process.exit(bad||errs.length?1:0)};
