// More people for the background of the other scenes, drawn like the ones in FOLK. Everyone faces right. Needs paint7.js. Run: node folk2.js && python3 folk.py
const torsoR=c=>f(c,'M-36-168Q-32-186-10-188H12Q36-184 38-166L36-96H-37Z'),
 handMap=()=>f('cream','M-8 60L6 56L18 60L28 56L30 82L18 86L6 82L-6 86Z',{w:1.8})+line('M6 56V82M18 60V86','#a98a5a',1.6)+f('#c98d5c','M-6 66Q4 62 6 72Q0 78-6 74Z',{w:1.4}),
 spots=(p,c)=>p.map(([x,y])=>flower(x,y,.36,c)).join('');
const FOLK2={
 // a tourist: big backpack, sun hat, a folded map in the hand
 ztour:()=>f('#8a5a3a','M-64-166Q-64-190-40-190H-24V-92H-52Q-66-94-64-112Z')+f('#6d422c','M-70-138H-48V-104H-70Z',{w:1.8})+f('#9fb87a','M-60-200H-28Q-20-190-28-184H-60Q-68-192-60-200Z',{w:1.8})
  +torsoR('#cfe0e4')+line('M10-186V-100',G,2.2)+line('M-22-184Q-12-150-30-118','#6d422c',8)+f('#b79a68','M-36-102H36V-78H-36Z')+line('M-37-103H36','#73402a',4)
  +headR('#e2b388','#c58f63','')+f('#8a5a3a','M-27-214Q-30-196-20-190L-18-216Z',{w:1.6})+f('hat','M-48-230Q4-246 60-228Q4-216-48-230Z')+f('hat','M-28-232C-30-268 36-268 34-232Q4-240-28-232Z')+line('M-28-237Q4-245 34-237','#b93a2a',5),
 ztourl:()=>legOf('#b79a68','woodD'),ztoura:()=>armOf('#cfe0e4','#e2b388')+handMap(),
 // a food delivery rider: helmet, green jacket, the delivery bag on their back
 zdeliv:()=>f('#2c5068','M-86-182Q-86-190-78-190H-28V-106H-78Q-86-106-86-114Z')+f('#3f6f8f','M-86-190H-28V-170H-86Z',{w:1.8})+line('M-84-138H-38',G,5)
  +torsoR('#3f8a5a')+line('M8-186V-100','#f8ecd0',3)+line('M-36-132H36','#f8ecd0',5)+line('M-24-184Q-18-156-30-130','#2c3a44',7)+f('#434a60','M-36-100H36V-78H-36Z')
  +headR('#b98256','#925d38','')+f('#3f8a5a','M-32-210C-38-266 42-266 40-216Q10-228-14-220L-18-198Q-30-198-32-210Z')+line('M-24-244Q4-260 30-244','#f8ecd0',5)+f('#9fc4c4','M14-228Q34-232 42-220L38-212Q28-222 14-220Z',{w:1.8})+line('M-18-206Q-10-182 14-182','#3d211b',3),
 zdelivl:()=>legOf('#434a60','dark'),zdeliva:()=>armOf('#3f8a5a','#b98256'),
 // a woman on the way to the office: blouse, dark skirt, handbag
 zoffice:()=>bob('hair')+f('#33395c','M-36-106H36L42-36Q0-28-42-36Z')+torsoR('#e8c4cc')+f('cream','M-13-187L0-166L13-187Z',{w:1.6})+line('M0-164V-106','#a96d7a',2)+f('dark','M-37-108H37V-98H-37Z',{w:1.6})
  +headR('#dcab7e','#b98556','')+f('hair','M-29-204C-36-254 40-256 36-212Q22-232 4-230Q-6-214-29-204Z')+line('M-24-198v7','#e0ae4a',4),
 zofficel:()=>legOf('#dcab7e','dark',1),
 zofficea:()=>armOf('#e8c4cc','#dcab7e')+line('M-6 82Q2 58 12 82','#5a2c1c',4)+f('#8a4a2a','M-18 80H24L28 110Q4 116-22 110Z')+f('gold','M0 80H8V90H0Z',{w:1.2}),
 // an older man: grey hair, glasses, a loose patterned short-sleeved shirt
 zolder:()=>f('#2b7a78','M-37-168Q-32-186-10-188H12Q36-184 40-166L44-80Q0-72-43-80Z')+spots([[-24,-158],[18,-166],[-6,-132],[28,-124],[-28,-108],[8,-98]],'#f8ecd0')+f('cream','M-12-188L0-166L12-188Z',{w:1.6})+line('M0-166V-78','#1b4e48',2.2)
  +headR('#c98d5c','#a96d42','')+crop('#c9c4bb')+line('M-14-222q8-5 14-1M7-222q7-4 13 1','#c9c4bb',3.4)+T(8,-4,1,specs('#5a2c1c'))+line('M-1-198Q7-202 15-198','#c9c4bb',3.6),
 zolderl:()=>legOf('#8d7a5c','woodD'),zoldera:()=>armOf('#2b7a78','#c98d5c')+spots([[0,8],[2,26]],'#f8ecd0'),
 // a nurse: a plain pale blue tunic and trousers
 znurse:()=>bun('hair')+torsoR('#cde3ee')+f('#cde3ee','M-37-106H36L40-70Q0-62-41-70Z')+f('cream','M-14-187L0-162L14-187Z',{w:1.8})+line('M0-162V-68','#7aa3a5',2.2)+f('cream','M12-156H30V-144H12Z',{w:1.4})+line('M-30-100H-12M12-100H30','#7aa3a5',2.6)
  +headR('#d49a68','#b67a4c','')+f('hair','M-29-206C-34-250 36-252 34-214Q20-236-2-232Q-18-226-29-206Z'),
 znursel:()=>legOf('#a9c8da','cream'),znursea:()=>armOf('#cde3ee','#d49a68'),
 // someone from the gym: a bright vest, shorts and a towel round the neck
 zfit:()=>f('#3a4a5c','M-37-106H36L40-58L8-56L2-80L-4-56L-41-58Z')+f('#b98256','M-37-166Q-34-184-10-187H12Q36-184 39-164L36-140H-36Z')+f('#e8743a','M-26-186L-10-184Q1-166 14-184L28-185Q26-156 37-146L36-100H-37L-36-146Q-24-158-26-186Z')+line('M-36-120H36','#f8ecd0',4)
  +headR('#b98256','#925d38','')+crop('hair')+line('M-23-227Q4-235 30-227','#e8743a',7)
  +f('cream','M-22-188Q-30-180-28-130L-12-128L-12-176Q2-168 16-176L18-132L32-134Q34-182 24-188Q2-172-22-188Z')+line('M-27-142H-13M19-145H31','#3f6f8f',3),
 zfitl:()=>legOf('#b98256','#5b6278',1),zfita:()=>armOf('#b98256','#b98256'),
 // a man sitting down: the hips are at the height of the chair's seat, as for zsit
 zsitm:()=>f('#5b6278','M-24-74H34Q52-74 55-58V-50H-24Z')+f('#5b6278','M34-58H55L52-8H36Z')+f('dark','M36-12H50Q64-8 64 0H36Z')
  +T(0,42,1,f('#d9ab58','M-36-168Q-32-186-10-188H12Q36-184 38-166L36-98H-37Z')+line('M-36-106H35',G,2.6)+f('cream','M-12-187L0-168L12-187Z',{w:1.6})+line('M0-168V-106','#ae7d35',2.2)+headR('#dcab7e','#b98556','')+f('hair','M-27-204C-36-254 36-256 33-218Q22-230 8-228Q-14-230-18-214Q-18-200-27-204Z')),
 zsitma:()=>f('#dcab7e','M-7 18L7 20L12 44L46 26L52 38L12 64Q-2 62-5 46Z')+f('#d9ab58','M-10-6Q0-14 11-6L11 28H-11Z')+T(50,30,1,f('cream','M-18-16H22Q20 8 2 10Q-16 8-18-16Z')+line('M-15-8H19','#3f6f8f',3)+f('#dcab7e','M-10 2Q0-4 12 4Q4 14-8 10Z',{w:1.4}))};
for(const [k,q] of Object.entries(FOLK2)){const box=document.createElementNS('http://www.w3.org/2000/svg','svg'),a=q();box.innerHTML=`<g>${a}</g>`;document.body.append(box);const b=box.firstChild.getBBox(),p=12;box.remove();SPR5[k]=[Math.ceil(b.width+2*p),Math.ceil(b.height+2*p),Math.ceil(p-b.x),Math.ceil(p-b.y),()=>a]}
