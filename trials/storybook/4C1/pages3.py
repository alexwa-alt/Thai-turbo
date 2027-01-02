"""python3 pages3.py  -> prompts/pages4-18b.json: two retries and the edits that needed the finished pictures."""
import json,os
from pages2 import scene,A,H,THEN
KEEP=" Everything else stays identical: same framing, same pose, same face, same clothes, same paint and line."
def edit(key,src,text,more=()):
    return {"key":key,"model":"gemini-nano-banana-3","aspect":"21:9","size":"2K","refs":[A+src+'.webp']+[A+m+'.webp' for m in more],"prompt":"Edit the FIRST picture. "+text}
BOAT=" The boat is the SAME old wooden cross-river ferry as in the last reference: brown timber posts holding a timber roof with a rolled canvas blind, slatted wooden benches, plank floor, low wooden rail, old riverside wooden houses on the far bank. Not a steel boat, no metal rails or metal bench legs."
r14=scene('p14-early','now',['collector','commuter','other-old','scene-now-a'],"Very early morning on the ferry, mist on the water, first pink light. The old ticket collector and the woman stand on the left, and he nods towards the far right, where the tall old man with the walking stick sits alone on a bench looking at the river."+BOAT)
r16=scene('p16-give','now',['commuter','other-old','scene-now-a'],"On the ferry in soft morning light, the woman kneels beside the bench and quietly offers one sealed old envelope with both hands to the old man with the walking stick, who sits looking at it. Nobody else is on the boat."+BOAT)
R=[r14,r16,
 edit('e-p7-then','p7-pier',"Repaint it as it was fifty years earlier, in a different art style, keeping the same viewpoint, horizon and position of the pier. The pier is whole and solid, lit by hanging lanterns, crowded with small figures in 1970s Thai clothes, baskets, and a wooden passenger boat alongside. Remove the woman and the chain.\n\n"+THEN+"\nKeep soft bare paper at the edges."),
 edit('e-p18-then','p18-now',"Repaint it as a memory from fifty years earlier, in a different art style, keeping exactly the same viewpoint, boat, posts, rail and bench positions. In place of the two old men sit the same two men aged 25, in the same two places and poses: the short round one with thick black hair on the left, the tall lean one with neat black hair on the right, without walking stick or apron. The sweet in its red paper stays on the seat between them and is the only red.\n\n"+THEN,['writer-young','other-young']),
 edit('e-p6-blink','p6-home',"Change ONLY the woman's eyes: they are gently closed, as in a blink."+KEEP),
 edit('e-p11-blink','p11-tin',"Change ONLY the old man's eyes: they are closed, as if holding back a memory."+KEEP),
 edit('e-p16-blink','p16-read',"Change ONLY the old man's eyes: they are gently closed, and one small tear runs down his cheek."+KEEP),
]
json.dump(R,open(os.path.join(H,'prompts','pages4-18b.json'),'w'),indent=1);print(len(R))
