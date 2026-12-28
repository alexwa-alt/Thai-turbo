// Pictures in layers, for everything that moves. Run: node live.js, then python3 live.py
const wh=wheel(-46,18),wh2=wheel(52,18);
ART.tukbody=ART.dtugdtug.replace(wh,'').replace(wh2,'').replace(/<ellipse[^>]*>/,'').replace(pp('M36-82H54L64-58H32Z','#8edcf0'),pp('M4-54V-70Q16-82 30-70V-54Z','#f8ecd0')+cc(17,-84,10,'#d49a68')+pp('M6-86Q8-98 19-97Q29-95 29-87L38-85H6Z','#b93a2a')+pp('M36-82H54L64-58H32Z','#8edcf0'));
ART.tukwheel=cc(0,0,18,'#33383f')+cc(0,0,10,'#c9d3da')+ss('M-9 0H9M0-9V9','#5e6b75',2.6);
ART.trainn=ART.rodfaifaa.replaceAll('#8edcf0','#ffdf94');
BIG.add('trainn');
const W0=`<g><clipPath id=rv><path d="M-20 884Q500 860 1000 884T2020 876V1140H-20Z"/></clipPath>`;
const LAYERS={home:[
 n=>{const P=PAL(n);return sky(n,P)+orb(1560,250,92,P)+[[330,245,1.1,P.cl],[980,205,1.05,P.cl2,-1],[1780,330,.8,P.cl],[620,345,.65,P.cl2]].map(c=>cloud(...c)).join('')},
 n=>skyline(n,PAL(n),700,.92)+viaduct(596,n),
 n=>{const P=PAL(n);return wash('M-80 730C300 700 900 724 1300 716S1800 706 2080 720V1200H-80Z',P.g,P.gb)+tufts(n,16,745,800)+wash('M-80 826C500 812 1400 822 2080 814V880C1400 890 500 880-80 890Z',P.path,P.pathb,.8)+palm(120,800,.95)+prang(400,826,1.05,n?'#d9bd84':'#f6e6c4')+palm(690,808,.8)+palm(1310,808,.9)+T(1640,826,.92,f('cream','M-150-150H150V0H-150Z')+[-134,-60,46,120].map(x=>f('comb',R(x,-150,14,150))).join('')+f('dark','M-26 0V-90Q0-124 26-90V0Z',{line:G,w:3})+f('gold','M-170-12H170V4H-170Z')+f('roof','M-206-146C-130-168-60-220 0-300C60-220 130-168 206-146Z')+f('gold','M-206-146C-222-150-230-164-230-178C-210-160-120-190 0-352C120-190 210-160 230-178C230-164 222-150 206-146C130-172 60-226 0-318C-60-226-130-172-206-146ZM-6-344L0-392L6-344Z')+flower(0,-206,1))+palm(1900,802,1.02)
  +W0+`<g clip-path="url(#rv)"><rect y=850 width=2000 height=280 fill="${P.w1}"/>${waves(0,866,2000,1130,64,P.w1,P.w2)}<rect y=850 width=2000 height=280 fill="${n?'#0f2f3f':'#2f7d8a'}" opacity=".45" filter="url(#W)"/></g></g>${line('M-20 884Q500 860 1000 884T2020 876',G,4)}`+[560,1450].map((x,i)=>lotus(x,960+i*14,.8)).join('')}]};
for(const k of ['farm','market','temple','taxi','bts'])LAYERS[k]=[n=>(k==='farm'?backdrop(n):PLACEBG[k](n)),0];
// frond groups: each is half a crown, so the leaves can move against each other
const sub=(d,i)=>d.split('Z').filter(Boolean)[i]+'Z',FR=[[0,0,'M8-262C-50-292-100-262-130-230','M-60-277l-10 14M-90-268l-12 14'],[1,1,'M12-262C70-296 118-262 150-232','M70-280l10 14M104-268l12 14'],[2,-1,'M6-262C-26-322-70-336-112-318','M-44-310l-14 6M-76-326l-10 10'],[3,-1,'M14-262C46-324 90-338 134-317','M58-316l14 5M88-330l10 9']];
const SPR5={ring:[300,300,150,150,()=>ring(0,0,100)],nuts:[60,60,30,30,()=>T(0,250,1,L(PALM.slice(3)))]};
FR.forEach(([i,d,g,t],k)=>SPR5['frond'+k]=[380,260,190,150,()=>T(0,262,1.05,(d<0?'':L([['palmD',sub(PALM[1][1],d)]]))+L([['palm',sub(PALM[2][1],i)]])+line(g,G,2.2)+line(t,'#1f5a45',2))]);
for(const n of [0,1]){const P=PAL(n),m=n?'n':'d';[P.cl,P.cl2].forEach((c,i)=>SPR5['cloud'+(i+1)+m]=[400,150,190,94,()=>T(0,0,1.1,f(c,'M-150 40C-128 10-112-2-84 4C-92-34-40-52-22-24C-14-64 48-66 56-22C82-42 118-20 106 14C138 6 158 30 176 44C120 36 40 48-40 42C-80 40-120 46-150 40Z',{line:G,w:3.4})+line('M-72 26C-78 4-50-6-42 12C-38 24-54 30-58 20M-14 20C-24-18 28-30 34 4C36 24 10 28 8 10C8 2 18 2 20 8M74 24C68-2 98-8 98 14C96 26 82 24 84 15',G,3))]);SPR5['star'+m]=[60,60,30,30,()=>flower(0,0,1.25,n?'#e8b765':'#f8cfa6')]}
for(const id of ['tukbody','tukwheel','trainn']){const q=paintItem(id);SPR5[id]=[...q.size,()=>q.art]}
