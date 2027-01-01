/* ---------- a fisherman who rows down the river on the home picture, right to left, the way the water runs ---------- */
// He comes past now and then, like the Skytrain. His picture (art/rower.js) is fetched once the scene is moving, so the first screen never waits for him.
// With the pictures kept still he isn't there: the still painting has no fisherman in it.
const ROW={from:2250,to:-320,pace:45,wait:26,first:2080}; // where he comes in and goes out, in the picture's units (2000 wide), how many he covers in a second, and how long the river is empty
let rowAnim=null;
self.fisherman=async(el,night)=>{if(still()||el.querySelector('.rower'))return;try{await grab('art/v-rower.webp')}catch{return}if(!el.isConnected||el.querySelector('.rower')||el.dataset.shown!=='home')return;
 const man='<i class="rb"></i><i class="rm"></i>',d=document.createElement('div');d.className='rower'+(night?' n':'');d.ariaHidden='true';
 d.innerHTML=`<div class="rsurge"><div class="rclip rflip">${man}</div><i class="rwake"></i><i class="rwake b"></i><div class="rclip">${man}</div>${night?'<i class="rlamp"></i>':''}</div>`;(el.querySelector('.branch')||el.lastChild).before(d);
 const x=n=>`${n/20}cqw`,go=(ROW.from-ROW.to)/ROW.pace,T=go+ROW.wait,was=rowAnim?.currentTime;
 rowAnim=d.animate([{translate:x(ROW.from)},{translate:x(ROW.to),offset:go/T},{translate:x(ROW.to)}],{duration:T*1000,iterations:Infinity});rowAnim.currentTime=was??(ROW.from-ROW.first)/ROW.pace*1000;
 // each time the oar goes in, a ring spreads on the water (src/62-glow.js)
 d.querySelector('.rclip:not(.rflip) .rm').addEventListener('animationiteration',()=>{const L=glowKit?.cv.parentNode;if(L!==el)return;const a=d.getBoundingClientRect(),r=L.getBoundingClientRect(),at=(a.left-r.left)/r.width*2000+165;if(at>-50&&at<2050)glowKit.taps[glowKit.n++%5]=[at,985,.45,0]})};
