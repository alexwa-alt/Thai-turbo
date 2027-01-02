"""python3 pages5.py  -> prompts/meet.json: the evening the ticket collector sees the tin, between pages 7 and 8."""
import json,os
from pages2 import scene,H
R=[scene('p7b-meet','now',['p8-collector','collector','commuter'],
 "Warm early evening on the same wooden river ferry. The woman sits on the bench, a little left of the middle, holding a small rusty tin box of old letters open on her lap. The old ticket collector, standing in the aisle to her right with his ticket roll in one hand, has just stopped mid-step and bends slightly, staring at the tin in surprise; she looks up at him. Their heads are in the upper half of the picture.")]
if __name__=="__main__":
    json.dump(R,open(os.path.join(H,'prompts','meet.json'),'w'),indent=1);print(len(R))
