// The family home: one room, by day and by night, the family, their dog and the things in it. Run: ./family.sh (paints only what this file adds)
const plate11=(c,name)=>f('#eef0e6',C9(0,-46,46))+line(C9(0,-46,43),c,6)+line(C9(0,-46,29),'#b9c2bb',2)+(name?`<g transform="translate(0 -46)">${name}</g>`:'')+f(c,C9(27,-76,3.4),{none:1});
const scrawl=(c)=>line('M-17 5V-6q0-6 6-5t4 7M-6 5V-8M2 5V-8q9-3 9 5V5M16-9q-5 4 0 6t0 8',c,3); // painted letters, too small to read
const N11={
 // the gift that didn't come, the mat, and lunch
 turian:()=>shade(0,2,60)+f('#a9a34a','M-58-44C-62-82-28-104 2-102C36-104 62-78 58-42C54-10 28 2 0 2C-30 2-54-12-58-44Z')+Array.from({length:19},(_,i)=>{const a=[[-44,-60],[-26,-80],[-2,-90],[22,-82],[42,-62],[-48,-36],[-28,-54],[-6,-66],[16,-60],[36,-42],[50,-30],[-40,-16],[-20,-30],[0,-42],[20,-32],[34,-14],[-20,-8],[0,-16],[16,-4]][i];return f(i%3?'#8f8a36':'#bdb75c',`M${a[0]-9} ${a[1]+6}L${a[0]} ${a[1]-12}L${a[0]+9} ${a[1]+6}Z`,{w:1.5})}).join('')+stick('M2-100C0-114 6-122 14-128','#8c6a3a',8),
 suea:()=>{const h=y=>210+42*(y+116)/122;return shade(0,8,262)+f('#d9b56a','M-210-116H210L252 6H-252Z')+[-98,-82,-66,-48,-30,-12].map((y,i)=>line(`M${-h(y)+6} ${y}H${h(y)-6}`,i%2?'#b5413a':'#a9843e',i%2?5:2)).join('')+Array.from({length:13},(_,i)=>line(`M${-180+i*30}-114L${-216+i*36} 4`,'#b98f48',1.6)).join('')+line('M-210-116H210L252 6H-252Z','#27695f',6)},
 gabkaao:()=>shade(0,2,88)+f('#a9623f','M-88-18Q0 6 88-18L76 0H-76Z')+f('#c98a5c',C9(0,-22,88,18))+[[-48,-28,'#e08a34'],[2,-22,'#7ea34a'],[50,-28,'#c23b27'],[-22,-38,'#f3dc90'],[26,-40,'#8c5a34']].map(([x,y,c])=>f('cream',`M${x-23} ${y-8}H${x+23}L${x+13} ${y+9}H${x-13}Z`,{w:1.8})+f(c,C9(x,y-8,23,8),{w:1.6})).join('')+steam10(-22,-58),
 chohnglaang:()=>shade(0,2,40)+f('#e6dcc0','M-36 0C-42-20-38-34-30-40H30C38-34 42-20 36 0Z')+line('M-34-24H34','#3f6f8f',4)+stick('M-2-34L30-112','#c5cac4',6)+f('#d5dad4','M22-104C22-130 44-142 52-132C60-122 44-100 30-98Z'),
 namprig:()=>shade(0,2,50)+f('#7d8a5a','M-48-46H48C46-18 32 0 18 2H-18C-32 0-46-18-48-46Z')+f('#8f281d',C9(0,-46,48,13))+line('M-30-47q10-6 20 0t20 0 20-1','#e08a34',3)+f('palm','M-62-20C-58-60-46-84-36-88C-34-66-44-34-56-14Z',{w:1.8})+f('#c23b27','M18-52C28-74 44-80 58-78C50-66 38-52 26-46Z',{w:1.8})+line('M58-78q6-6 12-4','#4b8f68',4),
 bplaaraa:()=>shade(0,2,60)+f('#8a5a3a','M-34-112C-62-92-66-28-40 0H40C66-28 62-92 34-112Z')+line('M-54-64q18 8 36 0t36 0 36 0M-55-50q18 8 36 0t36 0 38 0',G,3)+f('#6d422c','M-38-124H38V-108H-38Z')+f('#d9b56a','M-46-122C-40-146 40-146 46-122Q0-112-46-122Z')+line('M-44-120Q0-108 44-120','#8c5427',4)+line('M-20-154q-8-10 0-18t0-18M18-154q-8-10 0-18t0-18','#7ea34a',4),
 // the broken fan
 baipad:()=>shade(0,2,60)+T(0,-58,1,[0,120,240].map(a=>`<g transform="rotate(${a})">${f('#5f8fa3','M0-6C-34-14-36-54-12-60C14-62 22-30 0-6Z')+line('M-6-14C-20-26-22-44-10-52','#a9cfd6',3)}</g>`).join('')+f('gold',C9(0,0,11))+f('dark',C9(0,0,4),{none:1})),
 sanim:()=>shade(0,2,60)+T(0,-24,1,f('#8a8f98','M-60-12H18V12H-60Z')+f('#7a8088','M14-24L42-28V28L14 24Z')+f('#a8552a','M-52-12C-40-4-34-10-26-4C-14 2-10-12 2-12H-52ZM18-22C28-14 24 2 36 6C40 14 30 22 22 22L18 10ZM-40 12C-34 4-20 8-14 12Z',{none:1})+[[-44,-2],[-30,4],[-6,0],[26,-6],[30,12]].map(([x,y])=>f('#c4713a',C9(x,y,3.4),{none:1})).join('')+[-46,-32,-18,-4].map(x=>line(`M${x}-12l6 24`,K,1.6)).join(''),-12)+f('#a8552a','M-44 0q10-8 20 0ZM12 0q12-7 22 0Z',{none:1}),
 // the dog, with something that isn't his
 dog:()=>shade(4,2,96)+f('#e8c27a','M-84-14C-116-40-106-76-92-74C-88-54-78-44-66-40Z')+f('#eccb88','M-76 0C-92-52-50-78 8-72C52-74 74-44 68 0Z')+f('#f7e6bd','M-34 0C-30-22 20-24 34 0Z',{none:1})+f('#eccb88','M40-52C36-94 104-104 112-62C118-34 98-22 74-24C54-24 42-34 40-52Z')+f('#c9964e','M46-82L42-116L70-94ZM92-94L112-112L112-78Z')+line('M62-62q6-6 12 0M88-64q6-6 12 0',K,3)+f('ink',C9(88,-48,7,5),{none:1})+line('M-52-4h28M10-4h26M-20-60q-10 26 0 54',K,2.6)
  +f('#8a4a2a','M82-34C100-42 134-38 146-22L150-10H92C84-14 80-24 82-34Z')+f('cream','M90-12H150V-4H92Z',{w:1.8})+line('M106-36l8 10M118-36l6 10','#f8ecd0',3),
 plate:()=>plate11('#27695f',scrawl('#b93a2a')),
 rack:()=>[-250,-150,-50,50,150].map((x,i)=>T(x,-8,.94,plate11(['#3f6f8f','#b93a2a','#e2a634','#7d4a6c','#4b8f68'][i],scrawl('#3b5a78')))).join('')+f('wood','M-310-22H310V-4H-310Z')+f('woodD','M-290-4h12v22h-12zM278-4h12v22h-12z',{line:K})};
/* ---------- the family ---------- */
const barefoot=c=>f(c,'M-37-9H-6V4H-41ZM6-9H37L41 4H6Z'); // nobody wears shoes in this house
const faen11=(hair,top,topD,extra='')=>hair[0]+trousers('#5b6278','#434a60')+barefoot('#dfae82')+torso(top,topD)+extra+armDown('#dfae82')+slv(top)+mir(armIn('#dfae82')+slv(top))+T(-6,-122,1,f('wood','M-24-4H24L18 20H-18Z')+line('M-24-4Q0-44 24-4','#73402a',4)+[[-12,-8],[2,-11],[13,-7]].map(([x,y])=>f('#e2a634',C9(x,y,10,8),{w:1.6})).join('')+line('M-22 6H22',G,2))+headOf('#e2b388','#c58f63')+hair[1]+face()+cheeks();
const P11={
 // the mother: never seen without a spoon
 ohn:()=>f('hair','M-20-248a22 18 0 1 0 44 0a22 18 0 1 0-44 0Z')+bob('hair')+feet('#d9a679')+skirt('#7d4a6c','#5d3352')+torso('#e7b75a','#c4923f')+[[-22,-168],[20,-160]].map(([x,y])=>flower(x,y,.34,'#fbf3de')).join('')+f('#fbf3de','M-26-146H26L30-108L40-38Q0-24-40-38L-30-108Z')+line('M-26-146L-15-187M26-146L15-187M-30-108H30','#b93a2a',3.4)+f('#eadcbc','M-17-88H17V-62Q0-54-17-62Z',{w:1.8})
  +armIn('#d9a679')+slv('#e7b75a')+T(-4,-120,1,f('#eef0e6','M-26-8H26C22 10 10 14 0 14C-10 14-22 10-26-8Z')+f('#fffaf0','M-23-9C-18-26 18-26 23-9Z',{w:1.8})+line('M-24-2Q0 8 24-2','#3f6f8f',3))+mir(armUp('#d9a679')+slv('#e7b75a'))+T(-82,-256,1,stick('M0 30V-16','#c98a5c',6)+f('#c98a5c',C9(0,-30,13,18)),-6)
  +headOf('#dcab7e','#b98556')+f('hair','M-29-204C-35-250 35-250 29-204C20-224 6-232-6-232C-18-230-26-218-29-204Z')+line('M-16-232q6 6 4 14','#8d8a88',2.4)+ears+face()+cheeks(),
 // the father: arms folded over a workshop shirt, a pencil behind his ear, and nothing to say
 pohw:()=>trousers('#6d6a5c','#53503f')+barefoot('#b98256')+T(0,0,[1.06,1],torso('#7f8f86','#627169'))+f('#f3ead6','M-14-187L0-166L14-187Z')+line('M0-166V-100','#4f5b54',2.4)+f('#697970','M12-154H34V-134H12Z',{w:1.8})+stick('M20-140V-162','#e2a634',4)+f('dark','M-40-108H40V-97H-40Z')
  +mir(armIn('#b98256')+slv('#7f8f86'))+T(0,8,1,armIn('#b98256'))+slv('#7f8f86')+line('M-6-124l8 3M-8-117l8 3','#925d38',2)
  +headOf('#c08a5c','#99683f')+f('#a5a19a','M-29-206C-33-234-27-240-20-240C-24-224-24-214-24-206ZM29-206C33-234 27-240 20-240C24-224 24-214 24-206Z',{w:1.6})+f('#8d8a84','M-28-222C-28-250 28-250 28-222C14-232-14-232-28-222Z',{w:2})+face(0)+stache('#8d8a84')+line('M-20-223h12M8-223h12','#6f6c6c',3.6)+stick('M22-212L42-228','#e2a634',4),
 // the grandmother: small, white-haired, one hand behind her ear
 yaaip:()=>T(0,0,[.96,.9],f('#eceae2','M-18-250a20 16 0 1 0 40 0a20 16 0 1 0-40 0Z')+line('M-10-254q12-8 24 0',G,3)+f('#eceae2','M-31-206C-35-252 35-252 31-206C28-190-28-190-31-206Z')+feet('#cf9a6c')+skirt('sarong','sarongD')+line('M-34-62l7-8 7 8-7 8zM-8-58l7-8 7 8-7 8zM18-62l7-8 7 8-7 8z',G,2)+torso('#f8f1e0','#dcd0b4')+line('M0-184V-100M-20-170q8 6 0 12t0 12 0 12M20-170q-8 6 0 12t0 12 0 12','#c9b896',2.4)+f('#d9a3a8','M-39-170L-22-187L38-112V-97H22Z',{line:G,w:2.6})
  +armIn('#cf9a6c')+slv('#f8f1e0')+T(6,-116,1,stick('M-6-4V116','#8c5427',7)+stick('M-6-4q0-12 14-10','#8c5427',7))+mir(armUp('#cf9a6c')+slv('#f8f1e0'))
  +headOf('#d4a071','#ab7a4c')+f('#eceae2','M-29-208C-32-248 32-248 29-208C20-230 8-236 0-236C-10-236-22-228-29-208Z')+face()+line('M-22-203l-5 3M22-203l5 3M-15-190q-3 5-1 8M16-190q3 5 1 8','#9c6b42',1.8)+cheeks()),
 // the aunt: big glasses, bigger earrings, the album already open
 jum:()=>f('#5a2f33','M-37-206C-46-262 46-262 37-206C42-188 34-176 26-178H-26C-34-176-42-188-37-206Z')+f('#6d3a3c','M-34-226a13 13 0 1 0 22-14a13 13 0 1 0 24-2a13 13 0 1 0 22 16Z',{w:1.8})+T(0,0,[1.14,1],feet('#dfae82')+skirt('#b93a2a','#8f281d')+torso('#3f8f86','#2f6f68'))+[[-26,-160,'#e2a634'],[24,-150,'#dc7484'],[-20,-120,'#dc7484'],[8,-172,'#f8ecd0'],[30,-112,'#e2a634']].map(([x,y,c])=>flower(x,y,.42,c)).join('')+line('M-14-184Q0-160 14-184',G,4)
  +T(4,0,1,armIn('#dfae82')+slv('#3f8f86'))+mir(T(4,0,1,armIn('#dfae82')+slv('#3f8f86')))+T(0,-116,1,f('#7d4a6c','M-48-18L0-10L48-18V26L0 34L-48 26Z')+f('#fbf3de','M-43-20Q-20-24 0-13V28Q-20 18-43 22ZM43-20Q20-24 0-13V28Q20 18 43 22Z',{w:1.8})+[[-34,-12],[-19,-10],[10,-10],[25,-12],[-34,4],[14,4]].map(([x,y],i)=>f(['#8fc4c4','#e0ae4a','#d9a3a8','#9fb87a','#d9a3a8','#8fc4c4'][i],R(x,y,12,11),{w:1.2})).join(''))
  +headOf('#e2b388','#c58f63')+f('#5a2f33','M-31-206C-36-250 36-250 31-206C26-226 14-226 6-222C-6-234-26-226-31-206Z')+face()+f('gold',C9(-29,-190,5),{w:1.4})+f('gold',C9(29,-190,5),{w:1.4})+line('M-23-206a11 10 0 1 0 22 0a11 10 0 1 0-22 0M2-206a11 10 0 1 0 22 0a11 10 0 1 0-22 0','#b93a2a',3.4)+cheeks(-194),
 // your partner, as you choose
 faen:()=>faen11([f('hair','M-33-204C-38-256 38-256 33-204C35-192 32-182 24-180H-24C-32-182-35-192-33-204Z'),f('hair','M-30-204C-34-250 34-250 30-204C24-226 6-234-10-230C-20-226-27-216-30-204Z')],'#d98a5a','#b96c3f',line('M-39-140H39M-39-126H39','#fbf3de',4)),
 faen_m:()=>faen11(['',f('hair','M-29-208C-37-254 37-258 30-208C24-226 18-230 8-228C-4-238-22-232-29-208Z')],'#5f8fa3','#446f82',line('M-13-187L0-172L13-187M0-172V-140','#fbf3de',3.4)),
 faen_f:()=>faen11([longHair('hair'),f('hair','M-30-204C-34-252 34-252 30-204C24-226 8-234 0-236C-8-234-24-226-30-204Z')+ears],'#c96a78','#a54c5c',line('M-14-187Q0-170 14-187','#fbf3de',4)+flower(20,-160,.4,'#fbf3de'))};
/* ---------- the house ---------- */
Object.assign(PLACEBG,{family:n=>{const P=PAL(n);CITY=1;const teak=n?'#4d3024':'#b98253',teakD=n?'#331f18':'#93603a',r=
  `<rect width=2000 height=830 fill="${teak}"/><path d="M-60-60H2060V860H-60Z" fill="${teakD}" opacity=".4" filter="url(#W)"/>`+Array.from({length:8},(_,i)=>line(`M0 ${96+i*92}H2000`,n?'#24150f':'#7a4c2d',3)+line(`M${180+i*137%500} ${96+i*92}v92M${900+i*211%500} ${96+i*92}v92M${1500+i*97%400} ${96+i*92}v92`,n?'#24150f':'#7a4c2d',2)).join('')
  +f(n?'#3a231a':'#8a5636','M-60-60H2060V44H-60Z',{flat:1})+line('M0 46H2000',G,4)+[40,1010,1950].map(x=>f(n?'#3a231a':'#8a5636',R(x-26,40,52,770),{flat:1})).join('')
  +floor(n?'#5a3626':'#c08a58',n?'#3a2118':'#94623c',n)
  +windo(1240,150,420,340,n,P)+f('#3f7f73','M1130 140H1228V500H1130ZM1672 140H1770V500H1672Z',{line:G,w:3})+Array.from({length:7},(_,i)=>line(`M1144 ${176+i*46}H1214M1686 ${176+i*46}H1756`,n?'#1b4038':'#2b6055',5)).join('')
  +hung(520,40,1,'yel')+hung(1450,40,.8,'yel')
  // the family, further back: four framed photographs and a calendar
  +[[820,130,110,140],[850,310,84,100]].map(([x,y,w,h])=>f('woodD',R(x,y,w,h),{line:G,w:3})+f('#efe2c2',R(x+12,y+12,w-24,h-24),{w:1.6})+T(x+w/2,y+h-14,.34*w/90,f('#8d7a5c','M-60 0C-58-60-34-76 0-76C34-76 58-60 60 0Z',{none:1})+f('#8d7a5c',C9(0,-112,34,38),{none:1}))).join('')
  +f('cream',R(1826,190,110,150))+f('#b93a2a',R(1826,190,110,38),{w:1.8})+Array.from({length:12},(_,i)=>`<circle cx=${1846+i%4*23} cy=${252+(i/4|0)*28} r=5 fill="${i===9?'#b93a2a':'#8d7a5c'}"/>`).join('')
  // a low cupboard, a pot plant
  +shade(420,1000,330)+f(n?'#5a3524':'#9c5f38',R(110,792,620,190),{flat:1})+f('wood',R(92,770,656,30))+[130,332,534].map(x=>line(R(x,818,178,140),G,3)+`<circle cx=${x+89} cy=888 r=8 fill="${G}"/>`).join('')+pot(1916,980,1.15)
  +paperOn(n);CITY=0;return r}});
{const box=document.createElementNS('http://www.w3.org/2000/svg','svg');document.body.append(box);
 const fit=(a,p)=>{box.innerHTML=`<g>${a}</g>`;const b=box.firstChild.getBBox();return [Math.ceil(b.width+2*p),Math.ceil(b.height+2*p),Math.ceil(p-b.x),Math.ceil(p-b.y),()=>a]};
 for(const k in N11)SPR['y_'+k]=fit(N11[k](),14);
 for(const k in P11)SPR[k]=[280,430,150,412,()=>T(0,0,1.1,P11[k]())]}
