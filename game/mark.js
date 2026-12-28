// Marks a letter written from memory. Adapted from the Thai Turbo project's alphabet/draw.js.
// Both shapes are scaled to the same box and thinned to centre lines, so size, position and pen thickness don't matter.
// Then we measure how far each line strays from the other: on average (is it the right shape?) and at worst (is a part missing or extra?).
const MARK=(()=>{const W=48,MEAN=2,MAX=5.5;
 const box=c=>{const n=c.width,d=c.getContext('2d').getImageData(0,0,n,n).data;let x0=n,y0=n,x1=-1,y1=-1;for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(d[(y*n+x)*4+3]>60){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return x1<0?null:[x0,y0,x1-x0+1,y1-y0+1]};
 const grid=(c,b)=>{const g=document.createElement('canvas');g.width=g.height=W;const x=g.getContext('2d'),s=W*.8/Math.max(b[2],b[3],c.width*.04),w=b[2]*s,h=b[3]*s;x.drawImage(c,...b,(W-w)/2,(W-h)/2,w,h);const d=x.getImageData(0,0,W,W).data;return Uint8Array.from({length:W*W},(_,i)=>d[i*4+3]>60?1:0)};
 // Zhang-Suen thinning: peel the edges until the shape is one cell wide
 const thin=a=>{a=a.slice();for(let more=true;more;){more=false;for(const step of [0,1]){const del=[];
  for(let y=1;y<W-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(!a[i])continue;const p=[a[i-W],a[i-W+1],a[i+1],a[i+W+1],a[i+W],a[i+W-1],a[i-1],a[i-W-1]],n=p.reduce((s,v)=>s+v,0);if(n<2||n>6)continue;
   let t=0;for(let k=0;k<8;k++)if(!p[k]&&p[(k+1)%8])t++;if(t!==1)continue;if(step?p[0]*p[2]*p[6]||p[0]*p[4]*p[6]:p[0]*p[2]*p[4]||p[2]*p[4]*p[6])continue;del.push(i)}
  if(del.length){more=true;for(const i of del)a[i]=0}}}return a};
 const points=a=>{const o=[];for(let i=0;i<a.length;i++)if(a[i])o.push([i%W,i/W|0]);return o};
 const stray=(from,to)=>{let sum=0,max=0;for(const [x,y] of from){let m=1e9;for(const [u,v] of to){const d=(x-u)**2+(y-v)**2;if(d<m)m=d}m=Math.sqrt(m);sum+=m;if(m>max)max=m}return [sum/from.length,max]};
 const fit=(p,q)=>{const [m1,x1]=stray(p,q),[m2,x2]=stray(q,p);return {mean:Math.max(m1,m2),max:Math.max(x1,x2)}}, lines=(c,b)=>points(thin(grid(c,b)));
 // A tone mark that is just a tick has no shape to compare: ask only for one fairly straight, upright line
 const solid=(c,b)=>{const g=grid(c,b),s=W*.8/Math.max(b[2],b[3]);return g.reduce((n,v)=>n+v,0)/(b[2]*b[3]*s*s)>.72};
 const tick=(p,b)=>{if(b[3]<b[2]*1.2)return false;const [x0,y0]=p[0],[x1,y1]=p.at(-1),n=Math.hypot(x1-x0,y1-y0)||1;return n>20&&p.every(([x,y])=>Math.abs((y1-y0)*x-(x1-x0)*y+x1*y0-y1*x0)/n<4)};
 // twins: [name, picture] of the symbols it is easily mixed up with. If one of them fits clearly better, that is what was written.
 return (ink,ref,twins=[])=>{const a=box(ink),b=box(ref);if(!a||!b)return {ok:false,empty:!a};const p=lines(ink,a);if(solid(ref,b))return {ok:tick(p,a)};
  const m=fit(p,lines(ref,b)),like=twins.map(([c,t])=>[c,fit(p,lines(t,box(t))).mean]).sort((x,y)=>x[1]-y[1])[0],other=like&&like[1]<m.mean*.88&&like[1]<=MEAN?like[0]:'';return {ok:!other&&m.mean<=MEAN&&m.max<=MAX,other,...m}}})();
