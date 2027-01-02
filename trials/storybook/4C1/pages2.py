"""python3 pages2.py  -> prompts/pages4-18.json, the scene art for pages 4 to 18 (Batch API requests)."""
import json,os
from anchors import NOW,SKY,THEN,PAGE,WRITER,OTHER
H=os.path.dirname(os.path.abspath(__file__));A='trials/storybook/4C1/art-src/'
NEW="Create a completely NEW picture for the same picture story. The attached images are only style and character references; keep each person's face, hair, build and clothes, and match the paint, line and colours. Draw each person once only. No text, lettering, captions, watermarks or signatures.\n\n"
EDGE="\n- Paint right to all four edges of the picture; no white border, vignette or frame."
WIDE=" Keep every head well inside the frame, and keep the bottom left corner calm and empty, because words are laid over it."
def scene(key,look,refs,text):
    style=NOW+SKY+EDGE if look=='now' else THEN+PAGE
    return {"key":key,"model":"gemini-nano-banana-3","aspect":"21:9","size":"2K","prompt":NEW+f"SCENE: {text}{WIDE}\n\n{style}","refs":[A+r+'.webp' for r in refs]}
R=[
 scene('p4-sweet','then',['scene-then-a','writer-young','other-young'],"Seen from behind, two young Thai men in 1970s shirts sit close on a wooden ferry bench facing the river; the short round one holds out one sweet twisted in a red paper wrapper and the tall lean one reaches to take it. The sweet is the only red."),
 scene('p6-home','now',['commuter'],"Night in a small Bangkok room. The woman sits at a wooden table under a warm desk lamp, opened old letters and a rusty tin before her, and holds one envelope that is still sealed, looking at it. A window shows the dark river with a few lights."),
 scene('p7-pier','now',['commuter','ferry-river'],"An old wooden river pier that has been closed and left to rot: broken planks, leaning posts, a rusted chain across the walkway, weeds. The woman stands small at the shore end, to the right, looking along it. Overcast late afternoon."),
 scene('p8-collector','now',['collector','commuter','scene-now-a'],"On the wooden river ferry, the old ticket collector sits on the bench beside the woman and points gently at the seat board beside them, remembering; she listens, turned towards him."),
 scene('p9-lane','now',['commuter'],"A narrow old riverside lane of wooden Bangkok shophouses in morning sun, potted plants, hanging wires, a cat. The woman walks along it, looking at a small flat red sweet wrapper in her fingers."),
 scene('p10-shop','now',['grandchild','commuter'],"Inside a small old Thai sweet shop: glass jars, trays of sweets twisted in red paper, a wooden counter. The young shopkeeper in the ochre apron stands behind the counter on the left, and the woman with the canvas bag stands in front of it on the right, showing her the rusty tin."),
 scene('p11-tin','now',['writer-old','commuter'],"The dim back room of the sweet shop. The old man in the apron sits at a small table and stares at the open rusty tin of letters, one hand stopped in the air; the woman sits across from him, waiting."),
 scene('p12-wait','then',['writer-young','scene-then-a'],"Night at a river pier. The young short round man stands alone at the end of the pier holding a cloth travel bag, seen from behind and a little to the side, while a wooden passenger boat moves away across the dark water. No red anywhere."),
 scene('p13-sweets','now',['writer-old'],"The sweet shop kitchen in quiet window light. The old man sits at a low table wrapping sweets in red paper, many finished ones in a basket, his face turned away from us towards the window."),
 scene('p14-early','now',['collector','commuter','other-old'],"Very early morning on the wooden river ferry, mist on the water, first pink light. The old ticket collector and the woman stand on the left, and he nods towards the far right end of the bench, where the tall old man with the walking stick sits alone looking at the river."),
 scene('p15-door','then',['other-young'],"The young tall lean man stands motionless in the shadow outside a half-open wooden doorway at night. Through the door, grey shapes of older family members sit talking around a lamp. A small red cloth bookmark in his shirt pocket is the only red."),
 scene('p16-give','now',['commuter','other-old'],"On the ferry in soft morning light, the woman kneels beside the bench and quietly offers one sealed old envelope with both hands to the old man with the walking stick, who sits looking at it. Nobody else is on the boat."),
 scene('p16-read','now',['other-old'],"Close view of the old man's face and hands as he reads an unfolded old letter on the moving ferry, his eyes wet, the bright river behind him."),
 scene('p17-wrap','now',['writer-old'],"Close view at dusk of an old man's two hands twisting one single sweet into a fresh red paper wrapper on a wooden table by a window over the river; his apron and chin just visible, orange evening light."),
 scene('p18-now','now',['writer-old','other-old','scene-now-a'],"Evening on the wooden river ferry. The two old men sit side by side on the bench seen from behind and slightly to the side, the short round one with white hair on the left and the tall lean one with cropped grey hair and walking stick on the right; on the seat between them lies one sweet in a red paper wrapper. Golden river and sky beyond the rail."),
]
if __name__=="__main__":
    json.dump(R,open(os.path.join(H,'prompts','pages4-18.json'),'w'),indent=1);print(len(R))
