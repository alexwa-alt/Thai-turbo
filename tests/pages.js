// The home screen has three pages. Tests written before that click an area or read the daily buttons straight from the home screen: turn to the right page first, with a real click.
const pw=require('playwright');if(!pw.chromium.threePages){const L=pw.chromium.launch.bind(pw.chromium);pw.chromium.threePages=true;
const turn=async(p,c,s)=>{
 // The list called Extra practice still opens from the end of an activity, but no longer from the home screen: put a button for it there
 if(s==='[data-act=practice]'&&!await p.locator(s+':visible').count()&&!await p.locator('#sheet[open]').count())return p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='practice';b.textContent='Extra practice';document.querySelector('#home .where').prepend(b)});
 const to=/^#home (button|\.cards )?\[?.*data-(act=(area|go)|id)/.test(s)||/^\[data-act=area\]/.test(s)?'explore':/^#dock/.test(s)?'today':'';if(!to||await p.locator(s).count())return;const t=p.locator(`#tabs [data-id=${to}]`);if(await t.isVisible().catch(()=>false)&&!await p.locator('#sheet[open]').count())await c(`#tabs [data-id=${to}]`)};
// The pictures follow the clock in Bangkok. Here it is 9 in the morning, or 9 at night in a test that asks for dark, so every run is the same. A test can set self.skyHour itself.
const clock=()=>{let h=null;Object.defineProperty(self,'skyHour',{configurable:true,get:()=>h??(matchMedia('(prefers-color-scheme:dark)').matches?21:9),set:v=>{h=v}})};
const wrap=p=>{const c=p.click.bind(p);for(const k of ['click','innerText','focus']){const f=p[k].bind(p);p[k]=async(s,...a)=>{await turn(p,c,s);return f(s,...a)}}return p};
pw.chromium.launch=async o=>{const b=await L(o),n=b.newContext.bind(b),q=b.newPage.bind(b);b.newContext=async o=>{const x=await n(o);await x.addInitScript(clock);const g=x.newPage.bind(x);x.newPage=async()=>wrap(await g());return x};b.newPage=async o=>{const p=await q(o);await p.addInitScript(clock);return wrap(p)};return b}}
