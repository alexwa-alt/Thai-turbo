// Your own home: three rooms, and the people who have a reason to be in them
Object.assign(GOLD,{aanglaangnaa:'M-60-36Q0-24 60-36',dtuuyen:'M-40-22H40',mohhungkaaw:'M-36-52Q0-62 36-52',channangsue:'M-60-185H60',sohfaa:'M-96-92Q0-104 96-92M-104-22H104',maikrowef:'M-50-4H50',krueangnaamun:'M-26-12H26',prom:'M-170-20Q0 6 170-20'});
const tiles=(n,c,c2,y0,h)=>{let o='';for(let r=0;r*62<h;r++)for(let i=0;i<17;i++)o+=`<rect x=${i*124-(r%2)*62} y=${y0+r*62} width=124 height=62 fill="${(i*3+r*5)%7===0?c2:c}" stroke="${n?'#10181c':'#fbf6e4'}" stroke-width=4 />`;return `<g filter="url(#p)">${o}</g>`+f('comb',R(-40,y0-16,2100,18),{line:G,w:3,flat:1})};
const door=(x,n)=>f('woodD',R(x-22,196,304,600),{line:K})+f(n?'#d9a45a':'#f3dcae',R(x,218,260,572),{line:G,w:3})+f(n?'#5a3a2a':'#c98a5c',`M${x+262} 214L${x+356} 170V850L${x+262} 794Z`,{line:K})+line(`M${x+284} 270L${x+336} 250V460L${x+284} 466ZM${x+284} 530L${x+336} 534V760L${x+284} 726Z`,G,3)+`<circle cx=${x+280} cy=500 r=8 fill="${G}"/>`;
const homeBG={
 hbath:n=>{const P=PAL(n);return wall(n,n?'#24404a':'#dcebe0',n?'#182c35':'#b4d2cc',n?'#4f7f86':'#fbf6e4')+tiles(n,n?'#2f5661':'#a9d0cb',n?'#3d6a72':'#8fbfbd',400,380)+floor(n?'#3a4a52':'#c3cdc8',n?'#26333a':'#95a6a4',n)
  +f('cream','M30 952H470L500 1016H-10Z',{line:G,w:3})+f(n?'#5f98a0':'#dff0ee',R(462,150,20,850),{line:G,w:3})+`<path d="${R(40,150,424,820)}" fill="#dff6f6" opacity="${n?.08:.22}"/>`+line('M80 240L190 170M80 320L300 170','#ffffff88',8)
  +shelfW(40,602,330)+shelfW(560,502,220)+shelfW(1370,602,270)+f(n?'#d9a45a':'#f8e2b0',R(1040,120,300,34),{line:G,w:3})+door(1680,n)+f('sarong','M1580 1020C1660 1000 1800 1000 1890 1020L1910 1070C1800 1086 1660 1086 1560 1070Z',{line:G,w:3,flat:1})+lamp(860)+lamp(1520)+paperOn(n)},
 hkitchen:n=>{const P=PAL(n);return wall(n,n?'#40351f':'#f5e2ac',n?'#2b2315':'#e5c67c',n?'#7a6434':'#fbf3d6')+floor(n?'#4a3a2e':'#c79a6c',n?'#30241c':'#9a6d47',n)
  +windo(1290,130,360,300,n,P)+shelfW(480,472,720)+Array.from({length:11},(_,i)=>f(i%2?'cream':n?'#2f6a60':'#5fa394',R(300+i*106,610,106,110),{line:G,w:2,flat:1})).join('')+benchW(300,784,1160,240,n?'#2b5a52':'#4b8f7f','cream')+[330,616,902,1188].map(x=>line(R(x,846,244,150),G,3)+line(`M${x+92} 872h60`,G,8)+flower(x+122,930,.9)).join('')
  +hung(1790,80,1,'yel')+pot(1940,1020,1)+lamp(420)+lamp(1080)+paperOn(n)},
 hliving:n=>{const P=PAL(n);return wall(n,n?'#3b2834':'#f1d3bd',n?'#281b26':'#dfa994',n?'#7d5a5a':'#fbeed8')+floor(n?'#4a3226':'#b9814f',n?'#2f1e17':'#8b5a35',n)
  +windo(700,120,470,330,n,P)+f('woodD',R(110,870,420,26),{line:K})+f('wood',R(90,784,460,100),{line:K})+line(R(112,804,200,62)+R(328,804,200,62),G,3)+f('woodD',R(130,896,22,64),{line:K})+f('woodD',R(488,896,22,64),{line:K})
  +f('sarong',R(1540,150,170,210),{line:G,w:6})+chedi(1625,330,.6,'#f1d99c')+f('comb',R(1746,190,130,150),{line:G,w:6})+lotus(1811,280,1)+pot(1946,1010,1.1)+paperOn(n)}};
for(const k in homeBG)PLACEBG[k]=n=>{CITY=1;const r=homeBG[k](n);CITY=0;return r};
const V3={
 eg:()=>trousers('#3f6f8f','#2c5068')+torso('#3f6f8f','#2c5068')+f('cream','M-14-187L0-160L14-187Z')+line('M0-160V-100',G,2.6)+f('yel','M10-156H32V-136H10Z')+line('M14-150H28M14-144H24','#8c5427',2)+f('dark','M-38-108H38V-95H-38Z')+f('gold','M-7-109H7V-94H-7Z')
  +armDown('#b57d52')+slv('#3f6f8f')+T(52,-84,1,line('M-14-2V-14H14V-2','#33383f',5)+f('comb','M-32-2H32V34H-32Z')+line('M-32 10H32',G,3)+f('gold','M-6 5H6V15H-6Z'))+mir(armUp('#b57d52')+slv('#3f6f8f'))+T(-80,-262,1,f('#aeb7bf','M-6 24V-14C-20-22-20-42-8-48L-6-34H6L8-48C20-42 20-22 6-14V24Z'),-10)
  +headOf('#b57d52','#925d38')+f('hair','M-29-206C-33-246 33-246 29-206C25-222 14-226 0-226C-14-226-25-222-29-206Z')+f('comb','M-31-222C-31-262 31-262 31-222Q0-230-31-222Z')+f('comb','M-31-222Q-10-232 26-226L50-216Q24-214-31-222Z')+face()+stache('hair'),
 bee:()=>bob('hair')+feet('#dfae82')+skirt('#e2a634','#c4862a')+torso('#dc7484','#b84a5c')+f('cream','M-22-160H22L26-104L38-44Q0-32-38-44L-26-104Z')+line('M-22-160L-14-186M22-160L14-186M-26-104H26M-16-84H16V-62H-16Z',G,2.6)+flower(0,-132,.5,'#b93a2a')
  +armIn('#dfae82')+slv('#dc7484')+mir(armUp('#dfae82')+slv('#dc7484'))+T(-80,-258,1,f('wood','M-4 20V-22H4V20Z')+f('#aeb7bf','M-15-22H15L12-60H-12Z')+line('M-6-30V-52M0-30V-52M6-30V-52',K,2.4),-8)+headOf('#e2b388','#c58f63')+crop('hair')+f('comb','M-32-224C-26-242 26-242 32-224L29-216C20-232-20-232-29-216Z')+ears+face(),
 dtay:()=>trousers('#5b6278','#434a60')+torso('#5fa394','#3f7f73')+f('cream','M-39-142H39V-126H-39Z')+line('M-14-187Q0-174 14-187',G,3)
  +armDown('#cf9a6c')+slv('#5fa394')+T(52,-84,1,line('M-12 4Q-10-16 0-16T12 4','#8c5427',4)+f('yel','M-24 4H24L20 48H-20Z')+flower(0,28,.6,'#b93a2a')+f('palm','M-14 4Q-10-12 0-4Q8-14 16 4Z'))+mir(armUp('#cf9a6c')+slv('#5fa394'))+headOf('#cf9a6c','#a8743f')+f('hair','M-30-204C-40-250-8-262 6-252C30-262 40-232 30-204C27-220 20-226 10-222C-4-230-20-228-24-218Z')+face()};
for(const k in V3)SPR[k]=[280,430,150,412,()=>T(0,0,1.1,V3[k]())];
for(const k of ['dtuuyen','sohfaa','channangsue','prom'])BIG.add(k);
for(const id of ['aanglaangnaa','dtuuyen','mohhungkaaw','channangsue','sohfaa','maikrowef','krueangnaamun','prom']){const q=paintItem(id);SPR[id]=[...q.size,()=>q.art]}
