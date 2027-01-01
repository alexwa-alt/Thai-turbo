// The fisherman on the home picture (src/62b): he crosses right to left, slowly, rests off the picture, and isn't there when the pictures are kept still
const {run,seed}=require('./lib.js');
run(async({open,ok})=>{const st=(still,x={})=>seed({set:{sp:4,lvl:'good',me:'m',still,...x}});
 for(const [phone,dark] of [[false,false],[true,true]]){const n=phone?'phone, night: ':'laptop, day: ',g=await open({phone,dark,state:st(false)});
  await g.p.waitForSelector('.hero .rower',{state:'attached',timeout:30000});
  const at=t=>g.ev(t=>{rowAnim.pause();rowAnim.currentTime=t*1000;const r=document.querySelector('.rower .rclip:not(.rflip) .rb').getBoundingClientRect(),h=document.querySelector('.hero .live').getBoundingClientRect();return {x:(r.left-h.left)/h.width*2000,b:(r.bottom-h.top)/h.height*1120,w:r.width/h.width*2000}},t);
  const go=await g.ev(()=>(ROW.from-ROW.to)/ROW.pace),xs=[];for(const s of [6,16,26,36,46])xs.push(await at(s));
  ok(n+'he moves right to left',xs.every((a,i)=>!i||a.x<xs[i-1].x),xs.map(a=>a.x|0).join());
  ok(n+'slowly',go>45&&Math.abs((xs[0].x-xs[4].x)/40-45)<4,go);
  ok(n+'on the water, in front of the moored boats',xs.every(a=>a.b>980&&a.b<1040),xs.map(a=>a.b|0).join());
  const gone=await at(go+3);ok(n+'the river is empty for a while afterwards',gone.x+gone.w<0,gone.x);
  const start=await at(0);ok(n+'he comes in from outside the picture',start.x>1990,start.x);
  ok(n+'one of him, hidden from screen readers, and he takes no taps',await g.ev(()=>document.querySelectorAll('.rower').length===1&&document.querySelector('.rower').ariaHidden==='true'&&getComputedStyle(document.querySelector('.hero .live')).pointerEvents==='none'));
  ok(n+'a lantern only at night',await g.ev(()=>!!document.querySelector('.rlamp'))===dark);
  await g.ev(()=>{rowAnim.currentTime=40000;const e=document.querySelector('.hero .live');e.dataset.key='';render()});await g.p.waitForFunction(()=>document.querySelector('.hero .live:not(.old) .rower'),null,{timeout:20000});
  ok(n+'drawn again, he carries on from where he was',await g.ev(()=>rowAnim.currentTime)>39000);
  ok(n+'nothing sticks out',await g.ev(()=>document.documentElement.scrollWidth<=innerWidth))}
 const s=await open({state:st(true)});await s.p.waitForTimeout(2500);ok('pictures kept still: no fisherman',await s.ev(()=>!document.querySelector('.rower')));
});
