// Background life for super, food, salon, mall, bts, taxi, condo, clinic, hospital and bank. Same shape as data/background.js, which must come first.
Object.assign(MORE.places,{
// the glass cabinet glows and mists over, the queue number moves on, and shoppers browse
super:{num:[[1132,146,86,74,['3','4','5'],7,'#316f62','#f6ecd0']],glint:[[1424,134,512,552,2]],mist:[[1430,580,500,96]],
 lamp:[[1424,134,512,552,'#d9fbff',5.2],[470,56,60,60,'#ffd76a',3.4],[1530,56,60,60,'#ffd76a',4.1]],
 sits:[{id:'zauntie',legs:1,arm:'zauntiea',x:72,y:1100,s:.93,face:1,talk:['trolleyq']}],
 walks:{y:1112,s:.93,from:-160,stops:[[380,6],[1140,8],[760,5]],who:[{id:'zolder'},{id:'zoffice'}]}},
// the soup steams, the lanterns glow, and someone is eating at the spare table
food:{steam:[[815,336,.8]],lamp:[[266,68,64,64,'#ff8a5a',3.1],[610,54,60,60,'#ffd76a',4.3],[947,68,64,64,'#ff8a5a',3.7],[1299,54,60,60,'#ffd76a',2.8]],
 sits:[{id:'zchair',x:1860,y:1034,s:1.02,face:-1},{id:'zsit',arm:'zsita',x:1852,y:1034,s:1.02,face:-1,talk:['dish']}],
 walks:{y:1108,s:.95,from:2160,stops:[[1560,7]],who:[{id:'zman'},{id:'zmeera'}]}},
// light on the mirror, a soft lamp, and a customer waiting her turn
salon:{glint:[[254,272,176,292,46]],lamp:[[1170,54,60,60,'#ffd76a',3.6]],
 sits:[{id:'zchair',x:1864,y:1040,s:1.02,face:-1},{id:'zsit',arm:'zsita',x:1856,y:1040,s:1.02,face:-1,talk:['waited']}],
 walks:{y:1108,s:.95,from:-160,stops:[[420,6],[920,5]],who:[{id:'zman'},{id:'zoffice'},{id:'zboy'}]}},
// the changing-room curtain is something you tap, so it stays still: the light above it, the lanterns and the window glass move instead
mall:{glint:[[1500,128,372,276,2]],lamp:[[1174,416,38,38,'#ffd76a',2.4],[530,52,60,60,'#ffd76a',3.3],[1360,52,60,60,'#ffd76a',4.2]],
 walks:{y:1114,s:.92,from:-160,stops:[[550,5],[1420,9]],who:[{id:'zmeera',talk:['suit']},{id:'zman'},{id:'zpuean'}]}},
// the ticket machine's screen runs, the exit sign glows, and passengers wait by the ticket desk
bts:{screen:[[590,758,98,76,'text']],lamp:[[736,124,209,84,'#6dff9a',4.4]],
 walks:{y:1114,s:.87,from:2160,stops:[[1310,9],[1500,5]],who:[{id:'ztour',talk:['siam']},{id:'zoffice'},{id:'zolder'}]}},
// the three traffic lights change, each in its own time, and people wait on the pavement by the bus stop
taxi:{lamp:[[1127,370,40,40,'#ff5a3a',2.9],[1127,418,40,40,'#ffc43a',4.1],[1127,464,40,40,'#4dff8a',5.3]],
 walks:{y:742,s:.64,from:2160,stops:[[1286,10],[1648,4]],who:[{id:'zman',talk:['share']},{id:'zoffice'},{id:'zolder'}]}},
// the lift opens and shuts under its arrows, cool air drifts from the air conditioner, and a neighbour crosses the lobby
condo:{doors:[[112,484,200,334,'#c3ced6']],mist:[[716,226,200,96]],
 lamp:[[190,448,28,28,'#ffb84a',1.6],[222,448,28,28,'#ffb84a',2.3],[530,52,60,60,'#ffd76a',3.4],[1208,52,60,60,'#ffd76a',4.4]],
 walks:{y:1112,s:.93,from:-160,stops:[[360,7],[1340,6]],who:[{id:'zauntie',talk:['holdlift']},{id:'zolder'},{id:'zoffice'}]}},
// the green cross glows, the curtains stir, a man waits beside an empty chair and a child waits with a parent
clinic:{lamp:[[1553,232,204,196,'#8dffc0',3.2]],sway:[[72,122,90,362,.8,4.2],[604,122,86,362,.8,4.9]],
 sits:[{id:'zchair',x:992,y:1054,s:1,face:1},{id:'zsitm',arm:'zsitma',x:1000,y:1054,s:1,face:1,talk:['seat']},{id:'zchair',x:1168,y:1054,s:1,face:1},{id:'zkid',still:1,x:1322,y:1096,s:.92,face:1}],
 walks:{y:1096,s:.95,from:2160,stops:[[1420,11]],who:[{id:'zmeera'},{id:'zauntie'}]}},
// the heart monitor beats, the ambulance and the A&E sign flash, and a nurse or a visitor comes by the desk
hospital:{screen:[[1185,691,98,60,'beat']],
 lamp:[[288,770,56,32,'#4db8ff',1.1],[222,108,50,54,'#ff6a4a',1.5],[978,52,60,60,'#ffd76a',3.5],[1530,52,60,60,'#ffd76a',4.4]],
 walks:{y:1108,s:.92,from:-160,stops:[[1508,10]],who:[{id:'znurse',talk:['findlift']},{id:'zman'},{id:'zoffice'}]}},
// the queue number has a board of its own, and counts on slowly, the cash machine's screen runs, and customers wait
bank:{num:[[560,150,166,130,['44','45','46','47','48','49'],12,'#397060','#f3ead6']],screen:[[150,700,124,78,'text']],
 lamp:[[268,52,60,60,'#ffd76a',3.2],[1490,52,60,60,'#ffd76a',4.3]],
 sits:[{id:'zchair',x:552,y:1096,s:.95,face:1},{id:'zsit',arm:'zsita',x:560,y:1096,s:.95,face:1}],
 walks:{y:1112,s:.93,from:-160,stops:[[1000,9]],who:[{id:'zauntie',talk:['number']},{id:'zman'},{id:'zoffice'}]}}});
