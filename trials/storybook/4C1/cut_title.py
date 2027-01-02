"""python3 cut_title.py : the dry brush title, ready to be written on the envelope one stroke at a time.
Makes art-src/title-ink.webp (the lettering, see-through) and art-src/title-time.webp (for each dot of ink,
when the brush reaches it: black first, white last). STROKES are the pen paths, traced over the lettering in writing order."""
import os,sys
from PIL import Image,ImageDraw
import numpy as np
H=os.path.dirname(os.path.abspath(__file__))
# pause before each stroke, in seconds: a lift within a letter, the next letter, the next word, the next line
LIFT,LETTER,WORD,LINE=.03,.05,.17,.28
STROKES=[
 # Love
 (0,'150,25 100,150 55,270 35,330 30,345 100,320 210,303'),
 (LETTER,'295,160 250,195 225,260 228,310 260,330 300,305 325,260 340,200 325,165 295,155 270,190 285,230 320,235 375,195'),
 (LETTER,'395,150 398,250 408,335 440,275 475,210 522,128'),
 (LETTER,'510,255 550,240 600,210 620,170 590,145 550,165 515,215 500,275 520,325 565,332 615,300 662,238'),
 # letters
 (WORD,'835,25 795,125 760,240 750,310 780,340 815,310 850,270'),
 (LETTER,'860,250 910,220 945,180 945,155 915,155 875,195 850,245 850,300 875,325 920,320 965,280 1000,235'),
 (LETTER,'1070,50 1040,130 1010,225 1000,300 1020,328 1060,300 1100,215'),
 (LETTER,'1175,25 1145,115 1110,225 1100,300 1110,355'),
 (LIFT*2,'970,130 1050,120 1150,108 1270,95'),
 (LETTER,'1170,250 1225,225 1275,180 1280,155 1245,155 1200,190 1170,240 1165,290 1190,325 1235,320 1280,285 1315,245'),
 (LETTER,'1345,150 1325,225 1310,325'),(LIFT,'1315,290 1375,185 1415,160 1445,170'),
 (LETTER,'1545,185 1545,150 1510,145 1460,185 1455,225 1500,260 1535,285 1510,320 1465,335 1420,290'),
 # on
 (LINE,'135,486 85,536 65,601 75,646 110,661 150,621 180,551 170,506 140,496 130,546 160,561 220,521'),
 (LETTER,'250,501 225,576 205,651'),(LIFT,'220,606 270,531 310,506 325,536 300,601 295,636 320,651 365,591'),
 # the
 (WORD,'520,411 495,486 465,576 450,661 475,666'),(LIFT,'415,491 480,478 555,468'),
 (LETTER,'610,391 565,521 530,651'),(LIFT,'540,626 600,546 645,516 660,536 630,601 625,646 650,656 685,626'),
 (LETTER,'695,616 740,586 780,526 765,496 730,501 695,556 685,611 695,651 735,661 780,636 815,576'),
 # ferry
 (WORD,'1020,466 1040,426 1020,386 985,396 950,446 925,536 900,636 890,726'),(LIFT,'865,561 940,546 1020,531'),
 (LETTER,'1010,586 1060,561 1110,511 1105,486 1070,496 1025,546 1010,606 1030,646 1070,651 1110,621 1150,561'),
 (LETTER,'1180,491 1160,561 1145,651'),(LIFT,'1150,636 1190,546 1225,506 1260,511'),
 (LETTER,'1300,486 1275,561 1260,651'),(LIFT,'1270,631 1310,546 1345,506 1380,514'),
 (LETTER,'1420,491 1395,566 1380,616 1405,641 1445,606 1490,536'),
 (LIFT,'1515,491 1495,586 1475,646 1445,716 1395,776 1355,796 1350,761 1390,716 1450,666 1510,631 1580,618')]
L=np.array(Image.open(os.path.join(H,'../../../story-assets/W-riverside/_sheets/4c1-title-dry.webp')).convert('L')).astype(float)
ys,xs=np.where(L<180);im=Image.fromarray(L.astype(np.uint8)).crop((xs.min()-20,ys.min()-20,xs.max()+20,ys.max()+20))
W,Ht=1000,round(im.height*1000/im.width)   # STROKES are measured on the same crop at 1600 wide
al=np.clip((240-np.array(im.resize((W,Ht),Image.LANCZOS)).astype(float))/(240-80),0,1)
S=W/1600;px,py,pt,pid=[],[],[],[];t=0
for n,(wait,path) in enumerate(STROKES):
    p=np.array([[float(v) for v in q.split(',')] for q in path.split()])*S
    seg=np.hypot(*np.diff(p,axis=0).T);run=np.concatenate([[0],np.cumsum(seg)]);at=np.arange(0,run[-1],1.0)
    x=np.interp(at,run,p[:,0]);y=np.interp(at,run,p[:,1]);u=at/max(run[-1],1)
    dur=.02+run[-1]**.75/640            # long strokes move faster than short ones, as a hand does
    u=np.arccos(1-2*u)/np.pi*.45+u*.55  # the brush eases in and out of each stroke
    t+=wait;px+=list(x);py+=list(y);pt+=list(t+u*dur);pid+=[n]*len(at);t+=dur
px,py,pt,pid=map(np.array,(px,py,pt,pid))
yy,xx=np.where(al>.02);when=np.zeros((Ht,W));who=np.zeros((Ht,W),int)
for i in range(0,len(yy),4000):
    d=(xx[i:i+4000,None]-px[None])**2+(yy[i:i+4000,None]-py[None])**2;k=d.argmin(1);when[yy[i:i+4000],xx[i:i+4000]]=pt[k];who[yy[i:i+4000],xx[i:i+4000]]=pid[k]
rgba=np.zeros((Ht,W,4),np.uint8);rgba[...,:3]=(36,30,58);rgba[...,3]=(al*255).astype(np.uint8)
Image.fromarray(rgba,'RGBA').save(os.path.join(H,'art-src','title-ink.webp'),quality=92,method=6)
Image.fromarray(np.round(when/t*255).astype(np.uint8),'L').save(os.path.join(H,'art-src','title-time.webp'),lossless=True,method=6)
print('writing takes %.2f s'%t)
if len(sys.argv)>1:   # a picture of which stroke owns which ink, for checking the paths
    col=np.random.RandomState(3).randint(30,230,(len(STROKES),3));o=np.full((Ht,W,3),255,np.uint8);o[al>.2]=col[who[al>.2]]
    Image.fromarray(o).save(sys.argv[1])
