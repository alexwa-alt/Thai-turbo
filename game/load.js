// Fetching pictures. Downloads fail now and then, so everything here tries again instead of leaving a hole.
let SPRITE={}; // small pictures by name, filled by sprites.js
const BLANK='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'; // see-through stand-in until sprites.js arrives
const pause=ms=>new Promise(r=>setTimeout(r,ms)), again=n=>pause((400+Math.random()*300)*2**n), GOT={}; // GOT holds each picture, so using it again is instant
const once=(u,first,early)=>new Promise((ok,no)=>{const i=early||new Image(),t=setTimeout(no,25000),end=f=>()=>{clearTimeout(t);f(i)};if(early?.complete)return end(early.naturalWidth?ok:no)();i.onload=end(ok);i.onerror=end(no);if(!early){i.fetchPriority=first?'high':'auto';i.src=u}});
const reload=(el,a)=>{const u=el.getAttribute(a);el.removeAttribute(a);el.setAttribute(a,u)};
// Resolves when the picture is ready to use. Five tries, waiting longer each time.
function grab(u,first){return GOT[u]??=(async()=>{for(let n=0;;n++){try{const i=await once(u,first,n?null:self.EARLY?.[u]);
  if(n){const b=document.querySelector('#scene').style,was=b.backgroundImage;if(was.includes(u)){b.backgroundImage='';void document.body.offsetWidth;b.backgroundImage=was}} // a room's back wall that had failed
  return i}catch{if(n===4){delete GOT[u];throw new Error('no picture: '+u)}await again(n)}}})()}
// Any picture on the page that fails is fetched again and put back. After a long time offline it keeps asking, every 12 seconds, while it is on the page.
async function mend(t,a,u){while(t.isConnected&&t.getAttribute(a)===u){try{await grab(u);if(t.getAttribute(a)===u)reload(t,a);return}catch{await pause(12000)}}}
document.addEventListener('error',e=>{const t=e.target,a=t instanceof HTMLImageElement?'src':t instanceof SVGImageElement?'href':'',u=a&&t.getAttribute(a);if(u?.startsWith('art/')&&(t.tries=(t.tries||0)+1)<=3)mend(t,a,u)},true);
// sprites.js is half of all the code by size, and the home screen needs none of it, so it comes afterwards.
// sprites2.js holds the road trip's pictures and the window frames, sprites3.js the café's, and sprites4.js bigger things in the scenes. Each follows the one before, so nothing else waits for them. sprites(2) resolves when the first two are here.
const spriteJob={};function sprites(n=1){return spriteJob[n]??=(async()=>{if(n>1)try{await sprites(n-1)}catch(e){delete spriteJob[n];throw e}for(let k=0;;k++){try{await new Promise((ok,no)=>{const s=document.createElement('script');s.src=`sprites${n>1?n:''}.js`;s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});break}catch{if(k===4){delete spriteJob[n];throw new Error('no small pictures')}await again(k)}}
 for(const [q,a] of [['img','src'],['image','href']])for(const el of document.querySelectorAll(`${q}[${a}^="${BLANK}"]`)){const u=SPRITE[el.getAttribute(a).split('#')[1]];if(u)el.setAttribute(a,u)}
 if(n<4)sprites(n+1).catch(()=>{})})()}
