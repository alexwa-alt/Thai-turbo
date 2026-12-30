// CONTENT ONLY. Background life for the gym, massage shop, immigration office, the café (shut, then open), the family house and the home rooms.
// The same shapes as data/background.js. Positions are on a picture 2000 wide and 1120 high, measured from what is painted.
Object.assign(MORE.places,{
// the clock's second hand, both bicycle wheels and the long mirror; someone stands at the running machine
gym:{hand:[[1300,188,55,60,'#b93a2a']],spin:[[544,955,110,'spokes'],[708,955,110,'spokes']],glint:[[92,132,754,194,1]],
 sits:[{id:'zfit',x:428,y:1018,s:1.05,face:-1,talk:['using']}]},
// the herb compress steams, the four lanterns glow, the water bowl ripples; a customer sits waiting
massage:{steam:[[298,318,.9],[262,398,.6],[338,398,.6]],lamp:[[155,86,48,50,'#ffd76a',2.3],[396,84,48,52,'#ff9a5a',3.1],[934,86,48,50,'#ffd76a',2.7],[1226,84,48,52,'#ff9a5a',3.6]],ripple:[[862,958,90]],
 sits:[{id:'zchair',x:1335,y:1100,s:1,face:1},{id:'zsit',arm:'zsita',x:1335,y:1100,s:1,face:1,talk:['firsttime']}]},
// the queue number moves on and the lantern glows; a nervous tourist goes up and down the counter, and someone else waits their turn
immig:{num:[[742,151,166,130,['3','4','5'],6,'#397060','#f3ead6']],lamp:[[378,68,46,44,'#ffd76a',2.8]],
 walks:{y:1116,s:.93,from:-160,stops:[[1228,6],[44,5]],who:[{id:'ztour',talk:['pen']},{id:'zoffice'}]}},
// shut for repairs: the bare bulb flickers and the cobwebs stir
newcafe:{sway:[[0,40,190,200,.9,5],[1820,40,180,200,.9,6.5]],lamp:[[1225,172,54,54,'#ffe39a',.9]]},
// open: the machine steams and its three lights come on; the first customers look round
cafeopen:{steam:[[1593,600,.55],[1672,600,.55]],lamp:[[1571,518,22,22,'#5dff9a',1.9],[1618,518,22,22,'#ffd76a',2.7],[1665,518,22,22,'#ff9a5a',3.5],[226,58,48,50,'#ffd76a',3]],
 walks:{y:1116,s:.92,from:-160,stops:[[1200,7],[990,4],[1340,5]],who:[{id:'zoffice',talk:['recommend']},{id:'zman'}]}},
// the food on the mat steams, the lanterns glow and the window curtains stir; an aunt has come to the door
family:{steam:[[716,935,.6],[764,942,.5]],lamp:[[495,46,48,52,'#ffd76a',2.5],[1426,42,46,50,'#ffd76a',3.3]],sway:[[1120,134,118,394,.5,6],[1664,134,118,394,.5,7]],
 sits:[{id:'zauntie',x:950,y:886,s:.92,face:1,talk:['shoes']}]},
// the television changes picture and the bulb glows
hliving:{screen:[[132,585,289,156,'tv']],lamp:[[1272,112,80,88,'#ffd76a',3.2]]},
// the rice pot and kettle steam, drops from the tap ring the water in the sink, the lantern glows
hkitchen:{steam:[[416,618,.9],[696,672,.6]],ripple:[[838,757,92]],lamp:[[1767,84,44,52,'#ffd76a',2.9]]},
// the alarm clock ticks, the video call glows and so does the lantern
hbed:{hand:[[1299,779,34,60,'#b93a2a']],screen:[[1718,590,152,56,'phone']],lamp:[[1068,60,44,48,'#ffd76a',3]]},
// the shower tray ripples and steams, and light crosses the mirror
hbath:{ripple:[[250,982,120]],mist:[[40,780,400,220]],glint:[[1086,272,186,272,50]]}});
