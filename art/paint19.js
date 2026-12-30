// The river on the home page: the riverside walk, the city and a leaf or two close by. Rendered by riverside.js.
const RIVERSIDE=(()=>{
const D=()=>DAYS[globalThis.DAY],PL=PAL;
const pick=(l,i)=>l[Math.floor(rnd(i)*l.length)];
const mul=(p,c,w,op=1,fl='p')=>`<path d="${p}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${op}" filter="url(#${fl})"/>`;
const blob=(x,y,w,h,s)=>{let d='';const n=12;for(let i=0;i<=n;i++){const a=i/n*6.283,r=.78+.4*rnd(i%n+s*3.1);d+=`${i?'L':'M'}${(x+Math.cos(a)*w*r).toFixed(1)} ${(y+Math.sin(a)*h*r).toFixed(1)}`}return d+'Z'};
const pool=(d,c,op)=>`<path d="${d}" fill="${c}" opacity="${op}" filter="url(#w)"/>`;
const blades=(k,n,x0,x1,y0,y1,len)=>{let d='';for(let i=0;i<n;i++){const x=x0+rnd(i*1.7+k)*(x1-x0),y=y0+rnd(i*2.3+k+9)*(y1-y0),l=len*(.6+rnd(i+k*7)*.8),b=(rnd(i*3+k)-.5)*l*.7;d+=`M${x.toFixed(1)} ${y.toFixed(1)}q${(b*.2).toFixed(1)} ${(-l*.6).toFixed(1)} ${b.toFixed(1)} ${(-l).toFixed(1)}`}return d};
const tuft=(x,y,s,c)=>mul(`M${x} ${y}q-3-${20*s}-14-${30*s}M${x+4} ${y}q-1-${20*s} 0-${40*s}M${x+8} ${y}q3-${20*s} 13-${28*s}M${x-3} ${y}q-6-${10*s}-20-${14*s}M${x+11} ${y}q6-${10*s} 20-${13*s}`,c,2.4);
const lit=(n,t)=>!n&&D().k?t:'';const temple=n=>T(1640,826,.92,f('cream','M-150-150H150V0H-150Z')+[-134,-60,46,120].map(x=>f('comb',R(x,-150,14,150))).join('')+f('dark','M-26 0V-90Q0-124 26-90V0Z',{line:G,w:3})+f('gold','M-170-12H170V4H-170Z')+f('roof','M-206-146C-130-168-60-220 0-300C60-220 130-168 206-146Z')+f('gold','M-206-146C-222-150-230-164-230-178C-210-160-120-190 0-352C120-190 210-160 230-178C230-164 222-150 206-146C130-172 60-226 0-318C-60-226-130-172-206-146ZM-6-344L0-392L6-344Z')+flower(0,-206,1)+lit(n,pool('M-150-150H150V-126Q0-112-150-126Z',D().sh,.42)+pool('M70-126H150V-12H70Z',D().sh,.26)+pool('M206-146C130-168 60-220 0-300C10-230 60-176 100-146Z',D().sh,.34)));
const PALMS=[[120,800,.95],[690,808,.8],[1310,808,.9],[1900,802,1.02]];
const river=(n,P)=>W0+`<g clip-path="url(#rv)"><rect y=850 width=2000 height=280 fill="${P.w1}"/>${waves(0,866,2000,1130,64,P.w1,P.w2)}<rect y=850 width=2000 height=280 fill="${n?'#0f2f3f':'#2f7d8a'}" opacity=".45" filter="url(#W)"/></g></g>`;
const bush=(x,y,r,n,fl)=>clump(x,y,r,n?'#2b5a48':'#5d9560',n?'#17392f':'#35684a')+clump(x+r*.95,y+r*.2,r*.72,n?'#234f45':'#78a963',n?'#17392f':'#4b7c4c')+(fl?Array.from({length:Math.round(r*.5)},(_,i)=>flower(x-r*.7+rnd(i+x)*r*2.1,y-r*.62+rnd(i*3+x)*r*1.1,.24+rnd(i)*.14,fl)).join(''):'');
const pot=(x,y,s,c,n,k)=>T(x,y,s,(k?bush(0,-62,24,n,k):line('M0-34Q-20-60-34-66M0-34Q-8-70-12-86M0-34Q8-70 16-84M0-34Q22-56 36-62',n?'#4f8f68':'#3f7d55',6))+f(c,'M-20-36H20L14 0H-14Z')+line('M-23-36H23',K,3));
const shade=(n)=>PALMS.map(([x,y,s],i)=>pool(blob(x+46,y+8,120*s,15,i+4),n?'#0b1d25':D().sh||'#3f6a58',n?.42:D().k?.5:.42)).join('')+pool(blob(1660,834,250,13,31),n?'#0b1420':D().sh||'#7a5a62',.4)+pool(blob(410,834,150,11,33),n?'#0b1420':D().sh||'#7a5a62',.4);
const lilies=[[560,960,.8],[1450,974,.8]].map(a=>lotus(...a)).join('');
// The riverside walk: worn terracotta tiles, a mossy stone wall, temple steps down to the water, potted flowers
const walk=n=>{const P=PL(n),g=!n&&D().g?D().g:n?['#2f6349','#1d4a3b','#4a7d4d','#17392f']:['#8db35d','#5e9150','#b9c96a','#3f7a4c'];let o='';
 o+=wash('M-80 730C300 700 900 724 1300 716S1800 706 2080 720V1200H-80Z',P.g,P.gb);
 for(let i=0;i<13;i++)o+=pool(blob(i*165+rnd(i+20)*90,765+rnd(i+5)*30,120+rnd(i+8)*70,18+rnd(i+2)*12,i+90),pick(g,i*2.7),.55);
 for(let i=0;i<22;i++){const x=i*92-10+(rnd(i*4+1)-.5)*70;if(x>280&&x<500||x>1440&&x<1840)continue;o+=bush(x,750-rnd(i)*16,18+rnd(i*2)*22,n,i%4===1?(n?'#a8486a':'#dd5f86'):i%4===3?(n?'#c9b98a':'#fff3d6'):0)}
 o+=mul(blades(1,200,-10,2010,776,812,14),g[3],2.2,.8)+mul(blades(2,190,-10,2010,778,812,13),g[2],2.3,.95);
 // tiles: each one its own mix, rows get taller towards you
 o+=`<path d="M-20 808H2020V876H-20Z" fill="${n?'#3a2723':'#8a4f3a'}"/>`;const cs=!n&&D().tile?D().tile:n?['#7a4637','#68392f','#8a5442','#5b3530','#734a45']:['#d9835c','#c86d4c','#e49b71','#b9604a','#d6907c'];const by=cs.map(()=>'');let y=809;
 for(let r=0;r<5;r++){const h=9+r*2.2,w=40+r*9;for(let x=-40-(r%2)*w/2,i=0;x<2030;x+=w,i++)by[Math.floor(rnd(i*3.1+r*41)*5)]+=`M${x+1.6} ${y}h${w-3.2}v${h-2.4}h${-(w-3.2)}Z`;y+=h}
 o+=by.map((d,i)=>`<path d="${d}" fill="${n?'#9c7a68':'#f7dcc0'}" filter="url(#p)"/><path d="${d}" fill="${cs[i]}" opacity=".95" filter="url(#w)"/>`).join('');
 for(let i=0;i<9;i++)o+=pool(blob(i*235+rnd(i)*120,840+rnd(i+3)*20,80+rnd(i)*70,8,i+50),i%2?(n?'#241a26':'#7d4a58'):(n?'#8a6a58':'#ffe3bd'),.28);
 o+=f(n?'#8d8478':'#f0e3c8','M-40 801H2040V811H-40Z',{line:G,w:2,flat:1});
 o+=shade(n)+PALMS.slice(0,1).map(a=>palm(...a)).join('')+prang(400,826,1.05,n?'#d9bd84':'#f6e6c4')+lit(n,pool('M402 440L456 826H402Z',D().sh,.3))+PALMS.slice(1,3).map(a=>palm(...a)).join('')+temple(n)+palm(...PALMS[3]);
 for(let i=0;i<9;i++){const x=[210,590,790,890,990,1090,1220,1400,1980][i];o+=T(x,812,.62,f(n?'#a79c8c':'#f8ecd0','M-13 0V-44H13V0Z',{line:G,w:3})+f(n?'#b9a878':'#f2d9a0','M0-86C15-70 16-56 9-46H-9C-16-56-15-70 0-86Z',{line:G,w:3}))}
 o+=[[250,832,.72,'blue',0],[300,834,.6,'comb',n?'#a8486a':'#dd5f86'],[1448,834,.68,'blue',n?'#c9b98a':'#fff3d6'],[1842,834,.72,'comb',0],[1150,826,.62,'sarong',n?'#a8486a':'#dd5f86'],[640,828,.6,'sarong',0]].map(a=>pot(a[0],a[1],a[2],a[3],n,a[4])).join('');
 o+=river(n,P);
 // the wall: stone blocks, with moss creeping down and a wet foot
 const sc=!n&&D().stone?D().stone:n?['#6b625e','#58514e','#726862','#544c49']:['#d3c6ae','#bdb3a4','#e2d5b8','#a9a49c'],sb=sc.map(()=>'');for(let r=0;r<2;r++)for(let x=-30-(r%2)*34,i=0;x<2030;i++){const w=54+rnd(i*2.7+r*9)*40;sb[Math.floor(rnd(i*5.3+r*17)*4)]+=`M${x+1.5} ${872+r*17}h${w-3}v15h${-(w-3)}Z`;x+=w}
 o+=`<path d="M-20 870H2020V907H-20Z" fill="${n?'#23222b':'#6b5f5a'}"/>`+sb.map((d,i)=>`<path d="${d}" fill="#f3ead6" filter="url(#p)" opacity="${n?.35:1}"/><path d="${d}" fill="${sc[i]}" opacity=".95" filter="url(#w)"/>`).join('');
 for(let i=0;i<26;i++){const x=rnd(i*7)*2000,h=10+rnd(i)*22;o+=pool(`M${x-26} 870Q${x-10} ${870+h} ${x} ${868+h}Q${x+12} ${870+h*.5} ${x+30} 870Z`,pick(g,i*3),.8)}
 o+=f(n?'#9a8f80':'#f6ead0','M-40 866H2040V876H-40Z',{line:G,w:2.2,flat:1})+pool('M-20 899H2020V910H-20Z',n?'#0d1d22':'#2f5a55',.7);
 // steps to the water, in front of the temple and the prang
 for(const [x,w] of [[1640,130],[400,92]])for(let r=0;r<5;r++)o+=f(n?['#8d8478','#7d766e'][r%2]:['#f3e6c8','#dccdb0'][r%2],`M${x-w-r*7} ${870+r*11}H${x+w+r*7}V${882+r*11}H${x-w-r*7}Z`,{w:1.8,flat:1,line:'#5a4438'});
 return o+[[250,945,.8],[890,946,.8],[1130,930,.6]].map(a=>pad(...a)).join('')+lilies};

// Skylines. Each building has its own colour, windows and roof, so no two look stamped from the same block.
const COLS=n=>!n&&D().cols?D().cols:n?{teal:'#1f3d52',plum:'#372646',rose:'#4a2b3f',ochre:'#4b3a34',sage:'#28443f',slate:'#2a3556',brick:'#50292c',cream:'#4d4650'}:{teal:'#5b919b',plum:'#7f5678',rose:'#c98078',ochre:'#d0a266',sage:'#86a68a',slate:'#6c80a6',brick:'#b05a48',cream:'#e6cfa4'};
const LIT='#f6cf74';
const win=(n,k)=>n?(rnd(k)>.42?LIT:'#59607c'):(rnd(k)>.3?'#f7e7bf':rnd(k+1)>.5?'#a9d3d6':'#5f6f86');
const rects=(l,n)=>{const by={};l.forEach(([x,y,w,h],i)=>{const c=win(n,i*1.3+x*.7+y);(by[c]??='',by[c]+=`M${x} ${y}h${w}v${h}h${-w}Z`)});return Object.entries(by).map(([c,d])=>`<path d="${d}" fill="${c}" filter="url(#p)"/>`).join('')};
const wins={ // styles of window
 grid:(x,y,w,h,n)=>{const l=[];const c=Math.max(2,Math.round(w/27)),g=w/c;for(let j=y+14;j<y+h-16;j+=30)for(let i=0;i<c;i++)l.push([x+i*g+g*.27,j,g*.46,15]);return rects(l,n)},
 tall:(x,y,w,h,n)=>{const l=[];const c=Math.max(3,Math.round(w/17)),g=w/c;for(let j=y+12;j<y+h-34;j+=52)for(let i=0;i<c;i++)l.push([x+i*g+g*.3,j,g*.42,40]);return rects(l,n)},
 band:(x,y,w,h,n)=>{const l=[];for(let j=y+12;j<y+h-10;j+=23){let q=x+7;while(q<x+w-14){const s=Math.min(14+rnd(q+j)*34,x+w-7-q);l.push([q,j,s-3,9]);q+=s}}return rects(l,n)},
 flat:(x,y,w,h,n)=>{const l=[];let o='';const c=Math.max(2,Math.round(w/44)),g=w/c;for(let j=y+12;j<y+h-26;j+=38)for(let i=0;i<c;i++){l.push([x+i*g+6,j,g*.36,20]);o+=`M${x+i*g+3} ${j+25}h${g-7}v6h${-(g-7)}Z`}let plants='';for(let i=0;i<h*w/2600;i++){const j=Math.floor(rnd(i*3+x)*Math.max(1,(h-38)/38)),q=Math.floor(rnd(i*5+x)*c);plants+=blob(x+q*g+g*.66,y+12+j*38+22,8,5,i)}
  return rects(l,n)+f(n?'#6a5a62':'#f3e3c4',o,{w:1.2})+`<path d="${plants}" fill="${n?'#3f7a5a':'#4f8f58'}" filter="url(#p)"/>`},
 glass:(x,y,w,h,n)=>{let d='';for(let j=y+24;j<y+h;j+=26)d+=`M${x+3} ${j}H${x+w-3}`;for(let i=x+w/4;i<x+w-4;i+=w/4)d+=`M${i} ${y+4}V${y+h}`;return pool(`M${x+w*.1} ${y+h*.75}L${x+w*.62} ${y+8}H${x+w*.9}L${x+w*.3} ${y+h*.95}Z`,n?'#7f93b8':'#e4f3ee',n?.28:.55)+`<path d="${d}" fill="none" stroke="${n?'#6f7fa0':'#f3e6cc'}" stroke-width="2" opacity=".75" filter="url(#p)"/>`+(n?rects(Array.from({length:Math.round(h/40)},(_,i)=>[x+4+Math.floor(rnd(i*7+x)*4)*w/4,y+27+Math.floor(rnd(i*3+x)*(h/26-2))*26,w/4-7,20]),n):'')}};
const tops={none:()=>'',spire:(x,y,w)=>line(`M${x+w/2} ${y-6}V${y-92}M${x+w/2-9} ${y-40}h18`,G,3),tank:(x,y,w,c,n)=>f(n?'#54606e':'#a9c3c6',`M${x+w*.2} ${y}v-20h28v20Z`,{w:1.8})+line(`M${x+w*.7} ${y}v-34M${x+w*.7-9} ${y-26}h18`,K,2),
 garden:(x,y,w,c,n)=>[.15,.42,.7].map((q,i)=>clump(x+w*q+6,y-10-i%2*5,13+i%2*4,n?'#2f6349':'#5d9560',n?'#17392f':'#35684a')).join(''),
 gable:(x,y,w,c,n)=>f(n?'#5b2a2c':'#c4553d',`M${x-8} ${y}L${x+w/2} ${y-54}L${x+w+8} ${y}Z`,{line:G,w:2.6}),dome:(x,y,w,c,n)=>f(n?'#b08a42':'#f0cf86',`M${x+w*.2} ${y}C${x+w*.2} ${y-54} ${x+w*.8} ${y-54} ${x+w*.8} ${y}Z`,{line:G,w:2.6})+line(`M${x+w/2} ${y-42}v-34`,G,3),
 crane:(x,y,w)=>line(`M${x+w*.5} ${y}V${y-86}M${x+w*.5-40} ${y-70}H${x+w*.5+96}M${x+w*.5} ${y-86}L${x+w*.5+90} ${y-70}M${x+w*.5} ${y-86}L${x+w*.5-36} ${y-70}M${x+w*.5+74} ${y-70}v26`,'#c9742f',3.4),
 board:(x,y,w,c,n)=>line(`M${x+w*.25} ${y}v-14M${x+w*.75} ${y}v-14`,K,3)+f(n?'#d9803f':'#f0bb4a',`M${x+w*.1} ${y-14}v-42h${w*.8}v42Z`,{w:2.4})+flower(x+w/2,y-33,.6,n?'#fff0c4':'#c4553d')};
const bld=(n,[x,w,h,c,ws,tp])=>{const C0=COLS(n)[c],y=700-h;return tops[tp||'none'](x,y,w,C0,n)+f(C0,`M${x} 700V${y}H${x+w}V700Z`,{line:G,w:2.4,flat:1})+pool(`M${x+w*.68} 700V${y+4}H${x+w-3}V700Z`,n?'#0d0b1c':D().sh||'#3a3354',n?.3:D().k||.2)+(!n&&D().k?pool(`M${x+3} 700V${y+3}H${x+w*.2}V700Z`,'#fff0c0',.34)+pool(`M${x} 700V${700-h*.3}Q${x+w/2} ${700-h*.42} ${x+w} ${700-h*.3}V700Z`,D().sh,.24):'')+wins[ws](x+3,y,w-6,h,n)};
const pixel=(n,x)=>{const c=COLS(n).slate;return f(c,`M${x} 700V262H${x+122}V330H${x+110}V372H${x+122}V438H${x+104}V476H${x+92}V520H${x+112}V566H${x+122}V700Z`,{line:G,w:2.6,flat:1})+wins.glass(x+3,266,86,430,n)+f(COLS(n).cream,`M${x+100} 336h14v30h-14ZM${x+88} 444h18v28h-18ZM${x+80} 486h16v28h-16ZM${x+96} 528h18v30h-18Z`,{w:1.6})};
const stepped=(n,x)=>[[0,150,250,'rose','band'],[22,106,340,'rose','tall'],[42,66,402,'rose','grid']].map(([a,w,h,c,s])=>bld(n,[x+a,w,h,c,s])).reverse().join('')+f(n?'#b08a42':'#f0cf86',`M${x+50} 298C${x+50} 262 ${x+100} 262 ${x+100} 298Z`,{line:G,w:2.6})+line(`M${x+75} 270V176`,G,3.4);
// Pale towers far behind, so the city has some distance in it
const haze=n=>[[60,70,330],[262,60,300],[470,84,372],[700,64,330],[890,90,300],[1130,60,392],[1290,84,330],[1440,64,380],[1590,96,300],[1800,66,400],[1930,80,340]].map(([x,w,h],i)=>pool(`M${x} 700V${700-h}h${i%3?w:w*.5}${i%3?'':`v-34h${w*.5}`}V700Z`,n?'#33264a':D().far||'#b9776c',n?.6:.55)).join('');
const elephant=(n,x)=>{const c=COLS(n).cream;return f(c,`M${x} 700V436Q${x} 416 ${x+20} 416H${x+176}Q${x+196} 416 ${x+196} 436V700H${x+146}V500H${x+122}V700H${x+74}V500H${x+50}V700Z`,{line:G,w:2.6})+wins.band(x+4,424,188,70,n)+wins.grid(x+3,506,44,190,n)+wins.grid(x+77,506,42,190,n)+wins.grid(x+149,506,44,190,n)+`<circle cx="${x+30}" cy="452" r="9" fill="${K}"/><circle cx="${x+33}" cy="449" r="3" fill="#fff"/>`+f(n?'#b9a878':'#fff6e0',`M${x-6} 520q-22 6-26 30q16-4 26-12Z`,{w:2})};
const sail=(n,x)=>{const c=COLS(n).teal;return f(c,`M${x} 700V420C${x+6} 330 ${x+60} 270 ${x+112} 246C${x+104} 330 ${x+118} 520 ${x+118} 700Z`,{line:G,w:2.6,flat:1})+wins.glass(x+8,420,104,278,n)+line(`M${x+112} 246C${x+60} 290 ${x+34} 360 ${x+30} 440`,G,2.4)};
const twin=(n,x)=>bld(n,[x,58,352,'sage','tall','spire'])+bld(n,[x+92,58,320,'sage','tall','spire'])+f(COLS(n).ochre,`M${x+52} 470h46v26h-46Z`,{line:G,w:2.2});
const city=n=>[[-30,96,250,'teal','band','garden'],[330,74,300,'plum','glass','spire'],[760,82,322,'teal','glass','tank'],[1180,90,300,'plum','tall','board'],[1500,92,310,'slate','glass','spire'],[1860,90,330,'plum','band','tank']].map(b=>bld(n,b)).join('')+stepped(n,150)+pixel(n,560)+sail(n,960)+twin(n,1320)+elephant(n,1640)
 +[[60,96,170,'ochre','flat','tank'],[286,92,190,'brick','flat','garden'],[408,140,150,'sage','flat','gable'],[676,110,210,'rose','flat','tank'],[846,118,160,'ochre','grid','crane'],[1076,120,196,'brick','flat','garden'],[1264,70,150,'cream','band','gable'],[1470,120,170,'rose','flat','tank'],[1590,60,214,'teal','tall','none'],[1836,130,176,'ochre','flat','garden'],[1950,110,240,'rose','grid','gable']].map(b=>bld(n,b)).join('')+viaduct(596,n);
// Nearest of all: a flowering branch leaning in at the top, and tall leaves at the bottom corners
const near=n=>{const b=n?'#3a2a2c':'#6b4636',lf=n?['#1f4a40','#2f6349']:['#3f7a4c','#6fa05c'];let o='';
 const leaf=(x,y,a,s,c)=>T(x,y,s,f(c,'M0 0C18-20 60-24 96 0C60 20 18 18 0 0Z',{w:1.8})+line('M6 0H84',G,1.6),a);
 const br=(X,flip)=>{let q=line('M-60-20C60 20 160 30 330 96M110 28C170 60 190 96 214 150M210 56C280 50 330 40 392 58',b,13);[[60,14,40],[120,34,100],[150,30,-20],[196,104,70],[214,150,110],[214,150,40],[250,68,120],[330,96,20],[330,96,80],[300,52,-40],[392,58,-10],[392,58,50],[20,4,110]].forEach(([x,y,a],i)=>q+=leaf(x,y,a,.86+rnd(i)*.3,lf[i%2]));[[214,150],[236,160],[330,96],[352,108],[340,80],[392,58],[150,44],[404,72],[222,138],[98,40]].forEach(([x,y],i)=>q+=flower(x,y,1.05+rnd(i)*.4,n?'#e9d9b4':'#fff6e2'));return T(X,0,[flip,1],q)};
 const reeds=(X,flip)=>T(X,560,[flip,1],Array.from({length:9},(_,i)=>{const h=170+rnd(i+3)*150,b=30+i*22+rnd(i)*20;return f(lf[i%2],`M${i*20-20} 0C${i*20-18} ${-h*.5} ${b} ${-h*.8} ${b+34} ${-h}C${b+10} ${-h*.7} ${i*20+16} ${-h*.4} ${i*20+12} 0Z`,{w:1.8})}).join(''));
 return br(0,1)+br(1000,-1)+reeds(0,1)+reeds(1000,-1)};
// A float for the festival: a lotus with a candle in it
const krathong=()=>lotus(60,78,.62)+f('#f8ecd0','M55 58V34H65V58Z',{w:1.6})+f('#ffd35c','M60 34C51 26 57 18 60 9C64 18 69 26 60 34Z',{line:'#e8843a',w:1.6});
return {pick,mul,blob,pool,blades,tuft,bush,pot,COLS,wins,tops,win,bld,pixel,stepped,sail,twin,elephant,haze,krathong,sky:n=>LAYERS.home[0](n),city:n=>haze(n)+city(n),bank:walk,near}})();
