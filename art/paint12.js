// People in the background of a scene, and what they use (src/57-background.js). Everyone faces right. Needs paint7.js.
const FOLK={
 zman:()=>f('blue','M-36-168Q-32-186-10-188H12Q36-184 38-166L36-96H-37Z')+line('M-37-104H36',G,2.6)+f('#5a4636','M-36-98H36V-80H-36Z')+headR('#c98d5c','#a96d42','')+f('hair','M-26-214C-30-250 34-254 32-218C20-234 0-232-26-214Z')+line('M-3-200Q6-204 14-199','#2f2126',3.4)+f('cream','M10-176L22-184L20-160Z',{w:1.8}),
 zmanl:()=>legOf('#5a4636','dark'),zmana:()=>armOf('blue','#c98d5c'),
 // sitting: the hips are at the height of the chair's seat
 zsit:()=>f('#2b7a78','M-24-72H34Q50-72 54-58V-50H-24Z')+f('#d49a68','M36-56H53L50-10H38Z')+f('comb','M36-12H50Q62-8 62 0H36Z')
  +T(0,42,1,f('hair','M-40-214a18 18 0 1 0 30-16Z')+f('yel','M-34-168Q-32-185-10-187H12Q34-184 36-166L34-98H-36Z')+line('M-35-106H34',G,2.6)+headR('#e2b388','#c58f63','')+crop('hair')),
 zsita:()=>f('#e2b388','M-7 18L7 20L12 44L46 26L52 38L12 64Q-2 62-5 46Z')+f('yel','M-10-6Q0-14 11-6L11 28H-11Z')+T(52,34,1,f('cream','M-12-26H14L10 4H-8Z')+f('comb','M-10-16H12L11-8H-9Z',{w:1.6})+f('wood','M-14-32H16V-25H-14Z',{w:1.8})),
 zchair:()=>f('woodD','M-26-66H-17V0H-26ZM20-60H29V0H20Z')+f('wood','M-28-150H-16V-56H-28Z')+f('comb','M-30-66H32V-54H-30Z')+line('M-24-136V-76',G,2.4)};
for(const [k,q] of Object.entries(FOLK)){const box=document.createElementNS('http://www.w3.org/2000/svg','svg'),a=q();box.innerHTML=`<g>${a}</g>`;document.body.append(box);const b=box.firstChild.getBBox(),p=12;box.remove();SPR5[k]=[Math.ceil(b.width+2*p),Math.ceil(b.height+2*p),Math.ceil(p-b.x),Math.ceil(p-b.y),()=>a]}
