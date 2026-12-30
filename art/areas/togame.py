# Puts the four painted areas into the game: togame.py <painted folder> <moving parts folder>
# Every layer of one picture travels in one file, art/p-<area>-<time of day>.json, because a claude.ai artifact holds at most 512 files.
import sys,os,json,base64,subprocess,glob
P,PARTS=sys.argv[1:];A=os.path.dirname(os.path.abspath(__file__));R=A+'/../../';G=R+'game/art/';meta={};n=0
for a in('town','house','village','upcountry'):
    L=json.load(open(f'{P}/{a}/layers.json'));tmp=f'{P}/{a}/game';os.makedirs(tmp,exist_ok=True)
    print(a,subprocess.run(['python3','-I',R+'trials/areas/sheet.py',PARTS,R+f'scenes/{a}.js',R+'scenes/stage.js',tmp],check=True,capture_output=True,text=True).stdout.strip())
    os.replace(tmp+'/atlas.webp',G+f'a-{a}.webp');meta[a]={'layers':L,'parts':{k:[round(x,5) for x in v] for k,v in json.load(open(tmp+'/atlas.json')).items()}}
    for look,name in(('morning','day'),('jade','jade'),('sunset','sunset'),('night','night')):
        f=G+f'p-{a}-{name}.json';json.dump({k:base64.b64encode(open(f'{P}/{a}/{k}-{look}.webp','rb').read()).decode() for k in L},open(f,'w'),separators=(',',':'));n+=os.path.getsize(f)
    for f in glob.glob(G+f'l-{a}-*'): os.remove(f)
json.dump(meta,open(R+'scenes/meta.json','w'),separators=(',',':'));print(n//1024,'KB of layers')
