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
let spriteJob;function sprites(){return spriteJob??=(async()=>{for(let n=0;;n++){try{await new Promise((ok,no)=>{const s=document.createElement('script');s.src='sprites.js';s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});break}catch{if(n===4){spriteJob=null;throw new Error('no small pictures')}await again(n)}}
 for(const [q,a] of [['img','src'],['image','href']])for(const el of document.querySelectorAll(`${q}[${a}^="${BLANK}"]`))el.setAttribute(a,SPRITE[el.getAttribute(a).split('#')[1]])})()}
