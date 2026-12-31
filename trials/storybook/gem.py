"""python3 gem.py OUTNAME PROMPTFILE [reference images...] : ask Gemini for one picture.
Reads the key from the GEMINI_API_KEY environment variable. Never print or commit the key."""
import sys,os,json,base64,mimetypes,time,urllib.request,urllib.error
out,pf,*refs=sys.argv[1:]
MODEL=os.environ.get('GEMINI_IMAGE_MODEL','gemini-3-pro-image')
SIZE=os.environ.get('SIZE','2K')
KEY=os.environ.get('GEMINI_KEY_VAR','GEMINI_API_KEY')  # the NAME of the variable holding the key, e.g. GEMINI_API_KEY2 (free tier)
parts=[{"text":open(pf).read()}]
for r in refs: parts.append({"inline_data":{"mime_type":mimetypes.guess_type(r)[0] or 'image/webp',"data":base64.b64encode(open(r,'rb').read()).decode()}})
body={"contents":[{"parts":parts}],"generationConfig":{"responseModalities":["TEXT","IMAGE"],"imageConfig":{"aspectRatio":os.environ.get('ASPECT','16:9'),"imageSize":SIZE}}}
req=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent',json.dumps(body).encode(),{"Content-Type":"application/json","x-goog-api-key":os.environ[KEY]})
LOG=os.path.join(os.path.dirname(os.path.abspath(__file__)),'api-usage.csv')
def log(result,use={}):
    """One line per request, so the cost of a story can be added up and cut later."""
    img=sum(d.get('tokenCount',0) for d in use.get('candidatesTokensDetails',[]) if d.get('modality')=='IMAGE')
    row=[time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime()),os.path.basename(out),MODEL,os.environ.get('ASPECT','16:9'),SIZE,len(refs),len(parts[0]['text']),
         use.get('promptTokenCount',''),img if use else '',(use.get('candidatesTokenCount',0)-img) if use else '',use.get('thoughtsTokenCount',''),result,f'{time.time()-t0:.0f}']
    if KEY!='GEMINI_API_KEY': row[-2]=f'{result} ({KEY})'
    with open(LOG,'a') as f: f.write(','.join(map(str,row))+'\n')
t0=time.time()
try: res=json.load(urllib.request.urlopen(req,timeout=400))
except urllib.error.HTTPError as e:
    log(f'error {e.code}'); sys.exit(f'{e.code} {e.read().decode()[:1500]}')
except Exception as e:
    log('error '+type(e).__name__); raise
for c in res.get('candidates',[]):
    for p in c.get('content',{}).get('parts',[]):
        d=p.get('inlineData') or p.get('inline_data')
        if d:
            name=f"{out}.{(d.get('mimeType') or d.get('mime_type')).split('/')[1].replace('jpeg','jpg')}"
            open(name,'wb').write(base64.b64decode(d['data'])); log('image',res.get('usageMetadata',{})); sys.exit(print(name))
log('no image',res.get('usageMetadata',{}))
sys.exit('no image: '+json.dumps(res)[:1500])
