// The four area pages painted in more layers, for the prototypes in trials/areas. Each layer is 2400 by 1120, from x = -200 to 2200.
const {pick,mul,blob,pool,blades,tuft,bush,pot:pot20,COLS,wins,tops,bld}=RIVERSIDE;
const DD=()=>DAYS[globalThis.DAY],SH=n=>n?'#0a0f24':DD().sh,GR=n=>n?['#2f6349','#1d4a3b','#4a7d4d','#17392f']:DD().g,TL=n=>n?['#7a4637','#68392f','#8a5442','#5b3530','#734a45']:DD().tile,ST=n=>n?['#6b625e','#58514e','#726862','#544c49']:DD().stone;
const hole=(x,y,w,h)=>`M${x} ${y}V${y+h}H${x+w}V${y}Z`; // drawn the other way round, so it cuts a window in a wall
const sideLit=(x,y,w,h,n,k=.3)=>pool(R(x+w*.66,y,w*.34,h),SH(n),k)+(n?'':pool(R(x,y,w*.17,h),'#fff2c4',k*1.1));
const stains=(x,y,w,h,n,k,s)=>Array.from({length:k},(_,i)=>pool(blob(x+rnd(i*3+s)*w,y+rnd(i*5+s)*h,18+rnd(i+s)*w*.16,10+rnd(i*2+s)*h*.09,i+s),i%2?SH(n):n?'#8a7a70':'#fff4d8',.13)).join('');
const many=(k,fn)=>Array.from({length:k},(_,i)=>fn(i)).join('');
// tiles laid in rows that get taller towards you
const tile20=(n,y,rows,h0,dh,w0,dw,cs=TL(n),under=n?'#3a2723':'#8a4f3a',grout=n?'#9c7a68':'#f7dcc0')=>{const by=cs.map(()=>'');let q=y;for(let r=0;r<rows;r++){const h=h0+r*dh,w=w0+r*dw;for(let x=-240-(r%2)*w/2,i=0;x<2240;x+=w,i++)by[Math.floor(rnd(i*3.1+r*41+y)*cs.length)]+=`M${x+1.6} ${q}h${(w-3.2).toFixed(1)}v${(h-2.4).toFixed(1)}h${-(w-3.2).toFixed(1)}Z`;q+=h}
 return `<path d="M-240 ${y-2}H2240V${q}H-240Z" fill="${under}"/>`+by.map((d,i)=>`<path d="${d}" fill="${grout}" filter="url(#p)"/><path d="${d}" fill="${cs[i]}" opacity=".95" filter="url(#w)"/>`).join('')};
const cast=(x,y,rx,ry,n,o=.42)=>soft(x,y,rx,ry,SH(n),o);
const meadow=(n,y0,y1,k,s=1)=>{const g=GR(n);return many(k,i=>pool(blob(-200+rnd(i*7+y0)*2400,y0+rnd(i*3+y1)*(y1-y0),(90+rnd(i+8)*130)*s,(12+rnd(i+2)*18)*s,i+y0),pick(g,i*2.7+y0),.5))+mul(blades(y0,Math.round(k*9),-200,2200,y0,y1,15*s),g[3],2.3,.75)+mul(blades(y0+5,Math.round(k*8),-200,2200,y0,y1,14*s),g[2],2.3,.9)};
const blooms=(k,x0,x1,y0,y1,s,cs)=>many(k,i=>flower(x0+rnd(i*3+y0)*(x1-x0),y0+rnd(i*5+x0)*(y1-y0),s*(.7+rnd(i)*.6),cs[i%cs.length]));
const PINK=n=>n?'#a8486a':'#dd5f86',WHT=n=>n?'#c9b98a':'#fff3d6';
// a soft-edged shadow or patch of light, with no corners
const soft=(x,y,w,h,c,o)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" opacity="${o}" filter="url(#soft20)"/>`;const SOFT='<filter id=soft20 x=-60% y=-60% width=220% height=220%><feTurbulence type=fractalNoise baseFrequency=.02 numOctaves=3 seed=8 result=n /><feDisplacementMap in=SourceGraphic in2=n scale=26 result=a /><feGaussianBlur in=a stdDeviation=7 /></filter>';
const thai=(x,y,t,s,c)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Mali,sans-serif" font-weight="700" font-size="${s}" fill="${c}">${t}</text>`;
const AREAS20={};
// the sky alone: clouds, stars and the ring round the sun are drawn by the page
const skyOnly=(a,n)=>{const was=globalThis.LV;globalThis.LV={clouds:[],palms:[],orb:[]};const s=LAYERS[a][0](n);globalThis.LV=was;return s};
// broad leaves for the corners: banana, monstera
const banana=(x,y,a,s,n,i=0)=>T(x,y,s,f(GR(n)[i%3],'M0 0C-46-90-62-220-10-350C6-376 22-372 30-346C66-220 52-90 12 0ZM-40-140L-14-150L-44-168ZM44-190L20-196L46-216Z',{w:3})+line('M6 0Q14-180 10-350'+many(11,k=>`M${7+k*.4} ${-30-k*28}q-24-6-${40-k*1.4}-26M${8+k*.4} ${-34-k*28}q22-8 ${36-k*1.4}-26`),G,2.4)+pool('M8-6C40-90 56-220 26-340Q14-180 8-6Z',SH(n),.24),a);
const monstera=(x,y,a,s,n,i=0)=>T(x,y,s,f(GR(n)[i%3],'M0 0C-60-6-108-50-104-108C-100-160-52-196 0-200C52-196 100-160 104-108C108-50 60-6 0 0ZM-104-96L-50-84L-100-66ZM-88-150L-40-118L-104-122ZM104-96L50-84L100-66ZM88-150L40-118L104-122Z',{w:3})+line('M0 0V-190M0-40Q-40-50-70-74M0-40Q40-50 70-74M0-90Q-30-104-60-140M0-90Q30-104 60-140',G,2.4),a);
