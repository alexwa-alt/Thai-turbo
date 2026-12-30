// CONTENT ONLY. Background life for the laundry balcony, front door, farm, market, noodle shop, garage, temple and the road trip. See data/background.js.
Object.assign(MORE.places,{
// the drum turns over its round window, the trousers drip, the lantern glows; a neighbour sits out on a roof across the way
hlaundry:{spin:[[184,900,168,'drum']],drip:[[950,596,'#6fb3cc'],[1036,596,'#6fb3cc']],lamp:[[1210,92,54,58,'#ffb45a',3.2]],
 sits:[{id:'zchair',x:1826,y:282,s:.45,face:-1},{id:'zsit',arm:'zsita',x:1826,y:282,s:.45,face:-1,talk:['balcony']}]},
// the lift opens over the painted doors, the camera and the bell blink; a rider brings a parcel
hdoor:{doors:[[80,489,201,334,'#c9d3da']],lamp:[[715,167,22,22,'#ff4a3a',1.6],[1125,583,28,28,'#ffb45a',2.4],[393,54,54,58,'#ffc45a',3.3],[1393,54,54,58,'#ffc45a',4.1]],
 walks:{y:1064,s:.94,from:-160,stops:[[66,9]],who:[{id:'zdeliv',talk:['parcel']},{id:'zoffice'}]}},
// rings on the pond, a light in the house; a gardener between the beds and the rice field
farm:{ripple:[[108,788,104],[262,862,90]],lamp:[[619,529,34,36,'#ffc45a',3.4]],
 sits:[{id:'zsuan',arm:'zsuana',x:1318,y:1096,s:.9,face:-1,talk:['growing']}]},
// the awnings stir and the scale pan catches the light; shoppers look at the stalls
market:{sway:[[48,305,704,158,.5,4.6],[724,305,672,158,.5,5.3],[1372,305,230,152,.7,4.1]],glint:[[1434,564,138,30,40]],
 walks:{y:1100,s:1,from:-160,stops:[[360,6],[1270,7]],who:[{id:'zauntie',talk:['cheaper']},{id:'zolder'}]}},
// steam off the pot, flames under pot and pan, lanterns; a customer waits beside the cook
kitchen:{steam:[[652,676,.9],[710,668,.8]],lamp:[[640,798,22,18,'#ff9a3a',.9],[688,798,22,18,'#ffc45a',1.3],[944,798,22,18,'#ff9a3a',1.1],[988,798,22,18,'#ffc45a',.8],[393,55,54,60,'#ff8a5a',3.1],[672,43,52,56,'#ffc45a',4],[973,55,54,60,'#ff8a5a',3.6]],
 walks:{y:1108,s:.98,from:2160,stops:[[1700,11]],who:[{id:'zboy',talk:['chilli']},{id:'zoffice'}]}},
// sparks off the battery terminal, the lantern glows; a customer waits, looking at her phone
garage:{spark:[[780,598,66]],lamp:[[973,55,54,60,'#ffc45a',3]],
 sits:[{id:'zoffice',arm:'zofficea',x:1336,y:1100,s:.95,face:1,talk:['howlong']}]},
// thin smoke off the incense, the lanterns glow, the gold catches the light; visitors stroll in
temple:{steam:[[412,866,.36],[440,858,.4],[468,866,.36]],lamp:[[880,306,86,98,'#ff8a4a',3.3],[668,318,32,38,'#ffc45a',2.4],[783,340,32,38,'#ffc45a',3.1],[1034,340,32,38,'#ff8a5a',2.7],[1152,318,32,38,'#ffc45a',3.8]],
 glint:[[222,490,196,160,45]],
 walks:{y:1100,s:.95,from:2160,stops:[[1745,10]],who:[{id:'zmeera',talk:['photo']},{id:'zpuean'}]}},
// the station clock ticks; a traveller asks after the van
vans:{hand:[[1408,252,70,60,'#b93a2a']],
 walks:{y:1110,s:.95,from:-160,stops:[[74,10]],who:[{id:'zpuean',talk:['vanleft']},{id:'ztour'}]}},
// the engine is still steaming; someone wanders up from the tyre shop
roadside:{steam:[[545,826,.8],[600,818,.9]],
 walks:{y:1104,s:.95,from:2160,stops:[[1870,11]],who:[{id:'zolder',talk:['whereyou']},{id:'ztour'}]}},
// the kettle steams; another guest comes by
guest:{steam:[[1040,862,.7]],
 walks:{y:1108,s:.92,from:-160,stops:[[92,10]],who:[{id:'zpuean',talk:['today']},{id:'zmeera'}]}}});
