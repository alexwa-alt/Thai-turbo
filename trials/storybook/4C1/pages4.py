"""python3 pages4.py  -> prompts/extras.json: paper objects for the speech boxes and opening, and the new last picture."""
import json,os
from anchors import NOW,START
from pages2 import scene,A,H
PROPS="\nBackground: perfectly flat solid magenta #FF00FF, edge to edge, with wide magenta gaps so no two objects touch. No shadows, no scenery, no magenta or pink on the objects. Every object is seen flat from directly above and is completely BLANK: no writing, printing, numbers, symbols or stamps."
def sheet(key,text):
    return {"key":key,"model":"gemini-nano-banana-3","aspect":"16:9","size":"2K","prompt":START+text+PROPS+"\n\n"+NOW}
R=[
 sheet('boxes',"A sheet of SIX separate blank paper objects laid out in a neat grid of three columns and two rows, each object wide (about twice as wide as it is tall) and filling most of its cell, each with a large calm pale middle where words can be laid later. "
  "Row one: (1) an old cream sheet of writing paper with two soft horizontal fold creases and faintly worn edges; (2) a long pale buff ferry ticket with a perforated torn left end and one small punched hole near the right end; (3) a page torn from a small pocket notebook, pale, with a ragged spiral-torn top edge and faint ruled lines. "
  "Row two: (4) a flat brown-cream paper sweet bag lying on its side with a zig-zag cut edge; (5) the LEFT half of a torn sheet of old letter paper, its right side a deep irregular tear; (6) the RIGHT half of the same torn sheet, its left side the matching tear."),
 sheet('props',"A sheet of FOUR separate objects laid out in a grid of two columns and two rows, each filling most of its cell. "
  "Row one: (1) an old cream letter envelope, closed and sealed, seen from the back, its pointed flap stuck down with a small plain dab of brown glue wax; (2) the same envelope from the back with its flap lifted open and pointing upward. "
  "Row two: (3) a round shallow woven bamboo basket seen from slightly above, empty; (4) one single sweet twisted in a red paper wrapper."),
 scene('e1-dusk','now',['p18-now','writer-old','other-old','ferry-river'],
  "Wide view at dusk from the river bank: the old wooden cross-river ferry, brown timber posts and timber roof, sails away from us down the wide Chao Phraya, small in the middle distance, warm lamps lit under its roof and their reflections on the water. At its stern rail the two old men, tiny, stand side by side seen from behind, the short round white-haired one and the tall lean one. Large calm evening sky in soft blue, peach and violet; riverside lamps far off."),
]
json.dump(R,open(os.path.join(H,'prompts','extras.json'),'w'),indent=1);print(len(R))
