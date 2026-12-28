cd "$(dirname "$0")"; node hubthumbs.js $1 && python3 -c "
from PIL import Image;import glob,os
for f in glob.glob('work/out/a-*.png'):Image.open(f).convert('RGB').resize((800,448),Image.LANCZOS).save('../game/art/t-'+os.path.basename(f)[2:-3]+'webp',quality=82,method=6)"
