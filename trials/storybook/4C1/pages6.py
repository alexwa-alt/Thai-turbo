"""python3 pages6.py  -> prompts/tin.json: page 10 again, with the tin the same rectangular box as everywhere else."""
import json,os
from pages2 import H
from pages3 import edit
R=[edit('p10-tin','p10-shop',"Change one thing only: the tin the woman in the green top holds is wrongly a round cylinder. Replace it with the flat RECTANGULAR hinged tin box with rounded corners and rusty, faded blue-green and cream paint shown in the second and third pictures, closed, about as wide as a paperback book, held level in both her hands. Keep everything else exactly as it is: both people, their faces and poses as far as possible, the shop, the counter, the sweets, the framing, paint and colours. No text or lettering.",('p2-close','p6-home'))]
if __name__=="__main__":
    json.dump(R,open(os.path.join(H,'prompts','tin.json'),'w'),indent=1);print(len(R))
