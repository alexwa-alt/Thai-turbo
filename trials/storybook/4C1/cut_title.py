"""python3 cut_title.py : the dry brush title, ready to be written on the envelope one stroke at a time.
Makes art-src/title-ink.webp (the lettering, see-through) and art-src/title-time.webp (for each dot of ink,
when the brush reaches it: black first, white last). STROKES are the pen paths, traced over the lettering in writing order."""
import os,sys
from PIL import Image,ImageDraw,ImageFilter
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

# Thai, lettered in Sriracha (a free font, Open Font License). Points are read off four close-ups at twice size: (x0, y0, path)
def close(x0,y0,path): return ' '.join('%g,%g'%(x0+float(a)/2,y0+float(b)/2) for a,b in (q.split(',') for q in path.split()))
A,B,C,D=(0,0),(750,0),(0,312),(750,312)
THAI=[(w,close(*at,p)) for w,at,p in [
 (0,A,'510,335 565,335 575,400 578,475 620,440 670,350 695,270 660,220 590,215 520,235 470,285'),
 (LETTER,A,'880,340 915,325 900,400 850,455 795,470 770,420 780,320 830,240 900,215 970,225 1005,280 1000,360 975,450 965,500'),
 (LETTER,A,'1090,215 1140,230 1125,300 1105,400 1095,460 1135,465 1200,440 1250,390 1310,300 1315,240 1280,225 1220,250 1205,310 1225,390 1260,440 1310,485'),
 (LETTER,A,'1430,215 1470,240 1460,320 1435,400 1400,430 1375,470 1400,475 1440,440 1500,440 1565,485'),(0,B,'60,470 95,475 105,420 130,320 165,215'),
 (LETTER,B,'225,285 250,235 300,215 360,230 380,270 360,370 330,490'),
 (LETTER,B,'565,215 520,230 505,270 530,300 570,320 520,345 480,380 470,420 500,465 560,475 620,450 655,400 680,300 710,210'),
 (LETTER,B,'960,215 890,220 820,240 790,265 830,300 875,360 860,440 820,475 775,455 775,420 800,415'),
 (LIFT*2,B,'875,60 845,110 870,135 950,105 1070,70'),
 (LETTER,B,'1025,485 1040,400 1070,310 1045,290 1015,275 1050,235 1130,215 1210,235 1230,290 1210,380 1180,495'),
 (LINE,C,'95,380 130,400 125,460 100,540 70,615 90,630 170,610 250,620 285,560 310,450 340,370'),
 (LETTER,C,'415,380 450,405 440,480 410,580 385,630 430,625 500,590 560,560 590,480 615,410 640,365 610,470 590,560 615,600 580,635 550,610'),
 (LETTER,C,'805,600 790,620 750,630 730,600 745,530 775,440 800,370'),
 (LETTER,C,'1070,375 1000,380 920,400 895,420 950,470 985,520 975,590 940,630 885,630 870,590 895,570'),
 (LIFT*2,C,'990,305 950,312 870,300 840,260 880,225 960,215 1030,280 1070,290'),(0,C,'1070,290 1100,180'),(LIFT,C,'1015,215 1030,175'),
 (LETTER,C,'1250,475 1215,455 1165,480 1150,540 1170,600 1230,620 1300,580 1350,500 1365,430 1330,385 1260,370 1180,390 1120,430 1095,490'),
 (LETTER,C,'1420,385 1470,395 1495,470 1505,560 1500,630'),(0,D,'0,625 50,610 75,540 110,450 165,365'),
 (LIFT*2,D,'10,235 45,225 40,270 40,310 90,270 160,240 220,222'),
 (LETTER,D,'210,450 240,400 300,380 360,400 370,440 350,530 310,645'),
 (LETTER,D,'485,375 525,400 520,470 500,540 460,580 430,620 460,635 495,600 505,560 580,610 640,640 665,610 690,500 725,365'),
 (WORD,D,'790,375 835,390 810,450 785,530 775,620 800,640 840,620 890,540 920,450 945,370 925,470 920,580 945,620 980,615 1030,540 1065,420 1100,280'),
 (LETTER,D,'1160,450 1200,400 1250,380 1300,395 1315,440 1295,540 1260,645'),
 (LETTER,D,'1425,640 1445,540 1470,470 1440,450 1415,430 1460,390 1550,370 1620,390 1630,450 1605,550 1575,650')]]

# the closing words, also in Sriracha: จบแล้ว, and The End for the English cover
END_TH=[(0,'80,345 120,345 140,430 165,500 230,420 275,330 280,265 250,225 190,215 100,235 40,290 65,300'),
 (WORD,'385,215 425,250 420,330 390,430 360,490 440,485 520,475 575,475 590,390 620,290 650,205'),
 (WORD,'790,210 760,320 725,460 740,500 790,495 800,465'),(LETTER,'935,215 900,350 865,480 885,510 940,500 950,470'),
 (LETTER,'1040,500 1030,440 1075,370 1140,335 1200,355 1220,410 1210,480 1205,505 1235,500 1260,420 1280,300 1260,230 1180,215 1080,240 1040,290 1060,300'),
 (LIFT,'1155,60 1200,40 1215,65 1200,105 1190,140 1250,105 1320,70 1375,55'),
 (LETTER,'1365,300 1390,240 1460,215 1540,240 1550,310 1525,410 1480,485 1430,500 1400,480 1400,450')]
END_EN=[(0,'30,108 130,97 248,85'),(LIFT,'140,115 110,240 75,362'),
 (LETTER,'338,30 300,190 262,355'),(LIFT,'300,250 350,185 420,165 435,190 405,290 390,365 420,362'),
 (LETTER,'545,272 640,235 675,195 640,170 570,200 520,265 505,330 550,360 620,350 665,308'),
 (WORD,'930,95 900,220 868,345'),(LIFT,'915,95 1000,85 1085,80'),(LIFT,'915,215 1035,200'),(LIFT,'885,345 1030,325'),
 (LETTER,'1145,165 1120,260 1100,360'),(LIFT,'1140,255 1210,180 1285,175 1285,210 1250,300 1240,365 1270,362'),
 (LETTER,'1495,190 1440,175 1380,235 1345,320 1375,355 1440,335 1475,310'),(LIFT,'1560,45 1520,200 1480,365 1505,355')]

def build(source,strokes,name,dry,check=None):
    L=np.array(Image.open(os.path.join(H,source)).convert('L')).astype(float)
    ys,xs=np.where(L<180);im=Image.fromarray(L.astype(np.uint8)).crop((xs.min()-20,ys.min()-20,xs.max()+20,ys.max()+20))
    W,Ht=1000,round(im.height*1000/im.width)   # STROKES are measured on the same crop at 1600 wide
    al=np.clip((240-np.array(im.resize((W,Ht),Image.LANCZOS)).astype(float))/(240-80),0,1)
    if dry:
        r2=np.random.RandomState(11);noise=lambda:np.array(Image.fromarray(r2.rand(Ht//4,W//4).astype(np.float32)).resize((W,Ht),Image.BICUBIC))-.5
        gy,gx=np.mgrid[0:Ht,0:W];al=al[np.clip(np.round(gy+noise()*2.4).astype(int),0,Ht-1),np.clip(np.round(gx+noise()*2.4).astype(int),0,W-1)]
    S=W/1600;px,py,pt,pid=[],[],[],[];t=0
    for n,(wait,path) in enumerate(strokes):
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
    if dry:
        rs=np.random.RandomState(7);tx=np.zeros(len(px));ty=np.zeros(len(px));along=np.zeros(len(px))
        for n in range(len(strokes)):
            k=np.where(pid==n)[0];tx[k]=np.gradient(px[k]) if len(k)>1 else 1;ty[k]=np.gradient(py[k]) if len(k)>1 else 0;along[k]=np.linspace(0,1,len(k))
        norm=np.maximum(np.hypot(tx,ty),1e-6);tx/=norm;ty/=norm
        bristle=rs.rand(len(strokes),80);starts=.4+rs.rand(len(strokes),80)*1.1   # where along the stroke each hair runs dry
        speck=rs.rand(Ht,W);clump=np.array(Image.fromarray((rs.rand(Ht//5,W//5)*255).astype(np.uint8)).resize((W,Ht),Image.BICUBIC))/255
        for i in range(0,len(yy),4000):
            y_,x_=yy[i:i+4000],xx[i:i+4000];k=((x_[:,None]-px[None])**2+(y_[:,None]-py[None])**2).argmin(1)
            off=(x_-px[k])*-ty[k]+(y_-py[k])*tx[k];j=np.clip((off+40).astype(int),0,79)
            dry_=(along[k]>starts[pid[k],j])&(bristle[pid[k],j]<.5)&(clump[y_,x_]>.38)
            al[y_,x_]*=np.where(dry_,.1+.5*speck[y_,x_],1-.22*speck[y_,x_]*clump[y_,x_])
    rgba=np.zeros((Ht,W,4),np.uint8);rgba[...,:3]=(36,30,58);rgba[...,3]=(al*255).astype(np.uint8)
    Image.fromarray(rgba,'RGBA').save(os.path.join(H,'art-src',name+'-ink.webp'),quality=92,method=6)
    Image.fromarray(np.round(when/t*255).astype(np.uint8),'L').save(os.path.join(H,'art-src',name+'-time.webp'),lossless=True,method=6)
    print(name,'writing takes %.2f s'%t)
    if check:   # a picture of which stroke owns which ink, for checking the paths
        col=np.random.RandomState(3).randint(30,230,(len(strokes),3));o=np.full((Ht,W,3),255,np.uint8);o[al>.2]=col[who[al>.2]]
        Image.fromarray(o).save(check)

build('../../../story-assets/W-riverside/_sheets/4c1-title-dry.webp',STROKES,'title',False)
build('art-src/title-th-source.webp',THAI,'title-th',True,sys.argv[1] if len(sys.argv)>1 else None)
build('art-src/end-th-source.webp',END_TH,'end-th',True)
build('art-src/end-source.webp',END_EN,'end',True)
