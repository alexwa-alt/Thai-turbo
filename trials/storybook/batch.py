"""Google's Batch API: the same pictures as gem.py at half price, back within a day.
  python3 batch.py submit REQUESTS.json JOBS.json        one job per model
  python3 batch.py collect REQUESTS.json JOBS.json OUTDIR  saves finished pictures; run again until none are pending
REQUESTS.json is a list of {key, model, aspect, size, prompt, refs?}; refs are picture paths relative to the repository. Keys are tried in order GEMINI_API_KEY1, 2, 3; never printed."""
import sys,os,json,base64,mimetypes,time,urllib.request,urllib.error
API='https://generativelanguage.googleapis.com/v1beta/'
LOG=os.path.join(os.path.dirname(os.path.abspath(__file__)),'api-usage.csv')
def call(url,var,body=None):
    r=urllib.request.Request(API+url,json.dumps(body).encode() if body else None,{"Content-Type":"application/json","x-goog-api-key":os.environ[var]})
    return json.load(urllib.request.urlopen(r,timeout=400))
def ref(p):
    p=os.path.join(ROOT,p)
    return {"inline_data":{"mime_type":mimetypes.guess_type(p)[0] or 'image/webp',"data":base64.b64encode(open(p,'rb').read()).decode()}}
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
cmd,reqs,jobs,*rest=sys.argv[1:]
R=json.load(open(reqs));J=json.load(open(jobs)) if os.path.exists(jobs) else []
if cmd=='submit':
    for model in sorted({x['model'] for x in R}):
        mine=[x for x in R if x['model']==model and not any(x['key'] in j['keys'] for j in J)]
        if not mine: continue
        body={"batch":{"display_name":f"yakrian-{os.path.basename(reqs)}-{model}","input_config":{"requests":{"requests":[
            {"metadata":{"key":x['key']},"request":{"contents":[{"parts":[{"text":x['prompt']}]+[ref(p) for p in x.get('refs',[])]}],
             "generationConfig":{"responseModalities":["TEXT","IMAGE"],"imageConfig":{"aspectRatio":x['aspect'],"imageSize":x['size']}}}} for x in mine]}}}}
        for n in (1,2,3):
            var=f'GEMINI_API_KEY{n}'
            try: res=call(f'models/{model}:batchGenerateContent',var,body)
            except urllib.error.HTTPError as e: print(model,var,'refused',e.code,e.read().decode()[:300]); continue
            J.append({"name":res['name'],"model":model,"key_var":var,"keys":[x['key'] for x in mine],"submitted":time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime())})
            json.dump(J,open(jobs,'w'),indent=1); print(model,var,'submitted',res['name'],len(mine)); break
elif cmd=='collect':
    out=rest[0];os.makedirs(out,exist_ok=True)
    by={x['key']:x for x in R}
    for j in J:
        res=call(j['name'],j['key_var'])
        state=res.get('metadata',{}).get('state','?');print(j['model'],state,json.dumps(res.get('metadata',{}).get('batchStats',{})))
        if not res.get('done') or j.get('collected'): continue
        if 'error' in res: print('  job error',res['error']); continue
        inl=res.get('response',{}).get('inlinedResponses',{})
        if isinstance(inl,dict): inl=inl.get('inlinedResponses',[])
        for item in inl:
            key=item.get('metadata',{}).get('key');x=by[key];r=item.get('response',{});use=r.get('usageMetadata',{})
            imgs=[p['inlineData'] for c in r.get('candidates',[]) for p in c.get('content',{}).get('parts',[]) if 'inlineData' in p and not p.get('thought')]
            for i,d in enumerate(imgs):
                name=os.path.join(out,key+(f'-{i+1}' if i else '')+'.'+d['mimeType'].split('/')[1].replace('jpeg','jpg'))
                open(name,'wb').write(base64.b64decode(d['data']));print('  saved',name)
            if not imgs: print('  no picture for',key,json.dumps(item.get('error') or r)[:300])
            n=sum(d.get('tokenCount',0) for d in use.get('candidatesTokensDetails',[]) if d.get('modality')=='IMAGE')
            with open(LOG,'a') as f: f.write(','.join(map(str,[time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime()),'4C1-'+key,x['model'],x['aspect'],x['size'],len(x.get('refs',[])),len(x['prompt']),
                use.get('promptTokenCount',''),n or '',(use.get('candidatesTokenCount',0)-n) if use else '',use.get('thoughtsTokenCount',''),f"{'image' if imgs else 'no image'} (batch, {j['key_var']})",''] ))+'\n')
        j['collected']=True;json.dump(J,open(jobs,'w'),indent=1)
else: sys.exit(__doc__)
