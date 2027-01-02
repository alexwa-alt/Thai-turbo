"""python3 pages.py  -> prompts/pages1-3.json, the new art for pages 1 to 3 (Batch API requests)."""
import json,os
from anchors import NOW,SKY,THEN,PAGE,SHEET,MAGENTA
H=os.path.dirname(os.path.abspath(__file__));A='trials/storybook/4C1/art-src/'
NEW="Create a completely NEW picture for the same picture story. The attached image is only a style and character reference; match its paint, line and colours. No text, lettering, captions, watermarks or signatures.\n\n"
EDGE="\n- Paint right to all four edges of the picture; no white border, vignette or frame."
def req(key,model,aspect,size,text,refs): return {"key":key,"model":model,"aspect":aspect,"size":size,"prompt":NEW+text,"refs":[A+r+'.webp' for r in refs]}
def pose(key,what): return req(key,'gemini-nano-banana-2.1','1:1','1K',f"SUBJECT: the same woman as in the reference, same face, shoulder-length loose black hair, sage-green blouse, dark trousers, flat black shoes. {what} One person only, complete and uncropped. {MAGENTA} Draw no furniture.\n\n{NOW}",['commuter'])
def scene(key,text,refs,look='now'):
    style=NOW+SKY+EDGE if look=='now' else THEN+PAGE
    return req(key,'gemini-nano-banana-3','21:9','2K',f"SCENE: {text}\n\n{style}",refs)
R=[
 pose('commuter-sit',"She sits relaxed, seen side-on facing right, her canvas bag on her lap, looking out over water, as if on a bench that is not drawn."),
 pose('commuter-kneel',"She kneels on both knees, seen side-on facing right, both hands reaching forward at hip height as if lifting a flat board, looking down with surprise."),
 scene('ferry-river',"Only the view from a river ferry in Bangkok at evening: wide calm Chao Phraya water filling the lower half, a far bank with old wooden shophouses on stilts, a temple roof and trees, a big soft sky. No boat deck, no rail, no people in the foreground.",['scene-now-a']),
 scene('ferry-deck',"The inside of an old wooden cross-river ferry seen straight from the side, level eye line: roof beam along the top, three wooden posts, a low wooden rail, one long slatted wooden bench, and plank floor along the bottom. No people. Everything that would show through the open side of the boat (all sky, water and distance between the posts, above the rail and between the rail bars) is perfectly flat solid magenta #FF00FF.",['scene-now-a']),
 scene('p2-close',"Close view, from slightly above, of the slatted seat of a wooden ferry bench: a woman's two hands, with sage-green short sleeves, lift one loose seat board on the left edge, and in the dark space underneath sits a small closed rusty tin box. No face.",['scene-now-a','commuter']),
 scene('p3-memory',"Close view of a wooden ferry rail running across the picture with the river faintly behind. Two young men's hands rest on the rail, one broad and short-fingered coming from the left, one long and slender from the right, very close but not quite touching. Only forearms and shirt cuffs are seen, no faces. No red anywhere in this picture.",['scene-then-a'],'then'),
]
json.dump(R,open(os.path.join(H,'prompts','pages1-3.json'),'w'),indent=1);print(len(R))
