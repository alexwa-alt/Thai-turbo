"""Makes game/fonts/ from Google's own copies of the fonts, so the game never asks Google for them while somebody plays.
Run:  pip install fonttools brotli && python3 tools/fonts.py      It needs the internet. Only run it to add a font or a weight (then add it to css/01-fonts.css too).
Each file keeps Thai, Latin letters with every accent the romanised Thai uses, and punctuation. Nothing else about the fonts is changed."""
import re, subprocess, urllib.request, pathlib, tempfile
OUT = pathlib.Path(__file__).parent.parent/'game/fonts'
FONTS = {'Mali': [400, 600, 700], 'Charm': [700], 'Noto Sans Thai Looped': [400, 600], 'Kanit': [500], 'Noto Serif Thai': [500]}
KEEP = 'U+0020-024F,U+0250-02FF,U+0300-036F,U+0E00-0E7F,U+1E00-1EFF,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+25CC,U+FEFF,U+FFFD'
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Wget/1.0'})).read()
OUT.mkdir(exist_ok=True); notes = []
for name, weights in FONTS.items():
    for w in weights:
        css = get(f"https://fonts.googleapis.com/css2?family={name.replace(' ', '+')}:wght@{w}").decode()
        with tempfile.NamedTemporaryFile(suffix='.ttf') as t:
            t.write(get(re.search(r'url\((\S+?\.ttf)\)', css)[1])); t.flush()
            f = OUT/f"{name.lower().replace(' ', '-')}-{w}.woff2"
            subprocess.run(['pyftsubset', t.name, f'--unicodes={KEEP}', '--layout-features=*', '--flavor=woff2', '--name-IDs=*', f'--output-file={f}'], check=True)
            print(f.name, f.stat().st_size)
    lic = get(f"https://raw.githubusercontent.com/google/fonts/main/ofl/{name.lower().replace(' ', '')}/OFL.txt").decode().replace('\r', '')
    notes.append(f'{name}: {lic.splitlines()[0]}'); body = lic[lic.index('This Font Software is licensed'):]
(OUT/'OFL.txt').write_text('\n'.join(notes) + '\n\nEach font was cut down to the letters this game uses and saved as WOFF2. Nothing else was changed.\n\n' + body)
