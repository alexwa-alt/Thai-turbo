"""python3 gem.py OUTNAME PROMPTFILE [reference images...] : ask Gemini for one picture.
Reads the key from the GEMINI_API_KEY environment variable. Never print or commit the key."""
import sys,os,json,base64,mimetypes,urllib.request,urllib.error
out,pf,*refs=sys.argv[1:]
MODEL=os.environ.get('GEMINI_IMAGE_MODEL','gemini-3-pro-image')
parts=[{"text":open(pf).read()}]
for r in refs: parts.append({"inline_data":{"mime_type":mimetypes.guess_type(r)[0] or 'image/webp',"data":base64.b64encode(open(r,'rb').read()).decode()}})
body={"contents":[{"parts":parts}],"generationConfig":{"responseModalities":["TEXT","IMAGE"],"imageConfig":{"aspectRatio":os.environ.get('ASPECT','16:9'),"imageSize":"2K"}}}
req=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent',json.dumps(body).encode(),{"Content-Type":"application/json","x-goog-api-key":os.environ['GEMINI_API_KEY']})
try: res=json.load(urllib.request.urlopen(req,timeout=400))
except urllib.error.HTTPError as e: sys.exit(f'{e.code} {e.read().decode()[:1500]}')
for c in res.get('candidates',[]):
    for p in c.get('content',{}).get('parts',[]):
        d=p.get('inlineData') or p.get('inline_data')
        if d:
            name=f"{out}.{(d.get('mimeType') or d.get('mime_type')).split('/')[1].replace('jpeg','jpg')}"
            open(name,'wb').write(base64.b64decode(d['data'])); sys.exit(print(name))
sys.exit('no image: '+json.dumps(res)[:1500])
