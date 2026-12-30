// Pictures for the Grammar Quest about where things are: the same flat, with the cat in a different place each time. Needs paint15.js (the cat) and paint16.js. Run: node quests.js cat-on cat-under ...
// The sofa stands on tall legs, so there is room to hide under it.
const qsofa=(front='')=>shade(740,808,330)+f('woodD','M480 700H506L500 804H486ZM974 700H1000L994 804H980Z',{line:K})+f('#2b7a78','M476 640V500Q476 460 520 460H960Q1004 460 1004 500V640Z')+line('M740 464V600',G,3)+f('#3f9490','M500 600Q500 580 520 580H730V660H500ZM750 580H960Q980 580 980 600V660H750Z')+f('#2b7a78','M430 560Q430 530 462 530Q494 530 494 560V716H430ZM986 560Q986 530 1018 530Q1050 530 1050 560V716H986Z')+f('#23625f','M470 652H1010V716H470Z')+line('M486 684H994',G,3)+front;
const qtele=()=>shade(1500,808,230)+f('woodD','M1330 770H1352L1346 808H1336ZM1648 770H1670L1664 808H1654Z',{line:K})+f('wood','M1306 700H1694V774H1306Z')+line('M1322 714H1492V760H1322ZM1508 714H1678V760H1508Z',G,3)+f('gold',C9(1478,737,6)+C9(1522,737,6),{w:1.2})
 +T(0,62,1,line('M1500 396L1450 330M1500 396L1550 330',K,5)+f('comb','M1366 396H1634V632H1366Z')+f('#8fc4c4','M1386 416H1568V612H1386Z',{line:K,w:4})+f('#6f9a4c','M1388 560Q1476 530 1566 560V610H1388Z',{none:1})+f('cream',C9(1460,574,11),{w:2})+line('M1530 560V500H1566',"#fffaf0",5)+f('gold',C9(1602,446,13)+C9(1602,486,13),{w:1.6})+line('M1586 530H1618M1586 550H1618M1586 570H1618','#f8ecd0',5));
const qflat=(back='',mid='',front='')=>qroom('condo').replace(/Baan Dee/g,'')+back+qsofa()+qtele()+mid+front;
const qcat=(x,y,s=1.3,k='cat')=>T(x,y,s,PETS[k]());
Object.assign(QB,{
 'cat-on':()=>qflat('',qcat(850,600,1.25)),
 'cat-under':()=>qflat('','',qcat(740,806,1.05,'catsleep')),
 'cat-front':()=>qflat('',qcat(1476,822,1.6)),
 'cat-beside':()=>qflat('',qcat(1800,806,1.35)),
 'cat-behind':()=>qflat(qcat(640,560,1.25)),
 'cat-tele':()=>qflat('',qcat(1500,466,.98)),
 // the hall outside, with the lift open
 'cat-lift':()=>qroom('condo').replace(/Baan Dee/g,'3')+f('#b9ab98',R(480,180,560,470),{line:K})+f('#5e6b75',R(520,220,480,430),{line:G,w:4})+f('#8b98a0','M560 260H960V610H560Z',{flat:1})+line('M560 610L520 650M960 610L1000 650M560 260L520 220M960 260L1000 220',K,3)+line('M590 430H930',G,8)+f('#aeb7bf',R(520,220,70,430),{line:K})+f('#aeb7bf',R(930,220,70,430),{line:K})+f('gold',C9(1080,430,13)+C9(1080,470,13),{w:1.6})+f('dark',R(690,190,140,26))+T(760,212,1,'<text text-anchor="middle" font-family="Mali,sans-serif" font-weight="700" font-size="26" fill="#ffd76a">3</text>')+qcat(760,640,1.35),
 'cat-taxi':()=>QB.lobby().replace(qtaxi(1480,800,1.15,-1),qtaxi(1420,800,2,-1))+T(1420,800,[-2,2],`<clipPath id="qtw"><path d="M6-104V-148H46Q78-144 104-104Z"/></clipPath><g clip-path="url(#qtw)">${T(50,-52,.5,PETS.cat())}</g>`+line('M6-104V-148H46Q78-144 104-104Z',K,1.4)),
 'cat-up':()=>QB.lobby()+`<clipPath id="qwn"><rect x=344 y=164 width=102 height=88 /></clipPath><g clip-path="url(#qwn)">${T(395,286,.86,PETS.cat())}</g>`});
