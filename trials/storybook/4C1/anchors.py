"""python3 anchors.py  -> writes prompts/anchors.json, the anchor pictures for 4C1 as Batch API requests.
Two looks, agreed with the owner on 2 January 2027: NOW (watercolour) and THEN (ink wash, one red)."""
import json,os
H=os.path.dirname(os.path.abspath(__file__))
START="Create one original illustration for a picture story set in Bangkok. Invent new characters and places; do not copy any existing artwork, film, game or character. No text, lettering, captions, watermarks or signatures.\n\n"
NOW="""ART STYLE (follow closely):
- Paint it as a genuine hand-made transparent watercolour on cold-pressed cotton paper: the paper grain shows everywhere, pigment granulation settles in the hollows, and colour is never perfectly even.
- Lay colour as one or two thin washes per shape, darker where water pooled at an edge, with soft blooms where wetter paint pushed into drying paint.
- Fill forms with a single pale wash that stops unevenly before the outline, so white paper rims the colour.
- Draw with a quick broken line in soft charcoal-brown that changes thickness with pressure, overshoots corners and leaves gaps.
- Outline people and animals clearly; give distant plants and buildings little or no outline, so they are shapes of tone only.
- The mood is a still, unhurried moment: gentle gestures, nothing dramatic.
DO NOT INCLUDE: solid even outlines, glossy highlights, 3D rendering or photographic realism, digital gradients."""
SKY="\n- The sky is luminous, painted as soft washes of pale cobalt and pale cyan with white, faintly pink-edged clouds; bright but never saturated."
THEN="""ART STYLE (follow closely):
- Ink wash on absorbent rice paper: build forms from single strokes of a loaded Chinese brush, dense in the heart of the stroke and feathering softly at the edge, with pigment bleeding wet-on-wet.
- Use a fine springy calligraphic line only for faces, clothes and hands.
- Lay colour as one or two thin washes per shape, darker where water pooled at an edge, with soft blooms where wetter paint pushed into drying paint.
- Use black ink in five values from pale grey to black. The only colour anywhere is one small touch of vermilion red.
DO NOT INCLUDE: any other colour, hard geometric shapes, glossy highlights, cast shadows, photographic realism."""
PAGE="\n- Fade the picture into bare white paper on all four sides as a ragged paper-white vignette; no rectangular edge and no frame.\n- Leave plenty of empty paper around the subject."
SHEET="One character only, full body from head to feet, completely uncropped, standing, facing three-quarters to the right. "
MAGENTA="Background: perfectly flat solid magenta #FF00FF, edge to edge; no ground, shadow or scenery, and no magenta or pink on the character."
PLAIN="Background: plain blank off-white paper; no ground, shadow or scenery."
WRITER="a short, round-faced Thai man with thick eyebrows, small kind eyes and a dark mole high on his left cheek"
OTHER="a tall, lean Thai man with a long face, prominent ears, a straight nose and a quiet, guarded look"
C={ # name: (look, who)
 'commuter':('now',"A Thai woman of about 30 going home from office work: shoulder-length black hair, plain sage-green blouse, dark trousers, flat shoes, canvas bag over one shoulder."),
 'collector':('now',"A Thai ferry ticket collector of about 70: wiry, sun-browned, short grey hair, faded blue short-sleeved work shirt, holding the long metal ticket-and-coin tube used on river boats."),
 'grandchild':('now',"A Thai woman of about 25 who runs an old sweet shop: "+"round face, thick eyebrows, hair tied up, cream blouse and an ochre apron, holding a small tray of paper-wrapped sweets."),
 'writer-old':('now',"A man of about 75, "+WRITER+", white hair, slightly stooped, white undershirt-style collarless shirt, loose dark trousers and a faded apron."),
 'other-old':('now',"A man of about 75, "+OTHER+", cropped grey hair, upright, pale buttoned shirt, dark trousers, holding a walking stick."),
 'writer-young':('then',"A man of about 25 in 1970s Thailand, "+WRITER+", thick black hair, short-sleeved shirt and flared trousers, holding one sweet twisted in a red paper wrapper (the only red)."),
 'other-young':('then',"A man of about 25 in 1970s Thailand, "+OTHER+", neat black side-parted hair, long-sleeved shirt with rolled cuffs and dark trousers, with a small red cloth bookmark in his shirt pocket (the only red)."),
}
S={ # name: (look, scene)
 'scene-now-a':('now',"Evening on a wooden cross-river ferry on the Chao Phraya. A Thai woman of about 30 with shoulder-length black hair and a sage-green blouse kneels beside a wooden bench, lifting a loose seat board to find a small rusty tin. Wide view: the river and old riverside shophouses beyond the boat rail."),
 'scene-now-b':('now',"Close view on a wooden river ferry at evening: the hands and face of a Thai woman of about 30 with shoulder-length black hair and a sage-green blouse as she holds an open rusty tin of old folded letters on her lap, the river and far bank behind her."),
 'scene-then-a':('then',"Two young Thai men in 1970s shirts seen from behind at the rail of a river ferry, standing close, their hands on the rail not quite touching. One is short and round, one tall and lean. A small sweet in a red paper wrapper on the rail is the only red."),
 'scene-then-b':('then',"Close view of the faces and shoulders of two young Thai men at a ferry rail at dusk. One: "+WRITER+". The other: "+OTHER+". They look at the water, not at each other. One of them holds a sweet in a red paper wrapper, the only red."),
}
def req(key,model,aspect,size,text):
    return {"key":key,"model":model,"aspect":aspect,"size":size,"prompt":START+text}
out=[]
for n,(look,who) in C.items():
    style=NOW if look=='now' else THEN
    out.append(req(n,'gemini-nano-banana-2.1','1:1','1K',f"SUBJECT: {who} {SHEET}{MAGENTA if look=='now' else PLAIN}\n\n{style}"))
for n,(look,scene) in S.items():
    style=NOW+SKY+"\n- Paint right to all four edges of the picture; no white border, vignette or frame." if look=='now' else THEN+PAGE
    out.append(req(n,'gemini-nano-banana-3','16:9','2K',f"SCENE: {scene}\n\n{style}"))
if __name__=="__main__":
    os.makedirs(os.path.join(H,"prompts"),exist_ok=True)
    json.dump(out,open(os.path.join(H,'prompts','anchors.json'),'w'),indent=1)
    print(len(out),"requests")
