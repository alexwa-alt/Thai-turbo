// The way out of a place: an open door for indoors, a signpost for outdoors. Both stand on 0,0 and are two pixels per scene unit. Run: node wayout.js
const WVIEW={
 // the countryside
 waybaan:()=>f('#e08a55','M-64-302H64V-190Q30-206 0-192T-64-196Z',{none:1})+f('yel',C9(26,-226,22),{w:1.4})+f('#5b86a0','M-64-150L-34-196L-8-162L22-204L64-150V-120H-64Z',{w:1.4})+f('#6f9a4c','M-64-136Q-10-156 64-134V-1H-64Z',{w:1.4})
  +f('#f1dcae','M-8-140Q10-138 6-126Q-6-96 24-62Q40-36 44-1H-58Q-50-40-28-70Q-8-100-10-126Z',{w:1.6})+clump(-44,-122,17,'#3f7a45','#2c5a30')+clump(50,-116,14,'#3f7a45','#2c5a30'),
 // a city street
 waytown:()=>f('#e08a55','M-64-302H64V-150H-64Z',{none:1})+f('yel',C9(-26,-262,18),{w:1.4})+f('#5b86a0','M-64-90V-214H-34V-90ZM8-90V-236L22-262L36-236V-90Z',{w:1.4})+f('#7d5a86','M-36-90V-184H10V-90ZM34-90V-198H64V-90Z',{w:1.4})
  +f('#f3dfae',[[-56,-200],[-56,-176],[-56,-152],[-28,-170],[-8,-170],[-28,-146],[-8,-146],[17,-222],[17,-198],[17,-174],[42,-184],[42,-160]].map(([x,y])=>R(x,y,10,12)).join(''),{none:1,flat:1})
  +f('#cdbf9f',R(-65,-92,130,92),{w:1.4})+f('#77797c','M-65-66H65V-22H-65Z',{w:1.4})+line('M-52-44H-26M-12-44H14M28-44H54','#f8ecd0',4)+clump(-46,-96,15,'#3f7a45','#2c5a30')+clump(50,-94,13,'#3f7a45','#2c5a30'),
 // the rest of the flat
 wayhall:()=>f('#f0d9a6',R(-65,-303,130,303),{none:1})+f('#c98a5c','M-65-1L-34-84H34L65-1Z',{w:1.6})+line('M-65-303L-34-262V-84M65-303L34-262V-84M-34-262H34',K,2)+f('#2b7a78',R(-17,-206,34,122),{line:K,w:2})+f('gold',C9(10,-144,3.5),{w:1})
  +line('M0-262V-246',K,2)+f('yel',C9(0,-236,11),{w:1.4})+f('comb','M-20-70H20L34-12H-34Z',{w:1.6})+f('plum',R(-57,-196,14,34),{line:G,w:1.6})};
const wdoor=view=>
f('woodD','M-86-324H86V0H-86Z',{line:K})+f('#f3c98a',R(-66,-304,132,304),{line:G,w:3})+view
  // the door itself, standing open towards you
  +f('wood','M64-306L98-322V14L64 0Z',{line:K})+line('M71-282L91-291V-176L71-172ZM71-150L91-152V-26L71-30Z',G,2.4)+f('gold',C9(90,-164,5),{w:1.4})
  +f('comb','M-60 0H62L78 12H-78Z',{w:2})
  +f('cream',R(-82,-384,164,50),{line:K})+line('M-74-376H74V-342H-74Z',G,2.4);
// [width, height, foot x, foot y, picture]. The signs are left blank: the game writes on them.
const WAYS={...Object.fromEntries(Object.entries(WVIEW).map(([k,v])=>[k,[210,410,106,396,()=>wdoor(v())]])),
 waypost:[230,290,110,276,()=>f('#3b231d','M-44 0a44 8 0 1 0 88 0a44 8 0 1 0-88 0Z',{none:1,flat:1})+f('woodD','M-10 0L-8-250H8L10 0Z',{line:K})+f('#6f9a4c','M-34 4Q-26-22-18 2Q-14-26-6 4ZM10 4Q16-24 22 2Q30-18 36 4Z',{w:1.4})
  +f('cream','M-104-196L-76-228H92V-164H-76Z',{line:K})+line('M-92-196L-72-219H84V-173H-72Z',G,2.4)+f('gold',C9(-66,-196,4)+C9(78,-196,4),{w:1.2})]};
