"""python3 pages7.py  -> prompts/early.json: page 'early boat' again, with the woman and the ticket collector facing each other."""
import json,os
from pages2 import H
from pages3 import edit
R=[edit('p14-turn','p14-early',"Change one thing only: the woman in the green top and the old ticket collector in the blue shirt, on the left, must be facing EACH OTHER in conversation. Turn her so that she is seen in profile or three-quarter view looking left at him, asking a question; he looks at her. Neither of them looks towards the man on the right. Keep them where they stand, and keep the seated old man with the walking stick, the boat, the river, the framing, paint and colours exactly as they are. No text or lettering.")]
if __name__=="__main__":
    json.dump(R,open(os.path.join(H,'prompts','early.json'),'w'),indent=1);print(len(R))
